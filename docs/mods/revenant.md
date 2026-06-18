# Revenant — Ghost Hardcore

**Package:** `ch.epicube.revenant` · **Mod id:** `revenant` · **Entry point:** `ch.epicube.revenant.RevenantMod`
· **Minecraft:** `26.1.2` (server-side) · **License:** MIT

Revenant turns death into a hardcore-flavoured ritual: when you die you become a **spectator
ghost** with an escalating respawn timer, your inventory is sealed in a **grave** you must pay
gold blocks to reopen, every death costs you a heart, and at **real midnight** everyone is
resurrected and the penalties reset.

## Purpose

- Death → **spectator ghost**, not an instant respawn.
- An **escalating timer** before you may walk again (longer each death this cycle).
- A **paid loot grave** (a chest at your death spot) opened only by spending gold blocks.
- A **heart penalty** that stacks with each death, down to a floor.
- A **daily midnight reset** that clears deaths/penalties and revives ghosts at a fixed respawn.

## Death flow (`RevenantMod.onAllowDeath`, `RevenantMod.java:160`)

Hooked via `ServerPlayerEvents.ALLOW_DEATH`, returning `false` to cancel the vanilla death:

1. The player's inventory is serialized (each stack via `ItemCodec`) and cleared.
2. A **chest** is placed at the death position and a `GraveData` (dimension, x/y/z, owner,
   serialized items) is recorded.
3. `deaths++`; `heartsLost` is recomputed (capped); the **respawn timer** is set to
   `timerBaseSeconds + (deaths-1) × timerIncrementSeconds`.
4. The player is healed, cleared of fire/effects, set to **spectator**, marked `ghost`, and told
   the timer + grave cost. State is saved.

## Ghost tick, revive & midnight reset (`RevenantMod.onTick`, `RevenantMod.java:209`)

Runs once per second (`END_SERVER_TICK`, every 20 ticks):

- For each **ghost**: if the revive time has passed → `revive`; otherwise show the remaining
  seconds on the action bar (`revenant.respawn.in`).
- **`revive`** (`RevenantMod.java:237`): back to **survival**, apply the heart penalty, teleport
  to the configured respawn (dimension + x/y/z/yaw/pitch), heal, and message the player.
- **Midnight detection**: compares `LocalDate.now()` (server-real date) to the saved
  `lastReset`; on a new day it runs `midnightReset`.
- **`midnightReset`** (`RevenantMod.java:252`): zeroes everyone's `deaths`, `heartsLost`, and
  timers; clears the heart penalty; revives any current ghosts to the respawn point; broadcasts
  `revenant.midnight`.

On **join** (`onJoin`), the heart penalty is re-applied; a ghost whose timer already elapsed is
revived immediately, otherwise it is put back into spectator.

## The heart penalty (`applyHeartPenalty`, `RevenantMod.java:276`)

Implemented as a permanent `MAX_HEALTH` attribute modifier keyed `revenant:death_penalty`:
`loss = min(heartsLost × healthLossPerDeath, maxHealth − minHealth)`. With defaults
(`maxHealth 20`, `minHealth 2`, `healthLossPerDeath 2`) each death removes 1 heart, down to a
1-heart floor. Health is clamped to the new maximum.

## The grave (`GraveData`, `GraveLootMenu`, `RevenantMod.openGrave`)

Right-clicking a grave chest (`onUseBlock`) or trying to break one (`PlayerBlockBreakEvents.BEFORE`,
which is blocked) prompts payment:

- The mod counts the player's `paymentItem` (default `minecraft:gold_block`); if they have fewer
  than `paymentCount` (default `2`), they are told how many are needed and nothing happens.
- On payment it removes the cost, fills a 54-slot container from the serialized grave items,
  removes the chest block and the `GraveData`, saves, and opens a **6-row chest GUI**
  (`GraveLootMenu`, a `GENERIC_9x6` `ChestMenu`) titled with the owner's name.
- Anything the looter **leaves in the menu** when they close it is dropped at the grave location
  (`GraveLootMenu.removed`), so loot is never destroyed.

Items are serialized/deserialized with `ItemCodec` (full component data, registry-aware).

## Commands (`RevenantCommands.java`)

| Command | Who | Effect |
| --- | --- | --- |
| `/revenant setspawn` | admin | Set the respawn point to your current position/orientation/dimension |
| `/revenant setspawn <x> <y> <z>` | admin | Set the respawn coordinates (dimension = caller's) |
| `/revenant spawn` | any | Show the configured respawn point |
| `/revenant status` | any | Show your deaths, current hearts, and whether you are a ghost |
| `/revenant revive <player>` | admin | Force-revive a ghost |
| `/revenant reset` | admin | Run the midnight reset now |

Admin commands are gated by the `revenant.admin` permission node (op level 2 fallback),
`RevenantCommands.isOp` (`RevenantCommands.java:122`).

## Configuration (`<world>/revenant/config.json`)

Loaded/rewritten on start (`RevenantConfig.java`); the respawn point is also editable in-game via
`/revenant setspawn`:

| Field | Default | Meaning |
| --- | --- | --- |
| `respawnDimension` | `minecraft:overworld` | Respawn (cemetery/hospital) dimension |
| `respawnX` / `respawnY` / `respawnZ` | `0.5 / 80.0 / 0.5` | Respawn coordinates |
| `respawnYaw` / `respawnPitch` | `0.0 / 0.0` | Respawn orientation |
| `respawnConfigured` | `false` | Set true once `/revenant setspawn` is used |
| `timerBaseSeconds` | `30` | Respawn timer for the first death this cycle |
| `timerIncrementSeconds` | `30` | Added per extra death this cycle |
| `paymentItem` | `minecraft:gold_block` | Item required to open a grave |
| `paymentCount` | `2` | How many `paymentItem` to open a grave |
| `maxHealth` | `20` | Full health (20 = 10 hearts) |
| `minHealth` | `2` | Health floor (2 = 1 heart) |
| `healthLossPerDeath` | `2` | Health removed per death (2 = 1 heart) |

### Persisted data (`<world>/revenant/`)

- `config.json` — the config above.
- `state.json` — per-player `PlayerData` (`deaths`, `heartsLost`, `ghost`, `reviveAtEpochMs`).
- `graves.json` — all open `GraveData` (position + serialized inventory).
- `lastreset.txt` — the last midnight-reset date.

## Dependencies

- **Fabric Loader** `>=0.19.2`, **Fabric API** `*`
- **fabric-permissions-api** (compile-only; LuckPerms at runtime) for `revenant.admin`
- **No Polymer** — Revenant adds no custom blocks; graves are vanilla chests and the loot menu is
  a vanilla chest GUI.

## Build

```bash
cd mods/revenant
./gradlew build          # JDK 21+ (release 25)
# → build/libs/revenant-1.0.0.jar
```

Place the jar in the server `mods/` folder with Fabric API (and LuckPerms for the admin node).
Server-only.

## Internationalization

All messages are resolved **server-side per player** from `Lang` (`Lang.java`) in
**FR / EN / DE / ES / IT**, off `player.clientInformation().language()` with an English fallback.
This is the per-player locale broadcast: even server-wide events (the midnight resurrection,
`revenant.midnight`) are sent to **each** player in **their own** client language. Keys cover the
death notice (`revenant.death`), the respawn countdown (`revenant.respawn.in`), revive/reset
(`revenant.revive.*`, `revenant.reset.done`), the grave (`revenant.grave.*`), spawn admin
(`revenant.spawn.*`), and status (`revenant.status*`).
