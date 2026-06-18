package ch.epicube.cargo;

import net.minecraft.core.registries.BuiltInRegistries;
import net.minecraft.resources.Identifier;
import net.minecraft.world.item.Item;
import net.minecraft.world.item.Items;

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

    private ItemMapping() {
    }

    /** Resolves a good id to a Minecraft item, or {@link Items#AIR} if unknown. */
    public static Item toItem(String good) {
        String path = ALIASES.getOrDefault(good, good);
        Identifier id = Identifier.fromNamespaceAndPath("minecraft", path);
        return BuiltInRegistries.ITEM.getValue(id);
    }
}
