package ch.epicube.cargo;

import net.minecraft.core.BlockPos;
import net.minecraft.network.chat.ClickEvent;
import net.minecraft.network.chat.Component;
import net.minecraft.server.MinecraftServer;
import net.minecraft.server.level.ServerLevel;
import net.minecraft.server.level.ServerPlayer;
import net.minecraft.world.item.Item;
import net.minecraft.world.item.ItemStack;
import net.minecraft.world.item.Items;
import net.minecraft.world.level.block.Block;
import net.minecraft.world.level.block.state.BlockState;

import java.net.URI;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

/** Receiving logic at a Depot: gold tax (1/convoy) + must be fuelled, else a 30%-arrive / 70%-lost gamble. */
public final class CargoDelivery {
    private static final int GOLD_PER_CONVOY = 1;
    private static final double ARRIVE_CHANCE_WHEN_OFF = 0.30; // depot unlit → each convoy 30% arrives, 70% lost

    private CargoDelivery() {
    }

    /** Sends the player a clickable link to bind their account on the website (no code typing). */
    public static void sendLinkPrompt(ServerPlayer player) {
        MinecraftServer server = player.level().getServer();
        if (server == null) {
            return;
        }
        String uuid = player.getUUID().toString();
        String name = player.getGameProfile().name();
        CargoClient.linkToken(uuid, name).thenAccept(url -> server.execute(() -> {
            if (url == null) {
                player.sendSystemMessage(Lang.tr(player, "cargo.link.unavailable"), false);
                return;
            }
            Component link = Component.literal(Lang.s(player, "cargo.link.button"))
                    .withStyle(style -> style.withClickEvent(new ClickEvent.OpenUrl(URI.create(url))));
            player.sendSystemMessage(Lang.tr(player, "cargo.link.notlinked"), false);
            player.sendSystemMessage(link, false);
            player.sendSystemMessage(Lang.tr(player, "cargo.link.hint"), false);
        }));
    }

    /**
     * Upward freight (monde → Orbita): aggregate the mappable items in the depot's chests, send them up to the
     * web Sac, and only remove them in-game AFTER the web confirms the credit (200, or 409 = already credited).
     * Items that don't map to a good are left untouched. Nothing is consumed on failure.
     */
    public static void sendToOrbita(ServerPlayer player, BlockPos pos) {
        MinecraftServer server = player.level().getServer();
        if (server == null) {
            return;
        }
        ServerLevel level = (ServerLevel) player.level();
        DepotStorage.SendScan scan = DepotStorage.scanForSend(level, pos);
        if (scan.goods().isEmpty()) {
            player.sendSystemMessage(Lang.tr(player, "cargo.send.empty"), false);
            return;
        }
        List<CargoClient.Item> goods = new ArrayList<>();
        for (Map.Entry<String, Long> entry : scan.goods().entrySet()) {
            goods.add(new CargoClient.Item(entry.getKey(), entry.getValue()));
        }
        String uuid = player.getUUID().toString();
        String idemKey = uuid + ":" + System.currentTimeMillis() + ":" + scan.goods().hashCode();
        CargoClient.deposit(uuid, goods, idemKey).thenAccept(result -> server.execute(() -> {
            boolean credited = result.ok() || "replay".equals(result.error());
            if (credited) {
                long removed = DepotStorage.removeGoods(level, pos, scan.goods());
                if (scan.unmappedItems() > 0) {
                    player.sendSystemMessage(Lang.tr(player, "cargo.send.ok.partial", removed, goods.size(), scan.unmappedItems()), false);
                } else {
                    player.sendSystemMessage(Lang.tr(player, "cargo.send.ok", removed, goods.size()), false);
                }
            } else if ("not_linked".equals(result.error())) {
                sendLinkPrompt(player);
            } else {
                player.sendSystemMessage(Lang.tr(player, "cargo.send.fail", explain(player, result.error())), false);
            }
        }));
    }

    /** Placement auto-receive: never gambles (a freshly-placed depot is always unlit), just delivers if powered. */
    public static void claimOnPlace(ServerPlayer player, BlockPos pos) {
        claimAtDepot(player, pos, false);
    }

    /** Receive pending convoys. allowGamble=true (explicit right-click/command): if unlit, run the 30/70 loss. */
    public static void claimAtDepot(ServerPlayer player, BlockPos pos) {
        claimAtDepot(player, pos, true);
    }

    private static void claimAtDepot(ServerPlayer player, BlockPos pos, boolean allowGamble) {
        MinecraftServer server = player.level().getServer();
        if (server == null) {
            return;
        }
        if (!(player.level().getBlockEntity(pos) instanceof DepotBlockEntity depot)) {
            return;
        }
        BlockState state = player.level().getBlockState(pos);
        boolean lit = state.hasProperty(DepotBlock.LIT) && state.getValue(DepotBlock.LIT);
        String uuid = player.getUUID().toString();
        // Read pending first (count convoys) so we can gate on gold/fuel BEFORE the destructive claim.
        CargoClient.pending(uuid).thenAccept(pending -> server.execute(() -> {
            if (!pending.ok()) {
                if ("not_linked".equals(pending.error())) {
                    sendLinkPrompt(player);
                } else {
                    player.sendSystemMessage(Lang.tr(player, "cargo.error.generic", explain(player, pending.error())), false);
                }
                return;
            }
            int convoys = pending.count();
            if (convoys <= 0) {
                player.sendSystemMessage(Lang.tr(player, "cargo.none"), true);
                return;
            }
            ServerLevel level = (ServerLevel) player.level();
            // Refuse if the depot's chests (within radius, capped) can't hold the incoming goods. Nothing is lost.
            if (neededSlots(pending.items()) > DepotStorage.freeCapacity(level, pos)) {
                player.sendSystemMessage(Lang.tr(player, "cargo.full", DepotStorage.MAX_CHESTS / 2, DepotStorage.RADIUS), false);
                return;
            }
            if (lit) {
                receivePowered(player, level, pos, depot, uuid, convoys);
            } else if (allowGamble) {
                receiveUnpowered(player, level, pos, depot, uuid, convoys);
            } else {
                player.sendSystemMessage(Lang.tr(player, "cargo.unlit.wait", convoys), false);
            }
        }));
    }

    /** Depot fuelled: pay 1 gold per convoy from the depot's reserve, then materialise everything in chests. */
    private static void receivePowered(ServerPlayer player, ServerLevel level, BlockPos pos, DepotBlockEntity depot, String uuid, int convoys) {
        int needed = convoys * GOLD_PER_CONVOY;
        if (depot.gold() < needed) {
            player.sendSystemMessage(Lang.tr(player, "cargo.tax.need", needed, depot.gold()), false);
            return;
        }
        MinecraftServer server = player.level().getServer();
        CargoClient.claim(uuid).thenAccept(result -> server.execute(() -> {
            if (!result.ok()) {
                player.sendSystemMessage(Lang.tr(player, "cargo.error.generic", explain(player, result.error())), false);
                return;
            }
            int n = result.count();
            depot.spendGold(n * GOLD_PER_CONVOY);
            long total = depositItems(level, pos, result.items());
            player.sendSystemMessage(Lang.tr(player, "cargo.received", n, total, n * GOLD_PER_CONVOY, depot.gold()), false);
        }));
    }

    /** Depot unlit: warn, then claim and gamble each convoy (70% lost forever, 30% arrives + pays gold if possible). */
    private static void receiveUnpowered(ServerPlayer player, ServerLevel level, BlockPos pos, DepotBlockEntity depot, String uuid, int convoys) {
        player.sendSystemMessage(Lang.tr(player, "cargo.unlit.warn"), false);
        MinecraftServer server = player.level().getServer();
        CargoClient.claim(uuid).thenAccept(result -> server.execute(() -> {
            if (!result.ok()) {
                player.sendSystemMessage(Lang.tr(player, "cargo.error.generic", explain(player, result.error())), false);
                return;
            }
            int delivered = 0;
            int lost = 0;
            List<CargoClient.Item> survivors = new ArrayList<>();
            for (CargoClient.Item convoy : result.convoys()) {
                if (Math.random() < ARRIVE_CHANCE_WHEN_OFF) {
                    depot.spendGold(GOLD_PER_CONVOY); // pay the tax if the depot has gold; a lucky arrival otherwise
                    survivors.add(convoy);
                    delivered++;
                } else {
                    lost++; // already marked claimed server-side → gone for good
                }
            }
            depositItems(level, pos, survivors);
            player.sendSystemMessage(Lang.tr(player, "cargo.unlit.result", delivered, lost), false);
        }));
    }

    /** Slots needed to store these goods (used to pre-check that the depot's chests have room). */
    private static int neededSlots(List<CargoClient.Item> items) {
        int slots = 0;
        for (CargoClient.Item item : items) {
            Item mcItem = ItemMapping.toItem(item.good());
            if (mcItem == Items.AIR) {
                continue;
            }
            int max = new ItemStack(mcItem).getMaxStackSize();
            slots += (int) Math.ceil(item.qty() / (double) max);
        }
        return slots;
    }

    /** Materialises the goods as double chests around the depot. Returns the item count actually stored. */
    private static long depositItems(ServerLevel level, BlockPos pos, List<CargoClient.Item> items) {
        List<ItemStack> stacks = new ArrayList<>();
        long total = 0;
        for (CargoClient.Item item : items) {
            Item mcItem = ItemMapping.toItem(item.good());
            if (mcItem == Items.AIR) {
                CargoMod.LOGGER.warn("No Minecraft item for good '{}'", item.good());
                continue;
            }
            long remaining = item.qty();
            int max = new ItemStack(mcItem).getMaxStackSize();
            while (remaining > 0) {
                int n = (int) Math.min(max, remaining);
                stacks.add(new ItemStack(mcItem, n));
                remaining -= n;
            }
            total += item.qty();
        }
        List<ItemStack> overflow = DepotStorage.deposit(level, pos, stacks);
        for (ItemStack leftover : overflow) {        // safety net (radius walled solid): drop at the depot
            Block.popResource(level, pos, leftover);
            total -= leftover.getCount();
        }
        return total;
    }

    private static String explain(ServerPlayer player, String error) {
        if (error == null) {
            return Lang.s(player, "cargo.err.unknown");
        }
        return switch (error) {
            case "not_linked" -> Lang.s(player, "cargo.err.not_linked");
            case "forbidden" -> Lang.s(player, "cargo.err.forbidden");
            default -> error.startsWith("network")
                    ? Lang.s(player, "cargo.err.network")
                    : Lang.s(player, "cargo.err.other", error);
        };
    }
}
