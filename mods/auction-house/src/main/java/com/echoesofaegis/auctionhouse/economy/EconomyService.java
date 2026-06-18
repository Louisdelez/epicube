package com.echoesofaegis.auctionhouse.economy;

import java.util.UUID;
import java.util.concurrent.CompletableFuture;
import java.util.List;

public interface EconomyService {
    CompletableFuture<Long> balance(UUID playerUuid, String playerName);

    CompletableFuture<Boolean> withdraw(UUID playerUuid, String playerName, long amount);

    CompletableFuture<Void> deposit(UUID playerUuid, String playerName, long amount);

    CompletableFuture<Boolean> transfer(UUID fromUuid, String fromName, UUID toUuid, String toName, long amount);

    CompletableFuture<Void> setBalance(UUID playerUuid, String playerName, long amount);

    CompletableFuture<List<BalanceEntry>> topBalances(int limit);

    String name();
}
