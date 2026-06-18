package ch.epicube.aegis;

import com.google.gson.Gson;
import com.google.gson.GsonBuilder;
import com.google.gson.JsonElement;
import com.google.gson.JsonObject;
import net.minecraft.server.MinecraftServer;

import java.nio.file.Files;
import java.nio.file.Path;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.Map;

/**
 * Owner-centric trust groups: each player owns a guild and adds members. Each member carries three
 * granular permission flags (break / build / container).
 *
 * <p>Thread-safety: this store is read by the server thread (authorization) AND mutated by the HTTP
 * API thread (AegisHttp). All public accessors are {@code synchronized} on the class monitor, and
 * {@link #save()} is synchronized as well, so concurrent reads/writes are consistent.
 */
public final class GuildStore {
    private static final Gson GSON = new GsonBuilder().setPrettyPrinting().create();
    // ownerUuid -> (memberUuid -> Member)
    private static final Map<String, Map<String, Member>> GUILDS = new HashMap<>();
    private static Path dataDir;

    private GuildStore() {
    }

    public static synchronized boolean isMember(String ownerUuid, String memberUuid) {
        Map<String, Member> members = GUILDS.get(ownerUuid);
        return members != null && members.containsKey(memberUuid);
    }

    /** The member entry for a given owner/member, or null if not a member. */
    public static synchronized Member member(String ownerUuid, String memberUuid) {
        Map<String, Member> members = GUILDS.get(ownerUuid);
        return members == null ? null : members.get(memberUuid);
    }

    /** Adds (or replaces) a member with all permissions enabled. */
    public static synchronized void add(String ownerUuid, String memberUuid, String memberName) {
        GUILDS.computeIfAbsent(ownerUuid, k -> new HashMap<>()).put(memberUuid, new Member(memberName));
        save();
    }

    public static synchronized boolean remove(String ownerUuid, String memberUuid) {
        Map<String, Member> members = GUILDS.get(ownerUuid);
        if (members != null && members.remove(memberUuid) != null) {
            save();
            return true;
        }
        return false;
    }

    /**
     * Sets one permission flag for a member. Returns false if the member does not exist.
     * key is one of "break", "build", "container".
     */
    public static synchronized boolean setPerm(String ownerUuid, String memberUuid, String key, boolean value) {
        Map<String, Member> members = GUILDS.get(ownerUuid);
        if (members == null) {
            return false;
        }
        Member m = members.get(memberUuid);
        if (m == null) {
            return false;
        }
        switch (key) {
            case "break" -> m.canBreak = value;
            case "build" -> m.canBuild = value;
            case "container" -> m.canContainer = value;
            default -> {
                return false;
            }
        }
        save();
        return true;
    }

    /** A snapshot copy of the members map (memberUuid -> Member) for the given owner. */
    public static synchronized Map<String, Member> members(String ownerUuid) {
        Map<String, Member> src = GUILDS.get(ownerUuid);
        if (src == null) {
            return Map.of();
        }
        return new LinkedHashMap<>(src);
    }

    public static void init(MinecraftServer server) {
        dataDir = server.getWorldPath(net.minecraft.world.level.storage.LevelResource.ROOT).resolve(AegisMod.MOD_ID);
        load();
    }

    /**
     * Loads guilds.json. Backward-compatible: legacy values are a plain String (the member name) and
     * are converted to a Member with all flags true; the new format is an object
     * {"name":"..","break":true,"build":true,"container":true}.
     */
    private static synchronized void load() {
        try {
            Path file = dataDir.resolve("guilds.json");
            if (!Files.exists(file)) {
                return;
            }
            JsonElement root = GSON.fromJson(Files.readString(file), JsonElement.class);
            if (root == null || !root.isJsonObject()) {
                return;
            }
            for (Map.Entry<String, JsonElement> ownerEntry : root.getAsJsonObject().entrySet()) {
                JsonElement membersEl = ownerEntry.getValue();
                if (membersEl == null || !membersEl.isJsonObject()) {
                    continue;
                }
                Map<String, Member> members = new HashMap<>();
                for (Map.Entry<String, JsonElement> me : membersEl.getAsJsonObject().entrySet()) {
                    members.put(me.getKey(), parseMember(me.getValue()));
                }
                GUILDS.put(ownerEntry.getKey(), members);
            }
        } catch (Exception exception) {
            AegisMod.LOGGER.warn("Failed to load Aegis guilds: {}", exception.toString());
        }
    }

    private static Member parseMember(JsonElement el) {
        if (el != null && el.isJsonPrimitive() && el.getAsJsonPrimitive().isString()) {
            // Legacy format: bare member name, all flags default true.
            return new Member(el.getAsString());
        }
        Member m = new Member();
        if (el != null && el.isJsonObject()) {
            JsonObject obj = el.getAsJsonObject();
            if (obj.has("name") && !obj.get("name").isJsonNull()) {
                m.name = obj.get("name").getAsString();
            }
            if (obj.has("break")) {
                m.canBreak = obj.get("break").getAsBoolean();
            }
            if (obj.has("build")) {
                m.canBuild = obj.get("build").getAsBoolean();
            }
            if (obj.has("container")) {
                m.canContainer = obj.get("container").getAsBoolean();
            }
        }
        return m;
    }

    public static synchronized void save() {
        if (dataDir == null) {
            return;
        }
        try {
            Files.createDirectories(dataDir);
            JsonObject root = new JsonObject();
            for (Map.Entry<String, Map<String, Member>> ownerEntry : GUILDS.entrySet()) {
                JsonObject membersObj = new JsonObject();
                for (Map.Entry<String, Member> me : ownerEntry.getValue().entrySet()) {
                    Member m = me.getValue();
                    JsonObject mo = new JsonObject();
                    mo.addProperty("name", m.name);
                    mo.addProperty("break", m.canBreak);
                    mo.addProperty("build", m.canBuild);
                    mo.addProperty("container", m.canContainer);
                    membersObj.add(me.getKey(), mo);
                }
                root.add(ownerEntry.getKey(), membersObj);
            }
            Files.writeString(dataDir.resolve("guilds.json"), GSON.toJson(root));
        } catch (Exception exception) {
            AegisMod.LOGGER.warn("Failed to save Aegis guilds: {}", exception.toString());
        }
    }
}
