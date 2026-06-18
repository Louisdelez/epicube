package ch.epicube.cargo;

import net.minecraft.core.BlockPos;
import net.minecraft.server.level.ServerLevel;

import java.lang.reflect.Method;

/**
 * Optional bridge to the Aegis energy grid (solar by day / batteries by night), via reflection so cargo
 * has no hard dependency on Aegis. If Aegis is absent, draw() returns 0 and the depot falls back to coal.
 */
public final class AegisBridge {
    private static Method drawMethod;
    private static boolean resolved;

    private AegisBridge() {
    }

    /** Try to draw up to {@code eu} from a nearby Aegis grid. Returns EU supplied (0 if Aegis is absent). */
    public static double draw(ServerLevel level, BlockPos pos, double eu) {
        if (!resolved) {
            resolved = true;
            try {
                Class<?> engine = Class.forName("ch.epicube.aegis.EnergyEngine");
                drawMethod = engine.getMethod("drawEnergy", ServerLevel.class, BlockPos.class, double.class);
                CargoMod.LOGGER.info("Aegis energy bridge connected.");
            } catch (Throwable t) {
                drawMethod = null;
                CargoMod.LOGGER.info("Aegis not present — depot runs on coal only.");
            }
        }
        if (drawMethod == null) {
            return 0.0;
        }
        try {
            return (double) drawMethod.invoke(null, level, pos, eu);
        } catch (Throwable t) {
            return 0.0;
        }
    }
}
