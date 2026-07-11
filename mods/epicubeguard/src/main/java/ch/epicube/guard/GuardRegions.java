package ch.epicube.guard;

import com.google.gson.Gson;
import com.google.gson.GsonBuilder;
import net.fabricmc.loader.api.FabricLoader;
import net.minecraft.core.BlockPos;
import net.minecraft.world.level.Level;

import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;

/**
 * Loads/holds the protected regions from config/epicubeguard.json. A region is an axis-aligned box
 * in a dimension; anything inside it is a 100% peace zone enforced by {@link GuardMod}.
 */
public final class GuardRegions {

    public static final class Region {
        public String name = "region";
        public String dim = "minecraft:overworld";
        public int x1, y1, z1, x2, y2, z2;

        boolean contains(String d, int x, int y, int z) {
            return dim.equals(d)
                    && x >= Math.min(x1, x2) && x <= Math.max(x1, x2)
                    && y >= Math.min(y1, y2) && y <= Math.max(y1, y2)
                    && z >= Math.min(z1, z2) && z <= Math.max(z1, z2);
        }
    }

    public static final class Respawn {
        public String dim = "minecraft:overworld";
        public double x, y, z;
        public float yaw, pitch;
    }

    public boolean cemeteryRespawn = true;
    public Respawn respawn = new Respawn();      // destination de /cimetiere + respawn a la mort
    public Respawn spawnPoint = new Respawn();   // destination de /spawn
    public List<Region> regions = new ArrayList<>();

    private static GuardRegions instance;
    private static final Gson GSON = new GsonBuilder().setPrettyPrinting().create();

    public static GuardRegions get() {
        return instance;
    }

    public static void load() {
        Path file = FabricLoader.getInstance().getConfigDir().resolve("epicubeguard.json");
        GuardRegions cfg = null;
        try {
            if (Files.exists(file)) {
                cfg = GSON.fromJson(Files.readString(file), GuardRegions.class);
            } else {
                cfg = defaults();
                Files.createDirectories(file.getParent());
                Files.writeString(file, GSON.toJson(cfg));
            }
        } catch (Exception ignored) {
        }
        instance = (cfg != null && cfg.regions != null) ? cfg : defaults();
    }

    private static GuardRegions defaults() {
        GuardRegions g = new GuardRegions();
        Region spawn = new Region();
        spawn.name = "spawn";
        spawn.dim = "minecraft:overworld";
        spawn.x1 = -792; spawn.y1 = 50; spawn.z1 = -1134;
        spawn.x2 = -680; spawn.y2 = 140; spawn.z2 = -1022;
        Region cem = new Region();
        cem.name = "cimetiere";
        cem.dim = "minecraft:overworld";
        cem.x1 = -972; cem.y1 = 50; cem.z1 = -1110;
        cem.x2 = -908; cem.y2 = 120; cem.z2 = -1046;
        g.regions.add(spawn);
        g.regions.add(cem);
        g.respawn.dim = "minecraft:overworld";
        g.respawn.x = -940.5; g.respawn.y = 73; g.respawn.z = -1070.5;
        g.respawn.yaw = 0; g.respawn.pitch = 0;
        g.spawnPoint.dim = "minecraft:overworld";
        g.spawnPoint.x = -736.5; g.spawnPoint.y = 73; g.spawnPoint.z = -1067.5;
        g.spawnPoint.yaw = 180; g.spawnPoint.pitch = 0;
        return g;
    }

    public static String dimId(Level level) {
        return level.dimension().identifier().toString();
    }

    public boolean in(String dim, int x, int y, int z) {
        for (Region r : regions) {
            if (r.contains(dim, x, y, z)) {
                return true;
            }
        }
        return false;
    }

    /** True if pos lies in any protected region of pos's level. */
    public static boolean protects(Level level, BlockPos pos) {
        GuardRegions g = instance;
        return g != null && g.in(dimId(level), pos.getX(), pos.getY(), pos.getZ());
    }
}
