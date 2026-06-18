package ch.epicube.aegis;

/** The functional block types and their energy roles/rates (EU per second at full radius). */
public enum AegisBlock {
    PROTECTION(true, 1.0),
    FORCE_FIELD(true, 6.0),
    DAMAGE(true, 2.4),
    GENERATOR(false, 0.0),
    BATTERY(false, 0.0);

    public final boolean consumer;
    public final double consumption;

    AegisBlock(boolean consumer, double consumption) {
        this.consumer = consumer;
        this.consumption = consumption;
    }

    // --- Tunable energy constants -------------------------------------------
    public static final int LINK_RANGE = 8;          // blocks within this Chebyshev distance share a grid
    public static final int MAX_RADIUS = 16;         // claim radius at full power
    public static final double GENERATOR_MAX_OUTPUT = 10.0; // EU/s per generator
    public static final double BATTERY_CAPACITY = 21600.0;  // EU (= one coal block)
    public static final double SOLAR_DAY = 1.0;      // EU/s per daylight detector, clear day
    public static final double SOLAR_WEATHER = 0.5;  // EU/s when raining/snowing
    public static final double MIN_FRACTION = 0.1;   // below this supply fraction the block is off
    public static final int SOLAR_SCAN_CAP = 12000;  // max positions scanned for solar per grid
    public static final double GENERATOR_BUFFER = 108000.0; // EU a generator can hold (~5 coal blocks)
    public static final double FUEL_FACTOR = 1.35;   // EU per vanilla burn tick (non-anchor fuels)
    public static final float DAMAGE_PER_HIT = 4.0f; // health removed per second inside a damage zone
    public static final double FORCE_PUSH = 1.2;     // outward push velocity of a force field
}
