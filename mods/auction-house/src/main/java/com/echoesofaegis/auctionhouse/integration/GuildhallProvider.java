package com.echoesofaegis.auctionhouse.integration;

import net.minecraft.server.level.ServerPlayer;

public interface GuildhallProvider {
    GuildhallProvider EMPTY = new GuildhallProvider() {
    };

    default int guildLevel(ServerPlayer player) {
        return 0;
    }

    default void awardGuildXp(ServerPlayer player, int amount, String reason) {
    }
}
