package com.echoesofaegis.auctionhouse.util;

import net.minecraft.world.item.ItemStack;
import net.minecraft.nbt.NbtOps;
import net.minecraft.nbt.Tag;
import net.minecraft.nbt.TagParser;
import net.minecraft.resources.RegistryOps;
import net.minecraft.core.HolderLookup;

public final class ItemSerializer {
    private ItemSerializer() {
    }

    public static String encode(ItemStack stack, HolderLookup.Provider registries) {
        RegistryOps<Tag> ops = RegistryOps.create(NbtOps.INSTANCE, registries);
        return ItemStack.CODEC.encodeStart(ops, stack).getOrThrow().toString();
    }

    public static ItemStack decode(String data, HolderLookup.Provider registries) {
        try {
            RegistryOps<Tag> ops = RegistryOps.create(NbtOps.INSTANCE, registries);
            return ItemStack.CODEC.parse(ops, TagParser.create(NbtOps.INSTANCE).parseFully(data)).getOrThrow();
        } catch (Exception exception) {
            return ItemStack.EMPTY;
        }
    }
}
