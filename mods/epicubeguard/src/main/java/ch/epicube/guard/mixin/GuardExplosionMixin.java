package ch.epicube.guard.mixin;

import ch.epicube.guard.GuardRegions;
import com.llamalad7.mixinextras.injector.ModifyReturnValue;
import net.minecraft.core.BlockPos;
import net.minecraft.server.level.ServerLevel;
import net.minecraft.world.level.ServerExplosion;
import org.spongepowered.asm.mixin.Mixin;
import org.spongepowered.asm.mixin.injection.At;

import java.util.ArrayList;
import java.util.List;

/** Removes blocks inside a protected region from the list an explosion is allowed to destroy. */
@Mixin(ServerExplosion.class)
public class GuardExplosionMixin {
    @ModifyReturnValue(method = "calculateExplodedPositions", at = @At("RETURN"))
    private List<BlockPos> guard$shieldProtectedBlocks(List<BlockPos> positions) {
        ServerLevel level = ((ServerExplosion) (Object) this).level();
        List<BlockPos> filtered = new ArrayList<>(positions.size());
        for (BlockPos pos : positions) {
            if (!GuardRegions.protects(level, pos)) {
                filtered.add(pos);
            }
        }
        return filtered;
    }
}
