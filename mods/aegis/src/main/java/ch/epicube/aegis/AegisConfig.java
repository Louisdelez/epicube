package ch.epicube.aegis;

import com.google.gson.Gson;
import com.google.gson.GsonBuilder;
import net.fabricmc.loader.api.FabricLoader;

import java.nio.file.Files;
import java.nio.file.Path;

/**
 * Mod configuration read from config/aegis.json: the local HTTP API port and the shared key.
 * If the file does not exist it is created with port 8200 and an empty key (the admin fills it in).
 * An empty key disables the API (every request is rejected with 401).
 */
public final class AegisConfig {
    private static final Gson GSON = new GsonBuilder().setPrettyPrinting().create();

    public int httpPort = 8200;
    public String httpKey = "";

    private static AegisConfig instance;

    public static AegisConfig get() {
        return instance;
    }

    public static void load() {
        Path file = FabricLoader.getInstance().getConfigDir().resolve("aegis.json");
        AegisConfig cfg = new AegisConfig();
        try {
            if (Files.exists(file)) {
                AegisConfig loaded = GSON.fromJson(Files.readString(file), AegisConfig.class);
                if (loaded != null) {
                    cfg = loaded;
                }
            } else {
                Files.createDirectories(file.getParent());
                Files.writeString(file, GSON.toJson(cfg));
                AegisMod.LOGGER.warn("Wrote default config/aegis.json - set 'httpKey' to enable the local API.");
            }
        } catch (Exception exception) {
            AegisMod.LOGGER.warn("Failed to read config/aegis.json: {}", exception.toString());
        }
        if (cfg.httpKey == null || cfg.httpKey.isEmpty()) {
            AegisMod.LOGGER.warn("Aegis httpKey is empty - the local HTTP API will reject all requests (401).");
        }
        instance = cfg;
    }
}
