# Outils CLI / programmatiques / headless (build par code, sans joueur)

> Cible : Java 1.21, IA qui build **100 % autonome**. Verdict : **notre `.schem`→datapack est déjà la voie
> headless la plus robuste**. Les 2 ajouts à plus fort levier : **RCON** (tuer l'injection screen fragile)
> et **GDPC+GDMC-HTTP** (meilleure API live) ou **Amulet-Core** (meilleur writer offline).

## Tableau maître

| Outil | Lang | Headless ? | Écrit quoi | 1.21 | Lien |
| --- | --- | --- | --- | --- | --- |
| **mcschematic** | Py | ✅ (émet fichier) | `.schem` Sponge (write-only) | ~ (vérifier enum) | github.com/Sloimayyy/mcschematic |
| **litemapy** | Py | ✅ (read+write) | `.litematic` | ✅ (NBT agnostique) | pypi litemapy |
| **amulet-core** | Py/C++ | ✅ **écrit direct dans la save** | édition Anvil `set_version_block` | ✅ (≥1.12) | github Amulet-Team/Amulet-Core |
| **nbtlib** | Py | ✅ (NBT I/O) | NBT bas niveau | agnostique | pypi nbtlib |
| **anvil-parser** | Py | ✅ (write via GitHub) | `.mca` get/set block | 1.16+ (vérifier 1.21) | github 0xTiger/anvil-parser |
| **mcrcon / mcipc** | Py | ✅ **commandes live** | RCON → console | tout serveur | github barneygale/MCRcon |
| **rcon-cli (gorcon)** | Go bin | ✅ CLI RCON | commandes shell | tout | gorcon/rcon-cli |
| **mineflayer** | JS/Py | ✅ **bot pose des blocs** | placement type-joueur | jusqu'à 1.21.11 | PrismarineJS/mineflayer |
| **GDPC** | Py | ✅ **placement live via HTTP** | blocs/structures dans monde tournant | ✅ (via mod) | github avdstaaij/gdpc |
| **GDMC-HTTP (mod)** | Java | ✅ **API HTTP serveur** | PUT/GET blocks, commands, structures | ✅ **1.21.11** | Modrinth gdmc-http-interface |
| **beet** | Py | ✅ (émet datapacks) | datapacks, objets `Function` | pack_format aware | mcbeet.dev |
| **mecha / bolt** | Py | ✅ (toolchain mcfunction) | parse/optimise/génère mcfunction | suit versions | pypi mecha |
| **Sandstone** | TS | ✅ (émet datapacks) | datapack depuis TypeScript | suit versions | sandstone.dev |
| **WorldPainter** | JS | ✅ **`wpscript` headless** | génère des mondes (terrain) | Anvil ≤1.20.5+ | worldpainter scripting |
| **FAWE / WorldEdit** | Java | ⚠️ via commandes RCON | `.schem` v1-v3 load/paste | ✅ | IntellectualSites/FAWE |
| **ObjToSchematic** | TS | ✅ (CLI) | `.obj` → `.schem`/`.litematic`/`.nbt` | ✅ | LucasDower/ObjToSchematic |
| **Axiom** | Java mod | ❌ **GUI only, pas d'API** | export manuel | 1.21 | — (inadapté A→Z) |

## Top 5 pour le build IA headless

### 1. RCON — *remplacer l'injection screen MAINTENANT*
TCP (port 25575) pour exécuter des commandes serveur à distance, **avec valeurs de retour** (`/fill` renvoie
le nb de blocs ; `/execute if block` lit l'état). Supprime le hack stdin→screen fragile.
```properties
# server.properties
enable-rcon=true
rcon.port=25575
rcon.password=changeme
```
```python
from mcrcon import MCRcon
with MCRcon("127.0.0.1","changeme",port=25575) as m:
    print(m.command("fill 0 64 0 16 70 16 minecraft:stone"))  # -> "Successfully filled N blocks"
```
**Limite** : 1 commande par aller-retour TCP → lent pour 50k setblocks. RCON = **orchestration** (load datapack,
`/reload`, `/function`, `/place`, `//paste`), pas le streaming massif.

### 2. GDMC-HTTP (mod) + GDPC — *meilleure API live, tourne sur serveur dédié*
Le mod tourne sur un **serveur dédié Fabric/NeoForge** (pas de client/joueur), expose une **REST API** sur
`localhost:9000`, **MC 1.21.11**. Endpoints : `PUT/GET /blocks`, `POST /commands`, `GET/POST /structure` (NBT !),
`/heightmap`, `/buildarea`…
```python
from gdpc import Editor, Block, geometry
ed = Editor(buffering=True, multithreading=True)   # buffer => batch PUT /blocks (rapide)
geometry.placeCuboid(ed,(0,80,2),(10,90,12),Block("oak_planks"))
ed.flushBuffer()
```
GDPC fournit **`Transform`** (translate/rotate/flip) + primitives géométriques → couvre une grosse partie d'un
futur `mcbuild`. **PUT /blocks bufferisé** >> RCON (milliers de blocs/requête, bypasse le parser de commandes).
**Coût** : serveur moddé + monde chargé.

### 3. Amulet-Core — *meilleur writer OFFLINE (serveur arrêté)*
Édite les **saves sur disque** (Anvil), serveur éteint, puis on démarre.
```python
import amulet
from amulet.api.block import Block
lvl = amulet.load_level("/path/world")
lvl.set_version_block(0,80,0,"minecraft:overworld",("java",(1,21,0)), Block("minecraft","stone"))
lvl.save(); lvl.close()
```
Gère création de chunks, traduction de version, biomes, entités. **Attention** : réécriture « Amulet 2 » en cours
→ pin une version ; le serveur ne doit pas tenir les région-files ouverts.

### 4. beet + mecha/bolt — *génération de datapack propre (upgrade de notre émetteur de fonctions)*
Au lieu de concaténer des strings `.mcfunction`, on construit un `DataPack` (packaging, `pack.mcmeta`, tags gérés).
```python
from beet import DataPack, Function
pack = DataPack()
pack["build:main"] = Function(["fill 0 64 0 15 64 15 minecraft:stone"], tags=["minecraft:load"])
pack.save("world/datapacks", overwrite=True)
```
**mecha** valide/optimise/**split** les fonctions trop grosses ; **bolt** = DSL pythonique → mcfunction (boucles/conditions).

### 5. litemapy & mcschematic — *artefacts portables*
Émettent des schematics partageables. **mcschematic** : write-only, simple, `.schem` (ce que notre parser consomme),
transforms intégrés. **litemapy** : read+write `.litematic`, multi-régions (idéal pour ingérer des builds Litematica).

## RCON vs datapack vs schem — synthèse

| Critère | screen (actuel) | **RCON** | **datapack `/function`** | **`.schem`+FAWE** | **GDMC-HTTP** | **Amulet (offline)** |
| --- | --- | --- | --- | --- | --- | --- |
| Serveur tournant requis | oui | oui | oui | oui (+FAWE) | oui (moddé) | **non** |
| Valeurs de retour / lecture | ✗ (log) | ✅ | partiel | partiel | ✅ | ✅ |
| Débit 100k blocs | faible | faible | **bon** (fill) | **excellent** (1 paste) | **excellent** | **excellent** |
| Fiabilité | fragile | **haute** | haute | haute | haute | haute |
| Type serveur | tout | tout | vanilla+ | FAWE/Paper | Fabric/NeoForge | tout |
| Idéal pour | (à abandonner) | orchestration, lectures | **builds structurés** | **gros blobs préfabriqués** | **gen procédurale live** | **édits offline en masse** |

**Limites dures** : `/fill` & `/clone` = **32 768 blocs/commande** (cube 32³) → découper ; `maxCommandChainLength`
(défaut 65 536) = budget de commandes/tick d'une fonction → splitter si des centaines de milliers de `setblock`.

**Pipeline hybride recommandé** : Python génère → **fusion gloutonne en boîtes `/fill`** (auto-split 32 768) →
émet (a) **datapack** (via beet) ou (b) **`.schem`** (paste FAWE via RCON) → orchestration via **RCON** → rendu BlueMap.

> Outils en jeu (WorldEdit, Litematica, Axiom…) : [`outils-en-jeu.md`](outils-en-jeu.md). Formats : [`formats-schematics.md`](formats-schematics.md).
