# Aegis — Claims & Energy

**Package:** `ch.epicube.aegis` · **Mod id:** `aegis` · **Entry point:** `ch.epicube.aegis.AegisMod`
· **Minecraft:** `26.1.2` (server-side) · **License:** MIT

Aegis is a land-protection mod where protection is **powered**: claim blocks only work while a
nearby energy grid feeds them. The more power you supply, the larger their effective radius. It
adds five custom blocks (rendered to vanilla clients via Polymer), an energy simulation, and an
owner-centric trust group ("guild") system.

## Purpose

- Place a **claim block** to protect, repel, or damage inside a sphere around it.
- Power it with **generators** (burn fuel), **batteries** (store energy), and **solar** (vanilla
  daylight detectors). Radius scales with how fully the demand is met.
- Authorize friends via `/guild`, so trusted players can build inside your zones.
- Protections also shield blocks from **explosions** and **fire** (via mixins).

## The three claim blocks (consumers)

Each consumer draws energy per second (EU/s) and projects a spherical zone whose radius scales
with the fraction of demand met (`AegisBlock.java`, `EnergyEngine.java:187`):

| Block | Item id | Role | Consumption | Effect inside the zone |
| --- | --- | --- | --- | --- |
| **Protection** | `aegis:protection_block` | Block/interaction/PvP guard | `1.0` EU/s | Unauthorized players cannot break, place, interact, or attack players; blocks are immune to explosions & fire spread |
| **Force Field** | `aegis:force_field_block` | Repeller | `6.0` EU/s | Unauthorized players are pushed outward each tick (`FORCE_PUSH = 1.2`, with an upward hop) |
| **Damage** | `aegis:damage_block` | Hazard | `2.4` EU/s | Unauthorized players take `DAMAGE_PER_HIT = 4.0` (2 hearts) per second (lava damage source) |

Radius is `round(MAX_RADIUS × fraction)`, with `MAX_RADIUS = 16` and a floor of 1 while powered.
Below `MIN_FRACTION = 0.1` of demand met, the block switches **off** (radius 0). Owners (and
guild members, and `aegis.bypass` holders) are never affected by their own zones.

## The energy grid

### Sources (producers)

| Block | Item id | Role | Notes |
| --- | --- | --- | --- |
| **Generator** | `aegis:generator` | Burns fuel into a reserve | Buffer `GENERATOR_BUFFER = 108000` EU (~5 coal blocks); max output `GENERATOR_MAX_OUTPUT = 10.0` EU/s |
| **Battery** | `aegis:battery` | Stores energy | Capacity `BATTERY_CAPACITY = 21600` EU (one coal block); charges from surplus solar |
| **Solar** (vanilla **daylight detector**) | — | Free daytime power | `SOLAR_DAY = 1.0` EU/s clear, `SOLAR_WEATHER = 0.5` when raining/snowing; only during day, only at/above surface |

Solar is the vanilla `minecraft:daylight_detector` — no Aegis block needed. The engine scans the
grid's bounding box (expanded by the link range) for daylight detectors at or above the surface
heightmap, capped at `SOLAR_SCAN_CAP = 12000` positions (`EnergyEngine.computeSolar`).

### Grids and the simulation

Blocks within **Chebyshev distance `LINK_RANGE = 8`** of each other share a grid. Every second
(`AegisMod.java:36` → `EnergyEngine.tick`) the engine:

1. Drops blocks that no longer physically exist (broken by pistons, explosions, etc.).
2. **Flood-fills** placed blocks into connected grids (`EnergyEngine.floodFill`).
3. Per grid, sums producer supply and consumer demand, then meets demand in priority order:
   **solar → generators → batteries** (`EnergyEngine.simulateGrid`).
4. **Surplus solar charges batteries.**
5. Sets each consumer's `powered` flag and `radius` from the supplied fraction; spawns
   enchant/smoke particles for feedback.

### Loading a generator / reading a battery

Right-clicking handles fuel and status (`AegisInteract.java`):

- **Generator** with **fuel in hand** → converts each fuel item into EU and adds to the reserve
  (up to the buffer). Energy per item is `burnDuration × FUEL_FACTOR (1.35)`, with special-cased
  anchors: a lava bucket = `43200` EU, a coal block = `21600` EU. Empty-hand / non-fuel →
  prints the current reserve.
- **Battery** → prints `percent` charged and stored EU.

### Cross-mod energy API

`EnergyEngine.drawEnergy(ServerLevel, BlockPos, double eu)` (`EnergyEngine.java:50`) is a public,
server-thread API: it pulls up to `eu` from any source within `LINK_RANGE` of a position, in the
order **solar → batteries → generators**, draining storage, and returns the EU actually supplied.
The **Cargo** mod's Depot uses this (via reflection) to run on Aegis power instead of coal.

## How blocks are registered (Polymer)

`AegisBlocks.register()` (`AegisBlocks.java:35`) registers each block + `PolymerBlockItem`. The
look depends on the `USE_CUSTOM_TEXTURES` flag (`AegisBlocks.java:25`, currently `true`):

- **`true`** — `PolymerBlockResourceUtils.requestBlock(BlockModelType.FULL_BLOCK,
  PolymerBlockModel.of("aegis:block/<name>"))` reserves a vanilla state bound to the mod's model
  in the auto-generated resource pack; the block is a `TexturedAegisBlock` implementing
  `PolymerTexturedBlock`. The mod assets are added and the pack marked required in
  `AegisMod.onInitialize` (`AegisMod.java:19`).
- **`false`** — a `SimplePolymerBlock` is shown to clients as a chosen **vanilla carrier block**
  (Protection→lapis, Force Field→diamond, Damage→magma, Generator→blast furnace, Battery→copper).

The models live in `src/main/resources/assets/aegis/models/block/*.json`; vanilla item/block
display names are in `assets/aegis/lang/<locale>.json`.

### Block entities / persistence (NBT-free JSON)

Aegis does **not** use Minecraft block entities. Instead, when a block is placed,
`SimplePolymerBlock.setPlacedBy` registers a `PlacedBlock` record into `AegisState` with its
dimension, position, type and owner UUID/name (`SimplePolymerBlock.java:40`). State is persisted
as JSON, not NBT:

- `AegisState` → `<world>/aegis/blocks.json` (all placed blocks + each block's `storedEu`).
- `GuildStore` → `<world>/aegis/guilds.json` (trust groups).

Transient power state (`radius`, `powered`) is recomputed each tick and not saved. Breaking a
block (`PlayerBlockBreakEvents.AFTER`) or its disappearance during the tick unregisters it.

## Guild (trust group) system

Each player owns one guild and adds members who may then act inside **any** zone that player owns
(`GuildStore.java`, `AegisAuth.isAuthorized` `AegisAuth.java:22`). Membership is owner-centric:
adding someone to your guild does not give you access to theirs.

## Permission nodes

| Node | Default | Effect |
| --- | --- | --- |
| `aegis.bypass` | op level 2 | Ignore all protections, force fields and damage zones (`AegisAuth.isOp`, `AegisAuth.java:33`) |

Checked via fabric-permissions-api (LuckPerms backend).

## Crafting recipes

Shaped recipes in `src/main/resources/data/aegis/recipe/` (all produce 1):

| Result | Pattern | Key |
| --- | --- | --- |
| `protection_block` | `SRS / RLR / SRS` | S=stone, R=redstone, L=lapis_block |
| `force_field_block` | `GRG / RDR / GRG` | G=glass, R=redstone, D=diamond_block |
| `damage_block` | `CRC / RMR / CRC` | C=cobblestone, R=redstone, M=magma_block |
| `generator` | `IRI / IFI / ICI` | I=iron_ingot, R=redstone, F=furnace, C=coal |
| `battery` | `CRC / RUR / CRC` | C=copper_ingot, R=redstone, U=copper_block |

## Commands

| Command | Who | Effect |
| --- | --- | --- |
| `/guild add <player>` | any player | Add a player to your trust group |
| `/guild remove <player>` | any player | Remove a player from your trust group |
| `/guild list` | any player | List your group members |
| `/aegis info` | any player | List Aegis blocks within 32 blocks: type, position, owner, and radius/EU status |

(See `AegisCommands.java`.)

## Mixins

Defined in `aegis.mixins.json`:

- `ExplosionMixin` — strips positions inside an active protection zone from what an explosion may
  destroy (`ExplosionMixin.java`).
- `FireBlockMixin` — cancels fire burn-out/spread inside an active protection zone
  (`FireBlockMixin.java`).

## Configuration

Aegis has **no config file**; all tunables are compile-time constants in `AegisBlock.java`
(consumption rates, `LINK_RANGE`, `MAX_RADIUS`, generator/battery/solar values, `FUEL_FACTOR`,
`DAMAGE_PER_HIT`, `FORCE_PUSH`, …). The `USE_CUSTOM_TEXTURES` flag in `AegisBlocks.java:25`
toggles custom textures vs vanilla carrier visuals.

## Dependencies

- **Fabric Loader** `>=0.19.2`, **Fabric API** `*`
- **Polymer** (`polymer-core`, `polymer-blocks`, `polymer-resource-pack`)
- **fabric-permissions-api** (compile-only; LuckPerms at runtime) for `aegis.bypass`

## Build

```bash
cd mods/aegis
./gradlew build          # JDK 21+ (release 25)
# → build/libs/aegis-1.0.0.jar
```

Place the jar in the server `mods/` folder with Fabric API and Polymer (and LuckPerms for the
bypass node). Server-only — clients need nothing.

## Internationalization

Chat/action-bar messages are resolved **server-side per player** from the `Lang` table
(`Lang.java`) in **FR / EN / DE / ES / IT**, keyed off `player.clientInformation().language()`
with an English fallback (`Lang.lang`, `Lang.java:163`). Keys cover guild management
(`aegis.guild.*`), the info read-out (`aegis.info.*`), the protection denial
(`aegis.protected`), generator/battery feedback (`aegis.generator.*`, `aegis.battery.status`),
and zone hits (`aegis.zone.damage`, `aegis.zone.forcefield`). Block/item display names use the
vanilla `assets/aegis/lang/*.json` resource files served by the Polymer pack.

---

## v1.1 — Per-member permissions & HTTP API

Aegis 1.1 adds **granular, per-member permissions** and a **local HTTP API** so guilds can be
managed from the website (see [Web guild management](../web/aegis-management.md)).

### Per-member permissions

Guild membership is no longer all-or-nothing. Each member carries three boolean flags
(`Member.java`): **break**, **build**, **container** — all default to `true` (so upgrading from
1.0 preserves the previous "members have full access" behaviour).

- Storage moved from `Map<owner, Map<memberUuid, name>>` to `Map<owner, Map<memberUuid, Member>>`.
  `GuildStore` methods are now `synchronized` (the HTTP API mutates from another thread).
- **Migration is transparent**: when `guilds.json` is read in the old shape (`{owner:{uuid:"Name"}}`),
  each string value is converted to `Member{name, break:true, build:true, container:true}`.
  Writes always use the new object shape.
- `AegisAuth.isAuthorized(actor, owner, Perm action)` (`enum Perm { BREAK, BUILD, CONTAINER }`):
  owner → always allowed; member → allowed iff the matching flag is `true`; non-member → denied.
  Call sites: breaking a block → `BREAK`; opening a container (`BlockEntity instanceof Container`)
  → `CONTAINER`; placing / buttons / doors / PvP → `BUILD`. A no-action overload maps to `BUILD`.
- In-game command: `/guild perm <player> <break|build|container> <on|off>` (plus the existing
  `/guild add|remove|list`; `list` shows each member's `[BPC]` flags).

### Local HTTP API (`AegisHttp`)

A `com.sun.net.httpserver.HttpServer` (JDK built-in, no extra dependency) bound to **127.0.0.1**,
started on `SERVER_STARTED` and stopped on `SERVER_STOPPING`. All requests require the header
`x-aegis-key` to equal the configured key; **an empty key disables the API** (everything 401s).

Config — `config/aegis.json` (created on first run if missing):

```json
{ "httpPort": 8200, "httpKey": "" }
```

Endpoints (POST, JSON). `owner` is the guild owner's Minecraft UUID:

| Endpoint | Body | Returns |
| --- | --- | --- |
| `/guild/get` | `{owner}` | `{ok, members:[{uuid,name,perms:{break,build,container}}], zones:[{type,dimension,x,y,z,radius,powered}]}` |
| `/guild/add` | `{owner,name}` | resolves name→UUID (server name cache, then the Mojang API), adds with all perms on → same shape; `{ok:false,error:"name_not_found"}` if unknown |
| `/guild/remove` | `{owner,uuid}` | members + zones |
| `/guild/perms` | `{owner,uuid,key,val}` | `{ok:true}` |

**Threading:** name→UUID resolution (a Mojang HTTP call) runs on the HTTP thread so it never blocks
the server tick; every read/mutation of `GuildStore`/`AegisState` is marshalled onto the server
thread via `server.execute(...)` + a `CompletableFuture` the handler awaits (5 s timeout).

> Mappings note (MC 26.1.2): `getProfileCache()`/`GameProfile` are gone — name lookups use
> `MinecraftServer.services().nameToIdCache().get(name)` → `Optional<NameAndId>`.
