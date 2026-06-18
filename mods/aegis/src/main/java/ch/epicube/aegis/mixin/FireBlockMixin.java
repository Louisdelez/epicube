package ch.epicube.aegis.mixin;

import ch.epicube.aegis.AegisAuth;
import net.minecraft.core.BlockPos;
import net.minecraft.util.RandomSource;
import net.minecraft.world.level.Level;
import net.minecraft.world.level.block.FireBlock;
import org.spongepowered.asm.mixin.Mixin;
import org.spongepowered.asm.mixin.injection.At;
import org.spongepowered.asm.mixin.injection.Inject;
import org.spongepowered.asm.mixin.injection.callback.CallbackInfo;

/** Stops fire from spreading onto / burning blocks inside an active protection zone. */
@Mixin(FireBlock.class)
public class FireBlockMixin {
    @Inject(method = "checkBurnOut", at = @At("HEAD"), cancellable = true)
    private void aegis$noBurnInProtectedZone(Level level, BlockPos pos, int chance, RandomSource random, int age, CallbackInfo ci) {
        if (AegisAuth.zoneProtectsBlocks(level, pos)) {
            ci.cancel();
        }
    }
}
