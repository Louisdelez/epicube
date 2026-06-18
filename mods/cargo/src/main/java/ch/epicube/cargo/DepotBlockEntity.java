package ch.epicube.cargo;

import net.minecraft.core.BlockPos;
import net.minecraft.server.level.ServerLevel;
import net.minecraft.world.level.block.entity.BlockEntity;
import net.minecraft.world.level.block.state.BlockState;
import net.minecraft.world.level.storage.ValueInput;
import net.minecraft.world.level.storage.ValueOutput;

/** Stores the depot's coal autonomy and its prepaid gold balance, and keeps it powered (Aegis or coal). */
public class DepotBlockEntity extends BlockEntity {
    public static final int COAL_SECONDS = 7200;   // 1 coal = 2 h of autonomy
    public static final double COST_EU = 0.3;      // EU/s drawn from an Aegis grid when available

    private int fuelSeconds = 0; // remaining coal autonomy (seconds)
    private int gold = 0;        // prepaid gold ingots (1 spent per convoy received)
    private int subTick = 0;     // counts game ticks toward one real second

    public DepotBlockEntity(BlockPos pos, BlockState state) {
        super(CargoBlocks.DEPOT_BE, pos, state);
    }

    public int gold() {
        return gold;
    }

    public int fuelSeconds() {
        return fuelSeconds;
    }

    public void addGold(int n) {
        gold += n;
        setChanged();
    }

    public boolean spendGold(int n) {
        if (gold < n) {
            return false;
        }
        gold -= n;
        setChanged();
        return true;
    }

    public void addCoal(int coalCount) {
        fuelSeconds += coalCount * COAL_SECONDS;
        setChanged();
    }

    /** Each real second: cover the running cost from an Aegis grid (free) or by burning coal; update LIT. */
    public static void serverTick(ServerLevel level, BlockPos pos, BlockState state, DepotBlockEntity be) {
        if (++be.subTick < 20) {
            return;
        }
        be.subTick = 0;
        boolean powered;
        double fromAegis = AegisBridge.draw(level, pos, COST_EU);
        if (fromAegis >= COST_EU - 1.0e-6) {
            powered = true; // Aegis grid (solar/battery) covers it — no coal burned
        } else if (be.fuelSeconds > 0) {
            be.fuelSeconds--;
            be.setChanged();
            powered = true;
        } else {
            powered = false;
        }
        if (state.hasProperty(DepotBlock.LIT) && state.getValue(DepotBlock.LIT) != powered) {
            level.setBlock(pos, state.setValue(DepotBlock.LIT, powered), 3);
        }
    }

    @Override
    protected void loadAdditional(ValueInput in) {
        super.loadAdditional(in);
        fuelSeconds = in.getIntOr("fuel", 0);
        gold = in.getIntOr("gold", 0);
    }

    @Override
    protected void saveAdditional(ValueOutput out) {
        super.saveAdditional(out);
        out.putInt("fuel", fuelSeconds);
        out.putInt("gold", gold);
    }
}
