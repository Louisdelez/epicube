# Changelog

All notable changes to Epicube are documented here. The format is based on
[Keep a Changelog](https://keepachangelog.com/) and this project adheres to
[Semantic Versioning](docs/versioning.md).

## [v1.1.0] — 2026-06-19

Snapshots: `aegis 1.1.0`, `cargo 1.0.0`, `revenant 1.0.0`, `auction-house 1.0.2`, `gestion 1.0.0`, `site 1.0.0`.

### Aegis 1.1.0 — web guild management
- **Per-member permissions**: each guild member now has `break` / `build` / `container` flags
  (default all on; transparent migration of `guilds.json`). `AegisAuth.isAuthorized(actor, owner, action)`
  enforces them; new `/guild perm` command.
- **Local HTTP API** (`AegisHttp`, `127.0.0.1:8200`, shared-key auth via `config/aegis.json`) for
  `guild/get|add|remove|perms`, with server-thread-safe access and Mojang name→UUID resolution.

### Website & gestion
- **Settings page** (`#/parametres`, profile menu) with a graphical guild/permission manager
  (members, Break/Build/Chests toggles, add/remove, zones), translated FR/EN/DE/ES/IT.
- Gestion server: session-authed `/api/aegis/*` proxy endpoints (env `AEGIS_API_BASE`, `AEGIS_KEY`).
- Site polish: clickable mods (Modrinth / in-site download pages), client `.mrpack` download,
  server address `mc.epicube.ch`, GitHub footer link, Epicube cube favicon (site + game).
- Server-side i18n of achievements, heritage and item names (no residual French in other languages).

See [docs/web/aegis-management.md](docs/web/aegis-management.md).

## [v1.0.0] — 2026-06-18

First public release. Snapshots: `aegis 1.0.0`, `cargo 1.0.0`, `revenant 1.0.0`,
`auction-house 1.0.2`, `gestion 1.0.0`, `site 1.0.0`.

### Mods (server-side, MC 26.1.2 Fabric)
- **Aegis** — powered claims with three block tiers (Protection, Force Field, Damage),
  an energy grid (Generator, Battery, solar), and a guild system. Custom blocks rendered
  to vanilla clients via Polymer; real shaped recipes; LuckPerms-bridged permissions.
- **Cargo** — `Depot` block that bridges the web game to Minecraft: convoys produced in the
  app materialize as auto-placed double chests. Coal/Aegis-powered, gold-ingot tax, in-game
  account linking via a clickable private link.
- **Revenant** — hardcore death loop: spectator ghost, paid grave reopening, midnight reset.
- **Auction House** — `/ah` player economy: bidding, instant buys, full inventory GUI, collection bin.

### Web — Gestion (management game)
- Server-authoritative React 19 + Fastify + PostgreSQL idle/tycoon: mining across 8 zones,
  refining, deep manufacturing chains, farms (crops / ranches / mob farms), R&D tech tree,
  city, competition, logistics (vehicles & shipments), prestige/Héritage, automation, daily quests.
- Minecraft bridge (account link, Depot deliveries), leaderboards, golden vein events.

### Web — Website (epicube.ch)
- Multi-page SPA: server info, full mods catalog (clickable → Modrinth or direct download),
  block wiki with real Minecraft/mod textures and craft recipes, cross-subdomain auth tied to
  the game accounts, **Epicube client modpack** (`.mrpack`) download with the server pre-added.

### Internationalization
- **5 languages** (FR / EN / DE / ES / IT) across the website, the game (UI + data names using
  official Minecraft translations + server-side messages), and the mods (per-player-locale
  resolution). See [docs/i18n.md](docs/i18n.md).

### Project
- Repository organized as a monorepo, MIT-licensed, with full documentation under `docs/`.

[v1.0.0]: https://github.com/Louisdelez/epicube/releases/tag/v1.0.0
