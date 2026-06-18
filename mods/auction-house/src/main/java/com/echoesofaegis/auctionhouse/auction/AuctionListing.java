package com.echoesofaegis.auctionhouse.auction;

import java.util.Optional;
import java.util.UUID;

public record AuctionListing(
        long id,
        UUID sellerUuid,
        String sellerName,
        String itemData,
        long createdAt,
        long expiresAt,
        long buyoutPrice,
        long minBid,
        long highestBid,
        UUID highestBidderUuid,
        String highestBidderName,
        AuctionStatus status
) {
    public boolean hasBuyout() {
        return buyoutPrice > 0;
    }

    public boolean hasBid() {
        return highestBidderUuid != null && highestBid > 0;
    }

    public long nextBidMinimum() {
        return hasBid() ? highestBid + 1 : minBid;
    }

    public Optional<UUID> highestBidder() {
        return Optional.ofNullable(highestBidderUuid);
    }
}
