# `server/` — Minecraft server template

Everything you need to **recreate the Epicube Minecraft server** (MC 26.1.2, Fabric) —
**anonymized**, with **no secrets, no world, no player data, and no mod jars**.

| File / folder | What it is |
| --- | --- |
| `mods/MODS.md` | The full pinned mod list (18 mods) with Modrinth + direct download links |
| `mods/download-mods.sh` | Downloads every third-party mod into `mods/` (custom mods are built from [`../mods`](../mods) or fetched from epicube.ch) |
| `config/` | Sanitized config of every mod (Polymer, LuckPerms, Lithium, C2ME, ServerCore, VMP, Chunky, spark, voice chat, **Cargo** with a placeholder key…) |
| `server.properties.example` | Server properties with all secret fields blank |
| `jvm.options` | JVM flags (G1GC, 2–6 GB) |
| `start.sh` | Launcher script |
| `eula.txt` | Mojang EULA (set to `false` — you accept it yourself) |

➡️ **Full step-by-step:** [`docs/server-setup.md`](../docs/server-setup.md)

## Not included (generate your own / keep private)

- `world/` and any player data (`ops.json`, `whitelist.json`, `banned-*.json`, `usercache.json`)
- The real `server.properties`, and any secret: `rcon.password`, `management-server-secret`,
  the Cargo bridge `key` (here it's `REPLACE_WITH_YOUR_CARGO_KEY`)
- Third-party mod jars (downloaded via the script) and the Mojang server jar
