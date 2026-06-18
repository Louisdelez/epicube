package com.echoesofaegis.auctionhouse.economy;

import com.echoesofaegis.auctionhouse.EchoesAuctionHouseMod;
import com.echoesofaegis.auctionhouse.db.AuctionDatabase;

public final class EconomyServices {
    private EconomyServices() {
    }

    public static EconomyService create(AuctionDatabase database) {
        if (OctoEconomyHook.isPresent()) {
            EchoesAuctionHouseMod.LOGGER.info("OctoEconomyApi detected. Using the internal SQLite economy until an implementation exposes a stable server account service.");
        }
        EchoesAuctionHouseMod.LOGGER.info("Using SQLite fallback economy for auction transactions.");
        return new SqliteEconomyService(database);
    }
}
