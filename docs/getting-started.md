# Getting started

This guide gets every Epicube component building and running on your machine.
Each component is independent — you only need the pieces you intend to work on.
For the big picture first, read [architecture.md](architecture.md); for
production, see [deployment.md](deployment.md).

## Prerequisites

| Tool | Version | Used by |
| --- | --- | --- |
| **JDK** | 21+ (the mods target Java 25 at runtime via `fabric.mod.json`; 21+ runs Gradle) | building the mods |
| **Node.js** | 20+ | game back-end, game front-end, website |
| **npm** | bundled with Node | game & website JS deps |
| **PostgreSQL** | 14+ | game back-end database |
| **A Fabric MC 26.1.2 server** | Minecraft 26.1.2 + Fabric loader 0.19.x | running the mods |

> The mods build with the bundled Gradle wrapper (`./gradlew`) — no system
> Gradle needed. On first run it downloads the Loom toolchain.

## Clone

```bash
git clone https://github.com/Louisdelez/epicube.git
cd epicube
```

Repository layout (see the root `README.md` for the full tree):

```
epicube/
├── mods/{aegis,cargo,revenant,auction-house}/   # server-side Fabric mods
└── web/
    ├── gestion/app/         # React 19 + Vite front-end
    ├── gestion/app-server/  # Fastify + PostgreSQL back-end
    └── site/                # epicube.ch website (server.mjs)
```

## 1. Build the mods

Each mod is a standalone Gradle project with its own wrapper. Build any of them
with `./gradlew build`; the jar lands in `build/libs/`.

```bash
# Aegis — claims & energy
cd mods/aegis && ./gradlew build          # → build/libs/aegis-1.0.0.jar
cd ../..

# Cargo — web ↔ MC bridge
cd mods/cargo && ./gradlew build          # → build/libs/cargo-1.0.0.jar
cd ../..

# Revenant — ghost hardcore
cd mods/revenant && ./gradlew build       # → build/libs/revenant-1.0.0.jar
cd ../..

# Auction House — /ah economy
cd mods/auction-house && ./gradlew build  # → build/libs/echoesauctionhouse-1.0.2.jar
cd ../..
```

The version in the jar name comes from `mod_version` in each
`gradle.properties`. To build all four in one go:

```bash
for m in aegis cargo revenant auction-house; do (cd "mods/$m" && ./gradlew build); done
```

### Drop the jars into a server `mods/` folder

These are **server-side** mods — install them on the Minecraft *server*, not the
client. Copy each built jar into your Fabric server's `mods/` directory, next to
**Fabric API** and (for Aegis & Cargo) **Polymer**:

```bash
SERVER=/path/to/fabric-server          # your MC 26.1.2 Fabric server root
cp mods/aegis/build/libs/aegis-*.jar               "$SERVER/mods/"
cp mods/cargo/build/libs/cargo-*.jar               "$SERVER/mods/"
cp mods/revenant/build/libs/revenant-*.jar         "$SERVER/mods/"
cp mods/auction-house/build/libs/echoesauctionhouse-*.jar "$SERVER/mods/"
```

Required server-side dependencies (download from Modrinth, matching MC 26.1.2):

- **Fabric API** — all four mods.
- **Polymer** (`polymer-core`) — Aegis and Cargo.

On first launch, Cargo writes `config/cargo.json`. Set it to point at your game
back-end and share its secret:

```json
{ "apiBase": "http://127.0.0.1:8100", "key": "<same as the back-end CARGO_KEY>" }
```

## 2. Run the game back-end (Fastify + PostgreSQL)

The back-end needs a PostgreSQL database. It creates/migrates its own tables on
boot, so an empty database is enough.

```bash
# Create a database (example)
createdb epicube

cd web/gestion/app-server
npm i

# DATABASE_URL is required; the rest are optional (defaults shown).
DATABASE_URL=postgres://user:pass@localhost:5432/epicube \
PORT=8100 \
CARGO_KEY=dev-shared-secret \
PUBLIC_BASE=http://localhost:8100 \
node server.js
# → "Epicube Gestion server on :8100"
```

Environment variables:

| Var | Required | Default | Purpose |
| --- | --- | --- | --- |
| `DATABASE_URL` | **yes** | — | PostgreSQL connection string |
| `PORT` | no | `8100` | HTTP port |
| `CARGO_KEY` | for the bridge | empty | shared secret the Cargo mod sends as `x-cargo-key` |
| `PUBLIC_BASE` | for the bridge | `https://gestion.epicube.ch` | base URL embedded in the in-game `/link/<token>` |

> In dev, set `CARGO_KEY` to the same value as Cargo's `config/cargo.json` →
> `key`, and `PUBLIC_BASE` to the URL the in-game link should open.

## 3. Run the game front-end (React 19 + Vite)

```bash
cd web/gestion/app
npm i
npm run dev      # Vite dev server, usually http://localhost:5173
```

The front-end talks to the back-end's `/api`. Point the dev server at your
running back-end (Vite proxy in `vite.config.js`, or run the back-end on the
expected origin). Build a production bundle with:

```bash
npm run build    # → dist/
```

## 4. Serve the website

The public site is a single-file SPA served by a dependency-free Node script.

```bash
cd web/site
node server.mjs      # → "Epicube site on :8101"  (PORT overridable)
```

It serves `index.html` for all routes (SPA routing), `/tex/*` textures, mod jar
downloads under `/mods/`, and the client pack at `/Epicube.mrpack`. The site
calls the live game API (`https://gestion.epicube.ch/api`) for auth; for fully
local work, point that constant at your local back-end.

## Putting it together locally

1. Start PostgreSQL and create a database.
2. Run the **back-end** (`node server.js` with `DATABASE_URL`).
3. Run the **front-end** (`npm run dev`).
4. (Optional) Run the **website** (`node server.mjs`).
5. (Optional) Build the **mods**, drop them + Fabric API + Polymer into a Fabric
   26.1.2 server's `mods/`, set `config/cargo.json`, and start the server to test
   the bridge end-to-end.

## Next steps

- [deployment.md](deployment.md) — how this is shipped to production.
- [i18n.md](i18n.md) — adding a language or string.
- [modpack.md](modpack.md) — building the client `.mrpack`.
