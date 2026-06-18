package ch.epicube.aegis;

import eu.pb4.polymer.core.api.block.PolymerBlock;
import net.fabricmc.fabric.api.networking.v1.context.PacketContext;
import net.minecraft.core.BlockPos;
import net.minecraft.server.level.ServerLevel;
import net.minecraft.server.level.ServerPlayer;
import net.minecraft.world.entity.LivingEntity;
import net.minecraft.world.item.ItemStack;
import net.minecraft.world.level.Level;
import net.minecraft.world.level.block.Block;
import net.minecraft.world.level.block.state.BlockBehaviour;
import net.minecraft.world.level.block.state.BlockState;

/**
 * A registered custom block shown to vanilla clients as a chosen vanilla block state. On placement
 * it registers itself (type + owner) into {@link AegisState}; removal is handled by the mod's
 * break hook and the energy tick's existence check.
 */
public class SimplePolymerBlock extends Block implements PolymerBlock {
    private final BlockState visual;
    private final AegisBlock type;

    public SimplePolymerBlock(BlockBehaviour.Properties properties, BlockState visual, AegisBlock type) {
        super(properties);
        this.visual = visual;
        this.type = type;
    }

    public AegisBlock type() {
        return type;
    }

    @Override
    public BlockState getPolymerBlockState(BlockState state, PacketContext context) {
        return visual;
    }

    @Override
    public void setPlacedBy(Level level, BlockPos pos, BlockState state, LivingEntity placer, ItemStack stack) {
        super.setPlacedBy(level, pos, state, placer, stack);
        if (level instanceof ServerLevel serverLevel) {
            String ownerUuid = "";
            String ownerName = "";
            if (placer instanceof ServerPlayer player) {
                ownerUuid = player.getUUID().toString();
                ownerName = player.getGameProfile().name();
            }
            AegisState.register(AegisState.dimId(serverLevel), pos, type, ownerUuid, ownerName);
        }
    }
}
