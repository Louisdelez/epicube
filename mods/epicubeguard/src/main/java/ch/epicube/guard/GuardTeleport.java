package ch.epicube.guard;

import net.minecraft.network.chat.Component;
import net.minecraft.server.MinecraftServer;
import net.minecraft.server.level.ServerPlayer;
import net.minecraft.world.phys.Vec3;

import java.util.Iterator;
import java.util.Map;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;

/**
 * Delayed ("warmup") teleport used by /spawn and /cimetiere: the player must stand still for 5 seconds
 * with an on-screen countdown; any movement cancels it.
 */
public final class GuardTeleport {
    private static final int WARMUP_TICKS = 100;          // 5 s
    private static final double MOVE_THRESHOLD_SQR = 0.20; // ~0.45 block of tolerance

    private static final class Warmup {
        final GuardRegions.Respawn dest;
        final String label;
        final Vec3 start;
        int ticks = WARMUP_TICKS;

        Warmup(GuardRegions.Respawn dest, String label, Vec3 start) {
            this.dest = dest;
            this.label = label;
            this.start = start;
        }
    }

    private static final Map<UUID, Warmup> PENDING = new ConcurrentHashMap<>();

    private GuardTeleport() {
    }

    /** Begin a 5-second warmup teleport for the player. Replaces any pending one. */
    public static void request(ServerPlayer p, GuardRegions.Respawn dest, String label) {
        if (dest == null) {
            p.sendSystemMessage(Component.literal("§cDestination non configuree."), true);
            return;
        }
        PENDING.put(p.getUUID(), new Warmup(dest, label, p.position()));
        p.sendSystemMessage(Component.literal("§e✊ Teleportation vers §f" + label
                + "§e dans §l5§r§e s — §7ne bouge pas."), true);
    }

    /** Called every server tick: counts down, cancels on movement, teleports at zero. */
    public static void tick(MinecraftServer server) {
        if (PENDING.isEmpty()) {
            return;
        }
        Iterator<Map.Entry<UUID, Warmup>> it = PENDING.entrySet().iterator();
        while (it.hasNext()) {
            Map.Entry<UUID, Warmup> e = it.next();
            ServerPlayer p = server.getPlayerList().getPlayer(e.getKey());
            Warmup w = e.getValue();
            if (p == null) {
                it.remove();
                continue;
            }
            if (p.position().distanceToSqr(w.start) > MOVE_THRESHOLD_SQR) {
                p.sendSystemMessage(Component.literal("§c✗ Teleportation annulee — tu as bouge."), true);
                it.remove();
                continue;
            }
            w.ticks--;
            if (w.ticks <= 0) {
                p.connection.teleport(w.dest.x, w.dest.y, w.dest.z, w.dest.yaw, w.dest.pitch);
                p.sendSystemMessage(Component.literal("§a✦ Te voila a §f" + w.label + "§a."), true);
                it.remove();
                continue;
            }
            if (w.ticks % 20 == 0) {
                int s = w.ticks / 20;
                p.sendSystemMessage(Component.literal("§e✊ §l§n" + s + "§r§e… §7ne bouge pas §8(→ "
                        + w.label + ")"), true);
            }
        }
    }
}
