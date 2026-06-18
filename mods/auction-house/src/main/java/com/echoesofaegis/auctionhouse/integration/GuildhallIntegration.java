package com.echoesofaegis.auctionhouse.integration;

import com.echoesofaegis.auctionhouse.EchoesAuctionHouseMod;
import net.fabricmc.loader.api.FabricLoader;
import net.minecraft.server.level.ServerPlayer;

import java.lang.reflect.Method;
import java.util.Optional;
import java.util.UUID;

public final class GuildhallIntegration {
    private GuildhallIntegration() {
    }

    public static GuildhallProvider discover() {
        if (!FabricLoader.getInstance().isModLoaded("echoesguildhall")) {
            return GuildhallProvider.EMPTY;
        }
        try {
            Class<?> modClass = Class.forName("com.echoesofaegis.guildhall.EchoesGuildhallMod");
            Class<?> serviceClass = Class.forName("com.echoesofaegis.guildhall.guild.GuildService");
            Class<?> guildClass = Class.forName("com.echoesofaegis.guildhall.guild.Guild");
            Method guildService = modClass.getMethod("guildService");
            Method guildFor = serviceClass.getMethod("guildFor", UUID.class);
            Method awardActivityXp = serviceClass.getMethod("awardActivityXp", ServerPlayer.class, int.class, String.class);
            Method level = guildClass.getMethod("level");
            EchoesAuctionHouseMod.LOGGER.info("EchoesAuctionHouse connected to EchoesGuildhall perks.");
            return new ReflectionProvider(guildService, guildFor, awardActivityXp, level);
        } catch (ReflectiveOperationException e) {
            EchoesAuctionHouseMod.LOGGER.warn("EchoesGuildhall was detected, but AuctionHouse could not connect to its API.", e);
            return GuildhallProvider.EMPTY;
        }
    }

    private record ReflectionProvider(
            Method guildService,
            Method guildFor,
            Method awardActivityXp,
            Method level
    ) implements GuildhallProvider {
        @Override
        public int guildLevel(ServerPlayer player) {
            try {
                Object service = service();
                if (service == null) {
                    return 0;
                }
                Object value = guildFor.invoke(service, player.getUUID());
                if (value instanceof Optional<?> optional && optional.isPresent()) {
                    Object levelValue = level.invoke(optional.get());
                    return levelValue instanceof Number number ? number.intValue() : 0;
                }
            } catch (ReflectiveOperationException ignored) {
            }
            return 0;
        }

        @Override
        public void awardGuildXp(ServerPlayer player, int amount, String reason) {
            if (amount <= 0) {
                return;
            }
            try {
                Object service = service();
                if (service != null) {
                    awardActivityXp.invoke(service, player, amount, reason);
                }
            } catch (ReflectiveOperationException ignored) {
            }
        }

        private Object service() throws ReflectiveOperationException {
            return guildService.invoke(null);
        }
    }
}
