package com.echoesofaegis.auctionhouse.economy;

import java.util.UUID;

public record BalanceEntry(UUID playerUuid, String playerName, long balance) {
}
