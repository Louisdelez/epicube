package ch.epicube.cargo;

import com.google.gson.Gson;
import com.google.gson.GsonBuilder;
import net.fabricmc.loader.api.FabricLoader;

import java.nio.file.Files;
import java.nio.file.Path;

/** Mod configuration read from config/cargo.json: the web API base URL and the shared secret. */
public final class CargoConfig {
    private static final Gson GSON = new GsonBuilder().setPrettyPrinting().create();

    public String apiBase = "http://127.0.0.1:8100";
    public String key = "";
    /** Cosmos Epicube world this server is ("genesis" or "nova"). Sent on pending/claim so a convoy is only
     *  received on its destination world. Empty = unset → the web treats convoys as claimable anywhere. */
    public String world = "";

    private static CargoConfig instance;

    public static CargoConfig get() {
        return instance;
    }

    public static void load() {
        Path file = FabricLoader.getInstance().getConfigDir().resolve("cargo.json");
        CargoConfig cfg = new CargoConfig();
        try {
            if (Files.exists(file)) {
                CargoConfig loaded = GSON.fromJson(Files.readString(file), CargoConfig.class);
                if (loaded != null) {
                    cfg = loaded;
                }
            } else {
                Files.createDirectories(file.getParent());
                Files.writeString(file, GSON.toJson(cfg));
                CargoMod.LOGGER.warn("Wrote default config/cargo.json - set the shared 'key' to match the web server.");
            }
        } catch (Exception exception) {
            CargoMod.LOGGER.warn("Failed to read config/cargo.json: {}", exception.toString());
        }
        if (cfg.key == null || cfg.key.isEmpty()) {
            CargoMod.LOGGER.warn("Cargo bridge key is empty - linking and claiming will be rejected by the web server.");
        }
        instance = cfg;
    }
}
