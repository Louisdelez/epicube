# Cargo — Web ↔ Minecraft Bridge

**Package:** `ch.epicube.cargo` · **Mod id:** `cargo` · **Entry point:** `ch.epicube.cargo.CargoMod`
· **Minecraft:** `26.1.2` (server-side) · **License:** MIT

Cargo bridges the **Mine Tycoon** idle/management web game (`tycoon.epicube.ch`) to the Minecraft
server. Goods you produce in the browser become **real items** in-game: you link your account
once with a clickable private link, then claim "convoys" at a custom **Depot** block, which
materialises them into auto-placed double chests.

## Purpose

- **Link** your Minecraft account to your Mine Tycoon account with one click (no code typing).
- **Receive** web-produced goods as physical items at a Depot.
- Run the Depot on **coal** or, if Aegis is installed, on a nearby **Aegis energy grid**.
- Pay a small **gold-ingot tax** per convoy; if the Depot is unpowered, claiming becomes a risky
  gamble where most goods are lost.

## The Depot block

A custom block (`cargo:depot`) registered via Polymer with a custom textured model, falling back
to a barrel if the model asset is missing (`CargoBlocks.register`, `CargoBlocks.java:28`). It is a
**block entity** block with a `LIT` boolean property; when powered it emits light level 15 and
glows (`CargoBlocks.java:32`, `DepotBlock.java:33`).

Recipe (`data/cargo/recipe/depot.json`, shaped, yields 1):

```
 I       I = minecraft:iron_ingot
CEC      C = minecraft:chest
 I       E = minecraft:ender_pearl
```

### Interactions (`DepotBlock.java`)

| Action | Result |
| --- | --- |
| **Place the Depot** | Auto-receives pending convoys (or sends the link if unlinked). Never gambles — a fresh Depot is unlit, so it only delivers if already powered (`claimOnPlace`). |
| **Right-click with coal / charcoal** | Adds fuel: each coal = `COAL_SECONDS = 7200` (2 h) of autonomy. |
| **Right-click with a coal block** | Adds `9 × 7200` seconds of autonomy. |
| **Right-click with gold ingots** | Pre-pays tax: `1 gold = 1 convoy`'s tax (stored in the Depot). |
| **Right-click empty hand / other item** | Receives pending convoys (the explicit, gamble-allowed path). |

### Block entity & storage (`DepotBlockEntity.java`)

The block entity stores two persisted values plus a sub-tick counter:

- `fuelSeconds` — remaining coal autonomy.
- `gold` — prepaid gold ingots (one spent per convoy received).

Both persist via `saveAdditional`/`loadAdditional` (`fuel`, `gold` keys). Every real second
(20 ticks), `serverTick` tries to cover the running cost `COST_EU = 0.3` EU/s from an Aegis grid
first; if Aegis supplies it, **no coal is burned**; otherwise it burns one second of coal; if
neither is available the Depot goes **unlit**. `LIT` is updated whenever power state changes.

## Account linking

Linking uses a one-time token and a **clickable** chat link — the player never types a code:

1. `/cargo` (or `/cargo link`) → `CargoDelivery.sendLinkPrompt` (`CargoDelivery.java:28`).
2. The mod POSTs the player's UUID + name to `POST /api/cargo/link-token` on the web server
   (`CargoClient.linkToken`, `CargoClient.java:88`) and gets back a private `url`.
3. The player is shown a clickable component (`ClickEvent.OpenUrl`) that opens the website,
   already carrying the binding token, so confirming there links the accounts.

The lower-level `POST /api/cargo/link` (code + uuid + name) also exists (`CargoClient.link`).
Once linked, claim/pending calls succeed; while unlinked the API returns `not_linked` and the mod
re-sends the link prompt.

## The web API client (`CargoClient.java`)

Async HTTP (`java.net.http`) to `CargoConfig.apiBase`, authenticated by a shared secret sent as
the `x-cargo-key` header. Endpoints used:

| Endpoint | Purpose | Returns |
| --- | --- | --- |
| `POST /api/cargo/link-token` | Create a binding token | `{ url }` |
| `POST /api/cargo/link` | Bind by code | `{ ok, username }` |
| `POST /api/cargo/pending` | List unclaimed goods/convoys | `{ username, items[], count }` |
| `POST /api/cargo/claim` | Mark convoys claimed, return goods | `{ items[], convoys[], count }` |

A response carries `items` (aggregated goods), `convoys` (per-convoy goods), `count` (number of
convoys), and `username`. Errors are surfaced as `not_linked`, `forbidden`, `network: …`, etc.

## Delivery flow (`CargoDelivery.java`)

When a player claims at a Depot (`claimAtDepot`):

1. The mod calls **`pending` first** (non-destructive) to count convoys and read the goods, so it
   can gate on gold/fuel **before** the destructive `claim`.
2. If there are 0 convoys → "nothing to receive". If the Depot's available chest capacity is too
   small for the incoming goods → "depot full", nothing is lost (`DepotStorage.freeCapacity`).
3. **Powered (lit) path** (`receivePowered`): requires `gold ≥ convoys` (tax of
   `GOLD_PER_CONVOY = 1` gold each). It then calls `claim`, spends the gold, and deposits the
   goods into double chests.
4. **Unpowered (unlit) path** (`receiveUnpowered`, only on explicit claim): a warning, then for
   **each convoy** a `30% arrive / 70% lost` gamble (`ARRIVE_CHANCE_WHEN_OFF = 0.30`). Survivors
   are deposited (and pay the gold tax if the Depot has any); losers are gone permanently, because
   the server already marked the whole batch claimed.

### Materialising goods into chests (`DepotStorage.java`)

Goods are placed as **auto-created double chests** around the Depot:

- `RADIUS = 6` — chests are only placed within this box radius around the Depot.
- `MAX_CHESTS = 24` — at most 24 chest blocks (= **12 double chests**) count against the cap;
  beyond that the Depot is "full".
- The storage only **places fresh** double chests in empty (air) space; it never reuses existing
  chests. Existing chest blocks in the radius count toward the cap until the player breaks them,
  which is how you free up space.
- Any leftover that still does not fit (e.g. the radius is walled solid) is dropped at the Depot
  as a safety net.

Mine Tycoon good ids are mapped to Minecraft items by `ItemMapping.toItem` (`ItemMapping.java`):
most ids are already valid `minecraft:` item ids; a small alias table covers refined goods
(`r_iron → iron_ingot`, `r_diamond → diamond`, …) and a few farm goods (`chicken_raw → chicken`,
`milk → milk_bucket`, …). Unknown goods are skipped with a log warning.

## The Aegis bridge (`AegisBridge.java`)

Cargo has **no hard dependency** on Aegis. `AegisBridge.draw` resolves
`ch.epicube.aegis.EnergyEngine.drawEnergy(ServerLevel, BlockPos, double)` once, by reflection. If
Aegis is present, the Depot can run on Aegis solar/battery power for free; if absent, `draw`
returns `0` and the Depot falls back to coal. This is what `DepotBlockEntity.serverTick` calls
each second to decide whether to burn coal.

## Commands (`CargoCommands.java`)

| Command | Effect |
| --- | --- |
| `/cargo` or `/cargo link` | Send the clickable account-binding link |
| `/cargo claim` | Receive convoys at the nearest Depot within ±6/±4/±6 blocks (gold tax + fuel rules apply) |
| `/cargo status` | Show pending goods (re-sends the link if unlinked) |

## Configuration (`config/cargo.json`)

Auto-created on first run (`CargoConfig.java`):

| Field | Default | Meaning |
| --- | --- | --- |
| `apiBase` | `http://127.0.0.1:8100` | Base URL of the Mine Tycoon web API |
| `key` | `""` | Shared secret sent as `x-cargo-key`; **must match the web server** |

If `key` is empty the mod warns that linking/claiming will be rejected.

In-code constants: `GOLD_PER_CONVOY = 1`, `ARRIVE_CHANCE_WHEN_OFF = 0.30`
(`CargoDelivery.java`); `COAL_SECONDS = 7200`, `COST_EU = 0.3` (`DepotBlockEntity.java`);
`RADIUS = 6`, `MAX_CHESTS = 24` (`DepotStorage.java`).

## Dependencies

- **Fabric Loader** `>=0.19.2`, **Fabric API** `*`
- **Polymer** (`polymer-core`, `polymer-blocks`, `polymer-resource-pack`) for the Depot block
- **Aegis** — optional, soft (reflection); enables free Aegis-powered Depots

## Build

```bash
cd mods/cargo
./gradlew build          # JDK 21+ (release 25)
# → build/libs/cargo-1.0.0.jar
```

Place the jar in the server `mods/` folder with Fabric API and Polymer, set `config/cargo.json`
to point at the web API with the shared key, and (optionally) install Aegis. Server-only.

## Internationalization

All player-facing text is resolved **server-side per player** from `Lang` (`Lang.java`) in
**FR / EN / DE / ES / IT**, off `player.clientInformation().language()` with an English fallback.
Keys cover linking (`cargo.link.*`), status (`cargo.status.*`), receiving and taxes
(`cargo.received`, `cargo.tax.need`, `cargo.full`, `cargo.none`), the unpowered gamble
(`cargo.unlit.*`), fuel/gold loading (`cargo.fuel.*`, `cargo.gold.added`), and errors
(`cargo.err.*`). Depot item/block display names use `assets/cargo/lang/*.json` in the Polymer
pack.
