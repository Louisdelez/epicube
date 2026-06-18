package ch.epicube.cargo;

import com.google.gson.Gson;
import com.google.gson.JsonArray;
import com.google.gson.JsonObject;
import com.google.gson.JsonParser;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.CompletableFuture;

/** Async HTTP calls to the Mine Tycoon web API, authenticated by the shared key. */
public final class CargoClient {
    private static final Gson GSON = new Gson();
    private static final HttpClient HTTP = HttpClient.newBuilder()
            .connectTimeout(Duration.ofSeconds(5)).build();

    public record Item(String good, long qty) {
    }

    public record Result(boolean ok, String error, String username, List<Item> items, List<Item> convoys, int count) {
        public static Result fail(String err) {
            return new Result(false, err, null, List.of(), List.of(), 0);
        }
    }

    private CargoClient() {
    }

    private static CompletableFuture<Result> post(String path, JsonObject body) {
        CargoConfig cfg = CargoConfig.get();
        HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create(cfg.apiBase + path))
                .timeout(Duration.ofSeconds(8))
                .header("content-type", "application/json")
                .header("x-cargo-key", cfg.key == null ? "" : cfg.key)
                .POST(HttpRequest.BodyPublishers.ofString(GSON.toJson(body)))
                .build();
        return HTTP.sendAsync(request, HttpResponse.BodyHandlers.ofString())
                .thenApply(CargoClient::parse)
                .exceptionally(ex -> Result.fail("network: " + ex.getMessage()));
    }

    private static Result parse(HttpResponse<String> response) {
        try {
            JsonObject json = JsonParser.parseString(response.body()).getAsJsonObject();
            if (response.statusCode() != 200) {
                String err = json.has("error") ? json.get("error").getAsString() : ("http_" + response.statusCode());
                return Result.fail(err);
            }
            String username = json.has("username") && !json.get("username").isJsonNull()
                    ? json.get("username").getAsString() : null;
            List<Item> items = parseItems(json, "items");
            List<Item> convoys = parseItems(json, "convoys");
            int count = json.has("count") ? json.get("count").getAsInt()
                    : (json.has("convoys") && json.get("convoys").isJsonPrimitive() ? json.get("convoys").getAsInt() : convoys.size());
            return new Result(true, null, username, items, convoys, count);
        } catch (Exception exception) {
            return Result.fail("bad_response");
        }
    }

    private static List<Item> parseItems(JsonObject json, String key) {
        List<Item> list = new ArrayList<>();
        if (json.has(key) && json.get(key).isJsonArray()) {
            for (var el : json.getAsJsonArray(key)) {
                JsonObject obj = el.getAsJsonObject();
                list.add(new Item(obj.get("good").getAsString(), obj.get("qty").getAsLong()));
            }
        }
        return list;
    }

    public static CompletableFuture<Result> link(String code, String uuid, String name) {
        JsonObject body = new JsonObject();
        body.addProperty("code", code);
        body.addProperty("uuid", uuid);
        body.addProperty("name", name);
        return post("/api/cargo/link", body);
    }

    /** Creates a one-time binding token and returns the clickable URL to send the player (or null on failure). */
    public static CompletableFuture<String> linkToken(String uuid, String name) {
        JsonObject body = new JsonObject();
        body.addProperty("uuid", uuid);
        body.addProperty("name", name);
        CargoConfig cfg = CargoConfig.get();
        HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create(cfg.apiBase + "/api/cargo/link-token"))
                .timeout(Duration.ofSeconds(8))
                .header("content-type", "application/json")
                .header("x-cargo-key", cfg.key == null ? "" : cfg.key)
                .POST(HttpRequest.BodyPublishers.ofString(GSON.toJson(body)))
                .build();
        return HTTP.sendAsync(request, HttpResponse.BodyHandlers.ofString())
                .thenApply(resp -> {
                    try {
                        JsonObject json = JsonParser.parseString(resp.body()).getAsJsonObject();
                        if (resp.statusCode() == 200 && json.has("url")) {
                            return json.get("url").getAsString();
                        }
                    } catch (Exception ignored) {
                    }
                    return null;
                })
                .exceptionally(ex -> null);
    }

    public static CompletableFuture<Result> claim(String uuid) {
        JsonObject body = new JsonObject();
        body.addProperty("uuid", uuid);
        return post("/api/cargo/claim", body);
    }

    public static CompletableFuture<Result> pending(String uuid) {
        JsonObject body = new JsonObject();
        body.addProperty("uuid", uuid);
        return post("/api/cargo/pending", body);
    }
}
