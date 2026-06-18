package com.echoesofaegis.auctionhouse.auction;

import java.util.UUID;

public record ClaimRecord(long id, UUID ownerUuid, String ownerName, String itemData, String reason, long createdAt) {
}
