package ch.epicube.cargo;

import eu.pb4.polymer.blocks.api.BlockModelType;
import eu.pb4.polymer.blocks.api.PolymerBlockModel;
import eu.pb4.polymer.blocks.api.PolymerBlockResourceUtils;
import eu.pb4.polymer.core.api.item.PolymerBlockItem;
import net.fabricmc.fabric.api.object.builder.v1.block.entity.FabricBlockEntityTypeBuilder;
import net.minecraft.core.Registry;
import net.minecraft.core.registries.BuiltInRegistries;
import net.minecraft.core.registries.Registries;
import net.minecraft.resources.Identifier;
import net.minecraft.resources.ResourceKey;
import net.minecraft.world.item.Item;
import net.minecraft.world.level.block.Block;
import net.minecraft.world.level.block.Blocks;
import net.minecraft.world.level.block.entity.BlockEntityType;
import net.minecraft.world.level.block.state.BlockBehaviour;
import net.minecraft.world.level.block.state.BlockState;

/** Registers the Depot block (custom textured model via Polymer) and its block entity; it glows when fuelled. */
public final class CargoBlocks {
    public static Block DEPOT;
    public static BlockEntityType<DepotBlockEntity> DEPOT_BE;

    private CargoBlocks() {
    }

    public static void register() {
        Identifier id = Identifier.fromNamespaceAndPath(CargoMod.MOD_ID, "depot");
        ResourceKey<Block> blockKey = ResourceKey.create(Registries.BLOCK, id);
        BlockBehaviour.Properties properties = BlockBehaviour.Properties.of().strength(2.5f)
                .lightLevel(state -> state.getValue(DepotBlock.LIT) ? 15 : 0) // glows only when fuelled
                .setId(blockKey);
        // Custom textured look served to vanilla clients via Polymer's auto resource pack (model
        // assets/cargo/models/block/depot.json → depot_top/side/bottom textures). Falls back to a barrel.
        BlockState visual;
        try {
            visual = PolymerBlockResourceUtils.requestBlock(BlockModelType.FULL_BLOCK,
                    PolymerBlockModel.of(Identifier.fromNamespaceAndPath(CargoMod.MOD_ID, "block/depot")));
        } catch (Throwable t) {
            visual = Blocks.BARREL.defaultBlockState();
            CargoMod.LOGGER.warn("Depot custom model unavailable, using barrel visual: {}", t.toString());
        }
        DEPOT = new DepotBlock(properties, visual);
        Registry.register(BuiltInRegistries.BLOCK, blockKey, DEPOT);

        ResourceKey<Item> itemKey = ResourceKey.create(Registries.ITEM, id);
        Item item = new PolymerBlockItem(DEPOT, new Item.Properties().useBlockDescriptionPrefix().setId(itemKey));
        Registry.register(BuiltInRegistries.ITEM, itemKey, item);

        DEPOT_BE = Registry.register(BuiltInRegistries.BLOCK_ENTITY_TYPE, id,
                FabricBlockEntityTypeBuilder.create(DepotBlockEntity::new, DEPOT).build());
        CargoMod.LOGGER.info("Registered Cargo depot block + block entity.");
    }
}
