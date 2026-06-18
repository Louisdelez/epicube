package ch.epicube.aegis;

import eu.pb4.polymer.blocks.api.BlockModelType;
import eu.pb4.polymer.blocks.api.PolymerBlockModel;
import eu.pb4.polymer.blocks.api.PolymerBlockResourceUtils;
import eu.pb4.polymer.core.api.item.PolymerBlockItem;
import net.minecraft.core.Registry;
import net.minecraft.core.registries.BuiltInRegistries;
import net.minecraft.core.registries.Registries;
import net.minecraft.resources.Identifier;
import net.minecraft.resources.ResourceKey;
import net.minecraft.world.item.Item;
import net.minecraft.world.level.block.Block;
import net.minecraft.world.level.block.Blocks;
import net.minecraft.world.level.block.state.BlockBehaviour;
import net.minecraft.world.level.block.state.BlockState;

/** Registers the five powered claim blocks. Solar input is the vanilla daylight detector. */
public final class AegisBlocks {
    /**
     * Flip to true once the PNG textures exist in assets/aegis/textures/block/. When true the blocks
     * render with their custom models (Polymer resource pack); when false they render as vanilla
     * carrier blocks. Kept false so rebuilds do not change the live look until the art is ready.
     */
    public static final boolean USE_CUSTOM_TEXTURES = true;
    public static Block PROTECTION;
    public static Block FORCE_FIELD;
    public static Block DAMAGE;
    public static Block GENERATOR;
    public static Block BATTERY;

    private AegisBlocks() {
    }

    public static void register() {
        PROTECTION = reg("protection_block", Blocks.LAPIS_BLOCK, AegisBlock.PROTECTION);
        FORCE_FIELD = reg("force_field_block", Blocks.DIAMOND_BLOCK, AegisBlock.FORCE_FIELD);
        DAMAGE = reg("damage_block", Blocks.MAGMA_BLOCK, AegisBlock.DAMAGE);
        GENERATOR = reg("generator", Blocks.BLAST_FURNACE, AegisBlock.GENERATOR);
        BATTERY = reg("battery", Blocks.COPPER_BLOCK, AegisBlock.BATTERY);
        AegisMod.LOGGER.info("Registered Aegis claim blocks.");
    }

    private static Block reg(String name, Block visual, AegisBlock type) {
        Identifier id = Identifier.fromNamespaceAndPath(AegisMod.MOD_ID, name);
        ResourceKey<Block> blockKey = ResourceKey.create(Registries.BLOCK, id);
        BlockBehaviour.Properties properties =
                BlockBehaviour.Properties.of().strength(3.0f).requiresCorrectToolForDrops().setId(blockKey);
        Block block;
        if (USE_CUSTOM_TEXTURES) {
            BlockState textured = PolymerBlockResourceUtils.requestBlock(BlockModelType.FULL_BLOCK,
                    PolymerBlockModel.of(Identifier.fromNamespaceAndPath(AegisMod.MOD_ID, "block/" + name)));
            block = new TexturedAegisBlock(properties, textured, type);
        } else {
            block = new SimplePolymerBlock(properties, visual.defaultBlockState(), type);
        }
        Registry.register(BuiltInRegistries.BLOCK, blockKey, block);

        ResourceKey<Item> itemKey = ResourceKey.create(Registries.ITEM, id);
        Item item = new PolymerBlockItem(block, new Item.Properties().useBlockDescriptionPrefix().setId(itemKey));
        Registry.register(BuiltInRegistries.ITEM, itemKey, item);
        return block;
    }
}
