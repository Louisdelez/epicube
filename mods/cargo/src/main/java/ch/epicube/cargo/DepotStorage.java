package ch.epicube.cargo;

import net.minecraft.core.BlockPos;
import net.minecraft.core.Direction;
import net.minecraft.server.level.ServerLevel;
import net.minecraft.world.Container;
import net.minecraft.world.item.ItemStack;
import net.minecraft.world.level.block.Blocks;
import net.minecraft.world.level.block.ChestBlock;
import net.minecraft.world.level.block.entity.BlockEntity;
import net.minecraft.world.level.block.state.properties.ChestType;

import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Deque;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;

/**
 * Materialises received goods as DOUBLE CHESTS placed automatically around the depot, within a fixed radius
 * and capped at a maximum number of chests. Beyond that the depot is "full" (the caller refuses the convoy).
 */
public final class DepotStorage {
    public static final int RADIUS = 6;       // chests are only placed within this box radius around the depot
    public static final int MAX_CHESTS = 24;  // max chest BLOCKS in the radius (= 12 double chests). Beyond → full.

    private DepotStorage() {
    }

    /** Item-slots the depot can accept right now: ONLY the new double chests it can still place (it never
     *  reuses existing chests). Existing chest blocks in the radius count toward the cap until broken. */
    public static int freeCapacity(ServerLevel level, BlockPos depot) {
        int budgetBlocks = Math.max(0, MAX_CHESTS - countChestBlocks(level, depot));
        int placeableDoubles = Math.min(airPairs(level, depot, budgetBlocks / 2).size(), budgetBlocks / 2);
        return placeableDoubles * 54;
    }

    /** Stores the stacks ONLY in freshly-placed double chests (never touches existing chests), within radius/cap.
     *  Returns any leftover stacks that did not fit. The player must break empty chests to free up space. */
    public static List<ItemStack> deposit(ServerLevel level, BlockPos depot, List<ItemStack> stacks) {
        Deque<ItemStack> queue = new ArrayDeque<>();
        for (ItemStack s : stacks) {
            if (!s.isEmpty()) {
                queue.add(s);
            }
        }
        int budgetBlocks = Math.max(0, MAX_CHESTS - countChestBlocks(level, depot));
        if (!queue.isEmpty() && budgetBlocks >= 2) {
            for (BlockPos[] pair : airPairs(level, depot, budgetBlocks / 2)) {
                if (queue.isEmpty()) {
                    break;
                }
                placeDoubleChest(level, pair[0], pair[1]);
                fill(level, pair[0], queue);
                fill(level, pair[1], queue);
            }
        }
        return new ArrayList<>(queue);
    }

    /** Result of scanning the depot's chests for upward freight: goods to send + count of unmapped items. */
    public record SendScan(Map<String, Long> goods, int unmappedItems) {
    }

    /** Upward freight: scans every chest in the radius and aggregates mappable items into goods. Reads only,
     *  changes nothing — the actual removal happens in {@link #removeGoods} AFTER the web confirms the credit. */
    public static SendScan scanForSend(ServerLevel level, BlockPos depot) {
        Map<String, Long> goods = new HashMap<>();
        long unmapped = 0;
        for (BlockPos p : box(depot)) {
            if (!level.getBlockState(p).is(Blocks.CHEST) || !(level.getBlockEntity(p) instanceof Container container)) {
                continue;
            }
            for (int i = 0; i < container.getContainerSize(); i++) {
                ItemStack stack = container.getItem(i);
                if (stack.isEmpty()) {
                    continue;
                }
                String good = ItemMapping.goodFor(stack.getItem());
                if (good == null) {
                    unmapped += stack.getCount();
                } else {
                    goods.merge(good, (long) stack.getCount(), Long::sum);
                }
            }
        }
        return new SendScan(goods, (int) Math.min(Integer.MAX_VALUE, unmapped));
    }

    /** Removes up to the requested quantity of each good from the depot's chests (clamped to what's present).
     *  Called only after the web has credited the Sac. Returns the total number of items actually removed. */
    public static long removeGoods(ServerLevel level, BlockPos depot, Map<String, Long> goods) {
        Map<String, Long> remaining = new HashMap<>(goods);
        long removed = 0;
        for (BlockPos p : box(depot)) {
            if (!level.getBlockState(p).is(Blocks.CHEST) || !(level.getBlockEntity(p) instanceof Container container)) {
                continue;
            }
            boolean changed = false;
            for (int i = 0; i < container.getContainerSize(); i++) {
                ItemStack stack = container.getItem(i);
                if (stack.isEmpty()) {
                    continue;
                }
                String good = ItemMapping.goodFor(stack.getItem());
                Long rem = good == null ? null : remaining.get(good);
                if (rem == null || rem <= 0) {
                    continue;
                }
                int take = (int) Math.min(stack.getCount(), rem);
                stack.shrink(take);
                if (stack.isEmpty()) {
                    container.setItem(i, ItemStack.EMPTY);
                }
                remaining.put(good, rem - take);
                removed += take;
                changed = true;
            }
            if (changed && container instanceof BlockEntity be) {
                be.setChanged();
            }
        }
        return removed;
    }

    /** Counts CHEST blocks already in the radius (they occupy the cap until the player breaks them). */
    private static int countChestBlocks(ServerLevel level, BlockPos depot) {
        int n = 0;
        for (BlockPos p : box(depot)) {
            if (level.getBlockState(p).is(Blocks.CHEST)) {
                n++;
            }
        }
        return n;
    }

    private static void fill(ServerLevel level, BlockPos pos, Deque<ItemStack> queue) {
        if (!(level.getBlockEntity(pos) instanceof Container container)) {
            return;
        }
        for (int i = 0; i < container.getContainerSize() && !queue.isEmpty(); i++) {
            if (container.getItem(i).isEmpty()) {
                container.setItem(i, queue.poll());
            }
        }
        if (container instanceof BlockEntity be) {
            be.setChanged();
        }
    }

    /** Sets two adjacent chests into a connected double chest (a = LEFT, b = RIGHT, facing perpendicular). */
    private static void placeDoubleChest(ServerLevel level, BlockPos a, BlockPos b) {
        Direction facing = (b.getX() != a.getX()) ? Direction.NORTH : Direction.EAST;
        level.setBlock(a, Blocks.CHEST.defaultBlockState()
                .setValue(ChestBlock.FACING, facing).setValue(ChestBlock.TYPE, ChestType.LEFT), 3);
        level.setBlock(b, Blocks.CHEST.defaultBlockState()
                .setValue(ChestBlock.FACING, facing).setValue(ChestBlock.TYPE, ChestType.RIGHT), 3);
    }

    /** Finds up to {@code maxPairs} non-overlapping pairs of adjacent AIR blocks (EAST or SOUTH) in the radius. */
    private static List<BlockPos[]> airPairs(ServerLevel level, BlockPos depot, int maxPairs) {
        List<BlockPos[]> pairs = new ArrayList<>();
        if (maxPairs <= 0) {
            return pairs;
        }
        Set<Long> used = new HashSet<>();
        for (BlockPos p : box(depot)) {
            if (pairs.size() >= maxPairs) {
                break;
            }
            if (used.contains(p.asLong()) || !level.getBlockState(p).isAir()) {
                continue;
            }
            for (Direction d : new Direction[]{Direction.EAST, Direction.SOUTH}) {
                BlockPos q = p.relative(d);
                if (inBox(depot, q) && !used.contains(q.asLong()) && level.getBlockState(q).isAir()) {
                    used.add(p.asLong());
                    used.add(q.asLong());
                    pairs.add(new BlockPos[]{p.immutable(), q.immutable()});
                    break;
                }
            }
        }
        return pairs;
    }

    private static Iterable<BlockPos> box(BlockPos depot) {
        return BlockPos.betweenClosed(depot.offset(-RADIUS, -RADIUS, -RADIUS), depot.offset(RADIUS, RADIUS, RADIUS));
    }

    private static boolean inBox(BlockPos depot, BlockPos p) {
        return Math.abs(p.getX() - depot.getX()) <= RADIUS
                && Math.abs(p.getY() - depot.getY()) <= RADIUS
                && Math.abs(p.getZ() - depot.getZ()) <= RADIUS;
    }
}
