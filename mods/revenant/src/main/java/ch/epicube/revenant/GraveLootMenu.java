package ch.epicube.revenant;

import net.minecraft.core.BlockPos;
import net.minecraft.server.level.ServerLevel;
import net.minecraft.world.Container;
import net.minecraft.world.Containers;
import net.minecraft.world.entity.player.Inventory;
import net.minecraft.world.entity.player.Player;
import net.minecraft.world.inventory.ChestMenu;
import net.minecraft.world.inventory.MenuType;
import net.minecraft.world.item.ItemStack;

/**
 * A normal lootable 6-row chest GUI populated with a grave's contents. Whatever the looter
 * leaves behind when they close the menu is dropped at the grave location.
 */
public final class GraveLootMenu extends ChestMenu {
    private final Container content;
    private final ServerLevel level;
    private final BlockPos pos;
    private boolean spilled;

    public GraveLootMenu(int syncId, Inventory playerInventory, Container content, ServerLevel level, BlockPos pos) {
        super(MenuType.GENERIC_9x6, syncId, playerInventory, content, 6);
        this.content = content;
        this.level = level;
        this.pos = pos;
    }

    @Override
    public void removed(Player player) {
        super.removed(player);
        if (spilled) {
            return;
        }
        spilled = true;
        for (int slot = 0; slot < content.getContainerSize(); slot++) {
            ItemStack stack = content.getItem(slot);
            if (!stack.isEmpty()) {
                Containers.dropItemStack(level, pos.getX() + 0.5, pos.getY() + 0.5, pos.getZ() + 0.5, stack.copy());
                content.setItem(slot, ItemStack.EMPTY);
            }
        }
    }
}
