# Client modpack (`Epicube.mrpack`)

To join Epicube you only need a **vanilla** Minecraft 26.1.2 client — all custom
content runs server-side and is rendered to vanilla clients via Polymer (see
[architecture.md](architecture.md)). The **Epicube client pack** is an optional
one-click convenience: it sets up a Fabric instance with proximity voice chat
and pre-adds the server, so a player goes from "nothing installed" to "in the
server list" in a couple of clicks.

The pack is downloadable from the website (`/Epicube.mrpack`, served as a forced
attachment by `web/site/server.mjs`).

## The Modrinth `.mrpack` format

A `.mrpack` is a ZIP with two parts:

```
Epicube.mrpack  (ZIP)
├── modrinth.index.json     # manifest
└── overrides/              # files copied verbatim into the instance
    └── servers.dat         # → pre-adds mc.epicube.ch
```

`modrinth.index.json` (`formatVersion: 1`) lists:

- **`files[]`** — each mod to fetch, with its target `path`, content `hashes`
  (sha1 + sha512), `env` (client/server `required`/`optional`), CDN `downloads`
  URLs, and `fileSize`. The launcher downloads each file and verifies its hash.
- **`dependencies`** — the base platform: `minecraft` and `fabric-loader`
  versions the instance is built on.
- **`overrides/`** — a folder copied as-is into the new instance, used for files
  that aren't downloadable mods (configs, `servers.dat`, etc.).

## What the Epicube pack contains

```jsonc
{
  "formatVersion": 1,
  "game": "minecraft",
  "versionId": "1.0.0",
  "name": "Epicube",
  "summary": "Official Epicube client pack — Fabric + proximity voice, server pre-added.",
  "files": [
    {
      "path": "mods/fabric-api-0.152.1+26.1.2.jar",
      "env": { "client": "required", "server": "required" },
      "downloads": [ "https://cdn.modrinth.com/data/P7dR8mSH/versions/…/fabric-api-…jar" ]
    },
    {
      "path": "mods/voicechat-fabric-2.6.18+26.1.2.jar",
      "env": { "client": "required", "server": "optional" },
      "downloads": [ "https://cdn.modrinth.com/data/9eGKb6K1/versions/…/voicechat-fabric-…jar" ]
    }
  ],
  "dependencies": {
    "minecraft": "26.1.2",
    "fabric-loader": "0.19.3"
  }
}
```

- **Fabric API** — fetched from the Modrinth CDN (required client & server).
- **Simple Voice Chat** — fetched from the Modrinth CDN. This is a genuinely
  **client-side** mod (proximity voice), which is exactly why it belongs in the
  client pack.
- **`overrides/servers.dat`** — a tiny NBT file that pre-adds the server entry
  `name = "Epicube"`, `ip = "mc.epicube.ch"`, so the server appears in the
  player's Multiplayer list with no manual entry.

Both mods are referenced by **URL + hash** from the Modrinth CDN — the pack
itself stays tiny (just the manifest + `servers.dat`); the launcher downloads
and verifies the jars at import time.

## Why the custom server-side mods are NOT in the client pack

Aegis, Cargo, Revenant and Auction House are all declared
`"environment": "server"` (`mods/*/fabric.mod.json`) and run **only on the
server**, rendered to vanilla clients through Polymer. Shipping them to clients
would be wrong:

- they have no client behavior to add;
- they'd force every player into a heavier, mod-managed setup for no benefit;
- the whole design goal is **"join with a vanilla client and still see
  everything"** (see [architecture.md](architecture.md)).

So the client pack contains only what genuinely runs on the client (Fabric API +
voice chat) plus the convenience of the pre-added server.

## How a player imports it

Using the **Modrinth App** (the recommended launcher — see the website's
"Connect" page):

1. Download `Epicube.mrpack` from the website.
2. In the Modrinth App: **+ Add instance → From file**, pick the `.mrpack`.
3. The launcher creates a Fabric 26.1.2 instance, downloads Fabric API + Simple
   Voice Chat (verifying hashes) and copies the `servers.dat` override.
4. Launch the instance → **Multiplayer** → click **Epicube** (already in the
   list) to connect.

A player who prefers not to use the pack can still join any vanilla 26.1.2
client by adding `mc.epicube.ch` manually — they just won't have proximity voice
chat.

## How to rebuild the pack

The pack is small and assembled by hand. To produce a new `Epicube.mrpack`:

1. **Update `modrinth.index.json`:**
   - Bump `versionId` for a new pack revision.
   - For each mod, set the correct `path`, the CDN `downloads` URL for the target
     Minecraft/Fabric version, and the matching `hashes` (sha1 + sha512) and
     `fileSize`. (Pull these from the mod's Modrinth version page.)
   - Update `dependencies.minecraft` / `dependencies.fabric-loader` if the target
     platform changed.

2. **Refresh `overrides/servers.dat`** only if the server address changes
   (currently `name="Epicube"`, `ip="mc.epicube.ch"`). It's a standard
   uncompressed NBT `servers.dat`; edit it with any NBT editor or by re-exporting
   it from a client that has the server saved.

3. **Zip it** (the `.mrpack` is a plain ZIP):

   ```bash
   cd pack-root         # the folder containing modrinth.index.json + overrides/
   zip -r ../Epicube.mrpack modrinth.index.json overrides
   ```

4. **Publish** the new `Epicube.mrpack` next to `web/site/server.mjs`, which
   serves it at `/Epicube.mrpack` as a forced download.

## Related docs

- [architecture.md](architecture.md) — why custom content needs no client mod.
- [deployment.md](deployment.md) — how the website (and this download) is shipped.
- [getting-started.md](getting-started.md) — building/running the components.
