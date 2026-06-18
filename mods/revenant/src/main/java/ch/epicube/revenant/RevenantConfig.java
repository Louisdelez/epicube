package ch.epicube.revenant;

/** Tunable settings, persisted to config.json. Respawn point is changeable in-game via /revenant setspawn. */
public final class RevenantConfig {
    // Respawn (cemetery / hospital) location
    public String respawnDimension = "minecraft:overworld";
    public double respawnX = 0.5;
    public double respawnY = 80.0;
    public double respawnZ = 0.5;
    public float respawnYaw = 0.0f;
    public float respawnPitch = 0.0f;
    public boolean respawnConfigured = false;

    // Respawn timer (seconds): base for first death, +increment per extra death this cycle
    public int timerBaseSeconds = 30;
    public int timerIncrementSeconds = 30;

    // Grave payment
    public String paymentItem = "minecraft:gold_block";
    public int paymentCount = 2;

    // Heart penalty
    public int maxHealth = 20;          // 20 = 10 hearts (full)
    public int minHealth = 2;           // 2  = 1 heart floor
    public int healthLossPerDeath = 2;  // 2  = 1 heart lost per death
}
