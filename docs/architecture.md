# Architecture

This is the big-picture view of how Epicube fits together. For hands-on setup
see [getting-started.md](getting-started.md); for production hosting see
[deployment.md](deployment.md); for the language system see [i18n.md](i18n.md);
for the client pack see [modpack.md](modpack.md).

## What Epicube is

Epicube is a complete, production-deployed Minecraft **26.1.2 / Fabric** survival
ecosystem made of four moving parts:

1. **A Minecraft server** running four **server-side** Fabric mods.
2. **A web management game** ("Gestion" / Mine Tycoon) — a React front-end, a
   Fastify back-end and a PostgreSQL database.
3. **A bridge** that wires the web game into the live Minecraft world: goods
   produced in the app materialize as real chests in-game via the Cargo `Depot`
   block.
4. **A public website** ([epicube.ch](https://epicube.ch)) that ties accounts
   together, documents the server, and serves the client modpack.

Everything — game, website, in-game chat — is available in **5 languages**
(FR / EN / DE / ES / IT).

| Public surface | Address |
| --- | --- |
| Website | `epicube.ch` |
| Management game | `gestion.epicube.ch` |
| Minecraft server | `mc.epicube.ch` |

## Topology

```
                          ┌──────────────────────────────────────────────┐
                          │                  PLAYER                        │
                          │   vanilla MC client            web browser     │
                          └───────┬──────────────────────────┬────────────┘
                                  │ Minecraft protocol        │ HTTPS
                                  │ (mc.epicube.ch)            │
                                  ▼                            ▼
            ┌──────────────────────────────────┐   ┌────────────────────────┐
            │     MINECRAFT SERVER (Fabric)     │   │   WEBSITE (epicube.ch) │
            │                                   │   │   single-file SPA · Node│
            │  ┌─────────┐ ┌────────┐ ┌───────┐ │   └───────────┬────────────┘
            │  │  Aegis  │ │Revenant│ │  Auc- │ │               │ calls /api,
            │  │ claims+ │ │ ghost  │ │ tion  │ │               │ shares the
            │  │ energy  │ │hardcore│ │ House │ │               │ .epicube.ch
            │  └─────────┘ └────────┘ └───────┘ │               │ session cookie
            │  ┌─────────────────────────────┐  │               │
            │  │   Cargo  (Depot block)      │  │               ▼
            │  │   ── web ⇄ MC bridge ──     │  │   ┌────────────────────────┐
            │  └──────────────┬──────────────┘  │   │  GAME BACK-END         │
            │   Polymer renders all custom      │   │  gestion.epicube.ch    │
            │   content to vanilla clients      │   │  Fastify (Node)        │
            └──────────────────┼────────────────┘   │  ┌──────────────────┐  │
                               │ HTTP + x-cargo-key  │  │  REST /api/...   │  │
                               │ (link / pending /   │  │  /api/cargo/*    │◄─┘
                               │  claim)             │  └────────┬─────────┘  │
                               └─────────────────────►           │            │
                                                     │           ▼            │
                                                     │  ┌──────────────────┐  │
                                                     │  │   PostgreSQL      │ │
                                                     │  │  players,         │  │
                                                     │  │  deliveries,      │  │
                                                     │  │  cargo_links,     │  │
                                                     │  │  sessions         │  │
                                                     │  └──────────────────┘  │
                                                     └────────────────────────┘
```

In Mermaid:

```mermaid
flowchart TB
  subgraph Player
    MC[Vanilla MC client]
    BR[Web browser]
  end

  subgraph MCServer["Minecraft server · Fabric 26.1.2"]
    AEGIS[Aegis]
    REV[Revenant]
    AH[Auction House]
    CARGO[Cargo · Depot block]
    POLY[[Polymer renders custom content to vanilla clients]]
  end

  subgraph Web["Web tier"]
    SITE[Website · epicube.ch]
    API[Game back-end · Fastify · gestion.epicube.ch]
    DB[(PostgreSQL)]
  end

  MC -- Minecraft protocol --> MCServer
  BR -- HTTPS --> SITE
  BR -- HTTPS / shared .epicube.ch cookie --> API
  SITE -- /api calls --> API
  API --> DB
  CARGO -- "HTTP + x-cargo-key (link/pending/claim)" --> API
```

## The server-side rendering model

The defining design choice of Epicube: **all custom content runs server-side and
players connect with a plain vanilla client.** No client mod is required to see
custom blocks, GUIs or mechanics.

This is made possible by **[Polymer](https://modrinth.com/mod/polymer)**. Aegis
and Cargo register custom blocks (Generator, Battery, Protection / Force-Field /
Damage blocks, Depot) but Polymer maps each of them onto a vanilla block state +
a server-supplied resource pack so the vanilla client renders them correctly.
Both mods declare `"environment": "server"` and depend on `polymer-core`
(`mods/*/src/main/resources/fabric.mod.json`).

Consequences that ripple through the whole project:

- **Chat is pre-translated, not `Text.translatable`.** A vanilla client cannot
  resolve a custom translation key, so each mod ships a `Lang` class that
  resolves the player's locale (`player.clientInformation().language()`) and
  sends an already-translated `Component.literal`. See [i18n.md](i18n.md).
- **GUIs are server-driven.** The Auction House `/ah` interface is a server-side
  container GUI; nothing custom is installed on the client.
- The only thing the optional client pack adds is **proximity voice chat** (a
  genuinely client-side mod) and convenience — see [modpack.md](modpack.md).

## The web ⇄ Minecraft bridge (Cargo)

The Cargo mod is the seam between the two worlds. The web game produces
"convoys" (shipments of goods); the player redeems them in Minecraft at a
**Depot** block.

```
Web game ──produces──► deliveries table (status=pending)
                              │
   player right-clicks a Depot in-game
                              ▼
Cargo mod ──POST /api/cargo/pending──► back-end ──► count + items
Cargo mod ──POST /api/cargo/claim────► back-end ──► marks claimed, returns convoys
                              │
                              ▼
   Depot materializes the goods as real double chests around itself
   (gold tax: 1 ingot/convoy; if the Depot is unpowered, a 70% loss gamble)
```

- The mod authenticates to the back-end with a **shared secret** sent as the
  `x-cargo-key` header. The secret lives in `config/cargo.json` on the server
  side (`CargoConfig.java`) and in the `CARGO_KEY` environment variable on the
  back-end (`server.js`). Endpoints under `/api/cargo/*` require it.
- Item identities are mapped between the game's stable `good` ids and Minecraft
  `Item`s by `ItemMapping.java` / `ItemMapping.toItem(...)`.
- Power/fuel: a Depot is "lit" when fuelled with coal or wired into an Aegis
  energy grid (`AegisBridge.java`). Unlit Depots run a per-convoy 70% loss roll.

## Account-linking flow

A Minecraft account and a web account are bound through a one-time token — the
player never types a code.

```
1. In-game, player approaches/uses a Depot but isn't linked.
2. Cargo → POST /api/cargo/link-token { uuid, name }  (x-cargo-key auth)
   Back-end stores a row in cargo_links(token, mc_uuid, mc_name, exp=now+10min)
   and returns  https://gestion.epicube.ch/link/<token>
3. Mod sends the player a CLICKABLE chat link (Component with OpenUrl).
4. Player clicks → opens the website, logs in or signs up.
5. Front-end → POST /api/cargo/link-confirm { token }  (session cookie auth)
   Back-end binds players.mc_uuid / mc_name to the logged-in player, unbinds the
   MC account from any other player, deletes the one-time token.
6. From now on, claims resolve the player by mc_uuid.
```

A legacy short-code path also exists (`/api/cargo/code` → `/api/cargo/link`),
but the clickable link is the primary flow. Tokens/codes expire after 10 minutes
(`CODE_TTL_MS`).

The **website and the game share one session**: the back-end sets the `sid`
cookie on domain `.epicube.ch` (`server.js`), so logging in on either
`epicube.ch` or `gestion.epicube.ch` authenticates both, and the site calls the
game API cross-subdomain with CORS + `credentials`.

## Data ownership

| Data | Owner / store | Notes |
| --- | --- | --- |
| Web player accounts, balances, progress | PostgreSQL (`players`) | Server-authoritative; the front-end is a thin view. |
| Pending deliveries (convoys) | PostgreSQL (`deliveries`) | Created by the game, consumed by Cargo claims. |
| Account links | PostgreSQL (`players.mc_uuid`, `cargo_links`) | One MC account ↔ one web player. |
| Web sessions | PostgreSQL (`sessions`) + `.epicube.ch` cookie | Shared site/game session. |
| Claims, guild groups, energy grid, claim blocks | Minecraft world / mod state on the MC server | Owned by Aegis/Cargo. |
| Auction listings, in-game balances | Auction House **SQLite** on the MC server | Independent of PostgreSQL. |
| Death/grave/ghost state | Revenant state on the MC server | — |

The game is **server-authoritative**: every purchase/sale/mining tick is
validated and persisted by the back-end (the front-end never decides outcomes).

## Tech stack per component

| Component | Path | Language / runtime | Key deps |
| --- | --- | --- | --- |
| Aegis | `mods/aegis` | Java (Fabric, MC 26.1.2) | Fabric API, Polymer, Mixins; LuckPerms-bridged auth |
| Cargo | `mods/cargo` | Java (Fabric) | Fabric API, Polymer; HTTP client to the game API |
| Revenant | `mods/revenant` | Java (Fabric) | Fabric API |
| Auction House | `mods/auction-house` | Java (Fabric) | Fabric API, SQLite, economy hooks |
| Gestion front-end | `web/gestion/app` | React 19 + Vite | three, lucide-react, jszip |
| Gestion back-end | `web/gestion/app-server` | Node (ESM) | Fastify 5, `@fastify/cookie`, `@fastify/static`, `pg` |
| Website | `web/site` | Node (single `server.mjs`) | none (stdlib http) — a single-file SPA in `index.html` |

> Build/runtime targets come from each mod's `gradle.properties`
> (`minecraft_version=26.1.2`, `loader_version`, `fabric_api_version`,
> `polymer_version`) and `fabric.mod.json` (`"java": ">=25"`).

## Related docs

- [getting-started.md](getting-started.md) — build & run everything locally.
- [deployment.md](deployment.md) — the production services and ship flow.
- [i18n.md](i18n.md) — the 5-language system across all three layers.
- [modpack.md](modpack.md) — the `.mrpack` players import to join.
- [versioning.md](versioning.md) — SemVer scheme and component versions.
