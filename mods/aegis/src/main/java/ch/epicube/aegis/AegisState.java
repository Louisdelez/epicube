package ch.epicube.aegis;

import com.google.gson.Gson;
import com.google.gson.GsonBuilder;
import com.google.gson.reflect.TypeToken;
import net.minecraft.core.BlockPos;
import net.minecraft.server.MinecraftServer;
import net.minecraft.server.level.ServerLevel;
import net.minecraft.world.level.Level;

import java.lang.reflect.Type;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.Collection;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/** Registry + persistence of all placed Aegis blocks, keyed by dimension + position. */
public final class AegisState {
    private static final Gson GSON = new GsonBuilder().setPrettyPrinting().create();
    private static final Map<String, PlacedBlock> BLOCKS = new HashMap<>();
    private static Path dataDir;

    private AegisState() {
    }

    public static String dimId(Level level) {
        return level.dimension().identifier().toString();
    }

    public static String key(String dimension, int x, int y, int z) {
        return dimension + ";" + x + ";" + y + ";" + z;
    }

    public static void register(String dimension, BlockPos pos, AegisBlock type, String ownerUuid, String ownerName) {
        PlacedBlock placed = new PlacedBlock();
        placed.dimension = dimension;
        placed.x = pos.getX();
        placed.y = pos.getY();
        placed.z = pos.getZ();
        placed.type = type.name();
        placed.ownerUuid = ownerUuid;
        placed.ownerName = ownerName;
        BLOCKS.put(key(dimension, pos.getX(), pos.getY(), pos.getZ()), placed);
        save();
    }

    public static void unregister(String dimension, BlockPos pos) {
        if (BLOCKS.remove(key(dimension, pos.getX(), pos.getY(), pos.getZ())) != null) {
            save();
        }
    }

    public static PlacedBlock get(String dimension, BlockPos pos) {
        return BLOCKS.get(key(dimension, pos.getX(), pos.getY(), pos.getZ()));
    }

    public static Collection<PlacedBlock> all() {
        return BLOCKS.values();
    }

    public static List<PlacedBlock> inDimension(String dimension) {
        List<PlacedBlock> list = new ArrayList<>();
        for (PlacedBlock block : BLOCKS.values()) {
            if (block.dimension.equals(dimension)) {
                list.add(block);
            }
        }
        return list;
    }

    // --- Persistence --------------------------------------------------------

    public static void init(MinecraftServer server) {
        dataDir = server.getWorldPath(net.minecraft.world.level.storage.LevelResource.ROOT).resolve(AegisMod.MOD_ID);
        load();
    }

    @SuppressWarnings("unchecked")
    private static void load() {
        try {
            Files.createDirectories(dataDir);
            Path file = dataDir.resolve("blocks.json");
            if (Files.exists(file)) {
                Type type = new TypeToken<List<PlacedBlock>>() {
                }.getType();
                List<PlacedBlock> loaded = GSON.fromJson(Files.readString(file), type);
                if (loaded != null) {
                    for (PlacedBlock block : loaded) {
                        BLOCKS.put(key(block.dimension, block.x, block.y, block.z), block);
                    }
                }
            }
        } catch (Exception exception) {
            AegisMod.LOGGER.warn("Failed to load Aegis blocks: {}", exception.toString());
        }
    }

    public static void save() {
        if (dataDir == null) {
            return;
        }
        try {
            Files.createDirectories(dataDir);
            Files.writeString(dataDir.resolve("blocks.json"), GSON.toJson(new ArrayList<>(BLOCKS.values())));
        } catch (Exception exception) {
            AegisMod.LOGGER.warn("Failed to save Aegis blocks: {}", exception.toString());
        }
    }
}
