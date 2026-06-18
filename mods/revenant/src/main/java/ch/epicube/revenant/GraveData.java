package ch.epicube.revenant;

import java.util.ArrayList;
import java.util.List;

/** A death grave: a chest at a position holding the dead player's serialized inventory. */
public final class GraveData {
    public String dimension = "minecraft:overworld";
    public int x;
    public int y;
    public int z;
    public String ownerName = "";
    public String ownerUuid = "";
    public List<String> items = new ArrayList<>();
}
