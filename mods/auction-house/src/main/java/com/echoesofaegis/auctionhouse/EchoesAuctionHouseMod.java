package com.echoesofaegis.auctionhouse;

import com.echoesofaegis.auctionhouse.auction.AuctionManager;
import com.echoesofaegis.auctionhouse.command.AuctionCommands;
import com.echoesofaegis.auctionhouse.config.AuctionHouseConfig;
import com.echoesofaegis.auctionhouse.db.AuctionDatabase;
import com.echoesofaegis.auctionhouse.economy.EconomyService;
import com.echoesofaegis.auctionhouse.economy.EconomyServices;
import com.echoesofaegis.auctionhouse.gui.AuctionGui;
import com.echoesofaegis.auctionhouse.gui.ChatInput;
import com.echoesofaegis.auctionhouse.integration.GuildhallIntegration;
import com.echoesofaegis.auctionhouse.integration.GuildhallProvider;
import net.fabricmc.api.ModInitializer;
import net.fabricmc.fabric.api.event.lifecycle.v1.ServerLifecycleEvents;
import net.fabricmc.fabric.api.event.lifecycle.v1.ServerTickEvents;
import net.minecraft.server.MinecraftServer;
import net.minecraft.world.level.storage.LevelResource;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.nio.file.Path;

public final class EchoesAuctionHouseMod implements ModInitializer {
    public static final String MOD_ID = "echoesauctionhouse";
    public static final int MAX_ACTIVE_LISTINGS_PER_PLAYER = 10;
    public static final int PAGE_SIZE = 45;
    public static final long DEFAULT_LISTING_HOURS = 72L;
    public static final Logger LOGGER = LoggerFactory.getLogger(MOD_ID);

    private static AuctionDatabase database;
    private static AuctionManager auctionManager;
    private static AuctionGui auctionGui;
    private static EconomyService economyService;
    private static GuildhallProvider guildhallProvider = GuildhallProvider.EMPTY;
    private static AuctionHouseConfig config;
    private static int tickCounter;
    private static int economyRewardTickCounter;

    @Override
    public void onInitialize() {
        ServerLifecycleEvents.SERVER_STARTING.register(this::start);
        ServerLifecycleEvents.SERVER_STOPPING.register(server -> {
            if (database != null) {
                database.close();
            }
        });
        ServerTickEvents.END_SERVER_TICK.register(server -> {
            if (++tickCounter >= 20 * 60) {
                tickCounter = 0;
                auctionManager.expireAuctions(server);
            }
            if (config != null && config.playtimeRewardsEnabled()) {
                int rewardIntervalTicks = config.playtimeRewardMinutes() * 60 * 20;
                if (++economyRewardTickCounter >= rewardIntervalTicks) {
                    economyRewardTickCounter = 0;
                    rewardOnlinePlayers(server);
                }
            }
        });
        AuctionCommands.register();
        ChatInput.register();
    }

    private void start(MinecraftServer server) {
        Path dataDirectory = server.getWorldPath(LevelResource.ROOT).resolve(MOD_ID);
        config = AuctionHouseConfig.load(dataDirectory);
        database = new AuctionDatabase(dataDirectory);
        database.initialize().join();
        economyService = EconomyServices.create(database);
        guildhallProvider = config.guildhallIntegrationEnabled() ? GuildhallIntegration.discover() : GuildhallProvider.EMPTY;
        auctionManager = new AuctionManager(database, economyService, guildhallProvider);
        auctionGui = new AuctionGui(auctionManager);
        auctionManager.expireAuctions(server);
        LOGGER.info("{} ready.", config.auctionHouseName());
    }

    public static void reloadConfig(MinecraftServer server) {
        config = AuctionHouseConfig.load(server.getWorldPath(LevelResource.ROOT).resolve(MOD_ID));
        economyRewardTickCounter = 0;
        LOGGER.info("Reloaded auction house config. Display name: {}", config.auctionHouseName());
    }

    private static void rewardOnlinePlayers(MinecraftServer server) {
        long amount = config.playtimeRewardAmount();
        for (net.minecraft.server.level.ServerPlayer player : server.getPlayerList().getPlayers()) {
            economyService.deposit(player.getUUID(), player.getGameProfile().name(), amount)
                    .thenRun(() -> server.execute(() -> player.sendSystemMessage(
                            Lang.tr(player, "mod.reward.earned", config.formatMoney(amount))
                    )));
        }
    }

    public static AuctionManager auctions() {
        return auctionManager;
    }

    public static AuctionGui gui() {
        return auctionGui;
    }

    public static EconomyService economy() {
        return economyService;
    }

    public static GuildhallProvider guildhall() {
        return guildhallProvider;
    }

    public static AuctionHouseConfig config() {
        return config;
    }
}
