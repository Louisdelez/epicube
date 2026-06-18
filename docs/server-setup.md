# Server setup — recreate the Epicube Minecraft server

This guide lets you stand up the **same** Minecraft 26.1.2 Fabric server, from scratch,
using the template in [`server/`](../server). It contains **no secrets, no world and no player
data** — only the reproducible parts: sanitized configs, the mod manifest with download links,
and a download script.

> ⚠️ **Not included (on purpose):** `world/`, `ops.json`, `whitelist.json`, `banned-*.json`,
> `usercache.json`, the real `server.properties`, third-party mod jars, and any secret
> (rcon password, management-server secret, the Cargo bridge key). You generate your own.

## 1. Prerequisites

- **JDK 21+** (`java -version`)
- **~6 GB RAM** for the server (see `server/jvm.options`)
- A **Fabric** server launcher for **Minecraft 26.1.2** — get it from
  [fabricmc.net/use/server](https://fabricmc.net/use/server/) (download `fabric-server-launch.jar`).
- For the web bridge: the **Gestion** back-end running (see [web/gestion-backend.md](web/gestion-backend.md)).

## 2. Create the server folder

```bash
mkdir epicube-server && cd epicube-server
# Put the Fabric server launcher here, named fabric-server-launch.jar
cp /path/to/fabric-server-launch.jar .

# Copy the template files from this repo
cp -r /path/to/epicube/server/config .
cp /path/to/epicube/server/jvm.options .
cp /path/to/epicube/server/start.sh .
cp /path/to/epicube/server/server.properties.example server.properties
cp /path/to/epicube/server/eula.txt .
```

## 3. Install the mods

The full pinned list (with Modrinth + direct links) is in [`server/mods/MODS.md`](../server/mods/MODS.md).

```bash
mkdir mods && cd mods
# Third-party mods (Fabric API, Polymer, LuckPerms, Simple Voice Chat, perf mods…)
bash /path/to/epicube/server/mods/download-mods.sh

# Epicube custom mods — build from source…
( cd /path/to/epicube/mods/aegis && ./gradlew build )   # → build/libs/aegis-1.0.0.jar
#   …repeat for cargo, revenant, auction-house, then copy the jars here.
# …or download the published jars:
for f in aegis-1.0.0.jar cargo-1.0.0.jar revenant-1.0.0.jar echoesauctionhouse-1.0.2.jar; do
  curl -fLO "https://epicube.ch/mods/$f"
done
cd ..
```

## 4. Accept the EULA & set your secrets

```bash
# Mojang EULA
sed -i 's/eula=false/eula=true/' eula.txt
```

Edit `server.properties` (all secret fields ship blank):
- `motd`, `max-players`, `view-distance`, `difficulty`, … to taste.
- If you enable `rcon` or the management server, set a **strong** `rcon.password` /
  `management-server-secret` (never reuse anyone else's).

## 5. Wire the Cargo ↔ web bridge

`config/cargo.json` ships with a placeholder key:

```json
{ "apiBase": "http://127.0.0.1:8100", "key": "REPLACE_WITH_YOUR_CARGO_KEY" }
```

- `apiBase` → your Gestion back-end URL.
- `key` → a shared secret. **Generate one** (`openssl rand -hex 24`) and set the **same** value
  in both `config/cargo.json` and the Gestion server's `CARGO_KEY` environment variable.

## 6. Permissions (LuckPerms)

`config/luckperms/luckperms.conf` uses the default **H2** storage (no DB needed). Create the
ranks and grant the custom mod nodes in-game (op yourself first):

```
/lp creategroup vip
/lp creategroup moderator
/lp creategroup admin
/lp group admin permission set aegis.bypass true
/lp group admin permission set revenant.admin true
/lp group admin permission set auction.admin true
/lp user <you> parent set admin
```

> The custom permission nodes (`aegis.bypass`, `revenant.admin`, `auction.admin`) fall back to
> op level 2 when LuckPerms isn't deciding them.

## 7. Voice chat

**Simple Voice Chat** uses **UDP 24454** by default (see `config/voicechat/voicechat-server.properties`).
Open/forward that UDP port. Default proximity range is 48 blocks, whisper 24.

## 8. Run

```bash
chmod +x start.sh && ./start.sh
```

On first start, Polymer generates the resource pack so vanilla clients see the custom blocks.
Players join at your address (the live server uses `mc.epicube.ch`).

## What this server is

A survival server where the custom content (Aegis claims & energy, the Cargo web bridge,
Revenant death loop, the `/ah` Auction House) runs **server-side** and is rendered to vanilla
clients via **Polymer** — see [architecture.md](architecture.md).
