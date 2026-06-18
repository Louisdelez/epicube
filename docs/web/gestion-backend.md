# Gestion — Fastify Back-end

The authoritative game server lives in `web/gestion/app-server/`:

| File | Role |
|------|------|
| `server.js` (~1780 lines) | Fastify app: DB schema, auth, per-tick state engine, all routes, the Minecraft bridge, server-side i18n |
| `data.js` (~610 lines) | Authoritative economy data + pure formulas (costs, rates, market, events, prestige, modes) |
| `catalog.js` | Auto-generated block catalog + zones (from the MC 26.1.2 jar) |
| `package.json` | `fastify` ^5, `@fastify/cookie`, `@fastify/static`, `pg` ^8 — `npm start` = `node server.js` |

The server is the **single source of truth**. The browser only displays what the
server computes; nothing about coins/production is trusted from the client.

```
                    POST /api/<action>           ┌── per-player mutex (acquireLock)
   React client ───────────────────────────────▶ │   read player row from PG
   (credentials: include)                        │   accrue() + lazy producers
   GET  /api/state (10s poll)                     │   apply the action's mutation
                                                  │   buildState() → persist() → JSON
                                                  └── release mutex
                    x-cargo-key header
   Minecraft mod ──────────────────────────────▶ /api/cargo/* (link, claim, pending…)
```

---

## Configuration (env vars)

| Var | Default | Purpose |
|-----|---------|---------|
| `DATABASE_URL` | — | PostgreSQL connection string for `pg.Pool` (`server.js:157`) |
| `PORT` | `8100` | listen port (`server.js:152`) |
| `FRONTEND_DIR` | `/opt/minetycoon/dist` | static SPA dir served by `@fastify/static` (`server.js:153`) |
| `PUBLIC_BASE` | `https://gestion.epicube.ch` | base URL for the in-game clickable link (`server.js:154`) |
| `CARGO_KEY` | `""` | shared secret authenticating the Minecraft bridge mod (`server.js:155`) |

The Fastify instance has `bodyLimit: 16KB` and `trustProxy: true` (the real
client IP comes from `X-Forwarded-For` behind the Nginx proxy; port 8100 is
LAN-only) (`server.js:324`).

---

## The server-authoritative model

### One PostgreSQL `players` row per account

`initDb()` (`server.js:160`) creates a small base schema then evolves the wide
`players` table via a long run of **`ALTER TABLE ... ADD COLUMN IF NOT EXISTS`**
migrations (`server.js:179`–`:263`) — idempotent, run on every boot, so the
schema upgrades in place without a migration tool. The table ends up with ~64
columns: identity (`username`, `pass_hash`, `pass_salt`), economy
(`coins`, `loan`, `pick_index`, `current_block`), the JSONB inventories of every
system (`machines`, `refineries`, `assemblers`, `vehicles`, `warehouses`,
`housing`, `amenities`, `fields`, `ranches`, `mob_farms`, `automations`),
fractional-production carries (`mine_frac`, `farm_frac`), timestamps
(`last_accrual`, `last_mine`, `last_refine`, `last_manufacture`, `last_farm`,
`last_research`, `last_bill_day`), meta-progression (`heritage*`,
`prestige_count`, `unlocks`, `city_level/xp`), lifetime stats
(`stat_blocks/earned/sold`), daily quest counters, the golden-vein token, the
Minecraft binding (`mc_uuid`, `mc_name`, `cargo_code`), cosmetics
(`company_name`, `emblem`, `theme`, `game_mode`) and `lang`.

Side tables: `inventory(player_id, block_id, qty)`, `sessions(token, player_id)`,
`shipments`, `deliveries`, `contracts`, `cargo_links` (`server.js:172`–`:213`).

### `accrue` / lazy producers / `persist`

Every request that touches state runs the same pipeline, centralised in
**`buildState(player)`** (`server.js:908`):

```
accrue            → bill daily operating costs, roll events, daily reward/quests reset
accrueResearch    → labs mint research points over wall-clock time
autoMine          → machines+workers mint blocks into inventory (offline-capped)
refine            → refineries convert raw → refined goods
manufacture       → assemblers build the chosen product from refined inputs
farm              → fields/ranches/mob-farms mint farm goods
processShipments  → arrived shipments become pending Minecraft deliveries
manageContracts   → keep ~3 offers, fail overdue ones
maybeGolden       → spawn/expire the golden vein
runAutomation     → optional auto-sell / auto-contract modules
persist           → one big UPDATE of the players row
```

All producers are **lazy/offline**: they credit `elapsed = min(now-last, OFFLINE_CAP_MS)`
where `OFFLINE_CAP_MS = 4h` (`data.js:301`). Sub-unit output is carried in
`mine_frac`/`farm_frac` so slow producers never lose fractions
(`autoMine`, `server.js:647`; `farm`, `:769`). `persist(player)`
(`server.js:841`) writes all ~64 columns in a single parameterised `UPDATE`.

> **Operating costs are billed once per real day** (a daily invoice at
> Paris-midnight), **not** per second (`accrue`, `server.js:435`; `realDay`/
> `dayDiff` at `:503`). `accrue` computes the day's bill, applies loan interest
> (1.5%/day), rolls a ~28% chance of a random setback, manages timed crises,
> closes the day into a 30-day `history`, grants the daily login-streak reward
> (a **production boost**), and resets the daily quests.

### Per-player mutex (anti double-spend)

The read→spend→persist sequence is not atomic, so every **mutating** POST is
serialised per player by a promise-chain mutex (`acquireLock`, `server.js:340`).
A `preHandler` hook (`server.js:398`) looks up the session, acquires the lock,
and releases it in `onResponse` (`server.js:418`). This prevents concurrent
calls from double-spending coins.

### Other P7 hardening

* **Auth rate-limit**: a per-IP sliding window (20 hits/min) on
  `/api/register` and `/api/login` (`rateLimitAuth`, `server.js:352`).
* **Purchase freeze (F-H)**: spending endpoints (`PURCHASE_PATHS`,
  `server.js:371`) are blocked with `403 frozen` when debt ≥ 50% of the credit
  limit; borrow/repay/sell stay open so the player can climb out
  (`server.js:409`).
* **Security headers** on every response (`onSend`, `server.js:375`).
* **CORS** for the public site with credentials (`server.js:383`).
* **Global error handler** logs and returns clean JSON (`server.js:420`).

---

## Auth

* **Passwords**: `node:crypto` **scrypt** with a random 16-byte salt, 64-byte
  hash (`hashPw`/`verifyPw`, `server.js:313`–`:320`); comparison is
  constant-time via `timingSafeEqual`.
* **Sessions**: a random 24-byte hex token row in `sessions`; the cookie `sid`
  is set on **domain `.epicube.ch`** so it's shared with the public site, with
  `httpOnly`, `sameSite:lax`, `secure`, 1-year max-age (`setSession`,
  `server.js:1074`).
* **Register/login** return the full `buildState` so the client boots
  immediately (`server.js:1080`, `:1095`). Logout deletes the session row and
  clears the cookie (`:1107`).
* `currentPlayer(req)` (`server.js:426`) joins `sessions`→`players` by the
  `sid` cookie; every game route 401s without it.

---

## The economy systems

> **Core rule: no passive/free money.** Production systems only mint **goods**;
> coins come **only** from selling those goods (and contracts/City supply, which
> are sales). Every "reward" is a production or price **boost**, never a coin
> handout. This is asserted throughout `data.js` (e.g. `productionRate`
> comment at `:419`) and `server.js`.

### Production chains

| System | Data | Server fn |
|--------|------|-----------|
| **Mining** (manual + auto) | `BLOCKS`, `PICKAXES`, `MACHINES`, `UPGRADES` | `/api/break`, `autoMine` |
| **Refining** raw→refined | `REFINED`, `RECIPE`, `REFINERIES` | `refine` |
| **Manufacturing** | `PRODUCTS`, `MANUFACTURE`, `ASSEMBLERS` | `manufacture` (recursive intermediates, reports the bottleneck) |
| **Farms** | `CROP_FARMS`, `RANCHES`, `MOB_FARMS` | `farm` (ranches need crop feed; underfed = 30%) |
| **Workers** | `HOUSING`, `AMENITIES`, wage level | morale → output; a **strike** (morale < 0.35) zeroes output but still owes wages |
| **Storage** | `WAREHOUSES` | finite capacity; mined blocks overflow (lost) when full |

### Dynamic market (sell)

Selling a good depresses its spot price; it recovers over time (25-min
half-life) — forcing diversification (`MARKET`, `marketSell`, `decaySat`,
`priceFactor`, `data.js:439`–`:453`; `applyMarketSale`, `server.js:1537`). The
final sell multiplier stacks **timed events × tech × City × competition ×
Héritage** and floors at ≥1 coin per non-empty sale.

### Events & timed crises

* **Daily setbacks** (`rollEvent`, `server.js:268`): only *negative* events
  (breakdown, fine, accident, burglary, blackout, collapse) — scaled to the
  daily cost so money never appears from nowhere. ~28% chance per day-crossing.
* **Timed crises/booms** (`TIMED_EVENTS`, `data.js:457`): market crash/boom shift
  **prices**; breakdown/bonanza shift **production**, for a window. Crashes/booms
  are **telegraphed** ahead (`rollTimedEvent`, `:464`; `pruneTimed`/`activeTimed`/
  `upcomingTimed`/`timedPriceMult`/`timedProdMult`, `:533`–`:537`).

### Contracts (F-F)

Fixed-price timed orders at a premium over spot, with a penalty if missed
(`CONTRACT_GOODS`, `genContractTerms`, `data.js:474`). The board keeps ~3 offers,
fails overdue active contracts (`manageContracts`, `server.js:816`); accept /
fulfill / decline endpoints at `server.js:1503`–`:1534`. City level scales
contract rewards (`cityRewardMult`).

### City (F-G)

A bulk buyer at 85% of spot but with **no saturation** — dumping to the City
beats crashing the market. Supplying it grants XP, leveling it up, which unlocks
more demanded goods and small price/contract bonuses (`CITY_*`,
`cityXpToNext`/`cityDemands`/`citySellMult`/`cityRewardMult`, `data.js:499`–`:508`;
`/api/city/supply`, `server.js:1465`).

### Competition (F-I)

AI rival miners flood certain goods, pushing **those** spot prices down; they
rotate targets daily so the answer is to diversify or route via City/contracts.
A marketing campaign pushes a rival back (`genCompetitors`/`evolveCompetitors`/
`compPriceMult`, `data.js:513`–`:531`; `/api/compete`, `server.js:1488`).

### R&D / tech tree (F-E)

Labs mint research points over time; 12 techs in 4 branches (Automation, Market,
Engineering, Science) spend them on permanent global bonuses (production, price,
−upkeep, +research speed) with prerequisites (`LAB`, `TECHS`, `techBonuses`,
`data.js:306`–`:335`; `/api/buy/lab`, `/api/research`).

### Logistics (P5)

8 vehicles across 4 transport modes × small/large, each a fixed real-world
delivery time and fuel cost (`VEHICLES`, `data.js:125`). A shipment removes goods
from inventory and, on arrival, becomes a **pending Minecraft delivery**
(`/api/ship`, `processShipments`).

### Bankruptcy / debt

The balance can go **negative** (a national-debt model): negative balances
compound interest daily (`DEBT_INTEREST = 4%/day`, `server.js:501`). Past the
credit limit, after a 1-day grace, the bank **seizes assets** (liquidated at
50%) to bring debt back to ~80% of the limit (`seizeAssets`, `server.js:283`;
applied in `accrue`, `:471`). Voluntary bank loans (1.5%/day) are cheaper than
the overdraft (`LOANS`, `creditLimit`, `data.js:337`).

### Prestige / Héritage (B7–B9)

The endgame meta-layer. Héritage is a meta-currency monotonic with all-time
earnings (`heritagePotential = floor(cbrt(stat_earned / 1e6))`, `data.js:563`).
Ascending (`/api/prestige`, `server.js:1160`) banks `(potential − claimed)`,
picks a **voie/path** (Industrie/Négoce/Tech/Agro), and wipes the run
(`resetRun`, `server.js:888`) while keeping identity, lifetime stats,
achievements, the Minecraft link, daily streak, and the whole Héritage tree.
Spendable Héritage buys meta-upgrades gated by a lifetime-claimed threshold
(`HERITAGE_UPGRADES`/`HERITAGE_PATHS`/`heritageMods`, `data.js:567`–`:594`;
`/api/heritage/buy`, `server.js:1179`). All mods fold into the global
prod/price/upkeep/research multiplier stacks (`heritageMult`, `server.js:627`).

### Achievements (A2)

14 achievements derived from lifetime stats; each grants a small **cumulative
production bonus** (Cookie-Clicker style). `achieveState` computes the unlocked
set + multiplier on every `buildState` (`ACHIEVEMENTS`, `data.js:541`;
`achieveState`, `server.js:529`).

### Daily quests (A3)

3 rotating daily quests (mine 300 / earn 5000 / sell 150), reset at midnight by
`accrue`. Completing all three grants a one-day production boost — **never
money** (`questState`, `server.js:542`; granted in `buildState`, `:929`).

### Leaderboards (A5)

3 boards (wealth / tonnage mined / fortune earned): top-10 + this player's own
rank, exploiting the multiplayer DB (`/api/leaderboard`, `server.js:1126`).

### Golden vein (A6)

A rare "filon d'or" spawns server-side at random intervals; the player must
click it in its 22-s window to collect a production **frenzy** (78% ×3/60s,
22% ×7/30s) — never money. Server-authoritative token prevents forgery
(`maybeGolden`/`grantGoldenFrenzy`, `server.js:559`/`:577`;
`/api/golden/collect`, `:1149`). An optional automation drone can auto-collect.

### Automation modules (C10) & difficulty (C12)

Optional modules bought once with coins then toggled: auto-sell surplus,
auto-collect golden vein, auto-fulfill contracts (`AUTOMATIONS`, `data.js:598`;
`runAutomation`, `server.js:589`). Difficulty modes (chill/normal/hardcore) tune
upkeep, debt rate and whether the bank can seize (`GAME_MODES`, `data.js:606`);
cosmetics are emblems/themes/company name (`/api/profile/customize`).

---

## Minecraft bridge

Links a Minecraft account to a web account and delivers shipped cargo into the
game. Two halves:

* **Web-side** (session-cookie auth): `/api/cargo/code` generates a short code to
  type in MC; `/api/cargo/link-confirm` binds via the in-game clickable-link
  token; `/api/cargo/unlink` (`server.js:1674`–`:1703`).
* **Mod-side** (authenticated by the `x-cargo-key` header, `cargoAuthed`,
  `server.js:1706`): `/api/cargo/link-token` mints a one-time binding URL and
  sends it to the player in chat; `/api/cargo/link` binds via the typed code;
  `/api/cargo/claim` atomically takes all pending deliveries (per-convoy
  granularity for the mod's gold-tax / loss rolls); `/api/cargo/pending` reports
  pending items (`server.js:1711`–`:1765`).

A shipment that arrives (`processShipments`) creates a `deliveries` row; the mod
claims it the next time the player runs `/cargo claim` in Minecraft.

---

## Server-side i18n

The server localizes **player-facing messages** per `player.lang`
(`["fr","en","de","es","it"]`, default `fr`):

* **`SRV` table** (`server.js:37`): event/crisis/error/leaderboard/quest labels,
  filled via `srv(key, lang, args)` (`:70`). Event-log entries carry a stable
  `key` (+ `args`) so `.msg`/`.label` can be **re-localized at response time**
  for the viewer's language (`locEvent`/`locTimed`, `:80`/`:89`) — the stored
  French string is the backward-compat fallback.
* **`GDTR` table** (`server.js:100`): server-side **data** strings —
  achievement and Héritage-upgrade/path names & descriptions — read via
  `gd(id, field, lang, fb)` (`:132`).
* **Item-name translations** (`ITEM_TR`, `server.js:140`): loaded from
  `i18n_blocks.json` + `i18n_data.json` copied next to `server.js` at deploy
  time (the same files the client uses); `goodName(id, lang)` (`:146`) localizes
  block/item names for contract-miss messages, falling back to the French
  `data.js` name when no translation/file exists.

For the complete endpoint list, see [api-reference.md](api-reference.md).
