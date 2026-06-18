package ch.epicube.aegis;

import com.mojang.brigadier.builder.LiteralArgumentBuilder;
import com.mojang.brigadier.context.CommandContext;
import net.fabricmc.fabric.api.command.v2.CommandRegistrationCallback;
import net.minecraft.commands.CommandSourceStack;
import net.minecraft.commands.arguments.EntityArgument;
import net.minecraft.network.chat.Component;
import net.minecraft.server.level.ServerPlayer;

import java.util.Map;

import static net.minecraft.commands.Commands.argument;
import static net.minecraft.commands.Commands.literal;

/** Guild management and a debug read-out of nearby Aegis blocks. */
public final class AegisCommands {
    private AegisCommands() {
    }

    public static void register() {
        CommandRegistrationCallback.EVENT.register((dispatcher, registry, environment) -> {
            dispatcher.register(literal("guild")
                    .then(literal("add")
                            .then(argument("player", EntityArgument.player())
                                    .executes(AegisCommands::add)))
                    .then(literal("remove")
                            .then(argument("player", EntityArgument.player())
                                    .executes(AegisCommands::remove)))
                    .then(literal("perm")
                            .then(argument("player", EntityArgument.player())
                                    .then(permKey("break")).then(permKey("build")).then(permKey("container"))))
                    .then(literal("list").executes(AegisCommands::list)));

            dispatcher.register(literal("aegis")
                    .then(literal("info").executes(AegisCommands::info)));
        });
    }

    private static int add(CommandContext<CommandSourceStack> context) {
        try {
            ServerPlayer owner = context.getSource().getPlayerOrException();
            ServerPlayer target = EntityArgument.getPlayer(context, "player");
            if (target.getUUID().equals(owner.getUUID())) {
                owner.sendSystemMessage(Lang.tr(owner, "aegis.guild.self"));
                return 0;
            }
            GuildStore.add(owner.getUUID().toString(), target.getUUID().toString(), target.getGameProfile().name());
            owner.sendSystemMessage(Lang.tr(owner, "aegis.guild.added.owner", target.getGameProfile().name()));
            target.sendSystemMessage(Lang.tr(target, "aegis.guild.added.target", owner.getGameProfile().name()));
            return 1;
        } catch (Exception exception) {
            context.getSource().sendFailure(Component.literal(exception.getMessage()));
            return 0;
        }
    }

    private static int remove(CommandContext<CommandSourceStack> context) {
        try {
            ServerPlayer owner = context.getSource().getPlayerOrException();
            ServerPlayer target = EntityArgument.getPlayer(context, "player");
            boolean removed = GuildStore.remove(owner.getUUID().toString(), target.getUUID().toString());
            owner.sendSystemMessage(removed
                    ? Lang.tr(owner, "aegis.guild.removed", target.getGameProfile().name())
                    : Lang.tr(owner, "aegis.guild.notmember", target.getGameProfile().name()));
            return 1;
        } catch (Exception exception) {
            context.getSource().sendFailure(Component.literal(exception.getMessage()));
            return 0;
        }
    }

    /** Builds the `<break|build|container> <on|off>` tail of `/guild perm <player> ...`. */
    private static LiteralArgumentBuilder<CommandSourceStack> permKey(String key) {
        return literal(key)
                .then(literal("on").executes(ctx -> perm(ctx, key, true)))
                .then(literal("off").executes(ctx -> perm(ctx, key, false)));
    }

    private static int perm(CommandContext<CommandSourceStack> context, String key, boolean value) {
        try {
            ServerPlayer owner = context.getSource().getPlayerOrException();
            ServerPlayer target = EntityArgument.getPlayer(context, "player");
            boolean ok = GuildStore.setPerm(owner.getUUID().toString(), target.getUUID().toString(), key, value);
            if (ok) {
                owner.sendSystemMessage(Lang.tr(owner, value ? "aegis.guild.perm.on" : "aegis.guild.perm.off",
                        target.getGameProfile().name(), key));
            } else {
                owner.sendSystemMessage(Lang.tr(owner, "aegis.guild.notmember", target.getGameProfile().name()));
            }
            return ok ? 1 : 0;
        } catch (Exception exception) {
            context.getSource().sendFailure(Component.literal(exception.getMessage()));
            return 0;
        }
    }

    private static int list(CommandContext<CommandSourceStack> context) {
        ServerPlayer owner = context.getSource().getPlayer();
        if (owner == null) {
            return 0;
        }
        Map<String, Member> members = GuildStore.members(owner.getUUID().toString());
        if (members.isEmpty()) {
            owner.sendSystemMessage(Lang.tr(owner, "aegis.guild.empty"));
            return 1;
        }
        StringBuilder sb = new StringBuilder();
        for (Member m : members.values()) {
            if (sb.length() > 0) {
                sb.append(", ");
            }
            sb.append(m.name)
                    .append(" [")
                    .append(m.canBreak ? "B" : "-")
                    .append(m.canBuild ? "P" : "-")
                    .append(m.canContainer ? "C" : "-")
                    .append("]");
        }
        owner.sendSystemMessage(Lang.tr(owner, "aegis.guild.members", sb.toString()));
        return 1;
    }

    private static int info(CommandContext<CommandSourceStack> context) {
        ServerPlayer player = context.getSource().getPlayer();
        if (player == null) {
            return 0;
        }
        String dim = AegisState.dimId(player.level());
        int count = 0;
        player.sendSystemMessage(Lang.tr(player, "aegis.info.header"));
        for (PlacedBlock block : AegisState.inDimension(dim)) {
            double dx = block.x - player.getX();
            double dz = block.z - player.getZ();
            if (dx * dx + dz * dz > 32 * 32) {
                continue;
            }
            count++;
            String energy = block.kind().consumer
                    ? Lang.s(player, block.powered ? "aegis.info.radius.on" : "aegis.info.radius.off", block.radius)
                    : Lang.s(player, "aegis.info.eu", (int) block.storedEu);
            player.sendSystemMessage(Lang.tr(player, "aegis.info.line", block.type, block.x, block.y, block.z,
                    block.ownerName.isEmpty() ? "?" : block.ownerName, energy));
        }
        if (count == 0) {
            player.sendSystemMessage(Lang.tr(player, "aegis.info.none"));
        }
        return 1;
    }
}
