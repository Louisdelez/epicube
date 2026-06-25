# 🪐 01 — Les Mondes

> **Le Cosmos Epicube tient sur trois corps, et trois seulement.** 🌍 Genesis, 🚀 Nova, 🛰️ Orbita. Tout le reste est le Vide.

Ce dossier décrit les **trois corps** du Cosmos : ce qu'on y vit (le lore) et ce qui les fait tourner (le serveur, le port, les mods, l'accès). Chaque fiche mêle volontairement les deux couches, parce que dans le Cosmos Epicube **la fiction est adossée au code** : la Déchirure *est* l'absence de lien réseau, Orbita *est* l'application web, le Dépôt *est* un bloc posé en jeu.

Pour le cadre général dont ces fiches découlent, voir le canon :
- [`../00-canon/02-cosmologie.md`](../00-canon/02-cosmologie.md) — la structure de l'univers (le Cube, le Vide, la Déchirure).
- [`../00-canon/04-glossaire.md`](../00-canon/04-glossaire.md) — le vocabulaire officiel utilisé ici.
- [`../00-canon/03-regles-du-canon.md`](../00-canon/03-regles-du-canon.md) — les invariants non négociables.

## Les trois corps en un coup d'œil

| | 🌍 **Genesis** | 🚀 **Nova** | 🛰️ **Orbita** |
|---|---|---|---|
| **Rôle** | Le foyer, le monde-souche, le défaut | Le monde-laboratoire, l'aventure | Le spatioport, la Régie, le corridor unique |
| **Nature** | Serveur Minecraft **vanilla** | Serveur Minecraft **modded** | **Application web** « Epicube Orbita » |
| **On y…** | s'installe, cultive, mine du vanilla | explore, survit, exploite l'exotique | gère, banque, affrète des convois |
| **Foulable ?** | Oui (en jeu) | Oui (en jeu) | **Non** — on l'opère depuis un navigateur |
| **Serveur** | `server-survie` | `minecraft-server` | app `minetycoon` (Epicube Gestion) |
| **Port interne** | `25567` | `25566` | `8100` (HTTP) |
| **RAM (Xmx)** | 2 Go | 5 Go | — (service web) |
| **Mods** | ~21, **server-side uniquement** | ~54 (worldgen, mobs, magie+tech…) | — |
| **Carte web** | BlueMap `:8123` | BlueMap `:8124` | l'interface est *elle-même* l'app |
| **Vocal proximité** | UDP `24454` | UDP `24455` | — |
| **Accès** | `genesis.epicube.ch` (pack **Léger**) · `mc.epicube.ch` = alias par défaut → Genesis | `nova.epicube.ch` (pack **Complet**) | `https://gestion.epicube.ch` |
| **Ambiance** | Tempéré, familier, rassurant | Étrange, foisonnant, dangereux | Acier, vide, néons, mission control |

> **Loi cardinale rappelée :** aucune marchandise ne passe d'un corps à l'autre sans transiter par **Orbita**. Genesis et Nova ne se touchent **jamais** — la Déchirure interdit tout vol direct.

## Schéma de positionnement

```mermaid
flowchart LR
    G["🌍 GENESIS<br/>(vanilla · :25567)"]
    O["🛰️ ORBITA<br/>(web · :8100)<br/>la Régie / le seul corridor"]
    N["🚀 NOVA<br/>(modded · :25566)"]
    G <-- "convois (fenêtres)" --> O
    O <-- "convois (fenêtres)" --> N
    G x--x|"la Déchirure : vol direct = mort"| N
```

## Fichiers de ce dossier

| Fichier | Contenu |
|---|---|
| [`01-genesis.md`](01-genesis.md) | Fiche complète du monde-souche : identité, ambiance, Pionniers, Dépôt local, encadré technique (vanilla, `server-survie`, BlueMap 8123). |
| [`02-nova.md`](02-nova.md) | Fiche complète du monde-laboratoire : identité, biomes Terralith, mobs, Croptopia, magie-tech, Arpenteurs, Aegis, encadré technique (modded 54 mods, `minecraft-server`, BlueMap 8124). |
| [`03-orbita.md`](03-orbita.md) | Fiche complète du spatioport : la station jamais foulée, la Régie, le Contremaître, le Pont MC, encadré technique (app `gestion.epicube.ch`, port 8100). |

## Pour aller plus loin

- Le **commerce** entre les corps : [`../03-commerce/README.md`](../03-commerce/README.md).
- L'**architecture serveur** qui matérialise ces corps : [`../04-architecture-technique/README.md`](../04-architecture-technique/README.md).
- L'**histoire** qui a donné naissance à ces trois corps : [`../02-lore/01-histoire-et-timeline.md`](../02-lore/01-histoire-et-timeline.md).
