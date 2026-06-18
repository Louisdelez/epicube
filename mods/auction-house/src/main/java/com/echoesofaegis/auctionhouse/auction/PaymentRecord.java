package com.echoesofaegis.auctionhouse.auction;

/** A pending payout owed to a player from a completed sale, claimed via the payments menu. */
public record PaymentRecord(long id, long amount, String reason) {
}
