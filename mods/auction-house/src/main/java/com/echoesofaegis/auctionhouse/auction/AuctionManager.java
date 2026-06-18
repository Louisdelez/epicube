package com.echoesofaegis.auctionhouse.auction;

import com.echoesofaegis.auctionhouse.EchoesAuctionHouseMod;
import com.echoesofaegis.auctionhouse.db.AuctionDatabase;
import com.echoesofaegis.auctionhouse.economy.EconomyService;
import com.echoesofaegis.auctionhouse.integration.GuildhallProvider;
import com.echoesofaegis.auctionhouse.util.ItemCategories;
import com.echoesofaegis.auctionhouse.util.ItemSerializer;
import net.minecraft.core.registries.BuiltInRegistries;
import net.minecraft.world.item.ItemStack;
import net.minecraft.server.MinecraftServer;
import net.minecraft.server.level.ServerPlayer;

import java.util.List;
import java.util.UUID;
import java.util.concurrent.CompletableFuture;

public final class AuctionManager {
    private final AuctionDatabase database;
    private final EconomyService economy;
    private final GuildhallProvider guildhall;

    public AuctionManager(AuctionDatabase database, EconomyService economy, GuildhallProvider guildhall) {
        this.database = database;
        this.economy = economy;
        this.guildhall = guildhall;
    }

    public CompletableFuture<AuctionResult> listItem(ServerPlayer seller, ItemStack stack, long buyoutPrice, long minBid, long hours) {
        if (stack.isEmpty()) {
            return CompletableFuture.completedFuture(AuctionResult.fail("Hold the item you want to sell in your main hand."));
        }
        if (buyoutPrice <= 0 && minBid <= 0) {
            return CompletableFuture.completedFuture(AuctionResult.fail("Set a buyout, a minimum bid, or both."));
        }
        if (buyoutPrice < 0 || minBid < 0 || hours <= 0) {
            return CompletableFuture.completedFuture(AuctionResult.fail("Auction values must be positive."));
        }
        UUID sellerUuid = seller.getUUID();
        String sellerName = seller.getGameProfile().name();
        ItemStack listedStack = stack.copy();
        String itemData = ItemSerializer.encode(listedStack, seller.level().getServer().registryAccess());
        String itemName = listedStack.getHoverName().getString();
        String itemType = BuiltInRegistries.ITEM.getKey(listedStack.getItem()).toString();
        String category = ItemCategories.of(listedStack);
        long now = System.currentTimeMillis();
        long expiresAt = now + hours * 60L * 60L * 1000L;

        return database.activeListingCount(sellerUuid).thenCompose(active -> {
            int listingLimit = listingLimit(seller);
            if (active >= listingLimit) {
                return CompletableFuture.completedFuture(AuctionResult.fail("You already have " + listingLimit + " active listings."));
            }
            CompletableFuture<AuctionResult> result = new CompletableFuture<>();
            seller.level().getServer().execute(() -> {
                ItemStack currentStack = seller.getMainHandItem();
                if (currentStack.isEmpty() || !ItemStack.matches(currentStack, listedStack)) {
                    result.complete(AuctionResult.fail("Keep the item in your main hand until it is listed."));
                    return;
                }
                long listingFee = EchoesAuctionHouseMod.config().listingFeeFor(Math.max(buyoutPrice, minBid));
                Runnable doList = () -> {
                    ItemStack confirmStack = seller.getMainHandItem();
                    if (confirmStack.isEmpty() || !ItemStack.matches(confirmStack, listedStack)) {
                        if (listingFee > 0) {
                            economy.deposit(sellerUuid, sellerName, listingFee);
                        }
                        result.complete(AuctionResult.fail("Keep the item in your main hand until it is listed."));
                        return;
                    }
                    confirmStack.setCount(0);
                    database.insertListing(sellerUuid, sellerName, itemData, itemName, itemType, category, now, expiresAt, buyoutPrice, minBid)
                            .thenApply(id -> {
                                guildhall.awardGuildXp(seller, EchoesAuctionHouseMod.config().guildXpForListing(), "auction listing");
                                return AuctionResult.ok("Listed item as auction #" + id + ".");
                            })
                            .whenComplete((auctionResult, throwable) -> {
                                if (throwable != null) {
                                    if (listingFee > 0) {
                                        economy.deposit(sellerUuid, sellerName, listingFee);
                                    }
                                    seller.level().getServer().execute(() -> seller.getInventory().placeItemBackInInventory(listedStack.copy()));
                                    result.complete(AuctionResult.fail("Could not create the listing. Your item was returned."));
                                } else {
                                    result.complete(auctionResult);
                                }
                            });
                };
                if (listingFee > 0) {
                    economy.withdraw(sellerUuid, sellerName, listingFee).thenAccept(paid -> seller.level().getServer().execute(() -> {
                        if (!paid) {
                            result.complete(AuctionResult.fail("You need " + EchoesAuctionHouseMod.config().formatMoney(listingFee) + " to cover the listing fee."));
                            return;
                        }
                        doList.run();
                    }));
                } else {
                    doList.run();
                }
            });
            return result;
        });
    }

    public CompletableFuture<List<AuctionListing>> page(int page) {
        int safePage = Math.max(0, page);
        return database.activeListings(safePage * EchoesAuctionHouseMod.PAGE_SIZE, EchoesAuctionHouseMod.PAGE_SIZE);
    }

    public CompletableFuture<List<AuctionListing>> mine(ServerPlayer seller, int page) {
        int safePage = Math.max(0, page);
        return database.listingsBySeller(seller.getUUID(), safePage * EchoesAuctionHouseMod.PAGE_SIZE, EchoesAuctionHouseMod.PAGE_SIZE);
    }

    public CompletableFuture<List<AuctionListing>> browse(int page, BrowseSort sort, String category, String search) {
        int safePage = Math.max(0, page);
        return database.browse(safePage * EchoesAuctionHouseMod.PAGE_SIZE, EchoesAuctionHouseMod.PAGE_SIZE, sort, category, search);
    }

    public CompletableFuture<List<PaymentRecord>> payments(ServerPlayer player, int page) {
        int safePage = Math.max(0, page);
        return database.payments(player.getUUID(), safePage * EchoesAuctionHouseMod.PAGE_SIZE, EchoesAuctionHouseMod.PAGE_SIZE);
    }

    public CompletableFuture<AuctionResult> claimPayment(ServerPlayer player, long paymentId) {
        return database.claimPayment(paymentId, player.getUUID()).thenCompose(amount -> {
            if (amount <= 0) {
                return CompletableFuture.completedFuture(AuctionResult.fail("That payment is no longer available."));
            }
            return economy.deposit(player.getUUID(), player.getGameProfile().name(), amount)
                    .thenApply(ignored -> AuctionResult.ok("Collected " + EchoesAuctionHouseMod.config().formatMoney(amount) + "."));
        });
    }

    private CompletableFuture<Void> payoutSeller(UUID uuid, String name, long amount, String reason) {
        if (EchoesAuctionHouseMod.config().instantPayout()) {
            return economy.deposit(uuid, name, amount);
        }
        return database.addPayment(uuid, name, amount, reason);
    }

    public CompletableFuture<AuctionResult> buyout(ServerPlayer buyer, long listingId) {
        UUID buyerUuid = buyer.getUUID();
        String buyerName = buyer.getGameProfile().name();
        return database.listing(listingId).thenCompose(optional -> {
            if (optional.isEmpty() || optional.get().status() != AuctionStatus.ACTIVE) {
                return CompletableFuture.completedFuture(AuctionResult.fail("That listing is not active."));
            }
            AuctionListing listing = optional.get();
            if (!listing.hasBuyout()) {
                return CompletableFuture.completedFuture(AuctionResult.fail("That listing has no buyout."));
            }
            if (listing.sellerUuid().equals(buyerUuid)) {
                return CompletableFuture.completedFuture(AuctionResult.fail("You cannot buy your own listing."));
            }
            return economy.withdraw(buyerUuid, buyerName, listing.buyoutPrice()).thenCompose(withdrawn -> {
                if (!withdrawn) {
                    return CompletableFuture.completedFuture(AuctionResult.fail("You do not have enough money."));
                }
                long sellerProceeds = EchoesAuctionHouseMod.config().payoutAfterTax(listing.buyoutPrice());
                CompletableFuture<Void> sellerPay = payoutSeller(listing.sellerUuid(), listing.sellerName(), sellerProceeds, "Sold auction #" + listing.id());
                CompletableFuture<Void> previousBidRefund = listing.highestBidder()
                        .map(uuid -> economy.deposit(uuid, listing.highestBidderName(), listing.highestBid()))
                        .orElseGet(() -> CompletableFuture.completedFuture(null));
                CompletableFuture<Void> claim = database.addClaim(buyerUuid, buyerName, listing.itemData(), "Bought auction #" + listing.id());
                return CompletableFuture.allOf(sellerPay, previousBidRefund, claim, database.updateStatus(listing.id(), AuctionStatus.SOLD))
                        .thenApply(ignored -> {
                            awardSaleXp(buyer, listing.buyoutPrice(), "auction purchase");
                            ServerPlayer seller = buyer.level().getServer().getPlayerList().getPlayer(listing.sellerUuid());
                            if (seller != null) {
                                awardSaleXp(seller, listing.buyoutPrice(), "auction sale");
                            }
                            return AuctionResult.ok("Bought auction #" + listing.id() + ". Use /ah claim to collect it.");
                        });
            });
        });
    }

    public CompletableFuture<AuctionResult> bid(ServerPlayer bidder, long listingId, long amount) {
        UUID bidderUuid = bidder.getUUID();
        String bidderName = bidder.getGameProfile().name();
        return database.listing(listingId).thenCompose(optional -> {
            if (optional.isEmpty() || optional.get().status() != AuctionStatus.ACTIVE) {
                return CompletableFuture.completedFuture(AuctionResult.fail("That listing is not active."));
            }
            AuctionListing listing = optional.get();
            if (listing.sellerUuid().equals(bidderUuid)) {
                return CompletableFuture.completedFuture(AuctionResult.fail("You cannot bid on your own listing."));
            }
            if (amount < listing.nextBidMinimum()) {
                return CompletableFuture.completedFuture(AuctionResult.fail("Minimum bid is " + listing.nextBidMinimum() + "."));
            }
            if (listing.hasBuyout() && amount >= listing.buyoutPrice()) {
                return buyout(bidder, listingId);
            }
            return economy.withdraw(bidderUuid, bidderName, amount).thenCompose(withdrawn -> {
                if (!withdrawn) {
                    return CompletableFuture.completedFuture(AuctionResult.fail("You do not have enough money."));
                }
                CompletableFuture<Void> previousRefund = listing.highestBidder()
                        .map(uuid -> economy.deposit(uuid, listing.highestBidderName(), listing.highestBid()))
                        .orElseGet(() -> CompletableFuture.completedFuture(null));
                return previousRefund.thenCompose(ignored -> database.updateBid(listing.id(), bidderUuid, bidderName, amount))
                        .thenCompose(ignored -> applyAntiSnipe(listing))
                        .thenApply(ignored -> AuctionResult.ok("Bid " + amount + " on auction #" + listing.id() + "."));
            });
        });
    }

    public CompletableFuture<AuctionResult> cancel(ServerPlayer player, long listingId) {
        UUID playerUuid = player.getUUID();
        return database.listing(listingId).thenCompose(optional -> {
            if (optional.isEmpty() || optional.get().status() != AuctionStatus.ACTIVE) {
                return CompletableFuture.completedFuture(AuctionResult.fail("That listing is not active."));
            }
            AuctionListing listing = optional.get();
            if (!listing.sellerUuid().equals(playerUuid)) {
                return CompletableFuture.completedFuture(AuctionResult.fail("You can only cancel your own listings."));
            }
            CompletableFuture<Void> refund = listing.highestBidder()
                    .map(uuid -> economy.deposit(uuid, listing.highestBidderName(), listing.highestBid()))
                    .orElseGet(() -> CompletableFuture.completedFuture(null));
            return CompletableFuture.allOf(
                    refund,
                    database.addClaim(playerUuid, player.getGameProfile().name(), listing.itemData(), "Cancelled auction #" + listing.id()),
                    database.updateStatus(listing.id(), AuctionStatus.CANCELLED)
            ).thenApply(ignored -> AuctionResult.ok("Cancelled auction #" + listing.id() + "."));
        });
    }

    public CompletableFuture<List<ClaimRecord>> claims(ServerPlayer player, int page) {
        int safePage = Math.max(0, page);
        return database.claims(player.getUUID(), safePage * EchoesAuctionHouseMod.PAGE_SIZE, EchoesAuctionHouseMod.PAGE_SIZE);
    }

    public CompletableFuture<Void> deleteClaim(long claimId, UUID ownerUuid) {
        return database.deleteClaim(claimId, ownerUuid);
    }

    public void expireAuctions(MinecraftServer server) {
        database.expireDue(System.currentTimeMillis()).thenAccept(expired -> {
            for (AuctionListing listing : expired) {
                if (listing.hasBid()) {
                    payoutSeller(listing.sellerUuid(), listing.sellerName(), EchoesAuctionHouseMod.config().payoutAfterTax(listing.highestBid()), "Auction #" + listing.id() + " sold");
                    database.addClaim(listing.highestBidderUuid(), listing.highestBidderName(), listing.itemData(), "Won auction #" + listing.id());
                } else {
                    database.addClaim(listing.sellerUuid(), listing.sellerName(), listing.itemData(), "Expired auction #" + listing.id());
                }
            }
            if (!expired.isEmpty()) {
                EchoesAuctionHouseMod.LOGGER.info("Expired {} auction listings.", expired.size());
            }
        });
    }

    public EconomyService economy() {
        return economy;
    }

    private CompletableFuture<Void> applyAntiSnipe(AuctionListing listing) {
        int seconds = EchoesAuctionHouseMod.config().antiSnipeSeconds();
        if (seconds <= 0) {
            return CompletableFuture.completedFuture(null);
        }
        long now = System.currentTimeMillis();
        long remaining = listing.expiresAt() - now;
        if (remaining < seconds * 1000L) {
            return database.extendExpiry(listing.id(), now + seconds * 1000L);
        }
        return CompletableFuture.completedFuture(null);
    }

    private int listingLimit(ServerPlayer seller) {
        // "auction.admin" → unlimited listings (falls back to op level 2 if no LuckPerms node is set).
        if (me.lucko.fabric.api.permissions.v0.Permissions.check(seller, "auction.admin", 2)) {
            return Integer.MAX_VALUE;
        }
        return EchoesAuctionHouseMod.MAX_ACTIVE_LISTINGS_PER_PLAYER
                + EchoesAuctionHouseMod.config().guildListingBonus(guildhall.guildLevel(seller));
    }

    private void awardSaleXp(ServerPlayer player, long value, String reason) {
        guildhall.awardGuildXp(player, EchoesAuctionHouseMod.config().guildXpForSale(value), reason);
    }
}
