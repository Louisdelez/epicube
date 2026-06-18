package ch.epicube.aegis;

import net.fabricmc.api.ModInitializer;
import net.fabricmc.fabric.api.event.lifecycle.v1.ServerLifecycleEvents;
import net.fabricmc.fabric.api.event.lifecycle.v1.ServerTickEvents;
import net.fabricmc.fabric.api.event.player.PlayerBlockBreakEvents;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

public final class AegisMod implements ModInitializer {
    public static final String MOD_ID = "aegis";
    public static final Logger LOGGER = LoggerFactory.getLogger(MOD_ID);

    private static int tickCounter;

    @Override
    public void onInitialize() {
        LOGGER.info("Aegis claim-and-power loading...");
        if (AegisBlocks.USE_CUSTOM_TEXTURES) {
            eu.pb4.polymer.resourcepack.api.PolymerResourcePackUtils.addModAssets(MOD_ID);
            eu.pb4.polymer.resourcepack.api.PolymerResourcePackUtils.markAsRequired();
        }
        AegisBlocks.register();

        AegisConfig.load();

        ServerLifecycleEvents.SERVER_STARTING.register(server -> {
            AegisState.init(server);
            GuildStore.init(server);
        });
        ServerLifecycleEvents.SERVER_STARTED.register(AegisHttp::start);
        ServerLifecycleEvents.SERVER_STOPPING.register(server -> {
            AegisHttp.stop();
            AegisState.save();
            GuildStore.save();
        });

        ServerTickEvents.END_SERVER_TICK.register(server -> {
            tickCounter++;
            if (tickCounter % 20 == 0) {
                EnergyEngine.tick(server);
            }
            if (tickCounter % 10 == 0) {
                ZoneEffects.tick(server, tickCounter % 20 == 0);
            }
        });

        PlayerBlockBreakEvents.AFTER.register((world, player, pos, state, blockEntity) -> {
            if (!world.isClientSide()) {
                AegisState.unregister(AegisState.dimId(world), pos);
            }
        });

        AegisInteract.register();
        AegisAuth.register();
        AegisCommands.register();
    }
}
