package com.echoesofaegis.auctionhouse.util;

import net.minecraft.core.component.DataComponents;
import net.minecraft.core.registries.BuiltInRegistries;
import net.minecraft.world.item.BlockItem;
import net.minecraft.world.item.ItemStack;

import java.util.Set;

/**
 * Buckets an item stack into one of the auction-house browse categories, mirroring the
 * category tabs players expect in a "/ah" interface. Classification is heuristic, based on
 * the item's registry path and data components, which keeps it stable across version churn.
 */
public final class ItemCategories {
    public static final String WEAPONS = "weapons";
    public static final String ARMOR = "armor";
    public static final String TOOLS = "tools";
    public static final String BLOCKS = "blocks";
    public static final String FOOD = "food";
    public static final String POTIONS = "potions";
    public static final String REDSTONE = "redstone";
    public static final String MISC = "misc";

    /** Ordered list of selectable categories (excludes the implicit "all"). */
    public static final java.util.List<String> ORDER =
            java.util.List.of(WEAPONS, ARMOR, TOOLS, BLOCKS, FOOD, POTIONS, REDSTONE, MISC);

    private static final Set<String> TOOL_SUFFIXES = Set.of(
            "pickaxe", "axe", "shovel", "hoe", "shears", "fishing_rod", "flint_and_steel", "brush", "spyglass");
    private static final Set<String> WEAPON_SUFFIXES = Set.of(
            "sword", "bow", "crossbow", "trident", "mace", "arrow");
    private static final Set<String> ARMOR_SUFFIXES = Set.of(
            "helmet", "chestplate", "leggings", "boots", "horse_armor");
    private static final Set<String> REDSTONE_ITEMS = Set.of(
            "redstone", "redstone_torch", "redstone_lamp", "redstone_block", "repeater", "comparator",
            "observer", "piston", "sticky_piston", "dropper", "dispenser", "hopper", "lever",
            "tripwire_hook", "daylight_detector", "target", "note_block", "rail", "powered_rail",
            "detector_rail", "activator_rail", "sculk_sensor", "calibrated_sculk_sensor");

    private ItemCategories() {
    }

    public static String of(ItemStack stack) {
        String path = BuiltInRegistries.ITEM.getKey(stack.getItem()).getPath();
        if (stack.has(DataComponents.FOOD)) {
            return FOOD;
        }
        if (path.equals("potion") || path.equals("splash_potion") || path.equals("lingering_potion") || path.endsWith("_potion")) {
            return POTIONS;
        }
        if (endsWithAny(path, ARMOR_SUFFIXES) || path.equals("shield") || path.equals("elytra") || path.equals("turtle_helmet")) {
            return ARMOR;
        }
        if (endsWithAny(path, TOOL_SUFFIXES)) {
            return TOOLS;
        }
        if (endsWithAny(path, WEAPON_SUFFIXES)) {
            return WEAPONS;
        }
        if (REDSTONE_ITEMS.contains(path) || path.endsWith("_button") || path.endsWith("_pressure_plate")) {
            return REDSTONE;
        }
        if (stack.getItem() instanceof BlockItem) {
            return BLOCKS;
        }
        return MISC;
    }

    public static String label(String category) {
        return switch (category) {
            case WEAPONS -> "Weapons";
            case ARMOR -> "Armor";
            case TOOLS -> "Tools";
            case BLOCKS -> "Blocks";
            case FOOD -> "Food";
            case POTIONS -> "Potions";
            case REDSTONE -> "Redstone";
            case MISC -> "Misc";
            default -> "All";
        };
    }

    private static boolean endsWithAny(String path, Set<String> suffixes) {
        for (String suffix : suffixes) {
            if (path.endsWith(suffix)) {
                return true;
            }
        }
        return false;
    }
}
