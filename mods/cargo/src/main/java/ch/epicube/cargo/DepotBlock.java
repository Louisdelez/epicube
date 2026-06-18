package ch.epicube.cargo;

import eu.pb4.polymer.core.api.block.PolymerBlock;
import net.fabricmc.fabric.api.networking.v1.context.PacketContext;
import net.minecraft.core.BlockPos;
import net.minecraft.network.chat.Component;
import net.minecraft.server.level.ServerLevel;
import net.minecraft.server.level.ServerPlayer;
import net.minecraft.world.InteractionHand;
import net.minecraft.world.InteractionResult;
import net.minecraft.world.entity.LivingEntity;
import net.minecraft.world.entity.player.Player;
import net.minecraft.world.item.ItemStack;
import net.minecraft.world.item.Items;
import net.minecraft.world.level.Level;
import net.minecraft.world.level.block.Block;
import net.minecraft.world.level.block.EntityBlock;
import net.minecraft.world.level.block.entity.BlockEntity;
import net.minecraft.world.level.block.entity.BlockEntityTicker;
import net.minecraft.world.level.block.entity.BlockEntityType;
import net.minecraft.world.level.block.state.BlockBehaviour;
import net.minecraft.world.level.block.state.BlockState;
import net.minecraft.world.level.block.state.StateDefinition;
import net.minecraft.world.level.block.state.properties.BooleanProperty;
import net.minecraft.world.phys.BlockHitResult;

/**
 * The "Depot": a barrel-looking block that receives web deliveries. It must be FUELLED (coal, or an Aegis
 * solar/battery grid nearby) to glow and to receive convoys safely, and you pre-load it with gold ingots
 * (1 gold = the tax per convoy). Placing or right-clicking it (empty hand) receives pending convoys.
 */
public class DepotBlock extends Block implements PolymerBlock, EntityBlock {
    public static final BooleanProperty LIT = BooleanProperty.create("lit");
    private final BlockState visual;

    public DepotBlock(BlockBehaviour.Properties properties, BlockState visual) {
        super(properties);
        this.visual = visual;
        registerDefaultState(getStateDefinition().any().setValue(LIT, false));
    }

    @Override
    protected void createBlockStateDefinition(StateDefinition.Builder<Block, BlockState> builder) {
        builder.add(LIT);
    }

    @Override
    public BlockState getPolymerBlockState(BlockState state, PacketContext context) {
        return visual;
    }

    @Override
    public BlockEntity newBlockEntity(BlockPos pos, BlockState state) {
        return new DepotBlockEntity(pos, state);
    }

    @Override
    public <T extends BlockEntity> BlockEntityTicker<T> getTicker(Level level, BlockState state, BlockEntityType<T> type) {
        if (level.isClientSide() || type != CargoBlocks.DEPOT_BE) {
            return null;
        }
        return (lvl, pos, st, be) -> DepotBlockEntity.serverTick((ServerLevel) lvl, pos, st, (DepotBlockEntity) be);
    }

    /** Auto-activate on placement: receive pending convoys (or, if unlinked, send the clickable link). */
    @Override
    public void setPlacedBy(Level level, BlockPos pos, BlockState state, LivingEntity placer, ItemStack stack) {
        super.setPlacedBy(level, pos, state, placer, stack);
        if (!level.isClientSide() && placer instanceof ServerPlayer serverPlayer) {
            CargoDelivery.claimOnPlace(serverPlayer, pos);
        }
    }

    /** Right-click with COAL/GOLD → load fuel/tax into the depot; any other item → receive convoys. */
    @Override
    protected InteractionResult useItemOn(ItemStack stack, BlockState state, Level level, BlockPos pos,
                                          Player player, InteractionHand hand, BlockHitResult hit) {
        if (level.isClientSide() || !(player instanceof ServerPlayer serverPlayer)) {
            return InteractionResult.SUCCESS;
        }
        if (!(level.getBlockEntity(pos) instanceof DepotBlockEntity depot)) {
            return InteractionResult.PASS;
        }
        int count = stack.getCount();
        if (stack.is(Items.COAL) || stack.is(Items.CHARCOAL)) {
            depot.addCoal(count);
            stack.setCount(0);
            serverPlayer.sendSystemMessage(Lang.tr(serverPlayer, "cargo.fuel.coal",
                    count, depot.fuelSeconds() / 3600, (depot.fuelSeconds() % 3600) / 60), true);
            return InteractionResult.SUCCESS;
        }
        if (stack.is(Items.COAL_BLOCK)) {
            depot.addCoal(count * 9);
            stack.setCount(0);
            serverPlayer.sendSystemMessage(Lang.tr(serverPlayer, "cargo.fuel.coalblock",
                    count * 9, depot.fuelSeconds() / 3600), true);
            return InteractionResult.SUCCESS;
        }
        if (stack.is(Items.GOLD_INGOT)) {
            depot.addGold(count);
            stack.setCount(0);
            serverPlayer.sendSystemMessage(Lang.tr(serverPlayer, "cargo.gold.added", count, depot.gold()), true);
            return InteractionResult.SUCCESS;
        }
        CargoDelivery.claimAtDepot(serverPlayer, pos);
        return InteractionResult.SUCCESS;
    }

    /** Empty hand → receive pending convoys. */
    @Override
    protected InteractionResult useWithoutItem(BlockState state, Level level, BlockPos pos, Player player, BlockHitResult hit) {
        if (level.isClientSide() || !(player instanceof ServerPlayer serverPlayer)) {
            return InteractionResult.SUCCESS;
        }
        CargoDelivery.claimAtDepot(serverPlayer, pos);
        return InteractionResult.SUCCESS;
    }
}
