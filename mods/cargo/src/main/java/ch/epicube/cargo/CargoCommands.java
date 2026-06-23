package ch.epicube.cargo;

import com.mojang.brigadier.context.CommandContext;
import net.fabricmc.fabric.api.command.v2.CommandRegistrationCallback;
import net.minecraft.commands.CommandSourceStack;
import net.minecraft.core.BlockPos;
import net.minecraft.network.chat.Component;
import net.minecraft.server.MinecraftServer;
import net.minecraft.server.level.ServerPlayer;

import static net.minecraft.commands.Commands.literal;

/** /cargo (or /cargo link) → clickable binding link · /cargo claim · /cargo status */
public final class CargoCommands {
    private CargoCommands() {
    }

    public static void register() {
        CommandRegistrationCallback.EVENT.register((dispatcher, registry, environment) ->
                dispatcher.register(literal("cargo")
                        .executes(CargoCommands::link)
                        .then(literal("link").executes(CargoCommands::link))
                        .then(literal("claim").executes(CargoCommands::claim))
                        .then(literal("send").executes(CargoCommands::send))
                        .then(literal("status").executes(CargoCommands::status))));
    }

    /** Send the player the clickable link to bind their account on the website (no code typing). */
    private static int link(CommandContext<CommandSourceStack> context) {
        ServerPlayer player = context.getSource().getPlayer();
        if (player == null) {
            return 0;
        }
        CargoDelivery.sendLinkPrompt(player);
        return 1;
    }

    /** Receive via the nearest Depot around the player (the gold tax + fuel rules are enforced there). */
    private static int claim(CommandContext<CommandSourceStack> context) {
        ServerPlayer player = context.getSource().getPlayer();
        if (player == null) {
            return 0;
        }
        BlockPos origin = player.blockPosition();
        for (BlockPos pos : BlockPos.betweenClosed(origin.offset(-6, -4, -6), origin.offset(6, 4, 6))) {
            if (player.level().getBlockState(pos).is(CargoBlocks.DEPOT)) {
                CargoDelivery.claimAtDepot(player, pos.immutable());
                return 1;
            }
        }
        player.sendSystemMessage(Lang.tr(player, "cargo.approach"), false);
        return 1;
    }

    /** Upward freight: send the contents of the nearest Depot's chests up to the web Sac (Orbita). */
    private static int send(CommandContext<CommandSourceStack> context) {
        ServerPlayer player = context.getSource().getPlayer();
        if (player == null) {
            return 0;
        }
        BlockPos origin = player.blockPosition();
        for (BlockPos pos : BlockPos.betweenClosed(origin.offset(-6, -4, -6), origin.offset(6, 4, 6))) {
            if (player.level().getBlockState(pos).is(CargoBlocks.DEPOT)) {
                CargoDelivery.sendToOrbita(player, pos.immutable());
                return 1;
            }
        }
        player.sendSystemMessage(Lang.tr(player, "cargo.approach"), false);
        return 1;
    }

    private static int status(CommandContext<CommandSourceStack> context) {
        ServerPlayer player = context.getSource().getPlayer();
        if (player == null) {
            return 0;
        }
        MinecraftServer server = player.level().getServer();
        CargoClient.pending(player.getUUID().toString()).thenAccept(result -> server.execute(() -> {
            if (!result.ok()) {
                if ("not_linked".equals(result.error())) {
                    CargoDelivery.sendLinkPrompt(player);
                } else {
                    player.sendSystemMessage(Lang.tr(player, "cargo.status.error", result.error()), false);
                }
                return;
            }
            if (result.items().isEmpty()) {
                player.sendSystemMessage(Lang.tr(player, "cargo.status.none", result.username()), false);
                return;
            }
            player.sendSystemMessage(Lang.tr(player, "cargo.status.header", result.username()), false);
            for (CargoClient.Item item : result.items()) {
                player.sendSystemMessage(Lang.tr(player, "cargo.status.item", item.good(), item.qty()), false);
            }
        }));
        return 1;
    }
}
