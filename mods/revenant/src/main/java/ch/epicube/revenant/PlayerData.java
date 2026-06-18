package ch.epicube.revenant;

/** Per-player mutable state, persisted to state.json. Reset at real midnight. */
public final class PlayerData {
    public int deaths = 0;
    public int heartsLost = 0;
    public boolean ghost = false;
    public long reviveAtEpochMs = 0L;
}
