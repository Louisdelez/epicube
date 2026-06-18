package ch.epicube.aegis;

import net.fabricmc.fabric.api.event.player.UseBlockCallback;
import net.minecraft.ChatFormatting;
import net.minecraft.core.registries.BuiltInRegistries;
import net.minecraft.network.chat.Component;
import net.minecraft.server.level.ServerPlayer;
import net.minecraft.world.InteractionHand;
import net.minecraft.world.InteractionResult;
import net.minecraft.world.entity.player.Player;
import net.minecraft.world.item.ItemStack;
import net.minecraft.world.level.Level;
import net.minecraft.world.phys.BlockHitResult;

/** Right-click handling for generators (fuel loading) and batteries (status read-out). */
public final class AegisInteract {
    private AegisInteract() {
    }

    public static void register() {
        UseBlockCallback.EVENT.register(AegisInteract::onUse);
    }

    private static InteractionResult onUse(Player player, Level world, InteractionHand hand, BlockHitResult hit) {
        if (world.isClientSide() || !(player instanceof ServerPlayer sp)) {
            return InteractionResult.PASS;
        }
        PlacedBlock block = AegisState.get(AegisState.dimId(world), hit.getBlockPos());
        if (block == null) {
            return InteractionResult.PASS;
        }
        AegisBlock kind = block.kind();
        if (kind == AegisBlock.GENERATOR) {
            return handleGenerator(sp, world, hand, block);
        }
        if (kind == AegisBlock.BATTERY) {
            int pct = (int) Math.round(100.0 * block.storedEu / AegisBlock.BATTERY_CAPACITY);
            sp.sendSystemMessage(Lang.tr(sp, "aegis.battery.status", pct, (int) block.storedEu), true);
            return InteractionResult.SUCCESS;
        }
        return InteractionResult.PASS;
    }

    private static InteractionResult handleGenerator(ServerPlayer player, Level world, InteractionHand hand, PlacedBlock generator) {
        ItemStack held = player.getItemInHand(hand);
        if (!held.isEmpty() && world.fuelValues().isFuel(held)) {
            double per = energyOf(held, world);
            int consumed = 0;
            while (consumed < held.getCount() && generator.storedEu + per <= AegisBlock.GENERATOR_BUFFER) {
                generator.storedEu += per;
                consumed++;
            }
            if (consumed > 0) {
                held.shrink(consumed);
                AegisState.save();
                player.sendSystemMessage(Lang.tr(player, "aegis.generator.charged",
                        (int) (consumed * per), (int) generator.storedEu, (int) AegisBlock.GENERATOR_BUFFER), true);
            } else {
                player.sendSystemMessage(Component.literal(Lang.s(player, "aegis.generator.full")).withStyle(ChatFormatting.RED), true);
            }
            return InteractionResult.SUCCESS;
        }
        player.sendSystemMessage(Lang.tr(player, "aegis.generator.status", (int) generator.storedEu), true);
        return InteractionResult.SUCCESS;
    }

    private static double energyOf(ItemStack stack, Level world) {
        String id = BuiltInRegistries.ITEM.getKey(stack.getItem()).toString();
        if (id.equals("minecraft:lava_bucket")) {
            return 43200.0;
        }
        if (id.equals("minecraft:coal_block")) {
            return 21600.0;
        }
        int ticks = world.fuelValues().burnDuration(stack);
        return ticks * AegisBlock.FUEL_FACTOR;
    }
}
