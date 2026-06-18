# Deployment

How Epicube is hosted and shipped to production. This document is written
**generically** — it uses placeholders instead of real hosts. Substitute your
own values:

| Placeholder | Meaning |
| --- | --- |
| `<game-server-host>` | the machine running the Minecraft server **and** the game back-end |
| `<vps>` | the public edge/VPS doing TLS and reverse-proxying the subdomains |
| `<db-host>` | the PostgreSQL host (often the same as `<game-server-host>`) |
| `<deploy-key>` | the SSH key used to ship builds |

Read this alongside [architecture.md](architecture.md) (what talks to what) and
[getting-started.md](getting-started.md) (how to build each piece).

## The three services

Epicube runs as three long-lived services (managed by systemd-style units on
`<game-server-host>`):

| Service | What it runs | Listens on | Started with |
| --- | --- | --- | --- |
| **Minecraft server** | Fabric 26.1.2 + the four server-side mods | MC port (default `25565`) | the server's launch script / unit |
| **Game API back-end** | `node server.js` (Fastify) | `:8100` (`PORT`) | unit, e.g. `minetycoon-api` |
| **Website** | `node server.mjs` | `:8101` (`PORT`) | a Node unit |

Each service is restarted independently. Example unit shape (illustrative):

```ini
# /etc/systemd/system/minetycoon-api.service
[Service]
WorkingDirectory=/opt/minetycoon/server
Environment=DATABASE_URL=postgres://USER:PASS@<db-host>:5432/epicube
Environment=CARGO_KEY=<shared-secret>
Environment=PUBLIC_BASE=https://gestion.epicube.ch
ExecStart=/usr/bin/node server.js
Restart=on-failure
```

## Reverse-proxy / TLS topology

A public **`<vps>`** is the edge for the three subdomains and handles TLS for
`epicube.ch`. It either terminates TLS and reverse-proxies to the upstreams, or
does **SNI passthrough** for the Minecraft endpoint:

```
                 ┌──────────────────────── <vps> (edge) ────────────────────────┐
 epicube.ch  ───►│  TLS termination ─► reverse-proxy ─► website   :8101         │
 gestion.    ───►│  TLS termination ─► reverse-proxy ─► game API  :8100         │
   epicube.ch    │                                                              │
 mc.epicube.ch ─►│  SNI passthrough / TCP forward ─────► MC server :25565       │
                 └──────────────────────────────────────────────────────────────┘
                                   │ (private link / tunnel)
                                   ▼
                         <game-server-host>
                         ├─ Minecraft server (mods)
                         ├─ game API  :8100
                         └─ website   :8101
```

- `epicube.ch` / `gestion.epicube.ch` are HTTP(S) upstreams reverse-proxied to
  the Node services.
- `mc.epicube.ch` is the Minecraft TCP endpoint; the edge forwards it to the MC
  server (SNI/TCP passthrough — Minecraft does its own protocol).
- The session cookie is issued on domain `.epicube.ch`, so it is shared across
  the website and the game (see [architecture.md](architecture.md)). The edge
  must forward the `Origin`/`Cookie` headers intact; the back-end allows CORS
  only for `https://epicube.ch`, `https://www.epicube.ch`,
  `https://gestion.epicube.ch`.

> Do not hardcode private LAN IPs in committed config. The repo ships no host
> addresses; everything host-specific is supplied by the environment or the
> deploy script's variables.

## Build → ship → restart flow

The reference pattern lives in `web/gestion/deploy.sh`. It: builds the
front-end, copies the back-end + built `dist/` to the host, restarts the
service, and health-checks it.

Generic version of that script:

```bash
#!/usr/bin/env bash
set -euo pipefail
KEY=<deploy-key>
HOST=<game-server-host>
ROOT="$(cd "$(dirname "$0")" && pwd)"

# 1. Build the front-end bundle
( cd "$ROOT/app" && npm run build )

# 2. Ship the back-end sources + the localized item-name JSON
scp -i "$KEY" \
  "$ROOT/app-server/server.js" "$ROOT/app-server/data.js" "$ROOT/app-server/catalog.js" \
  "$ROOT/app/src/game/i18n_blocks.json" "$ROOT/app/src/game/i18n_data.json" \
  "$HOST:/opt/minetycoon/server/"

# 3. Ship the front-end dist (atomically replace)
tar -C "$ROOT/app/dist" -czf - . \
  | ssh -i "$KEY" "$HOST" 'rm -rf /opt/minetycoon/dist/* && tar -C /opt/minetycoon/dist -xzf -'

# 4. Restart the API service and confirm it's active
ssh -i "$KEY" "$HOST" 'systemctl restart minetycoon-api && sleep 2 && systemctl is-active minetycoon-api'

# 5. Health-check (401 = up, auth required)
curl -s -o /dev/null -w '/api/state -> %{http_code}\n' http://<game-server-host>:8100/api/state
```

Notes:

- The back-end serves the built front-end as static files, so deploying the game
  means shipping **both** `server.js` (+ `data.js`, `catalog.js`) and `dist/`.
- The `i18n_blocks.json` / `i18n_data.json` files are shipped to the back-end
  because the server localizes item names per player (see [i18n.md](i18n.md)).
- A `200`/`401` from `/api/state` means the service is up (`401` = auth
  required, which is expected without a session).

The **website** ships the same way: `node server.mjs` serves `index.html`
directly, so deploying it is copying `index.html`, the `tex/` assets, the
`mods/` jar downloads and `Epicube.mrpack`, then restarting its Node unit.

## Deploying the mods

The mods are **not** part of the Node deploy. Build them and copy the jars into
the Minecraft server's `mods/` directory, then restart the MC service:

```bash
# On a build machine:
for m in aegis cargo revenant auction-house; do (cd "mods/$m" && ./gradlew build); done

# Ship the jars to the server's mods/ folder (alongside Fabric API + Polymer):
scp -i <deploy-key> \
  mods/aegis/build/libs/aegis-*.jar \
  mods/cargo/build/libs/cargo-*.jar \
  mods/revenant/build/libs/revenant-*.jar \
  mods/auction-house/build/libs/echoesauctionhouse-*.jar \
  <game-server-host>:/path/to/mc-server/mods/

# Restart the Minecraft service
ssh -i <deploy-key> <game-server-host> 'systemctl restart minecraft'
```

The same jars are also published as direct downloads from the website under
`/mods/` (see `web/site/server.mjs`).

### Cargo ↔ back-end wiring in production

For the bridge to work, two values must match:

- Cargo's `config/cargo.json` → `key` on the MC server, **and**
- the `CARGO_KEY` environment variable on the game back-end.

Cargo's `apiBase` must reach the back-end (locally `http://127.0.0.1:8100` when
both run on `<game-server-host>`), and `PUBLIC_BASE` on the back-end must be the
public game URL so the in-game clickable link is correct.

## The `DATABASE_URL` environment variable

The game back-end reads its PostgreSQL connection from `DATABASE_URL`:

```
DATABASE_URL=postgres://<user>:<password>@<db-host>:5432/<database>
```

It is **required**; the process connects on boot and runs its own schema
migrations. Provide it via the service unit's `Environment=` (or an `EnvironmentFile`),
never on a committed config file.

## Secrets

**Nothing secret is committed to the repository.** Specifically:

- **DB credentials** come from the environment (`DATABASE_URL`) — never from a
  file in the repo.
- The **bridge secret** (`CARGO_KEY` / `cargo.json` → `key`) is supplied per
  environment; the committed default in `CargoConfig.java` is an empty string,
  and the back-end rejects bridge calls when `CARGO_KEY` is unset.
- Deploy uses an SSH **key** (`<deploy-key>`) that is not in the repo.
- The repo ships **no host addresses, no passwords, no tokens**. Anything
  host-specific (hosts, ports, keys, DB URL, bridge secret) is injected at
  deploy time.

## Related docs

- [architecture.md](architecture.md) — topology and the bridge.
- [getting-started.md](getting-started.md) — building each component.
- [i18n.md](i18n.md) — why the JSON name files ship to the back-end.
- [modpack.md](modpack.md) — the downloadable client pack.
