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
    /** Granular member action a zone authorization is checked against. */
    public enum Perm { BREAK, BUILD, CONTAINER }

    private AegisAuth() {
    }

    /** Backward-compatible overload: defaults the action to BUILD. */
    public static boolean isAuthorized(UUID actor, String ownerUuid) {
        return isAuthorized(actor, ownerUuid, Perm.BUILD);
    }

    /**
     * Owner is always authorized; a member is authorized only if the flag matching {@code action}
     * is enabled; everyone else is denied. Unowned zones (empty owner) allow everyone.
     */
    public static boolean isAuthorized(UUID actor, String ownerUuid, Perm action) {
        if (ownerUuid == null || ownerUuid.isEmpty()) {
            return true;
        }
        if (actor.toString().equals(ownerUuid)) {
            return true;
        }
        Member m = GuildStore.member(ownerUuid, actor.toString());
        if (m == null) {
            return false;
        }
        return switch (action) {
            case BREAK -> m.canBreak;
            case BUILD -> m.canBuild;
            case CONTAINER -> m.canContainer;
        };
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
        PlacedBlock blocking = blockingZone(level, pos, kind, actor.getUUID(), Perm.BUILD);
        return blocking == null;
    }

    /** The covering active block of the given kind whose owner the actor is NOT authorized by, or null. */
    public static PlacedBlock blockingZone(Level level, BlockPos pos, AegisBlock kind, UUID actor) {
        return blockingZone(level, pos, kind, actor, Perm.BUILD);
    }

    /** As above, but the authorization is evaluated against the given member action. */
    public static PlacedBlock blockingZone(Level level, BlockPos pos, AegisBlock kind, UUID actor, Perm action) {
        String dim = AegisState.dimId(level);
        for (PlacedBlock block : AegisState.inDimension(dim)) {
            if (block.kind() == kind && block.powered && block.radius > 0 && within(block, pos)) {
                if (!isAuthorized(actor, block.ownerUuid, action)) {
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
            PlacedBlock zone = guarded(sp, world, pos, Perm.BREAK);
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
            // Opening a container is a CONTAINER action; placing a block / pressing buttons is BUILD.
            Perm clickAction = isContainer(world, clicked) ? Perm.CONTAINER : Perm.BUILD;
            PlacedBlock zone = guarded(sp, world, clicked, clickAction);
            if (zone == null) {
                zone = guarded(sp, world, placed, Perm.BUILD);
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
                PlacedBlock zone = guarded(sp, world, entity.blockPosition(), Perm.BUILD);
                if (zone != null) {
                    deny(sp, zone);
                    return InteractionResult.FAIL;
                }
            }
            return InteractionResult.PASS;
        });
    }

    /** True if the block at pos exposes an inventory (chest, barrel, hopper, furnace, ...). */
    private static boolean isContainer(Level world, BlockPos pos) {
        return world.getBlockEntity(pos) instanceof net.minecraft.world.Container;
    }

    private static PlacedBlock guarded(ServerPlayer player, Level world, BlockPos pos, Perm action) {
        if (isOp(player)) {
            return null;
        }
        return blockingZone(world, pos, AegisBlock.PROTECTION, player.getUUID(), action);
    }

    private static void deny(ServerPlayer player, PlacedBlock zone) {
        String owner = zone.ownerName == null || zone.ownerName.isEmpty() ? "?" : zone.ownerName;
        player.sendSystemMessage(Lang.tr(player, "aegis.protected", owner), true);
    }
}
