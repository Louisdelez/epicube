package ch.epicube.aegis;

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

    private static int list(CommandContext<CommandSourceStack> context) {
        ServerPlayer owner = context.getSource().getPlayer();
        if (owner == null) {
            return 0;
        }
        Map<String, String> members = GuildStore.members(owner.getUUID().toString());
        if (members.isEmpty()) {
            owner.sendSystemMessage(Lang.tr(owner, "aegis.guild.empty"));
            return 1;
        }
        owner.sendSystemMessage(Lang.tr(owner, "aegis.guild.members", String.join(", ", members.values())));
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
