package com.echoesofaegis.auctionhouse.auction;

public record AuctionResult(boolean success, String message) {
    public static AuctionResult ok(String message) {
        return new AuctionResult(true, message);
    }

    public static AuctionResult fail(String message) {
        return new AuctionResult(false, message);
    }
}
