package ch.epicube.aegis;

import net.minecraft.core.BlockPos;
import net.minecraft.core.particles.ParticleTypes;
import net.minecraft.server.MinecraftServer;
import net.minecraft.server.level.ServerLevel;
import net.minecraft.world.level.block.Blocks;
import net.minecraft.world.level.levelgen.Heightmap;

import java.util.ArrayList;
import java.util.List;

/**
 * Per-second energy simulation: groups placed blocks into grids (flood-fill within link range),
 * pools production (solar + generators + batteries), meets consumer demand, and sets each
 * consumer's effective claim radius from the supplied fraction.
 */
public final class EnergyEngine {
    private EnergyEngine() {
    }

    public static void tick(MinecraftServer server) {
        for (ServerLevel level : server.getAllLevels()) {
            String dim = AegisState.dimId(level);
            List<PlacedBlock> blocks = AegisState.inDimension(dim);
            if (blocks.isEmpty()) {
                continue;
            }
            // Drop blocks that no longer physically exist (explosions, pistons, etc.).
            List<PlacedBlock> alive = new ArrayList<>();
            for (PlacedBlock block : blocks) {
                if (isAegisBlock(level, block)) {
                    alive.add(block);
                } else {
                    AegisState.unregister(dim, block.pos());
                }
            }
            for (List<PlacedBlock> grid : floodFill(alive)) {
                simulateGrid(level, grid);
            }
        }
    }

    /**
     * Public cross-mod API (used by the Cargo depot): try to draw up to {@code eu} of energy from any Aegis
     * energy source within {@link AegisBlock#LINK_RANGE} of {@code pos}. Pulls instantaneous SOLAR first
     * (daytime, free), then BATTERIES (night), then GENERATORS. Drains battery/generator storage. Returns the
     * EU actually supplied (so the caller knows whether it is powered). Must be called on the server thread.
     */
    public static double drawEnergy(ServerLevel level, BlockPos pos, double eu) {
        if (eu <= 0) {
            return 0.0;
        }
        String dim = AegisState.dimId(level);
        List<PlacedBlock> near = new ArrayList<>();
        List<PlacedBlock> batteries = new ArrayList<>();
        List<PlacedBlock> generators = new ArrayList<>();
        for (PlacedBlock block : AegisState.inDimension(dim)) {
            if (Math.abs(block.x - pos.getX()) <= AegisBlock.LINK_RANGE
                    && Math.abs(block.y - pos.getY()) <= AegisBlock.LINK_RANGE
                    && Math.abs(block.z - pos.getZ()) <= AegisBlock.LINK_RANGE
                    && isAegisBlock(level, block)) {
                near.add(block);
                if (block.kind() == AegisBlock.BATTERY) {
                    batteries.add(block);
                } else if (block.kind() == AegisBlock.GENERATOR) {
                    generators.add(block);
                }
            }
        }
        if (near.isEmpty()) {
            return 0.0;
        }
        double drawn = Math.min(eu, computeSolar(level, near)); // 1) solar (instantaneous, day only)
        for (PlacedBlock battery : batteries) {                 // 2) batteries (night)
            if (drawn >= eu) {
                break;
            }
            double take = Math.min(eu - drawn, battery.storedEu);
            battery.storedEu -= take;
            drawn += take;
        }
        for (PlacedBlock generator : generators) {              // 3) generators
            if (drawn >= eu) {
                break;
            }
            double take = Math.min(Math.min(eu - drawn, AegisBlock.GENERATOR_MAX_OUTPUT), generator.storedEu);
            generator.storedEu -= take;
            drawn += take;
        }
        return drawn;
    }

    private static boolean isAegisBlock(ServerLevel level, PlacedBlock block) {
        var state = level.getBlockState(block.pos());
        return state.is(AegisBlocks.PROTECTION) || state.is(AegisBlocks.FORCE_FIELD)
                || state.is(AegisBlocks.DAMAGE) || state.is(AegisBlocks.GENERATOR) || state.is(AegisBlocks.BATTERY);
    }

    private static List<List<PlacedBlock>> floodFill(List<PlacedBlock> blocks) {
        List<List<PlacedBlock>> grids = new ArrayList<>();
        boolean[] visited = new boolean[blocks.size()];
        for (int i = 0; i < blocks.size(); i++) {
            if (visited[i]) {
                continue;
            }
            List<PlacedBlock> grid = new ArrayList<>();
            List<Integer> stack = new ArrayList<>();
            stack.add(i);
            visited[i] = true;
            while (!stack.isEmpty()) {
                int current = stack.remove(stack.size() - 1);
                grid.add(blocks.get(current));
                for (int j = 0; j < blocks.size(); j++) {
                    if (!visited[j] && linked(blocks.get(current), blocks.get(j))) {
                        visited[j] = true;
                        stack.add(j);
                    }
                }
            }
            grids.add(grid);
        }
        return grids;
    }

    private static boolean linked(PlacedBlock a, PlacedBlock b) {
        return Math.abs(a.x - b.x) <= AegisBlock.LINK_RANGE
                && Math.abs(a.y - b.y) <= AegisBlock.LINK_RANGE
                && Math.abs(a.z - b.z) <= AegisBlock.LINK_RANGE;
    }

    private static void simulateGrid(ServerLevel level, List<PlacedBlock> grid) {
        List<PlacedBlock> consumers = new ArrayList<>();
        List<PlacedBlock> generators = new ArrayList<>();
        List<PlacedBlock> batteries = new ArrayList<>();
        double demand = 0.0;
        for (PlacedBlock block : grid) {
            AegisBlock kind = block.kind();
            if (kind.consumer) {
                consumers.add(block);
                demand += kind.consumption;
            } else if (kind == AegisBlock.GENERATOR) {
                generators.add(block);
            } else if (kind == AegisBlock.BATTERY) {
                batteries.add(block);
            }
        }

        double solar = computeSolar(level, grid);
        double need = demand;

        double useSolar = Math.min(need, solar);
        need -= useSolar;
        double surplusSolar = solar - useSolar;

        double totalGenMax = 0.0;
        for (PlacedBlock generator : generators) {
            totalGenMax += Math.min(AegisBlock.GENERATOR_MAX_OUTPUT, generator.storedEu);
        }
        double useGen = Math.min(need, totalGenMax);
        if (useGen > 0 && totalGenMax > 0) {
            for (PlacedBlock generator : generators) {
                double avail = Math.min(AegisBlock.GENERATOR_MAX_OUTPUT, generator.storedEu);
                double share = useGen * (avail / totalGenMax);
                generator.storedEu = Math.max(0.0, generator.storedEu - share);
            }
        }
        need -= useGen;

        double totalBattery = 0.0;
        for (PlacedBlock battery : batteries) {
            totalBattery += battery.storedEu;
        }
        double useBat = Math.min(need, totalBattery);
        if (useBat > 0) {
            drainBatteries(batteries, useBat);
        }
        need -= useBat;

        double supplied = demand - Math.max(0.0, need);
        double fraction = demand > 0 ? supplied / demand : 1.0;

        if (surplusSolar > 0) {
            chargeBatteries(batteries, surplusSolar);
        }

        for (PlacedBlock consumer : consumers) {
            if (fraction >= AegisBlock.MIN_FRACTION) {
                consumer.powered = true;
                consumer.radius = Math.max(1, (int) Math.round(AegisBlock.MAX_RADIUS * fraction));
                spawnPowerParticle(level, consumer);
            } else {
                consumer.powered = false;
                consumer.radius = 0;
            }
        }
        for (PlacedBlock generator : generators) {
            if (generator.storedEu > 0) {
                level.sendParticles(ParticleTypes.SMOKE, generator.x + 0.5, generator.y + 1.05, generator.z + 0.5,
                        2, 0.2, 0.05, 0.2, 0.01);
            }
        }
    }

    private static void drainBatteries(List<PlacedBlock> batteries, double amount) {
        for (PlacedBlock battery : batteries) {
            if (amount <= 0) {
                break;
            }
            double take = Math.min(amount, battery.storedEu);
            battery.storedEu -= take;
            amount -= take;
        }
    }

    private static void chargeBatteries(List<PlacedBlock> batteries, double amount) {
        for (PlacedBlock battery : batteries) {
            if (amount <= 0) {
                break;
            }
            double space = AegisBlock.BATTERY_CAPACITY - battery.storedEu;
            double add = Math.min(amount, space);
            battery.storedEu += add;
            amount -= add;
        }
    }

    private static double computeSolar(ServerLevel level, List<PlacedBlock> grid) {
        boolean day = (level.getOverworldClockTime() % 24000L) < 12000L;
        if (!day) {
            return 0.0;
        }
        int minX = Integer.MAX_VALUE, minY = Integer.MAX_VALUE, minZ = Integer.MAX_VALUE;
        int maxX = Integer.MIN_VALUE, maxY = Integer.MIN_VALUE, maxZ = Integer.MIN_VALUE;
        for (PlacedBlock block : grid) {
            minX = Math.min(minX, block.x);
            minY = Math.min(minY, block.y);
            minZ = Math.min(minZ, block.z);
            maxX = Math.max(maxX, block.x);
            maxY = Math.max(maxY, block.y);
            maxZ = Math.max(maxZ, block.z);
        }
        int r = AegisBlock.LINK_RANGE;
        minX -= r; minY -= r; minZ -= r;
        maxX += r; maxY += r; maxZ += r;
        long volume = (long) (maxX - minX + 1) * (maxY - minY + 1) * (maxZ - minZ + 1);
        if (volume > AegisBlock.SOLAR_SCAN_CAP) {
            return 0.0;
        }
        double solar = 0.0;
        BlockPos.MutableBlockPos cursor = new BlockPos.MutableBlockPos();
        for (int x = minX; x <= maxX; x++) {
            for (int z = minZ; z <= maxZ; z++) {
                int surface = level.getHeight(Heightmap.Types.MOTION_BLOCKING, x, z);
                for (int y = minY; y <= maxY; y++) {
                    cursor.set(x, y, z);
                    if (level.getBlockState(cursor).is(Blocks.DAYLIGHT_DETECTOR) && y + 1 >= surface) {
                        solar += level.isRainingAt(cursor) ? AegisBlock.SOLAR_WEATHER : AegisBlock.SOLAR_DAY;
                    }
                }
            }
        }
        return solar;
    }

    private static void spawnPowerParticle(ServerLevel level, PlacedBlock block) {
        level.sendParticles(ParticleTypes.ENCHANT, block.x + 0.5, block.y + 1.1, block.z + 0.5,
                3, 0.3, 0.3, 0.3, 0.01);
    }
}
