package ch.epicube.aegis.mixin;

import ch.epicube.aegis.AegisAuth;
import com.llamalad7.mixinextras.injector.ModifyReturnValue;
import net.minecraft.core.BlockPos;
import net.minecraft.server.level.ServerLevel;
import net.minecraft.world.level.ServerExplosion;
import org.spongepowered.asm.mixin.Mixin;
import org.spongepowered.asm.mixin.injection.At;

import java.util.ArrayList;
import java.util.List;

/** Removes blocks inside active protection zones from the list an explosion is allowed to destroy. */
@Mixin(ServerExplosion.class)
public class ExplosionMixin {
    @ModifyReturnValue(method = "calculateExplodedPositions", at = @At("RETURN"))
    private List<BlockPos> aegis$shieldProtectedBlocks(List<BlockPos> positions) {
        ServerLevel level = ((ServerExplosion) (Object) this).level();
        List<BlockPos> filtered = new ArrayList<>(positions.size());
        for (BlockPos pos : positions) {
            if (!AegisAuth.zoneProtectsBlocks(level, pos)) {
                filtered.add(pos);
            }
        }
        return filtered;
    }
}
