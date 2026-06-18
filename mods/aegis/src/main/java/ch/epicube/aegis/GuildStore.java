package ch.epicube.aegis;

import com.google.gson.Gson;
import com.google.gson.GsonBuilder;
import com.google.gson.reflect.TypeToken;
import net.minecraft.server.MinecraftServer;

import java.lang.reflect.Type;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.HashMap;
import java.util.Map;

/**
 * Owner-centric trust groups: each player owns a guild and adds members. Members are authorized
 * to act inside any zone owned by that player.
 */
public final class GuildStore {
    private static final Gson GSON = new GsonBuilder().setPrettyPrinting().create();
    // ownerUuid -> (memberUuid -> memberName)
    private static final Map<String, Map<String, String>> GUILDS = new HashMap<>();
    private static Path dataDir;

    private GuildStore() {
    }

    public static boolean isMember(String ownerUuid, String memberUuid) {
        Map<String, String> members = GUILDS.get(ownerUuid);
        return members != null && members.containsKey(memberUuid);
    }

    public static void add(String ownerUuid, String memberUuid, String memberName) {
        GUILDS.computeIfAbsent(ownerUuid, k -> new HashMap<>()).put(memberUuid, memberName);
        save();
    }

    public static boolean remove(String ownerUuid, String memberUuid) {
        Map<String, String> members = GUILDS.get(ownerUuid);
        if (members != null && members.remove(memberUuid) != null) {
            save();
            return true;
        }
        return false;
    }

    public static Map<String, String> members(String ownerUuid) {
        return GUILDS.getOrDefault(ownerUuid, Map.of());
    }

    public static void init(MinecraftServer server) {
        dataDir = server.getWorldPath(net.minecraft.world.level.storage.LevelResource.ROOT).resolve(AegisMod.MOD_ID);
        try {
            Path file = dataDir.resolve("guilds.json");
            if (Files.exists(file)) {
                Type type = new TypeToken<Map<String, Map<String, String>>>() {
                }.getType();
                Map<String, Map<String, String>> loaded = GSON.fromJson(Files.readString(file), type);
                if (loaded != null) {
                    GUILDS.putAll(loaded);
                }
            }
        } catch (Exception exception) {
            AegisMod.LOGGER.warn("Failed to load Aegis guilds: {}", exception.toString());
        }
    }

    public static void save() {
        if (dataDir == null) {
            return;
        }
        try {
            Files.createDirectories(dataDir);
            Files.writeString(dataDir.resolve("guilds.json"), GSON.toJson(GUILDS));
        } catch (Exception exception) {
            AegisMod.LOGGER.warn("Failed to save Aegis guilds: {}", exception.toString());
        }
    }
}
