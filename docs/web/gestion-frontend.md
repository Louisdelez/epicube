# Gestion — React Front-end

The client for the management game lives in `web/gestion/app/` (a Vite + React 19
project). It is a **thin, optimistic client**: the server is authoritative for
all state; the front-end renders that state, plays juice, and fires actions.

* Entry: `app/src/main.jsx` mounts `<App/>` from `app/src/App.jsx`.
* Game logic data mirror: `app/src/game/gameData.js` + `app/src/game/catalog.js`.
* Everything visual/auditory: `app/src/game/{art.jsx,icons.jsx,juice.js,audioEngine.js,BlockScene.js}`.
* i18n: `app/src/game/{i18n.js,ui_strings.js,i18n_blocks.json,i18n_data.json}`.

```
app/
├── index.html              # Vite HTML shell
├── vite.config.js          # just @vitejs/plugin-react
├── package.json            # react 19, three, jszip, lucide-react
└── src/
    ├── main.jsx            # ReactDOM.createRoot(<App/>)
    ├── App.jsx             # App + Auth + Game (the whole UI, ~1800 lines)
    ├── index.css / App.css # styling (Discord-ish dark theme)
    └── game/
        ├── gameData.js     # client mirror of server data.js (costs, rates…)
        ├── catalog.js      # block/zone catalog (mirror of server catalog.js)
        ├── mining.js       # breakSeconds() (MC break-time formula) + crackStage()
        ├── BlockScene.js   # lazy Three.js textured cube + crack overlay
        ├── textures.js     # default /tex pack + browser-side .jar/.zip pack import
        ├── audioEngine.js  # WebAudio bus mixer, looped music/ambience samples
        ├── juice.js        # synth SFX, confetti, particle burst, shake, haptics
        ├── art.jsx         # WebP art wiring (zones, entities, mascot, banners)
        ├── icons.jsx       # lucide-react icon map (<Ico>, <EmojiIco>)
        ├── i18n.js         # language engine: mutate data names + t()
        └── ui_strings.js   # UI chrome strings, 5 languages
```

---

## Architecture

### Three React components

`App.jsx` exports a single `App` and contains three components
(`App.jsx:102`, `:141`, `:168`):

1. **`App`** — boots by fetching `/api/state`; if a session exists it renders
   `Game`, otherwise `Auth`. Also handles the Minecraft deep-link
   (`/link/<token>` → `/api/cargo/link-confirm`, `App.jsx:100`, `:109`).
2. **`Auth`** — login/register form (`App.jsx:141`). On success the server
   returns the full state which becomes `Game`'s `initial`.
3. **`Game`** — the entire playable UI. One giant component holding ~80 `useState`
   hooks plus refs; all tabs are inline JSX inside its `return`.

### Server-authoritative, refs-driven render loop

The client never computes coins or production for real — it **displays** what
the server sends and only animates between snapshots:

* A `requestAnimationFrame` loop (`App.jsx:457`, inside the mount `useEffect`)
  drives the mining bar, the smoothly-rolling coins counter, and the auto-break.
  It writes directly to DOM refs (`barRef`, `coinsRef`) to **avoid React
  re-renders every frame** (`App.jsx:462`–`:468`).
* `rt` (a ref, `App.jsx:198`) holds the live mining runtime: held state,
  progress, current block, pickaxe, efficiency, fortune, last pointer position.
* `sync` (a ref, `App.jsx:199`) holds the last authoritative `{coins, at, rate}`;
  `liveCoins()` (`App.jsx:376`) extrapolates the displayed value. (`rate` is
  always `0` server-side — there's no passive money — so the counter only jumps
  on real responses.)
* A `250 ms` heartbeat (`setHeartbeat`, `App.jsx:496`) forces periodic re-renders
  for timers; a `10 s` poll re-fetches `/api/state` (`App.jsx:497`).

### Optimistic updates reconciled via `applyState`

Every action calls the API and feeds the response through **`applyState(s)`**
(`App.jsx:378`), the single reconciliation point that pushes the authoritative
snapshot into all the React state setters and the refs.

The classic optimistic path is the **break**: when the bar fills, the loop
immediately bumps the local inventory and clears the bar, *then* calls
`/api/break`, and reconciles with `applyState` when the server answers
(`App.jsx:471`–`:491`):

```js
r.progress = 0;
if (qty > 0) setInventory(inv => ({ ...inv, [r.block.id]: (inv[r.block.id]||0)+qty }));
api("/break", {}).then(res => { if (res.ok) applyState(res.data); else r.breaking = false; });
```

`applyState` also detects **transitions** for celebrations: new achievements,
city level-ups, tab unlocks, prestige results, golden veins, daily rewards
(`App.jsx:407`–`:432`), each firing confetti / jingles / the mascot "cheer".

### The API helper

`api(path, body)` (`App.jsx:87`) does `fetch("/api"+path, {credentials:"include"})`,
POST when a body is given else GET, and returns `{ok, status, data}`. Every game
action is a one-liner wrapper around it (`App.jsx:520`–`:588`), e.g.
`buyMachine`, `sell`, `research`, `ship`, `doPrestige`, `customize`.

---

## The tab system

Tabs are revealed **progressively** (progressive disclosure / "U7"). The order
and keys are fixed (`App.jsx:31`):

```js
const TAB_KEYS = ["dash","mine","mach","up","gest","fact","manu","rd","contr",
  "ville","conc","ferme","logi","inv","herit"];
```

| key | tab | unlock condition (`computeUnlocked`, `App.jsx:311`) |
|-----|-----|------|
| `dash` | Bilan / dashboard | always |
| `mine` | Mine (the tap zone, zone selector, pickaxe shop) | always |
| `mach` | Machines (auto-miners) | always |
| `up` | Upgrades (efficiency/fortune) | always |
| `inv` | Inventory / Sac | always |
| `gest` | Workers & management | `workers>0 || machines≥1` |
| `fact` | Refineries | `machines≥2 || refineries>0` |
| `manu` | Manufacturing / assemblers | `refineries>0 || assemblers>0` |
| `ferme` | Farms | `workers>0 || machines≥2` |
| `logi` | Logistics / shipping | `refineries>0 || inventory kinds>3` |
| `rd` | R&D / tech tree | `labs>0 || assemblers>0 || refineries≥2` |
| `contr` | Contracts | `machines≥2 || refineries>0` |
| `ville` | City | `machines≥2 || refineries>0` |
| `conc` | Competition | `machines≥3 || refineries>0` |
| `herit` | Héritage / prestige | prestige potential ≥1, owned heritage, or any prestige done |

Unlocking is **monotonic** (`prevUnlocks`, `App.jsx:362`–`:369`): once shown a
tab stays shown, and a fresh unlock triggers a celebration. Locked tabs are
shown **greyed** with a human-readable requirement tooltip ("C11"), not hidden
(`App.jsx:825`–`:835`, `TABS_WITH_REQ` at `:38`, `tabReq` at `:39`). A persistent
**"next goal"** widget points at the single most relevant objective to avoid
14-tab paralysis (`nextGoal`, `App.jsx:328`; rendered at `:814`).

---

## Game data structures

The client mirrors the server's authoritative data so it can render costs,
rates, names and requirements **without a round-trip**. Source files:

* `app/src/game/catalog.js` — the full **block catalog** + **zones**
  (auto-generated from the Minecraft 26.1.2 jar; identical shape to the server's
  `catalog.js`). Each block: `{id, name, hardness, req, tier, value, tex, zone, weight}`.
* `app/src/game/gameData.js` — the rest of the economy mirror.

Key exports from `gameData.js`:

| Structure | What it is |
|-----------|-----------|
| `BLOCKS`, `ZONES` | re-exported from `catalog.js` |
| `TIERS` | rarity tiers with display `color`/`label`/`weight` (common…legendary) |
| `PICKAXES` | 6 pickaxes (wood→netherite): `mult`, `harvest`, `cost` |
| `MACHINES`, `MACHINE_UPKEEP` | 5 auto-miners (hand→laser): `rate`, `baseCost`, `growth` + per-day upkeep |
| `UPGRADES` | `efficiency` (max 5) and `fortune` (max 3) |
| `HOUSING`, `AMENITIES`, `WAREHOUSES` | workforce housing, quality-of-life, storage capacity |
| `REFINED`, `COOKED`, `RECIPE`, `REFINERIES` | refined goods + input→output recipes + 3 refinery tiers |
| `PRODUCTS`, `MANUFACTURE`, `ASSEMBLERS` | finished/intermediate goods + multi-input recipes (with `yield`) + 3 assembler tiers |
| `CROPS`, `ANIMAL_DROPS`, `MOB_DROPS`, `FARM_GOODS` | tradeable farm goods |
| `CROP_FARMS`, `RANCHES`, `MOB_FARMS` | farm facilities, `feedMult()` |
| `LAB`, `TECHS`, `TECH_BRANCHES`, `techUnlockable()` | R&D: lab + 12 techs across 4 branches |
| `VEHICLES`, `FUEL_PRICE`, `vehicleById()` | 4 transport modes × small/large (`cap`, `transitSec`, `fuel`) |
| `ALL_ITEMS`, `itemName()` | union of every sellable thing, by id |
| `spawnPercent()`, `machineCost()`, `upgradeCost()`, `costOf()`, etc. | display-time helpers (geometric pricing) |

> The client data is a **mirror for display only**. Authoritative values come
> from the server in each `/api/state`; the mirror exists so a fresh tab renders
> instantly and so the bulk-buy buttons can preview cost. Costs are geometric:
> `base × growth^owned` (`bulkCostC`, `App.jsx:72`; `maxAffordable`, `:73`;
> `BuyBtns` at `:74` renders ×1/×10/Max).

`mining.js#breakSeconds(block, pick, efficiency, haste)` replicates Minecraft's
break-time math (`mining.js:3`): damage-per-tick from speed/hardness, harvest
gate (`pick.harvest >= block.req`), ticks→seconds at 20 tps. `crackStage(frac)`
maps progress to a `destroy_stage_N` crack texture.

---

## The 3D block scene (lazy Three.js)

`BlockScene.js` renders the central mineable block as a **static 3/4-view
textured cube** with a crack overlay. It is loaded **lazily** so Three.js stays
out of the initial bundle ("U13"): the mount `useEffect` does
`import("./game/BlockScene.js").then(...)` (`App.jsx:450`) and **degrades
gracefully** — if WebGL is unavailable or the chunk fails, the whole game keeps
working (`App.jsx:452`–`:454`).

`BlockScene` (`BlockScene.js:17`):

* a single `BoxGeometry(2,2,2)` with `NearestFilter` pixel textures
  (`pixelTexture`, `:7`) so the MC look stays crisp;
* `setBlock(block)` swaps the 6 face materials to the block's `tex` (or a tier
  color if no texture), and "punches" a scale-pop;
* `setStage(n)` overlays the matching `destroy_stage_N` crack texture on a
  slightly larger cube;
* fixed lighting, no auto-spin; its own `requestAnimationFrame` loop;
* `dispose()` tears down on unmount.

---

## Audio engine, juice & SFX

Two layers, both gated by an `mt_mute` localStorage flag and a "reduce motion"
flag (`mt_reduce`), for accessibility and low-end devices.

### `juice.js` — synthesized SFX + visual juice

No assets required. Provides:

* **Synth SFX** via a WebAudio `blip()` oscillator: `playTap`, `playBreak`
  (pitch scales with rarity tier 0–4), `playCoin`, `playWin` (ascending
  arpeggio).
* **Visual juice**: `confetti(n)` (viewport rain), `burst(container,x,y,color,n)`
  (particle shards with gravity), `shake(el,intensity)` (screen shake),
  `vibrate(ms)` (haptics via `navigator.vibrate`).
* `resumeAudio()` lazily creates the `AudioContext` on first gesture; exposes
  `getCtx`, `setSfxOut`, `setSampleHook` so the richer engine can take over.

### `audioEngine.js` — bus mixer + looped samples

Extends `juice.js` with a real **bus mixer** (`master` → `music`/`amb`/`sfx`/`ui`
gain nodes) and **looped music/ambience** decoded from MP3 samples
(`audioEngine.js:14` `initAudio`). Highlights:

* **Sample hook** (`setSampleHook`, `:29`): tap/break/coin/win play real
  `.ogg` samples (round-robin variants + pitch jitter); synth from `juice.js` is
  the fallback if a sample 404s.
* **Adaptive music**: `musicForState({debtStage,onStrike,blockRate})`
  (`:126`) picks `main-crisis` / `main-busy` / `main-theme` / `main-calm`.
  `setAmbience("amb-"+zone)` follows the mining zone. Both are wired from
  `Game` effects (`App.jsx:270`–`:271`).
* **Ducking** (`duck`, `:134`): dips music for alerts; jingles
  (`playJingle`) for events, milestones, bankruptcy.
* **Volume sliders** (`applyVolumes`) read `mt_vol_master/music/sfx` from
  localStorage; **Page Visibility** fades master to silence when the tab is
  hidden (`:175`).

The first user gesture calls `initAudio()` and sets `audioReady` (`App.jsx:504`).
All audio code is best-effort: anything missing degrades to silence/synth.

---

## The i18n layer

5 languages: `["fr","en","de","es","it"]` (`i18n.js:17`). The strategy is
**two-pronged** (`i18n.js` header comment):

1. **Game DATA names** (block/item/zone/vehicle/tech/tier names, amenity descs)
   live as `name`/`label`/`desc` fields keyed by a stable `id`. `applyLang(lang)`
   (`i18n.js:42`) **snapshots the French originals once** then **mutates those
   fields in place** to the target language, looking translations up in
   `i18n_blocks.json` (blocks + zones) and `i18n_data.json` (items, tiers,
   upgrades, amenity descs, techs, branches, vehicle modes). Because
   `gameData`/`catalog` are ES-module singletons shared by reference everywhere
   (`ALL_ITEMS`, `itemName()`, …), **one mutation re-localizes the whole app**.
   French is the fallback for any missing key.
2. **UI chrome strings** live in `ui_strings.js` (`UI[lang]`, ~1220 lines, 5
   language blocks at `:8/:251/:494/:737/:980`) and are read via
   **`t("key.path", ...args)`** (`i18n.js:87`), which walks the dotted path,
   falls back to French, and fills `{0},{1}` placeholders.

`initLang(serverLang)` (`i18n.js:78`) resolves the language as
**server `profile.lang` > localStorage `mt_lang` > `navigator.language` > `fr`**.
`Game` applies the server-stored language once before first render
(`App.jsx:172`) and persists a manual switch back to the server via
`/api/profile/customize {lang}` (`changeLang`, `App.jsx:579`). Bumping a
`uiLang` state forces a re-render after a switch (`App.jsx:173`).

> The server holds its **own** copy of the item-name translations (loaded from
> the same `i18n_blocks.json`/`i18n_data.json`, copied next to `server.js` at
> deploy time) so it can localize event/contract messages per player. See
> [gestion-backend.md](gestion-backend.md#server-side-i18n).

---

## Texture pack import

The default texture pack is the bundled official 26.1.2 block textures under
`/tex/<name>.png` (`textures.js:7`, `DEFAULT_PACK`). Players can **import their
own pack**: `loadTexturePack(file)` (`textures.js:16`) lazily imports **JSZip**,
opens a resource-pack `.zip` **or** the version `.jar`, reads
`assets/minecraft/textures/block/*.png` **entirely in the browser** (nothing
uploaded or redistributed), and returns a name→objectURL cache. `importPack`
(`App.jsx:581`) wires it into the `BlockScene` and shows the imported count.

---

## Building & dev

From `web/gestion/app/`:

| Command | Effect |
|---------|--------|
| `npm run dev` | Vite dev server (HMR) |
| `npm run build` | production build → `dist/` |
| `npm run preview` | serve the built `dist/` |
| `npm run lint` | ESLint (`eslint.config.js`) |

In production the built `dist/` is served by the **Fastify back-end**
(`server.js`, `@fastify/static` from `FRONTEND_DIR`), with a SPA fallback to
`index.html` for non-`/api` routes (`server.js:1768`). During dev, API calls go
to `/api/...` on the same origin; configure a proxy or run the back-end
alongside. The `deploy.sh` script builds and ships `dist/` to the server.

### Front-end deps (`app/package.json`)

`react`/`react-dom` ^19.2.6 · `three` ^0.184 (lazy 3D) · `jszip` ^3.10 (lazy
pack import) · `lucide-react` ^1.20 (icons) · Vite ^8 + `@vitejs/plugin-react`.
