package ch.epicube.aegis;

import com.google.gson.Gson;
import com.google.gson.JsonObject;
import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpServer;
import net.minecraft.server.MinecraftServer;
import net.minecraft.server.players.NameAndId;

import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.TimeUnit;

/**
 * Local-only HTTP control API for guilds, bound to 127.0.0.1. Authenticated with the {@code
 * x-aegis-key} header (must equal {@link AegisConfig#httpKey}; an empty configured key rejects all).
 *
 * <p>Thread-safety: handlers run on HTTP worker threads. Name resolution (profile cache / Mojang
 * lookup) is done on the HTTP thread so it never blocks the server tick. Every read/mutation of
 * {@link GuildStore} / {@link AegisState} is marshalled onto the server thread via
 * {@code server.execute(...)} and awaited through a {@link CompletableFuture} (5s timeout).
 */
public final class AegisHttp {
    private static final Gson GSON = new Gson();
    private static final HttpClient HTTP = HttpClient.newHttpClient();

    private static HttpServer server;
    private static MinecraftServer mc;

    private AegisHttp() {
    }

    public static void start(MinecraftServer minecraftServer) {
        mc = minecraftServer;
        AegisConfig cfg = AegisConfig.get();
        if (cfg == null) {
            return;
        }
        try {
            server = HttpServer.create(new InetSocketAddress("127.0.0.1", cfg.httpPort), 0);
            server.createContext("/guild/get", ex -> handle(ex, AegisHttp::handleGet));
            server.createContext("/guild/add", ex -> handle(ex, AegisHttp::handleAdd));
            server.createContext("/guild/remove", ex -> handle(ex, AegisHttp::handleRemove));
            server.createContext("/guild/perms", ex -> handle(ex, AegisHttp::handlePerms));
            server.setExecutor(null); // default executor: a small thread pool off the server thread
            server.start();
            AegisMod.LOGGER.info("Aegis HTTP API listening on 127.0.0.1:{}", cfg.httpPort);
        } catch (Exception exception) {
            AegisMod.LOGGER.warn("Failed to start Aegis HTTP API: {}", exception.toString());
        }
    }

    public static void stop() {
        if (server != null) {
            server.stop(0);
            server = null;
        }
        mc = null;
    }

    // --- Routing / auth -----------------------------------------------------

    @FunctionalInterface
    private interface Handler {
        JsonObject apply(JsonObject body) throws Exception;
    }

    private static void handle(HttpExchange ex, Handler handler) throws IOException {
        try {
            if (!"POST".equalsIgnoreCase(ex.getRequestMethod())) {
                send(ex, 405, error("method_not_allowed"));
                return;
            }
            AegisConfig cfg = AegisConfig.get();
            String key = ex.getRequestHeaders().getFirst("x-aegis-key");
            if (cfg == null || cfg.httpKey == null || cfg.httpKey.isEmpty()
                    || key == null || !key.equals(cfg.httpKey)) {
                send(ex, 401, error("unauthorized"));
                return;
            }
            JsonObject body = readBody(ex);
            JsonObject result = handler.apply(body);
            send(ex, 200, result);
        } catch (Exception exception) {
            AegisMod.LOGGER.warn("Aegis HTTP handler error: {}", exception.toString());
            send(ex, 500, error("internal_error"));
        }
    }

    private static JsonObject readBody(HttpExchange ex) throws IOException {
        try (InputStream in = ex.getRequestBody()) {
            String raw = new String(in.readAllBytes(), StandardCharsets.UTF_8);
            if (raw.isBlank()) {
                return new JsonObject();
            }
            JsonObject obj = GSON.fromJson(raw, JsonObject.class);
            return obj == null ? new JsonObject() : obj;
        }
    }

    private static void send(HttpExchange ex, int status, JsonObject body) throws IOException {
        byte[] bytes = GSON.toJson(body).getBytes(StandardCharsets.UTF_8);
        ex.getResponseHeaders().set("Content-Type", "application/json");
        ex.sendResponseHeaders(status, bytes.length);
        try (OutputStream out = ex.getResponseBody()) {
            out.write(bytes);
        }
    }

    private static JsonObject error(String code) {
        JsonObject obj = new JsonObject();
        obj.addProperty("ok", false);
        obj.addProperty("error", code);
        return obj;
    }

    private static String str(JsonObject body, String key) {
        return body.has(key) && !body.get(key).isJsonNull() ? body.get(key).getAsString() : null;
    }

    // --- Endpoints ----------------------------------------------------------

    private static JsonObject handleGet(JsonObject body) throws Exception {
        String owner = str(body, "owner");
        if (owner == null || owner.isEmpty()) {
            return error("missing_owner");
        }
        return onServerThread(() -> guildSnapshot(owner));
    }

    private static JsonObject handleAdd(JsonObject body) throws Exception {
        String owner = str(body, "owner");
        String name = str(body, "name");
        if (owner == null || owner.isEmpty() || name == null || name.isEmpty()) {
            return error("missing_params");
        }
        // Resolve name -> UUID on the HTTP thread (may hit the network).
        Resolved resolved = resolveName(name);
        if (resolved == null) {
            return error("name_not_found");
        }
        return onServerThread(() -> {
            GuildStore.add(owner, resolved.uuid, resolved.name);
            return guildSnapshot(owner);
        });
    }

    private static JsonObject handleRemove(JsonObject body) throws Exception {
        String owner = str(body, "owner");
        String uuid = str(body, "uuid");
        if (owner == null || owner.isEmpty() || uuid == null || uuid.isEmpty()) {
            return error("missing_params");
        }
        return onServerThread(() -> {
            GuildStore.remove(owner, uuid);
            return guildSnapshot(owner);
        });
    }

    private static JsonObject handlePerms(JsonObject body) throws Exception {
        String owner = str(body, "owner");
        String uuid = str(body, "uuid");
        String key = str(body, "key");
        if (owner == null || owner.isEmpty() || uuid == null || uuid.isEmpty()
                || key == null || (!key.equals("break") && !key.equals("build") && !key.equals("container"))) {
            return error("missing_params");
        }
        boolean val = body.has("val") && !body.get("val").isJsonNull() && body.get("val").getAsBoolean();
        return onServerThread(() -> {
            boolean ok = GuildStore.setPerm(owner, uuid, key, val);
            if (!ok) {
                return error("not_member");
            }
            JsonObject res = new JsonObject();
            res.addProperty("ok", true);
            return res;
        });
    }

    // --- Snapshot building (server thread) ----------------------------------

    /** Builds {ok, members[], zones[]} for an owner. Must run on the server thread. */
    private static JsonObject guildSnapshot(String owner) {
        JsonObject res = new JsonObject();
        res.addProperty("ok", true);

        com.google.gson.JsonArray members = new com.google.gson.JsonArray();
        for (Map.Entry<String, Member> e : GuildStore.members(owner).entrySet()) {
            Member m = e.getValue();
            JsonObject mo = new JsonObject();
            mo.addProperty("uuid", e.getKey());
            mo.addProperty("name", m.name);
            JsonObject perms = new JsonObject();
            perms.addProperty("break", m.canBreak);
            perms.addProperty("build", m.canBuild);
            perms.addProperty("container", m.canContainer);
            mo.add("perms", perms);
            members.add(mo);
        }
        res.add("members", members);

        com.google.gson.JsonArray zones = new com.google.gson.JsonArray();
        for (PlacedBlock block : AegisState.all()) {
            if (owner.equals(block.ownerUuid)) {
                JsonObject zo = new JsonObject();
                zo.addProperty("type", block.type);
                zo.addProperty("dimension", block.dimension);
                zo.addProperty("x", block.x);
                zo.addProperty("y", block.y);
                zo.addProperty("z", block.z);
                zo.addProperty("radius", block.radius);
                zo.addProperty("powered", block.powered);
                zones.add(zo);
            }
        }
        res.add("zones", zones);
        return res;
    }

    // --- Helpers ------------------------------------------------------------

    /** Runs the supplier on the Minecraft server thread and waits up to 5s for the result. */
    private static JsonObject onServerThread(java.util.function.Supplier<JsonObject> supplier) throws Exception {
        MinecraftServer s = mc;
        if (s == null) {
            return error("server_unavailable");
        }
        CompletableFuture<JsonObject> future = new CompletableFuture<>();
        s.execute(() -> {
            try {
                future.complete(supplier.get());
            } catch (Throwable t) {
                future.completeExceptionally(t);
            }
        });
        return future.get(5, TimeUnit.SECONDS);
    }

    private record Resolved(String uuid, String name) {
    }

    /** Resolves a player name to a dashed UUID via the name cache, falling back to the Mojang API. */
    private static Resolved resolveName(String name) {
        MinecraftServer s = mc;
        if (s != null && s.services() != null && s.services().nameToIdCache() != null) {
            try {
                Optional<NameAndId> cached = s.services().nameToIdCache().get(name);
                if (cached.isPresent()) {
                    NameAndId profile = cached.get();
                    return new Resolved(profile.id().toString(), profile.name());
                }
            } catch (Exception ignored) {
                // fall through to Mojang lookup
            }
        }
        try {
            HttpRequest req = HttpRequest.newBuilder()
                    .uri(URI.create("https://api.mojang.com/users/profiles/minecraft/" + name))
                    .timeout(java.time.Duration.ofSeconds(4))
                    .GET()
                    .build();
            HttpResponse<String> resp = HTTP.send(req, HttpResponse.BodyHandlers.ofString());
            if (resp.statusCode() != 200 || resp.body() == null || resp.body().isBlank()) {
                return null;
            }
            JsonObject obj = GSON.fromJson(resp.body(), JsonObject.class);
            if (obj == null || !obj.has("id")) {
                return null;
            }
            String id = obj.get("id").getAsString();
            String resolvedName = obj.has("name") ? obj.get("name").getAsString() : name;
            return new Resolved(dashUuid(id), resolvedName);
        } catch (Exception exception) {
            AegisMod.LOGGER.warn("Mojang name lookup failed for {}: {}", name, exception.toString());
            return null;
        }
    }

    /** Converts a 32-char undashed Mojang id to a dashed UUID string. */
    private static String dashUuid(String undashed) {
        if (undashed.contains("-")) {
            return undashed;
        }
        String d = undashed.replaceFirst(
                "(\\p{XDigit}{8})(\\p{XDigit}{4})(\\p{XDigit}{4})(\\p{XDigit}{4})(\\p{XDigit}{12})",
                "$1-$2-$3-$4-$5");
        return UUID.fromString(d).toString();
    }
}
