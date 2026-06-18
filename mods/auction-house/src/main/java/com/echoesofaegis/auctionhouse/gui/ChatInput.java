package com.echoesofaegis.auctionhouse.gui;

import net.fabricmc.fabric.api.message.v1.ServerMessageEvents;
import net.minecraft.network.chat.Component;
import net.minecraft.ChatFormatting;
import net.minecraft.server.level.ServerPlayer;

import java.util.Map;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;
import java.util.function.Consumer;

/**
 * Lightweight one-shot chat capture used as the text-entry mechanism for the auction house
 * (search terms, sell prices). When a prompt is pending for a player their next chat line is
 * intercepted, withheld from public chat, and routed to the callback on the server thread.
 */
public final class ChatInput {
    private static final Map<UUID, Consumer<String>> PENDING = new ConcurrentHashMap<>();

    private ChatInput() {
    }

    public static void register() {
        ServerMessageEvents.ALLOW_CHAT_MESSAGE.register((message, sender, params) -> {
            Consumer<String> callback = PENDING.remove(sender.getUUID());
            if (callback == null) {
                return true;
            }
            String content = message.signedContent();
            sender.level().getServer().execute(() -> callback.accept(content == null ? "" : content.trim()));
            return false;
        });
    }

    public static void await(ServerPlayer player, String prompt, Consumer<String> onInput) {
        PENDING.put(player.getUUID(), onInput);
        player.closeContainer();
        player.sendSystemMessage(Component.literal(prompt).withStyle(ChatFormatting.AQUA));
    }

    public static void cancel(ServerPlayer player) {
        PENDING.remove(player.getUUID());
    }
}
