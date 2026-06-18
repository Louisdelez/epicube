# Epicube — Web Stack

This document is the entry point for the **web side** of the Epicube monorepo
(`/home/louisdelez/dev/epicube/web/`). It covers two independent web
applications and how they relate to each other and to the Minecraft server.

| App | Path | Role | Subdomain |
|-----|------|------|-----------|
| **Gestion** (the management game) | `web/gestion/` | A server-authoritative idle/tycoon game ("Epicube Gestion" / "Mine Tycoon") | `gestion.epicube.ch` |
| **Site** (the public website) | `web/site/` | The marketing / info / login site for the Minecraft server | `epicube.ch`, `www.epicube.ch` |

Both are designed to live under the shared parent domain `.epicube.ch` so they
can **share a session cookie** (see [Cross-subdomain auth](#cross-subdomain-auth)).

---

## The two web apps at a glance

```
                              ┌─────────────────────────────┐
   epicube.ch (public site)   │ web/site/                   │
   single-file SPA            │   index.html  (inline CSS+JS)│
   + Node static server       │   server.mjs  (:8101)       │
                              └──────────────┬──────────────┘
                                             │  login/register/state
                                             │  (CORS, shared cookie)
                                             ▼
                              ┌─────────────────────────────┐
   gestion.epicube.ch         │ web/gestion/app-server/      │
   the management game        │   server.js  (Fastify, :8100)│  ◄── Minecraft bridge mod
                              │   data.js / catalog.js       │      (cargo link / deliveries)
                              │   + PostgreSQL (pg.Pool)     │
                              ├─────────────────────────────┤
                              │ web/gestion/app/  (React 19) │
                              │   built by Vite → dist/      │
                              │   served by server.js        │
                              └─────────────────────────────┘
```

### 1. Gestion — the management game

A **server-authoritative** idle/tycoon game. The browser is a thin,
optimistic-rendering client; **all economy logic and state live on the server**
and in PostgreSQL. You mine blocks, automate with machines and workers, refine and
manufacture goods, run farms, ship cargo, research tech, level up a City, fight
AI competitors, and prestige ("Héritage").

* **Front-end** (`web/gestion/app/`): React 19 + Vite SPA. A single `Game`
  component (`app/src/App.jsx`, ~1800 lines) drives every tab. See
  [gestion-frontend.md](gestion-frontend.md).
* **Back-end** (`web/gestion/app-server/server.js`, ~1780 lines): Fastify (ESM)
  + PostgreSQL via `pg.Pool`. See [gestion-backend.md](gestion-backend.md) and
  the complete [api-reference.md](api-reference.md).

### 2. Site — the public website

A **single-file SPA** (`web/site/index.html`, ~95 KB) with inline CSS + JS, a
hash router, a 5-language `TR` translation object, and inline Lucide SVG icons.
A tiny Node static server (`web/site/server.mjs`, :8101) serves the page plus
texture assets, mod `.jar` downloads and the Modrinth modpack. See
[website.md](website.md).

---

## How they relate

### The website launches the game

The site's navbar and hero have a "management app" button/link pointing at
`https://gestion.epicube.ch` (`web/site/index.html:231`, `:873`,
`launchApp()`). The site itself does **not** embed the game — it links out to
the `gestion` subdomain.

### Cross-subdomain auth

Both apps talk to the **same Fastify API** at `gestion.epicube.ch/api`:

* The game's client calls `/api/...` on its own origin (`app/src/App.jsx:88`).
* The public site calls `const API="https://gestion.epicube.ch/api"`
  (`web/site/index.html:334`) cross-origin with `credentials:"include"`.

The server issues a session cookie scoped to the **parent domain**:

```js
// app-server/server.js:1074
reply.setCookie("sid", token, { path: "/", httpOnly: true, sameSite: "lax",
  secure: true, domain: ".epicube.ch", maxAge: 60 * 60 * 24 * 365 });
```

Because `domain` is `.epicube.ch`, the cookie is sent by **both**
`epicube.ch` and `gestion.epicube.ch`. So logging in on the public site means
you're already logged in when you open the game, and vice-versa. The server
allows the cross-origin requests with an explicit CORS allow-list
(`server.js:383`):

```js
const CORS_ORIGINS = new Set(["https://epicube.ch", "https://www.epicube.ch",
  "https://gestion.epicube.ch"]);
```

with `Access-Control-Allow-Credentials: true` (`server.js:388`).

### The Minecraft bridge

The game's server also exposes endpoints for a **Minecraft Fabric mod**
("Cargo") that link an in-game account to a web account and deliver shipped
cargo into the game. These are authenticated by a shared `CARGO_KEY` header
(`server.js:1706`). See [gestion-backend.md](gestion-backend.md#minecraft-bridge)
and the [API reference](api-reference.md#cargo-bridge).

---

## Tech stack summary

| Layer | Technology |
|-------|------------|
| Game front-end | **React 19** (`react`/`react-dom` ^19.2.6), **Vite** ^8 (`@vitejs/plugin-react`), **Three.js** ^0.184 (lazy 3D block), **JSZip** ^3.10 (lazy texture-pack import), **lucide-react** icons, WebAudio |
| Game back-end | **Fastify** ^5 (ESM) + `@fastify/cookie`, `@fastify/static`; **PostgreSQL** via `pg` ^8 (`pg.Pool`, `DATABASE_URL`) |
| Public site | Plain HTML/CSS/JS in one file; **Node** `http` static server; inline Lucide-style SVG icons |
| Auth | `node:crypto` **scrypt** password hashing, random-token session cookies on `.epicube.ch` |
| Design | Discord-inspired design system ("blurple"/dark theme, Lucide icons) |

### Game design principle (core rule)

> **There is no passive or free money.** Production systems (machines, workers,
> farms, refineries, assemblers) only mint **goods** into the bag; the only way
> to get coins is to **sell** those goods. Every reward in the game — daily
> streaks, quests, golden veins, achievements, prestige, events — is a
> **production/price boost or a modifier**, never a coin handout. The only
> things that move coins directly are *selling* and *costs/penalties*.

This rule is enforced server-side throughout `server.js` and `data.js` and is
documented in detail in [gestion-backend.md](gestion-backend.md).

---

## Build & deploy

* **Game front-end dev**: `cd web/gestion/app && npm run dev` (Vite dev server).
* **Game front-end build**: `npm run build` → `dist/`.
* **Game back-end**: `cd web/gestion/app-server && npm start` (`node server.js`),
  needs `DATABASE_URL`; serves `dist/` from `FRONTEND_DIR`
  (default `/opt/minetycoon/dist`).
* **Public site**: `node web/site/server.mjs` (port `8101`).
* **Deploy script**: `web/gestion/deploy.sh` builds the front-end, `scp`s
  `server.js`/`data.js`/`catalog.js` + the i18n JSON files and the built `dist/`
  to the `.230` home server, and restarts the `minetycoon-api` systemd service.

Both services sit behind an Nginx Proxy Manager that terminates TLS and maps the
subdomains to ports `8100` (game) and `8101` (site). The game server trusts the
proxy for the real client IP (`trustProxy: true`, `server.js:324`).

See the per-area docs for full detail:

* [gestion-frontend.md](gestion-frontend.md) — the React client
* [gestion-backend.md](gestion-backend.md) — the Fastify server & economy
* [api-reference.md](api-reference.md) — every HTTP endpoint
* [website.md](website.md) — the public SPA

- **[Aegis web guild management](aegis-management.md)** — manage guilds & per-member permissions from the site.
