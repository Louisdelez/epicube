# 📚 Epicube Documentation

Complete documentation for the Epicube ecosystem. Start with the
[architecture overview](architecture.md), then dive into any component.

## Overview
- **[🌌 Cosmos Epicube](cosmos-epicube/README.md)** — the universe bible: lore, the 3 worlds (Genesis / Nova / Orbita), inter-server cargo, and the technical architecture behind it.
- **[Architecture](architecture.md)** — how the pieces fit together (server, web, bridge, i18n).
- **[Getting started](getting-started.md)** — clone, build and run every component locally.
- **[Versioning](versioning.md)** — SemVer scheme, component versions, commit convention.
- **[Deployment](deployment.md)** — how Epicube is hosted and shipped to production.
- **[Server setup](server-setup.md)** — recreate the Minecraft server from the [`server/`](../server) template.
- **[Internationalization](i18n.md)** — the 5-language system across all components.
- **[Client modpack](modpack.md)** — the `.mrpack` players import to join.

## Mods (`mods/`)
- **[Mods overview](mods/README.md)**
- **[Aegis](mods/aegis.md)** — claims & energy grid.
- **[Cargo](mods/cargo.md)** — web ↔ Minecraft bridge.
- **[Revenant](mods/revenant.md)** — ghost-hardcore death.
- **[Auction House](mods/auction-house.md)** — `/ah` player economy.

## Web (`web/`)
- **[Web overview](web/README.md)**
- **[Gestion — front-end](web/gestion-frontend.md)** — React 19 + Vite client.
- **[Gestion — back-end](web/gestion-backend.md)** — Fastify + PostgreSQL server.
- **[API reference](web/api-reference.md)** — every HTTP endpoint.
- **[Website](web/website.md)** — the epicube.ch public site.

---

> Conventions: code blocks show real commands; file references use `path:line`.
> French is the source language for game/website copy; all docs here are in English.
