package ch.epicube.aegis;

import me.lucko.fabric.api.permissions.v0.Permissions;
import net.fabricmc.fabric.api.event.player.AttackEntityCallback;
import net.fabricmc.fabric.api.event.player.PlayerBlockBreakEvents;
import net.fabricmc.fabric.api.event.player.UseBlockCallback;
import net.minecraft.core.BlockPos;
import net.minecraft.network.chat.Component;
import net.minecraft.server.level.ServerPlayer;
import net.minecraft.server.players.NameAndId;
import net.minecraft.world.InteractionResult;
import net.minecraft.world.entity.player.Player;
import net.minecraft.world.level.Level;

import java.util.UUID;

/** Authorization checks and the event-based protections (block break/place, interaction, PvP). */
public final class AegisAuth {
    private AegisAuth() {
    }

    public static boolean isAuthorized(UUID actor, String ownerUuid) {
        if (ownerUuid == null || ownerUuid.isEmpty()) {
            return true;
        }
        if (actor.toString().equals(ownerUuid)) {
            return true;
        }
        return GuildStore.isMember(ownerUuid, actor.toString());
    }

    /** Admin bypass: the "aegis.bypass" LuckPerms node (falls back to op level 2 if no node is set). */
    public static boolean isOp(ServerPlayer player) {
        return Permissions.check(player, "aegis.bypass", 2);
    }

    /** Returns true if the actor is allowed to act at pos given any covering blocks of the given kind. */
    public static boolean allowed(ServerPlayer actor, Level level, BlockPos pos, AegisBlock kind) {
        if (isOp(actor)) {
            return true;
        }
        PlacedBlock blocking = blockingZone(level, pos, kind, actor.getUUID());
        return blocking == null;
    }

    /** The covering active block of the given kind whose owner the actor is NOT authorized by, or null. */
    public static PlacedBlock blockingZone(Level level, BlockPos pos, AegisBlock kind, UUID actor) {
        String dim = AegisState.dimId(level);
        for (PlacedBlock block : AegisState.inDimension(dim)) {
            if (block.kind() == kind && block.powered && block.radius > 0 && within(block, pos)) {
                if (!isAuthorized(actor, block.ownerUuid)) {
                    return block;
                }
            }
        }
        return null;
    }

    /** True if pos is inside any active protection zone (used to shield blocks from explosions/fire). */
    public static boolean zoneProtectsBlocks(Level level, BlockPos pos) {
        String dim = AegisState.dimId(level);
        for (PlacedBlock block : AegisState.inDimension(dim)) {
            if (block.kind() == AegisBlock.PROTECTION && block.powered && block.radius > 0 && within(block, pos)) {
                return true;
            }
        }
        return false;
    }

    public static boolean within(PlacedBlock block, BlockPos pos) {
        double dx = (block.x + 0.5) - (pos.getX() + 0.5);
        double dy = (block.y + 0.5) - (pos.getY() + 0.5);
        double dz = (block.z + 0.5) - (pos.getZ() + 0.5);
        return dx * dx + dy * dy + dz * dz <= (double) block.radius * block.radius;
    }

    // --- Event registrations ------------------------------------------------

    public static void register() {
        // Break protection
        PlayerBlockBreakEvents.BEFORE.register((world, player, pos, state, blockEntity) -> {
            if (world.isClientSide() || !(player instanceof ServerPlayer sp)) {
                return true;
            }
            PlacedBlock zone = guarded(sp, world, pos);
            if (zone != null) {
                deny(sp, zone);
                return false;
            }
            return true;
        });

        // Interaction + placement protection
        UseBlockCallback.EVENT.register((player, world, hand, hit) -> {
            if (world.isClientSide() || !(player instanceof ServerPlayer sp)) {
                return InteractionResult.PASS;
            }
            BlockPos clicked = hit.getBlockPos();
            BlockPos placed = clicked.relative(hit.getDirection());
            PlacedBlock zone = guarded(sp, world, clicked);
            if (zone == null) {
                zone = guarded(sp, world, placed);
            }
            if (zone != null) {
                deny(sp, zone);
                return InteractionResult.FAIL;
            }
            return InteractionResult.PASS;
        });

        // PvP protection (victim inside a zone)
        AttackEntityCallback.EVENT.register((player, world, hand, entity, hitResult) -> {
            if (world.isClientSide() || !(player instanceof ServerPlayer sp)) {
                return InteractionResult.PASS;
            }
            if (entity instanceof Player) {
                PlacedBlock zone = guarded(sp, world, entity.blockPosition());
                if (zone != null) {
                    deny(sp, zone);
                    return InteractionResult.FAIL;
                }
            }
            return InteractionResult.PASS;
        });
    }

    private static PlacedBlock guarded(ServerPlayer player, Level world, BlockPos pos) {
        if (isOp(player)) {
            return null;
        }
        return blockingZone(world, pos, AegisBlock.PROTECTION, player.getUUID());
    }

    private static void deny(ServerPlayer player, PlacedBlock zone) {
        String owner = zone.ownerName == null || zone.ownerName.isEmpty() ? "?" : zone.ownerName;
        player.sendSystemMessage(Lang.tr(player, "aegis.protected", owner), true);
    }
}
