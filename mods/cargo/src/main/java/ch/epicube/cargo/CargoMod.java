package ch.epicube.cargo;

import net.fabricmc.api.ModInitializer;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

public final class CargoMod implements ModInitializer {
    public static final String MOD_ID = "cargo";
    public static final Logger LOGGER = LoggerFactory.getLogger(MOD_ID);

    @Override
    public void onInitialize() {
        LOGGER.info("Cargo (Mine Tycoon bridge) loading...");
        CargoConfig.load();
        CargoBlocks.register();
        CargoCommands.register();
        LOGGER.info("Cargo ready. API base: {}", CargoConfig.get().apiBase);
    }
}
