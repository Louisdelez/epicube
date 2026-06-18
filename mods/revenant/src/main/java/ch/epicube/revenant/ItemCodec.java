package ch.epicube.revenant;

import net.minecraft.core.HolderLookup;
import net.minecraft.nbt.NbtOps;
import net.minecraft.nbt.Tag;
import net.minecraft.nbt.TagParser;
import net.minecraft.resources.RegistryOps;
import net.minecraft.world.item.ItemStack;

/** Serializes item stacks (with full component/NBT data) to a string for grave persistence. */
public final class ItemCodec {
    private ItemCodec() {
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
