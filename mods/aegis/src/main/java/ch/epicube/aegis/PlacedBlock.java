package ch.epicube.aegis;

import net.minecraft.core.BlockPos;

/** A placed Aegis block: persisted identity/ownership/stored-energy, plus transient power state. */
public final class PlacedBlock {
    public String dimension;
    public int x;
    public int y;
    public int z;
    public String type;        // AegisBlock name
    public String ownerUuid = "";
    public String ownerName = "";
    public double storedEu = 0.0;   // generator fuel buffer or battery charge

    public transient int radius = 0;
    public transient boolean powered = false;

    public AegisBlock kind() {
        try {
            return AegisBlock.valueOf(type);
        } catch (Exception exception) {
            return AegisBlock.PROTECTION;
        }
    }

    public BlockPos pos() {
        return new BlockPos(x, y, z);
    }
}
