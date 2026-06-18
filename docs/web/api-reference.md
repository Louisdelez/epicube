# Gestion — HTTP API Reference

Complete reference for every HTTP endpoint registered in
`web/gestion/app-server/server.js`. All routes are under `/api`.

## Conventions

* **Auth** column:
  * **session** — requires the `sid` session cookie (set on `.epicube.ch`).
    Handlers call `currentPlayer(req)` and return `401 {error:"unauthenticated"}`
    if absent.
  * **cargo-key** — requires the `x-cargo-key` request header to equal the
    server's `CARGO_KEY` (the Minecraft bridge); else `403 {error:"forbidden"}`.
  * **rate-limited** — `/api/register` & `/api/login` are also IP rate-limited
    (20/min → `429`).
  * **none** — no auth.
* **Body**: all POSTs take `application/json`. GETs take none.
* **Returns**: unless noted, mutating routes return the full **game state object**
  from `buildState(player)` (the same shape as `GET /api/state`). The fields are
  enumerated at the bottom under [State object](#the-state-object).
* **Common errors**: `402 too_poor` (not enough coins), `400 invalid`
  (bad/unknown id), `409` (conflict, e.g. no housing / over limit / all busy),
  `403 frozen` (purchase blocked: debt ≥ 50% of credit limit).
* Mutating POSTs are **serialised per player** by a mutex and run `accrue()` (and
  often the lazy producers) before applying.

`reqN(body)` clamps the optional bulk-buy `n` to `1..1000`; cost is geometric
(`base × growth^owned`).

---

## Auth & session

| Method | Path | Body | Auth | Description |
|--------|------|------|------|-------------|
| POST | `/api/register` | `{username, password}` | none, rate-limited | Create account (username `^[\w]{3,20}$`, password ≥4). Hashes with scrypt, creates a session, sets the `.epicube.ch` cookie, returns state. `409 taken`, `400 invalid`. (`server.js:1080`) |
| POST | `/api/login` | `{username, password}` | none, rate-limited | Verify scrypt hash, create session, set cookie, return state. `401 bad_credentials`. (`:1095`) |
| POST | `/api/logout` | `{}` | none | Delete the session row, clear the cookie. `{ok:true}`. (`:1107`) |
| GET | `/api/state` | — | session | Return the full current game state (runs the whole accrue/produce/persist pipeline). `401` if no session. (`:1113`) |

---

## Game actions (mining / selling)

| Method | Path | Body | Auth | Description |
|--------|------|------|------|-------------|
| POST | `/api/break` | `{}` | session | Break the current block. Validates a min wall-clock time per block (anti-cheat: `429 too_fast {waitMs}` if too soon). On harvest, drops `1 + fortune` into inventory (no coins), then serves a fresh weighted block from the zone. (`:1233`) |
| POST | `/api/zone` | `{zone}` | session | Switch mining zone (validated), serve a fresh block from it. (`:1260`) |
| POST | `/api/sell` | `{id}` | session | Sell **all** of one good through the dynamic market (price falls with saturation). `400 empty` if none held. (`:1550`) |
| POST | `/api/sell-all` | `{}` | session | Sell the entire inventory at market. (`:1566`) |
| POST | `/api/shop/pickaxe` | `{index}` | session | Buy a better pickaxe (`index` must be > current and valid). (`:1585`) |

---

## Auto-miners & upgrades

| Method | Path | Body | Auth | Description |
|--------|------|------|------|-------------|
| POST | `/api/buy/machine` | `{id, n?}` | session, *purchase* | Buy `n` of an auto-miner (geometric bulk cost). (`:1271`) |
| POST | `/api/buy/upgrade` | `{type}` | session, *purchase* | Buy one level of `efficiency` or `fortune`. `400 maxed` at cap. (`:1286`) |

---

## Workforce management

| Method | Path | Body | Auth | Description |
|--------|------|------|------|-------------|
| POST | `/api/hire` | `{}` | session, *purchase* | Hire one worker (geometric cost). `409 no_housing` if at housing capacity. (`:1302`) |
| POST | `/api/wage` | `{level}` | session | Set the wage level (0.6–2.0): higher pay lifts morale (ends strikes) but costs more/day. (`:1317`) |
| POST | `/api/buy/housing` | `{id, n?}` | session, *purchase* | Buy `n` housing units (raises worker capacity). (`:1325`) |
| POST | `/api/buy/amenity` | `{id, n?}` | session, *purchase* | Buy `n` amenities (comfort → morale). (`:1382`) |
| POST | `/api/buy/warehouse` | `{id, n?}` | session, *purchase* | Buy `n` warehouses (raises finite storage cap). (`:1340`) |

---

## Bank (loans / debt)

| Method | Path | Body | Auth | Description |
|--------|------|------|------|-------------|
| POST | `/api/loan/borrow` | `{amount}` | session | Borrow a fixed tier (25k/100k/500k/2M). `400 invalid`, `409 over_limit` (loan would exceed credit limit). (`:1355`) |
| POST | `/api/loan/repay` | `{amount?}` | session | Repay the loan (defaults to the full loan, capped by cash). `400 no_loan`. (`:1368`) |

> Borrow/repay/sell stay open even when purchases are frozen, so the player can
> climb out of debt.

---

## Production (refining, manufacturing, R&D)

| Method | Path | Body | Auth | Description |
|--------|------|------|------|-------------|
| POST | `/api/buy/refinery` | `{id, n?}` | session, *purchase* | Buy `n` refineries (raw→refined throughput). (`:1397`) |
| POST | `/api/buy/assembler` | `{id, n?}` | session, *purchase* | Buy `n` assemblers (refined→product throughput). (`:1412`) |
| POST | `/api/craft` | `{target}` | session | Choose the single product the assembly lines build (or `null` to stop). `400 invalid`. (`:1454`) |
| POST | `/api/buy/lab` | `{}` | session, *purchase* | Buy one R&D lab (research points/s). (`:1427`) |
| POST | `/api/research` | `{id}` | session | Unlock a tech. `409 locked` (prereqs unmet), `402 not_enough_rp`. (`:1440`) |

---

## Contracts

| Method | Path | Body | Auth | Description |
|--------|------|------|------|-------------|
| POST | `/api/contract/accept` | `{id}` | session | Accept an offered contract (sets a 3-day deadline). `404 not_found`. (`:1503`) |
| POST | `/api/contract/fulfill` | `{id}` | session | Deliver an active contract from stock for its reward. `404 not_found`, `409 not_enough`. (`:1513`) |
| POST | `/api/contract/decline` | `{id}` | session | Remove an offered contract from the board. (`:1529`) |

---

## City & competition

| Method | Path | Body | Auth | Description |
|--------|------|------|------|-------------|
| POST | `/api/city/supply` | `{good}` | session | Supply all held units of a demanded good to the City (85% of spot, no saturation; grants XP, levels the City). `400 not_demanded`/`empty`. (`:1465`) |
| POST | `/api/compete` | `{good}` | session | Run a marketing campaign to push a rival back on a flooded good (costs ~5% of the credit limit, min 20k). `400 no_competitor`, `402 too_poor`. (`:1488`) |

---

## Logistics (vehicles, fuel, shipping)

| Method | Path | Body | Auth | Description |
|--------|------|------|------|-------------|
| POST | `/api/buy/vehicle` | `{id, n?}` | session, *purchase* | Buy `n` transport vehicles (each owned unit = one extra shipment in flight). (`:1598`) |
| POST | `/api/buy/fuel` | `{qty}` | session, *purchase* | Buy `qty` fuel units (`FUEL_PRICE` coins each). (`:1613`) |
| POST | `/api/ship` | `{vehicle, good}` | session | Dispatch a shipment: loads up to the vehicle's capacity from stock, burns fuel, arrives after the mode's fixed transit time → becomes a pending Minecraft delivery. `409 no_vehicle`/`all_busy`/`no_fuel`, `400 empty`. (`:1626`) |

---

## Farms

| Method | Path | Body | Auth | Description |
|--------|------|------|------|-------------|
| POST | `/api/buy/field` | `{id, n?}` | session, *purchase* | Buy `n` crop fields. (`:1668`, via `buyFarmFacility`) |
| POST | `/api/buy/ranch` | `{id, n?}` | session, *purchase* | Buy `n` ranches (consume crop feed; underfed → 30% output). (`:1669`) |
| POST | `/api/buy/mobfarm` | `{id, n?}` | session, *purchase* | Buy `n` mob farms (no feed; high cost, high-value drops). (`:1670`) |

---

## Profile / customization

| Method | Path | Body | Auth | Description |
|--------|------|------|------|-------------|
| POST | `/api/profile/customize` | `{companyName?, emblem?, theme?, mode?, lang?}` | session | Update cosmetics + difficulty mode + UI language (each field validated against its allow-list). (`:1220`) |
| POST | `/api/automation/buy` | `{id}` | session | Buy an automation module (one-time, coins), enabled by default. `400 owned`, `402 too_poor`. (`:1194`) |
| POST | `/api/automation/toggle` | `{id}` | session | Toggle an owned automation on/off. `400 not_owned`. (`:1208`) |

---

## Leaderboard, golden vein, prestige

| Method | Path | Body | Auth | Description |
|--------|------|------|------|-------------|
| GET | `/api/leaderboard` | — | session | 3 boards (wealth / tonnage mined / fortune earned): top-10 + this player's rank/value. (`:1126`) |
| POST | `/api/golden/collect` | `{id}` | session | Collect the golden vein (validates the token + window) → a production frenzy (78% ×3/60s, 22% ×7/30s). No-op if invalid/expired. (`:1149`) |
| POST | `/api/prestige` | `{path}` | session | Ascend: bank `(potential − claimed)` Héritage, pick a voie, wipe the run. `400 not_enough`/`no_path`. (`:1160`) |
| POST | `/api/heritage/buy` | `{id}` | session | Spend Héritage on a meta-upgrade (gated by lifetime-claimed `req`). `400 invalid`/`owned`, `403 locked`, `402 too_poor`. (`:1179`) |

---

## Cargo bridge (Minecraft mod)

| Method | Path | Body | Auth | Description |
|--------|------|------|------|-------------|
| POST | `/api/cargo/code` | `{}` | session | Generate a short code (10-min TTL) for the player to type in Minecraft. Returns `{code, ttlMs}`. (`:1674`) |
| POST | `/api/cargo/unlink` | `{}` | session | Unbind the Minecraft account from this web account. (`:1682`) |
| POST | `/api/cargo/link-confirm` | `{token}` | session | Bind via the in-game clickable-link token (no code typing). `404 bad_token`. Returns `{ok, mcName, username}`. (`:1692`) |
| POST | `/api/cargo/link-token` | `{uuid, name}` | cargo-key | Mod mints a one-time binding URL (`PUBLIC_BASE/link/<token>`, 10-min TTL) to send the player in chat. Returns `{url, ttlMs}`. (`:1711`) |
| POST | `/api/cargo/link` | `{code, uuid, name}` | cargo-key | Mod binds a Minecraft account via the typed code. `404 bad_code`. Returns `{ok, username}`. (`:1722`) |
| POST | `/api/cargo/claim` | `{uuid}` | cargo-key | Atomically claim all pending deliveries for the linked player. Returns `{ok, username, items[], convoys[], count}`. `404 not_linked`. (`:1738`) |
| POST | `/api/cargo/pending` | `{uuid}` | cargo-key | Report (without claiming) pending deliveries. Returns `{ok, username, items[], convoys}`. `404 not_linked`. (`:1755`) |

---

## Non-API routes

| Method | Path | Description |
|--------|------|-------------|
| (static) | `/*` | `@fastify/static` serves the built SPA from `FRONTEND_DIR`. Hashed assets are `immutable`; HTML must revalidate. (`server.js:326`) |
| (any) | `/<not found>` | SPA fallback → `index.html` (non-`/api` only; `/api/*` 404s as JSON). (`server.js:1768`) |
| OPTIONS | `/api/*` | CORS preflight (204) for the allow-listed origins. (`server.js:390`) |

---

## The state object

`buildState(player)` (`server.js:908`–`:1072`) returns one big JSON snapshot the
client reconciles via `applyState`. Notable fields:

* identity / cosmetics: `username`, `profile{companyName,emblem,theme,mode,lang,modes,emblems,themes}`
* economy: `coins`, `loan`, `creditLimit`, `debtStage` (0 ok · 1 alert · 2 frozen
  · 3 seizure), `loanTiers`, `finances`, `dailyCharges`, `nextBillIn`, `billed`,
  `ratePerSec` (always 0 — no passive money), `blockRate` (blocks/s auto-mined)
* inventory & market: `inventory{id:qty}`, `prices{id:factor}`, `storage{used,cap}`,
  `stockValue`, `offlineBlocks`
* mining: `block`, `pickIndex`, `efficiency`, `fortune`, `machines`, `zone`, `zones`
* workforce: `workers`, `housing`, `amenities`, `capacity`, `qol`, `wageLevel`,
  `onStrike`
* production: `refineries`/`refineRate`, `assemblers`/`assembleRate`,
  `craftTarget`, `bottleneck`, `fields`/`ranches`/`mobFarms`,
  `cropRate`/`appetite`/`feedCov`
* logistics: `vehicles`, `fuel`, `busy`, `shipments[]`, `deliveries[]`,
  `cargo{linked,name}`
* systems: `contracts[]`, `city{level,xp,xpToNext,demands,sellMult,rewardMult}`,
  `competitors[]`, `campaignCost`
* R&D: `labs`, `labCost`, `researchPoints`, `researchRate`, `unlocks[]`, `techMods`
* meta & rewards: `stats{blocks,earned,sold,days}`, `achievements[]`/`achieveMult`,
  `heritage{...}`, `prestigeResult`, `automations[]`, `quests[]`/`questAllDone`/
  `questClaimed`, `loginStreak`/`dailyReward`, `goldenVein`/`goldenReward`
* events: `events[]`, `newEvents[]`, `timedActive[]`, `timedUpcoming[]`, `history[]`
  (last 30 closed days), `dayRev`

All player-facing strings in these arrays are localized to `player.lang` at
build time (see [server-side i18n](gestion-backend.md#server-side-i18n)).
