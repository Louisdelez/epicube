package ch.epicube.guard.mixin;

import ch.epicube.guard.GuardRegions;
import net.minecraft.core.BlockPos;
import net.minecraft.util.RandomSource;
import net.minecraft.world.level.Level;
import net.minecraft.world.level.block.FireBlock;
import org.spongepowered.asm.mixin.Mixin;
import org.spongepowered.asm.mixin.injection.At;
import org.spongepowered.asm.mixin.injection.Inject;
import org.spongepowered.asm.mixin.injection.callback.CallbackInfo;

/** Stops fire from spreading onto / burning blocks inside a protected region. */
@Mixin(FireBlock.class)
public class GuardFireMixin {
    @Inject(method = "checkBurnOut", at = @At("HEAD"), cancellable = true)
    private void guard$noBurnInProtectedZone(Level level, BlockPos pos, int chance, RandomSource random, int age, CallbackInfo ci) {
        if (GuardRegions.protects(level, pos)) {
            ci.cancel();
        }
    }
}
