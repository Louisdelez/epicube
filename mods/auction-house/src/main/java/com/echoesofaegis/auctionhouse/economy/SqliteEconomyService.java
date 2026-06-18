package com.echoesofaegis.auctionhouse.economy;

import com.echoesofaegis.auctionhouse.EchoesAuctionHouseMod;
import com.echoesofaegis.auctionhouse.db.AuctionDatabase;

import java.util.List;
import java.util.UUID;
import java.util.concurrent.CompletableFuture;

public final class SqliteEconomyService implements EconomyService {
    private final AuctionDatabase database;

    public SqliteEconomyService(AuctionDatabase database) {
        this.database = database;
    }

    @Override
    public CompletableFuture<Long> balance(UUID playerUuid, String playerName) {
        return database.balance(playerUuid, playerName, EchoesAuctionHouseMod.config().startingBalance());
    }

    @Override
    public CompletableFuture<Boolean> withdraw(UUID playerUuid, String playerName, long amount) {
        return database.withdraw(playerUuid, playerName, amount, EchoesAuctionHouseMod.config().startingBalance());
    }

    @Override
    public CompletableFuture<Void> deposit(UUID playerUuid, String playerName, long amount) {
        return database.deposit(playerUuid, playerName, amount, EchoesAuctionHouseMod.config().startingBalance());
    }

    @Override
    public CompletableFuture<Boolean> transfer(UUID fromUuid, String fromName, UUID toUuid, String toName, long amount) {
        return database.transfer(fromUuid, fromName, toUuid, toName, amount, EchoesAuctionHouseMod.config().startingBalance());
    }

    @Override
    public CompletableFuture<Void> setBalance(UUID playerUuid, String playerName, long amount) {
        return database.setBalance(playerUuid, playerName, amount);
    }

    @Override
    public CompletableFuture<List<BalanceEntry>> topBalances(int limit) {
        return database.topBalances(limit);
    }

    @Override
    public String name() {
        return "SQLite";
    }
}
