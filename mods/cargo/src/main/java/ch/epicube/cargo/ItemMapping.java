package ch.epicube.cargo;

import net.minecraft.core.registries.BuiltInRegistries;
import net.minecraft.resources.Identifier;
import net.minecraft.world.item.Item;
import net.minecraft.world.item.Items;

import java.util.HashMap;
import java.util.Map;

/** Maps Mine Tycoon goods ("good_id") to real Minecraft items. */
public final class ItemMapping {
    // Goods whose id differs from the Minecraft item id. Everything else maps by its own id
    // (most raw blocks, crops and mob drops are already valid minecraft: item ids).
    private static final Map<String, String> ALIASES = Map.ofEntries(
            // refined goods
            Map.entry("r_stone", "stone"),
            Map.entry("r_smooth_stone", "smooth_stone"),
            Map.entry("r_glass", "glass"),
            Map.entry("r_planks", "oak_planks"),
            Map.entry("r_flint", "flint"),
            Map.entry("r_copper", "copper_ingot"),
            Map.entry("r_iron", "iron_ingot"),
            Map.entry("r_gold", "gold_ingot"),
            Map.entry("r_redstone", "redstone"),
            Map.entry("r_lapis", "lapis_lazuli"),
            Map.entry("r_emerald", "emerald"),
            Map.entry("r_diamond", "diamond"),
            // farm goods whose id differs from the vanilla item
            Map.entry("chicken_raw", "chicken"),
            Map.entry("rabbit_raw", "rabbit"),
            Map.entry("milk", "milk_bucket"));

    // Reverse table (item path → good id), built once from ALIASES, for the "fret montant" (item → good).
    // Aliases are bijective here (no two goods share a target item), so the inverse is unambiguous.
    private static final Map<String, String> INVERSE = buildInverse();

    private static Map<String, String> buildInverse() {
        Map<String, String> inv = new HashMap<>();
        for (Map.Entry<String, String> e : ALIASES.entrySet()) {
            inv.put(e.getValue(), e.getKey()); // e.g. "iron_ingot" → "r_iron"
        }
        return inv;
    }

    private ItemMapping() {
    }

    /** Resolves a good id to a Minecraft item, or {@link Items#AIR} if unknown. */
    public static Item toItem(String good) {
        String path = ALIASES.getOrDefault(good, good);
        Identifier id = Identifier.fromNamespaceAndPath("minecraft", path);
        return BuiltInRegistries.ITEM.getValue(id);
    }

    /**
     * Reverse of {@link #toItem}: resolves a Minecraft item to a good id for upward freight, or {@code null}
     * if the item isn't mappable (non-vanilla namespace, or AIR). An aliased item resolves to its alias good
     * (e.g. iron_ingot → r_iron); any other vanilla item resolves to its own path (e.g. iron_ore → iron_ore).
     */
    public static String goodFor(Item item) {
        if (item == null || item == Items.AIR) {
            return null;
        }
        Identifier id = BuiltInRegistries.ITEM.getKey(item);
        if (id == null || !"minecraft".equals(id.getNamespace())) {
            return null;
        }
        String path = id.getPath();
        return INVERSE.getOrDefault(path, path);
    }
}
