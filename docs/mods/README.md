# Epicube Mods

The `mods/` directory holds the four server-side Fabric mods that power the Epicube
survival server (Minecraft `26.1.2`). Every mod runs **only on the server** — players
connect with a plain, unmodified ("vanilla") client and still see custom blocks, GUIs and
messages. This page explains the shared model, the conventions every mod follows, the build
toolchain, and links to each mod's documentation.

| Mod | Package | What it does | Uses Polymer |
| --- | --- | --- | --- |
| **[Aegis](aegis.md)** | `ch.epicube.aegis` | Energy-powered claims: protection / force-field / damage blocks fed by generators, batteries and solar, with trust groups | Yes (blocks) |
| **[Cargo](cargo.md)** | `ch.epicube.cargo` | Bridge between the *Mine Tycoon* web game and the server: a Depot block delivers web-produced goods as real chests | Yes (block) |
| **[Revenant](revenant.md)** | `ch.epicube.revenant` | Ghost-hardcore death: spectator on death, a paid loot grave, escalating respawn timer, daily midnight reset | No |
| **[Auction House](auction-house.md)** | `com.echoesofaegis.auctionhouse` | Player economy: `/ah` listings, bids, buyouts, a chest GUI, claims and balances | No (chest GUIs) |

> Auction House is an MIT-licensed fork of **"Echoes of Aegis: Auction House"**; its original
> package name, mod id and copyright attribution are preserved. The other three mods are
> first-party Epicube code under `ch.epicube.*`.

## The server-side + Polymer model

The whole point of the design is that **the client installs nothing**. All four mods declare
`"environment": "server"` in their `fabric.mod.json`, so they load only on the dedicated server.

For mods that add **custom blocks** (Aegis, Cargo), the server uses
[Polymer](https://modrinth.com/mod/polymer) to translate each custom block into something a
vanilla client can already render:

- A real block + item is registered in the normal Minecraft registries
  (`Registry.register(BuiltInRegistries.BLOCK, …)`), so the server has true server-side
  behaviour, block entities, drops and recipes.
- The block implements Polymer's `PolymerBlock` and returns, from `getPolymerBlockState(...)`,
  the **vanilla block state the client should be told it is** — either a chosen vanilla block
  (e.g. a barrel) or a *custom textured* state.
- For custom textures, the block calls
  `PolymerBlockResourceUtils.requestBlock(BlockModelType.FULL_BLOCK, PolymerBlockModel.of(<model id>))`.
  Polymer reserves an otherwise-unused vanilla block state and binds the mod's model to it
  inside an **auto-generated resource pack** that the server offers to clients on join. The
  client just sees "that block state has this model" — no mod required.
- The matching item is a `PolymerBlockItem`, so it is also represented to vanilla clients.

GUIs (Auction House browse/sell screens, Revenant's grave loot menu) need no Polymer trick at
all: they are plain **chest-style container menus** (`ChestMenu` / `GENERIC_9x6`) with items
whose `CUSTOM_NAME` and `LORE` data components are filled server-side. A vanilla client renders
them as ordinary chests.

Texture art that is not yet final can be toggled off: Aegis has a `USE_CUSTOM_TEXTURES` flag
(`AegisBlocks.java:25`) that switches between the Polymer textured model and a plain vanilla
carrier block; Cargo falls back to a barrel visual if its model asset is missing
(`CargoBlocks.java:40`).

## Common patterns

### Package layout and naming

- First-party mods live under `ch.epicube.<mod>` with a `<Mod>Mod` `ModInitializer` entry point
  (`AegisMod`, `CargoMod`, `RevenantMod`). The Auction House fork keeps
  `com.echoesofaegis.auctionhouse.EchoesAuctionHouseMod`.
- All mappings are **MOJMAP** (official Mojang mappings), so class names like `ServerPlayer`,
  `BlockBehaviour.Properties`, `Component`, `Identifier` are the Mojang ones rather than Yarn.

### `Lang` — server-side i18n

Because clients are vanilla, the mods **cannot** rely on `Component.translatable` for chat (a
vanilla client has no translation key for `aegis.protected`). Instead each mod ships a `Lang`
class that holds an in-memory table of strings in **five languages** and resolves the right one
per player **on the server**:

```java
// ch.epicube.aegis.Lang (mirrored in cargo, revenant, auction-house)
public static String lang(ServerPlayer p) {
    String l = p.clientInformation().language();   // e.g. "fr_fr"
    String s = /* take the part before '_' */;     // -> "fr"
    return LANGS.contains(s) ? s : "en";           // fr/en/de/es/it, fallback en
}
public static Component tr(ServerPlayer p, String key, Object... args) {
    return Component.literal(s(p, key, args));     // ready-made literal, already translated
}
```

`s(...)` substitutes `{0}`, `{1}`, … positional arguments; `tr(...)` wraps the result in a
`Component.literal`. The five supported languages are **French, English, German, Spanish,
Italian** (`fr`, `en`, `de`, `es`, `it`), with English as the fallback. See each mod's "i18n"
section for its key table, and `Lang.lang(...)` (`Aegis Lang.java:163`, `Cargo Lang.java`,
`Revenant Lang.java`, `Auction House Lang.java:483`).

> The `assets/<mod>/lang/*.json` files present in Aegis and Cargo are standard vanilla
> resource-pack language files used for **item/block display names** in the Polymer pack; the
> chat/GUI strings live in the `Lang` Java class.

### Permissions (LuckPerms / fabric-permissions-api)

Admin and bypass checks go through **fabric-permissions-api** (`me.lucko.fabric.api.permissions.v0.Permissions`),
whose backend on the live server is **LuckPerms**. Each check names a permission node and
falls back to op level 2 when no node is configured:

| Node | Mod | Grants |
| --- | --- | --- |
| `aegis.bypass` | Aegis | Ignore all claim protections / zone effects (`AegisAuth.java:33`) |
| `revenant.admin` | Revenant | `/revenant setspawn`, `revive`, `reset` (`RevenantCommands.java:122`) |
| `auction.admin` | Auction House | `/ah admin …`, `/eco set|add|take`, unlimited listings (`AuctionCommands.java:324`, `AuctionManager.java:275`) |

The library is `compileOnly` (a vendored `libs/fabric-permissions-api-0.7.0.jar`); LuckPerms
provides it at runtime.

## Shared build toolchain

All mods use **Fabric Loom** with Gradle and a near-identical `gradle.properties`:

| Property | Value (first-party mods) |
| --- | --- |
| `minecraft_version` | `26.1.2` |
| `loader_version` | `0.19.2` |
| `loom_version` | `1.16.1` |
| `fabric_api_version` | `0.152.1+26.1.2` (Auction House: `0.146.1+26.1.2`) |
| `polymer_version` | `0.16.5+26.1.2` (Aegis, Cargo only) |
| `maven_group` | `ch.epicube` (Auction House: `com.echoesofaegis`) |

Key build facts:

- **`serverOnlyMinecraftJar()`** is set in Loom for the server-only mods.
- Java target is **25** (`options.release = 25`, `JavaVersion.VERSION_25`); the
  `fabric.mod.json` declares `"java": ">=25"`. Build with **JDK 21+** that supports release 25
  (the live toolchain uses a JDK 25).
- `processResources` expands `${version}` in `fabric.mod.json` from `mod_version`.
- Aegis & Cargo add the Polymer maven (`https://maven.nucleoid.xyz/`) and depend on
  `polymer-core`, `polymer-blocks`, `polymer-resource-pack`.
- Auction House shades `org.xerial:sqlite-jdbc` for its database.

### Building a mod

```bash
cd mods/<mod>          # aegis | cargo | revenant | auction-house
./gradlew build        # JDK 21+ (release 25)
# → build/libs/<archives_base_name>-<mod_version>.jar
#   aegis-1.0.0.jar · cargo-1.0.0.jar · revenant-1.0.0.jar · echoesauctionhouse-1.0.2.jar
```

Drop the resulting jar into the server's `mods/` folder alongside **Fabric API** (and
**Polymer** for Aegis/Cargo, **LuckPerms** for permission nodes). Aegis and Cargo are
cross-aware: Cargo's Depot draws power from a nearby Aegis grid if Aegis is installed, via
reflection with no hard dependency (`AegisBridge.java`).

## Mod documentation

- **[Aegis — claims & energy](aegis.md)**
- **[Cargo — web ↔ Minecraft bridge](cargo.md)**
- **[Revenant — ghost-hardcore](revenant.md)**
- **[Auction House — `/ah` economy](auction-house.md)**
