package ch.epicube.revenant;

import com.mojang.brigadier.arguments.DoubleArgumentType;
import com.mojang.brigadier.context.CommandContext;
import me.lucko.fabric.api.permissions.v0.Permissions;
import net.fabricmc.fabric.api.command.v2.CommandRegistrationCallback;
import net.minecraft.commands.CommandSourceStack;
import net.minecraft.commands.arguments.EntityArgument;
import net.minecraft.network.chat.Component;
import net.minecraft.server.level.ServerPlayer;
import net.minecraft.server.players.NameAndId;

import static net.minecraft.commands.Commands.argument;
import static net.minecraft.commands.Commands.literal;

public final class RevenantCommands {
    private RevenantCommands() {
    }

    public static void register() {
        CommandRegistrationCallback.EVENT.register((dispatcher, registry, environment) -> {
            dispatcher.register(literal("revenant")
                    .then(literal("setspawn")
                            .requires(RevenantCommands::isOp)
                            .executes(RevenantCommands::setSpawnHere)
                            .then(argument("x", DoubleArgumentType.doubleArg())
                                    .then(argument("y", DoubleArgumentType.doubleArg())
                                            .then(argument("z", DoubleArgumentType.doubleArg())
                                                    .executes(RevenantCommands::setSpawnCoords)))))
                    .then(literal("spawn").executes(RevenantCommands::showSpawn))
                    .then(literal("status").executes(RevenantCommands::status))
                    .then(literal("revive")
                            .requires(RevenantCommands::isOp)
                            .then(argument("player", EntityArgument.player())
                                    .executes(RevenantCommands::revive)))
                    .then(literal("reset")
                            .requires(RevenantCommands::isOp)
                            .executes(RevenantCommands::reset)));
        });
    }

    private static int setSpawnHere(CommandContext<CommandSourceStack> context) {
        try {
            ServerPlayer player = context.getSource().getPlayerOrException();
            RevenantConfig config = RevenantMod.config();
            config.respawnX = player.getX();
            config.respawnY = player.getY();
            config.respawnZ = player.getZ();
            config.respawnYaw = player.getYRot();
            config.respawnPitch = player.getXRot();
            config.respawnDimension = player.level().dimension().identifier().toString();
            config.respawnConfigured = true;
            RevenantMod.save();
            context.getSource().sendSuccess(() -> Lang.tr(player, "revenant.spawn.sethere",
                    fmt(config.respawnX), fmt(config.respawnY), fmt(config.respawnZ), config.respawnDimension), true);
            return 1;
        } catch (Exception exception) {
            context.getSource().sendFailure(Component.literal(exception.getMessage()));
            return 0;
        }
    }

    private static int setSpawnCoords(CommandContext<CommandSourceStack> context) {
        RevenantConfig config = RevenantMod.config();
        config.respawnX = DoubleArgumentType.getDouble(context, "x");
        config.respawnY = DoubleArgumentType.getDouble(context, "y");
        config.respawnZ = DoubleArgumentType.getDouble(context, "z");
        ServerPlayer player = context.getSource().getPlayer();
        if (player != null) {
            config.respawnDimension = player.level().dimension().identifier().toString();
        }
        config.respawnConfigured = true;
        RevenantMod.save();
        context.getSource().sendSuccess(() -> Lang.tr(player, "revenant.spawn.setcoords",
                fmt(config.respawnX), fmt(config.respawnY), fmt(config.respawnZ), config.respawnDimension), true);
        return 1;
    }

    private static int showSpawn(CommandContext<CommandSourceStack> context) {
        RevenantConfig config = RevenantMod.config();
        ServerPlayer player = context.getSource().getPlayer();
        context.getSource().sendSuccess(() -> Lang.tr(player, "revenant.spawn.show",
                fmt(config.respawnX), fmt(config.respawnY), fmt(config.respawnZ), config.respawnDimension,
                config.respawnConfigured ? "" : Lang.s(player, "revenant.spawn.show.default")), false);
        return 1;
    }

    private static int status(CommandContext<CommandSourceStack> context) {
        ServerPlayer player = context.getSource().getPlayer();
        if (player == null) {
            return 0;
        }
        PlayerData data = RevenantMod.data(player.getUUID().toString());
        RevenantConfig config = RevenantMod.config();
        int hearts = (config.maxHealth - data.heartsLost * config.healthLossPerDeath) / 2;
        context.getSource().sendSuccess(() -> Lang.tr(player, "revenant.status", data.deaths, hearts,
                Lang.s(player, data.ghost ? "revenant.status.yes" : "revenant.status.no")), false);
        return 1;
    }

    private static int revive(CommandContext<CommandSourceStack> context) {
        try {
            ServerPlayer target = EntityArgument.getPlayer(context, "player");
            ServerPlayer caller = context.getSource().getPlayer();
            RevenantMod.revive(target);
            context.getSource().sendSuccess(() -> Lang.tr(caller, "revenant.revive.done", target.getGameProfile().name()), true);
            return 1;
        } catch (Exception exception) {
            context.getSource().sendFailure(Component.literal(exception.getMessage()));
            return 0;
        }
    }

    private static int reset(CommandContext<CommandSourceStack> context) {
        RevenantMod.midnightReset(context.getSource().getServer());
        ServerPlayer caller = context.getSource().getPlayer();
        context.getSource().sendSuccess(() -> Lang.tr(caller, "revenant.reset.done"), true);
        return 1;
    }

    /** Admin gate: the "revenant.admin" LuckPerms node (falls back to op level 2 if no node is set). */
    private static boolean isOp(CommandSourceStack source) {
        return Permissions.check(source, "revenant.admin", 2);
    }

    private static String fmt(double value) {
        return String.format(java.util.Locale.ROOT, "%.1f", value);
    }
}
