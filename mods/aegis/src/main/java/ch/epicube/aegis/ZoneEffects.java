package ch.epicube.aegis;

import net.minecraft.core.BlockPos;
import net.minecraft.network.chat.Component;
import net.minecraft.server.MinecraftServer;
import net.minecraft.server.level.ServerLevel;
import net.minecraft.server.level.ServerPlayer;

import java.util.List;

/**
 * Per-tick zone effects on unauthorized players: force fields push them outward, damage blocks
 * hurt them. Reuses the same ownership/guild authorization as the protection block.
 */
public final class ZoneEffects {
    private ZoneEffects() {
    }

    public static void tick(MinecraftServer server, boolean applyDamage) {
        for (ServerLevel level : server.getAllLevels()) {
            String dim = AegisState.dimId(level);
            List<PlacedBlock> blocks = AegisState.inDimension(dim);
            if (blocks.isEmpty()) {
                continue;
            }
            List<ServerPlayer> players = level.players();
            if (players.isEmpty()) {
                continue;
            }
            for (ServerPlayer player : players) {
                if (player.isSpectator() || player.isCreative() || AegisAuth.isOp(player)) {
                    continue;
                }
                BlockPos pos = player.blockPosition();
                for (PlacedBlock block : blocks) {
                    if (!block.powered || block.radius <= 0 || !AegisAuth.within(block, pos)) {
                        continue;
                    }
                    if (AegisAuth.isAuthorized(player.getUUID(), block.ownerUuid)) {
                        continue;
                    }
                    AegisBlock kind = block.kind();
                    if (kind == AegisBlock.FORCE_FIELD) {
                        push(player, block);
                    } else if (kind == AegisBlock.DAMAGE && applyDamage) {
                        player.hurtServer(level, level.damageSources().lava(), AegisBlock.DAMAGE_PER_HIT);
                        player.sendSystemMessage(Lang.tr(player, "aegis.zone.damage", ownerName(block)), true);
                    }
                }
            }
        }
    }

    private static void push(ServerPlayer player, PlacedBlock block) {
        double dx = player.getX() - (block.x + 0.5);
        double dz = player.getZ() - (block.z + 0.5);
        double dist = Math.sqrt(dx * dx + dz * dz);
        if (dist < 0.01) {
            dx = 1.0;
            dz = 0.0;
            dist = 1.0;
        }
        double nx = dx / dist;
        double nz = dz / dist;
        player.setDeltaMovement(nx * AegisBlock.FORCE_PUSH, 0.42, nz * AegisBlock.FORCE_PUSH);
        player.hurtMarked = true;
        player.sendSystemMessage(Lang.tr(player, "aegis.zone.forcefield", ownerName(block)), true);
    }

    private static String ownerName(PlacedBlock block) {
        return block.ownerName == null || block.ownerName.isEmpty() ? "?" : block.ownerName;
    }
}
