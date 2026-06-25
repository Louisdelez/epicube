package ch.epicube.guard;

import com.mojang.brigadier.context.CommandContext;
import net.fabricmc.api.ModInitializer;
import net.fabricmc.fabric.api.command.v2.CommandRegistrationCallback;
import net.fabricmc.fabric.api.entity.event.v1.ServerLivingEntityEvents;
import net.fabricmc.fabric.api.entity.event.v1.ServerPlayerEvents;
import net.fabricmc.fabric.api.event.lifecycle.v1.ServerEntityEvents;
import net.fabricmc.fabric.api.event.lifecycle.v1.ServerTickEvents;
import net.fabricmc.fabric.api.event.player.AttackEntityCallback;
import net.fabricmc.fabric.api.event.player.PlayerBlockBreakEvents;
import net.fabricmc.fabric.api.event.player.UseBlockCallback;
import net.minecraft.commands.CommandSourceStack;
import net.minecraft.commands.Commands;
import net.minecraft.core.BlockPos;
import net.minecraft.core.registries.BuiltInRegistries;
import net.minecraft.network.chat.Component;
import net.minecraft.server.level.ServerPlayer;
import net.minecraft.world.InteractionResult;
import net.minecraft.world.entity.Mob;
import net.minecraft.world.entity.MobCategory;
import net.minecraft.world.entity.player.Player;
import net.minecraft.world.item.BlockItem;
import net.minecraft.world.item.BucketItem;
import net.minecraft.world.item.ItemStack;
import net.minecraft.world.level.Level;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/**
 * WorldGuard-style server-side region protection. In any configured region (spawn, cemetery):
 * no block break/place, no PvP, no damage to players, no hostile mobs, no fire/explosion damage.
 * Operators (permission level >= 2) and creative/spectator players bypass. On death, players
 * respawn at the cemetery.
 */
public final class GuardMod implements ModInitializer {
    public static final Logger LOGGER = LoggerFactory.getLogger("epicubeguard");

    @Override
    public void onInitialize() {
        GuardRegions.load();
        BungeeConnect.register();
        LOGGER.info("EpicubeGuard : {} region(s) de paix protegees par le serveur.",
                GuardRegions.get().regions.size());

        // Anti-grief : casse de bloc
        PlayerBlockBreakEvents.BEFORE.register((world, player, pos, state, be) -> {
            if (world.isClientSide() || !(player instanceof ServerPlayer sp)) {
                return true;
            }
            if (!bypass(sp) && GuardRegions.protects(world, pos)) {
                notify(sp);
                return false;
            }
            return true;
        });

        // Anti-grief : pose de bloc / seau / briquet / cadres / barques  + Porte d'Orbita
        UseBlockCallback.EVENT.register((player, world, hand, hit) -> {
            if (world.isClientSide() || !(player instanceof ServerPlayer sp)) {
                return InteractionResult.PASS;
            }
            // Porte d'Orbita : clic-droit sur le bloc-console -> proposer l'embarquement vers l'autre monde
            if (hand == net.minecraft.world.InteractionHand.MAIN_HAND) {
                GuardRegions.Gate g = GuardRegions.get().gate;
                BlockPos c = hit.getBlockPos();
                if (g != null && g.dim.equals(GuardRegions.dimId(world))
                        && c.getX() == g.x && c.getY() == g.y && c.getZ() == g.z) {
                    promptTransfer(sp, g);
                    return InteractionResult.SUCCESS;
                }
            }
            if (bypass(sp)) {
                return InteractionResult.PASS;
            }
            if (modifiesWorld(sp.getItemInHand(hand))) {
                BlockPos placed = hit.getBlockPos().relative(hit.getDirection());
                if (GuardRegions.protects(world, placed) || GuardRegions.protects(world, hit.getBlockPos())) {
                    notify(sp);
                    return InteractionResult.FAIL;
                }
            }
            return InteractionResult.PASS;
        });

        // Anti-PvP : victime dans une zone
        AttackEntityCallback.EVENT.register((player, world, hand, entity, hit) -> {
            if (world.isClientSide() || !(player instanceof ServerPlayer sp)) {
                return InteractionResult.PASS;
            }
            if (!bypass(sp) && entity instanceof Player && GuardRegions.protects(world, entity.blockPosition())) {
                notify(sp);
                return InteractionResult.FAIL;
            }
            return InteractionResult.PASS;
        });

        // Zone 100% paisible : aucun degat aux joueurs (PvP, mobs, feu, chute, noyade...)
        ServerLivingEntityEvents.ALLOW_DAMAGE.register((entity, source, amount) -> {
            if (entity instanceof ServerPlayer sp && !sp.isSpectator()
                    && GuardRegions.protects(sp.level(), sp.blockPosition())) {
                return false;
            }
            return true;
        });

        // Aucun mob hostile dans les zones : on les retire des leur apparition/chargement
        ServerEntityEvents.ENTITY_LOAD.register((entity, world) -> {
            if (entity instanceof Mob mob
                    && mob.getType().getCategory() == MobCategory.MONSTER
                    && GuardRegions.protects(world, entity.blockPosition())) {
                entity.discard();
            }
        });

        // Respawn au cimetiere a la mort
        ServerPlayerEvents.AFTER_RESPAWN.register((oldPlayer, newPlayer, alive) -> {
            if (!alive && GuardRegions.get().cemeteryRespawn) {
                GuardRegions.Respawn r = GuardRegions.get().respawn;
                newPlayer.connection.teleport(r.x, r.y, r.z, r.yaw, r.pitch);
                newPlayer.sendSystemMessage(
                        Component.literal("§7Le Champ du Repos — tu reviens parmi les pionniers."), true);
            }
        });

        // Téléportation differée (warmup 5 s) : /spawn et /cimetiere
        ServerTickEvents.END_SERVER_TICK.register(GuardTeleport::tick);
        CommandRegistrationCallback.EVENT.register((dispatcher, registry, env) -> {
            dispatcher.register(Commands.literal("spawn")
                    .executes(c -> warmTp(c, GuardRegions.get().spawnPoint, "le Spawn")));
            dispatcher.register(Commands.literal("cimetiere")
                    .executes(c -> warmTp(c, GuardRegions.get().respawn, "le Cimetiere")));
            dispatcher.register(Commands.literal("cemetery")
                    .executes(c -> warmTp(c, GuardRegions.get().respawn, "le Cimetiere")));
        });
    }

    /** Clic-droit sur la console : Orbita pousse directement le joueur vers l'autre monde (message-plugin Velocity). */
    static void promptTransfer(ServerPlayer p, GuardRegions.Gate g) {
        p.sendSystemMessage(Component.literal("§b⛢ Orbita ouvre un couloir vers §l" + g.label + "§r§b… embarquement…"), false);
        if (BungeeConnect.connect(p, g.target)) {
            return;
        }
        // Repli : lien cliquable si le canal direct est indisponible.
        Component go = Component.literal("        §b§l» EMBARQUER VERS " + g.label.toUpperCase() + " «")
                .withStyle(s -> s.withClickEvent(new net.minecraft.network.chat.ClickEvent.RunCommand("/server " + g.target)));
        p.sendSystemMessage(go, false);
        p.sendSystemMessage(Component.literal("§8(clique le message ci-dessus, ou tape §7/server " + g.target + "§8)"), false);
    }

    private static int warmTp(CommandContext<CommandSourceStack> c, GuardRegions.Respawn dest, String label) {
        ServerPlayer p = c.getSource().getPlayer();
        if (p != null) {
            GuardTeleport.request(p, dest, label);
        }
        return 1;
    }

    /**
     * Bypass: players in creative or spectator mode are not restricted. To edit a protected zone,
     * an admin switches to creative; survival players (even ops) are always protected against grief.
     */
    static boolean bypass(ServerPlayer p) {
        return p.isCreative() || p.isSpectator();
    }

    /** Items that would modify the world if used (placing a block, liquid, fire, frame, boat...). */
    static boolean modifiesWorld(ItemStack s) {
        if (s.isEmpty()) {
            return false;
        }
        if (s.getItem() instanceof BlockItem || s.getItem() instanceof BucketItem) {
            return true;
        }
        String id = BuiltInRegistries.ITEM.getKey(s.getItem()).toString();
        return id.equals("minecraft:flint_and_steel") || id.equals("minecraft:fire_charge")
                || id.equals("minecraft:armor_stand") || id.equals("minecraft:item_frame")
                || id.equals("minecraft:glow_item_frame") || id.equals("minecraft:end_crystal")
                || id.equals("minecraft:painting") || id.endsWith("_boat") || id.endsWith("_chest_boat");
    }

    static void notify(ServerPlayer p) {
        p.sendSystemMessage(Component.literal("§b⛨ Zone protegee par le serveur (spawn / cimetiere)."), true);
    }
}
