# Web guild management (Aegis)

Players can manage their **Aegis guild and per-member permissions from the website**
([epicube.ch](https://epicube.ch) → profile menu → **Settings** / `#/parametres`), with no
in-game commands. This document describes the bridge that makes it work.

## The chain

```
Browser (epicube.ch, #/parametres)
   │  fetch /api/aegis/* (session cookie, .epicube.ch)
   ▼
Gestion server (Fastify)  ──────────────►  resolves session → players.mc_uuid (owner)
   │  POST + header x-aegis-key
   ▼
Aegis HTTP API (127.0.0.1:8200, in the MC server JVM)  ──► GuildStore / AegisState
```

A web account is tied to a Minecraft identity by the **Cargo bridge** (`players.mc_uuid` /
`mc_name`, set when a player links in game with `/cargo`). The logged-in web user **is** the guild
owner; the gestion server never trusts a client-supplied owner — it uses `mc_uuid` from the session.

## Site (`web/site/index.html`)

- A real routed page `#/parametres` (not a modal), reachable from the profile menu (**Settings**).
- Renders the guild: a member table with **Break / Build / Chests** checkboxes, add-by-username,
  a remove button, and the owner's protected zones. Fully translated (FR/EN/DE/ES/IT, the `aegis.*`
  i18n keys).
- Graceful states: **not linked** → "link your Minecraft account (`/cargo`)"; **backend off / key
  unset** → "coming soon". Note the gestion endpoints answer **HTTP 200 with a body `{ok:false,…}`**,
  so the client checks `data.ok`, not the HTTP status.

## Gestion server (`web/gestion/app-server/server.js`)

Session-authed proxy endpoints (owner = `player.mc_uuid`):

| Endpoint | Body | Behaviour |
| --- | --- | --- |
| `GET /api/aegis/guild` | — | `{ok, mc:{uuid,name}, members:[…], zones:[…]}` |
| `POST /api/aegis/guild/add` | `{name}` | adds a member; `{ok:false,message:"<name> introuvable"}` if unknown |
| `POST /api/aegis/guild/remove` | `{uuid}` | removes a member |
| `POST /api/aegis/guild/perms` | `{uuid,key,val}` | sets one flag (`key ∈ {break,build,container}`) |

Special bodies: `{ok:false,error:"no_mc"}` (account not linked), `{ok:false,error:"not_impl"}`
(`AEGIS_KEY` unset or Aegis unreachable — the site shows "coming soon").

Configuration (environment):

| Variable | Default | Purpose |
| --- | --- | --- |
| `AEGIS_API_BASE` | `http://127.0.0.1:8200` | Aegis HTTP API base URL |
| `AEGIS_KEY` | *(empty)* | shared secret; must equal `httpKey` in the MC server's `config/aegis.json` |

> Deployment sets `AEGIS_KEY` via a systemd drop-in and the same value in `config/aegis.json`.
> See the mod side in [mods/aegis.md](../mods/aegis.md#v11--per-member-permissions--http-api).
