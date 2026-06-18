package com.echoesofaegis.auctionhouse.command;

import com.echoesofaegis.auctionhouse.EchoesAuctionHouseMod;
import com.echoesofaegis.auctionhouse.Lang;
import com.echoesofaegis.auctionhouse.auction.AuctionResult;
import com.echoesofaegis.auctionhouse.economy.BalanceEntry;
import com.mojang.brigadier.arguments.IntegerArgumentType;
import com.mojang.brigadier.arguments.LongArgumentType;
import com.mojang.brigadier.context.CommandContext;
import me.lucko.fabric.api.permissions.v0.Permissions;
import net.fabricmc.fabric.api.command.v2.CommandRegistrationCallback;
import net.minecraft.commands.CommandSourceStack;
import net.minecraft.commands.arguments.EntityArgument;
import net.minecraft.network.chat.Component;
import net.minecraft.server.level.ServerPlayer;
import net.minecraft.server.players.NameAndId;
import net.minecraft.world.item.ItemStack;

import static net.minecraft.commands.Commands.argument;
import static net.minecraft.commands.Commands.literal;

public final class AuctionCommands {
    private AuctionCommands() {
    }

    public static void register() {
        CommandRegistrationCallback.EVENT.register((dispatcher, registryAccess, environment) -> {
            dispatcher.register(literal("ah")
                    .executes(AuctionCommands::open)
                    .then(literal("page")
                            .then(argument("page", IntegerArgumentType.integer(1))
                                    .executes(AuctionCommands::openPage)))
                    .then(literal("sell")
                            .then(argument("buyout", LongArgumentType.longArg(0))
                                    .executes(context -> sell(context, 0, EchoesAuctionHouseMod.DEFAULT_LISTING_HOURS))
                                    .then(argument("minBid", LongArgumentType.longArg(0))
                                            .executes(context -> sell(context, LongArgumentType.getLong(context, "minBid"), EchoesAuctionHouseMod.DEFAULT_LISTING_HOURS))
                                            .then(argument("hours", LongArgumentType.longArg(1))
                                                    .executes(context -> sell(context, LongArgumentType.getLong(context, "minBid"), LongArgumentType.getLong(context, "hours")))))))
                    .then(literal("bid")
                            .then(argument("listingId", LongArgumentType.longArg(1))
                                    .then(argument("amount", LongArgumentType.longArg(1))
                                            .executes(AuctionCommands::bid))))
                    .then(literal("buy")
                            .then(argument("listingId", LongArgumentType.longArg(1))
                                    .executes(AuctionCommands::buy)))
                    .then(literal("claim").executes(AuctionCommands::claim))
                    .then(literal("active").executes(AuctionCommands::mine))
                    .then(literal("listings").executes(AuctionCommands::mine))
                    .then(literal("payments").executes(AuctionCommands::payments))
                    .then(literal("help").executes(AuctionCommands::help))
                    .then(literal("cancel")
                            .then(argument("listingId", LongArgumentType.longArg(1))
                                    .executes(AuctionCommands::cancel)))
                    .then(literal("balance").executes(AuctionCommands::balance))
                    .then(literal("admin")
                            .requires(AuctionCommands::isOperator)
                            .then(literal("expire").executes(AuctionCommands::expire))
                            .then(literal("reload").executes(AuctionCommands::reload))
                            .then(literal("balance")
                                    .then(literal("add")
                                            .then(argument("player", EntityArgument.player())
                                                    .then(argument("amount", LongArgumentType.longArg(1))
                                                            .executes(AuctionCommands::addBalance)))))));
            dispatcher.register(literal("money")
                    .executes(AuctionCommands::balance)
                    .then(literal("top").executes(AuctionCommands::topBalances)));
            dispatcher.register(literal("pay")
                    .then(argument("player", EntityArgument.player())
                            .then(argument("amount", LongArgumentType.longArg(1))
                                    .executes(AuctionCommands::pay))));
            dispatcher.register(literal("eco")
                    .executes(AuctionCommands::balance)
                    .then(literal("top").executes(AuctionCommands::topBalances))
                    .then(literal("balance")
                            .then(argument("player", EntityArgument.player())
                                    .executes(AuctionCommands::otherBalance)))
                    .then(literal("set")
                            .requires(AuctionCommands::isOperator)
                            .then(argument("player", EntityArgument.player())
                                    .then(argument("amount", LongArgumentType.longArg(0))
                                            .executes(AuctionCommands::setBalance))))
                    .then(literal("add")
                            .requires(AuctionCommands::isOperator)
                            .then(argument("player", EntityArgument.player())
                                    .then(argument("amount", LongArgumentType.longArg(1))
                                            .executes(AuctionCommands::addBalance))))
                    .then(literal("take")
                            .requires(AuctionCommands::isOperator)
                            .then(argument("player", EntityArgument.player())
                                    .then(argument("amount", LongArgumentType.longArg(1))
                                            .executes(AuctionCommands::takeBalance)))));
        });
    }

    private static int open(CommandContext<CommandSourceStack> context) {
        EchoesAuctionHouseMod.gui().openAuctions(player(context), 0);
        return 1;
    }

    private static int openPage(CommandContext<CommandSourceStack> context) {
        EchoesAuctionHouseMod.gui().openAuctions(player(context), IntegerArgumentType.getInteger(context, "page") - 1);
        return 1;
    }

    private static int sell(CommandContext<CommandSourceStack> context, long minBid, long hours) {
        ServerPlayer player = player(context);
        long buyout = LongArgumentType.getLong(context, "buyout");
        ItemStack held = player.getMainHandItem();
        EchoesAuctionHouseMod.auctions().listItem(player, held, buyout, minBid, hours)
                .thenAccept(result -> reply(player, result));
        return 1;
    }

    private static int bid(CommandContext<CommandSourceStack> context) {
        ServerPlayer player = player(context);
        long listingId = LongArgumentType.getLong(context, "listingId");
        long amount = LongArgumentType.getLong(context, "amount");
        EchoesAuctionHouseMod.auctions().bid(player, listingId, amount)
                .thenAccept(result -> reply(player, result));
        return 1;
    }

    private static int buy(CommandContext<CommandSourceStack> context) {
        ServerPlayer player = player(context);
        EchoesAuctionHouseMod.auctions().buyout(player, LongArgumentType.getLong(context, "listingId"))
                .thenAccept(result -> reply(player, result));
        return 1;
    }

    private static int claim(CommandContext<CommandSourceStack> context) {
        EchoesAuctionHouseMod.gui().openClaims(player(context), 0);
        return 1;
    }

    private static int mine(CommandContext<CommandSourceStack> context) {
        EchoesAuctionHouseMod.gui().openMine(player(context), 0);
        return 1;
    }

    private static int payments(CommandContext<CommandSourceStack> context) {
        EchoesAuctionHouseMod.gui().openPayments(player(context), 0);
        return 1;
    }

    private static int help(CommandContext<CommandSourceStack> context) {
        CommandSourceStack source = context.getSource();
        ServerPlayer p = sourcePlayer(source);
        source.sendSuccess(() -> Lang.tr(p, "cmd.help.header", EchoesAuctionHouseMod.config().auctionHouseName()), false);
        String[] keys = {
                "cmd.help.open",
                "cmd.help.sell",
                "cmd.help.active",
                "cmd.help.claim",
                "cmd.help.payments",
                "cmd.help.bid",
                "cmd.help.buy",
                "cmd.help.cancel",
                "cmd.help.economy"
        };
        for (String key : keys) {
            source.sendSuccess(() -> Lang.tr(p, key), false);
        }
        return 1;
    }

    private static int cancel(CommandContext<CommandSourceStack> context) {
        ServerPlayer player = player(context);
        EchoesAuctionHouseMod.auctions().cancel(player, LongArgumentType.getLong(context, "listingId"))
                .thenAccept(result -> reply(player, result));
        return 1;
    }

    private static int balance(CommandContext<CommandSourceStack> context) {
        ServerPlayer player = player(context);
        EchoesAuctionHouseMod.economy().balance(player.getUUID(), player.getGameProfile().name())
                .thenAccept(balance -> player.level().getServer().execute(() ->
                        player.sendSystemMessage(Lang.tr(player, "cmd.balance.self", EchoesAuctionHouseMod.config().formatMoney(balance)))));
        return 1;
    }

    private static int otherBalance(CommandContext<CommandSourceStack> context) {
        try {
            ServerPlayer target = EntityArgument.getPlayer(context, "player");
            ServerPlayer viewer = sourcePlayer(context.getSource());
            EchoesAuctionHouseMod.economy().balance(target.getUUID(), target.getGameProfile().name())
                    .thenAccept(balance -> context.getSource().getServer().execute(() ->
                            context.getSource().sendSuccess(() -> Lang.tr(viewer, "cmd.balance.other", target.getGameProfile().name(), EchoesAuctionHouseMod.config().formatMoney(balance)), false)));
            return 1;
        } catch (Exception exception) {
            context.getSource().sendFailure(Component.literal(exception.getMessage()));
            return 0;
        }
    }

    private static int expire(CommandContext<CommandSourceStack> context) {
        EchoesAuctionHouseMod.auctions().expireAuctions(context.getSource().getServer());
        ServerPlayer viewer = sourcePlayer(context.getSource());
        context.getSource().sendSuccess(() -> Lang.tr(viewer, "cmd.expire.queued"), false);
        return 1;
    }

    private static int addBalance(CommandContext<CommandSourceStack> context) {
        try {
            ServerPlayer target = EntityArgument.getPlayer(context, "player");
            ServerPlayer viewer = sourcePlayer(context.getSource());
            long amount = LongArgumentType.getLong(context, "amount");
            EchoesAuctionHouseMod.economy().deposit(target.getUUID(), target.getGameProfile().name(), amount)
                    .thenRun(() -> context.getSource().getServer().execute(() ->
                            context.getSource().sendSuccess(() -> Lang.tr(viewer, "cmd.balance.added", EchoesAuctionHouseMod.config().formatMoney(amount), target.getGameProfile().name()), true)));
            return 1;
        } catch (Exception exception) {
            context.getSource().sendFailure(Component.literal(exception.getMessage()));
            return 0;
        }
    }

    private static int setBalance(CommandContext<CommandSourceStack> context) {
        try {
            ServerPlayer target = EntityArgument.getPlayer(context, "player");
            ServerPlayer viewer = sourcePlayer(context.getSource());
            long amount = LongArgumentType.getLong(context, "amount");
            EchoesAuctionHouseMod.economy().setBalance(target.getUUID(), target.getGameProfile().name(), amount)
                    .thenRun(() -> context.getSource().getServer().execute(() ->
                            context.getSource().sendSuccess(() -> Lang.tr(viewer, "cmd.balance.set", target.getGameProfile().name(), EchoesAuctionHouseMod.config().formatMoney(amount)), true)));
            return 1;
        } catch (Exception exception) {
            context.getSource().sendFailure(Component.literal(exception.getMessage()));
            return 0;
        }
    }

    private static int takeBalance(CommandContext<CommandSourceStack> context) {
        try {
            ServerPlayer target = EntityArgument.getPlayer(context, "player");
            ServerPlayer viewer = sourcePlayer(context.getSource());
            long amount = LongArgumentType.getLong(context, "amount");
            EchoesAuctionHouseMod.economy().withdraw(target.getUUID(), target.getGameProfile().name(), amount)
                    .thenAccept(withdrawn -> context.getSource().getServer().execute(() -> {
                        if (withdrawn) {
                            context.getSource().sendSuccess(() -> Lang.tr(viewer, "cmd.balance.took", EchoesAuctionHouseMod.config().formatMoney(amount), target.getGameProfile().name()), true);
                        } else {
                            context.getSource().sendFailure(Lang.tr(viewer, "cmd.balance.notEnoughOther", target.getGameProfile().name()));
                        }
                    }));
            return 1;
        } catch (Exception exception) {
            context.getSource().sendFailure(Component.literal(exception.getMessage()));
            return 0;
        }
    }

    private static int pay(CommandContext<CommandSourceStack> context) {
        if (!EchoesAuctionHouseMod.config().payCommandEnabled()) {
            context.getSource().sendFailure(Lang.tr(sourcePlayer(context.getSource()), "cmd.pay.disabled"));
            return 0;
        }
        try {
            ServerPlayer sender = player(context);
            ServerPlayer target = EntityArgument.getPlayer(context, "player");
            long amount = LongArgumentType.getLong(context, "amount");
            if (sender.getUUID().equals(target.getUUID())) {
                sender.sendSystemMessage(Lang.tr(sender, "cmd.pay.self"));
                return 0;
            }
            EchoesAuctionHouseMod.economy().transfer(sender.getUUID(), sender.getGameProfile().name(), target.getUUID(), target.getGameProfile().name(), amount)
                    .thenAccept(transferred -> sender.level().getServer().execute(() -> {
                        if (transferred) {
                            String formatted = EchoesAuctionHouseMod.config().formatMoney(amount);
                            sender.sendSystemMessage(Lang.tr(sender, "cmd.pay.sent", formatted, target.getGameProfile().name()));
                            target.sendSystemMessage(Lang.tr(target, "cmd.pay.received", formatted, sender.getGameProfile().name()));
                        } else {
                            sender.sendSystemMessage(Lang.tr(sender, "cmd.pay.notEnough"));
                        }
                    }));
            return 1;
        } catch (Exception exception) {
            context.getSource().sendFailure(Component.literal(exception.getMessage()));
            return 0;
        }
    }

    private static int topBalances(CommandContext<CommandSourceStack> context) {
        ServerPlayer viewer = sourcePlayer(context.getSource());
        EchoesAuctionHouseMod.economy().topBalances(10)
                .thenAccept(entries -> context.getSource().getServer().execute(() -> {
                    context.getSource().sendSuccess(() -> Lang.tr(viewer, "cmd.top.header"), false);
                    int rank = 1;
                    for (BalanceEntry entry : entries) {
                        int currentRank = rank++;
                        context.getSource().sendSuccess(() -> Lang.tr(viewer, "cmd.top.entry", currentRank, entry.playerName(), EchoesAuctionHouseMod.config().formatMoney(entry.balance())), false);
                    }
                    if (entries.isEmpty()) {
                        context.getSource().sendSuccess(() -> Lang.tr(viewer, "cmd.top.empty"), false);
                    }
                }));
        return 1;
    }

    private static int reload(CommandContext<CommandSourceStack> context) {
        EchoesAuctionHouseMod.reloadConfig(context.getSource().getServer());
        context.getSource().sendSuccess(() -> Lang.tr(sourcePlayer(context.getSource()), "cmd.reload.done"), true);
        return 1;
    }

    private static ServerPlayer player(CommandContext<CommandSourceStack> context) {
        try {
            return context.getSource().getPlayerOrException();
        } catch (Exception exception) {
            throw new IllegalStateException("This command must be run by a player.", exception);
        }
    }

    /** Returns the command source's player if it is one, else null (Lang falls back to English). */
    private static ServerPlayer sourcePlayer(CommandSourceStack source) {
        return source.getPlayer();
    }

    private static void reply(ServerPlayer player, AuctionResult result) {
        player.level().getServer().execute(() -> player.sendSystemMessage(Component.literal(result.message())));
    }

    /** Admin gate: the "auction.admin" LuckPerms node (falls back to op level 2 if no node is set). */
    private static boolean isOperator(CommandSourceStack source) {
        return Permissions.check(source, "auction.admin", 2);
    }
}
