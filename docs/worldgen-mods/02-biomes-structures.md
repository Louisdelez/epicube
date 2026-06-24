# Biomes & structures (Fabric 1.21.x)

Voir l'avertissement « monde existant vs neuf » dans le [README](README.md). Rappel : **biomes = monde neuf**
(sinon couture) ; **structures = ok sur monde existant** mais n'apparaissent que dans les chunks neufs.

## BIOMES

| Nom | Type | Ce que ça ajoute / vibe | 1.21.x | Server-only (clients vanilla) ? | Deps |
| --- | --- | --- | --- | --- | --- |
| **Terralith** | Datapack **et** mod | 95+ biomes + refonte terrain. **Blocs vanilla** | ✅ (→26.1.x) | ✅ (datapack) | datapack: aucune ; mod: **Lithostitched** |
| **Regions Unexplored** | Mod (+datapack) | 70+ biomes lush/fantasy + bois/blocs | ✅ (1.21–1.21.1) | ❌ (ajoute des blocs) | Lithostitched (v0.6+) / TerraBlender (anciens) |
| **Biomes O' Plenty** | Mod | 50+ biomes classiques, arbres/fleurs/bois | ✅ (1.21.1/.3) | ❌ | **GlitchCore + TerraBlender** |
| **Oh The Biomes We've Gone (BWG)** | Mod | 50+ biomes (suite de BYG), mobs/structures/100s blocs | ✅ (4.x) | ❌ | **TerraBlender** (+ souvent Architectury) |
| **Oh The Biomes You'll Go (BYG original)** | Mod | 80+ biomes — **GELÉ en 1.19.4** → utiliser BWG | ❌ | — | — |
| **Wilder Wild** | Mod | 28 biomes + 8 mobs (lucioles, méduses, crabes…), vent, bois | ✅ (4.x) | ❌ | Fabric API ; FrozenLib |
| **Geophilic** | Datapack **et** mod | 25+ biomes vanilla enrichis (rochers, troncs tombés, buissons). Pas de blocs | ✅ | ✅ (datapack) | aucune |
| **WWOO** (William Wythers) | Datapack **et** mod | Refonte de tous les biomes vanilla + sous-biomes. **Blocs vanilla** | ✅ | ✅ (datapack) | aucune |
| **Promenade** | Mod | ~5 biomes (Sakura, érables, taïga glaciaire), capybaras + 2 mobs | ✅ (4.x) | ❌ | Fabric API |
| **Naturalist** | Mod (mobs/ambiance) | 24 animaux (ours, cerfs, oiseaux, serpents, lucioles) | ✅ (stable 1.21.1) | ❌ | Fabric API |
| **Biome Makeover** | Mod | Refonte Dark Forest/Swamp/Badlands — **GELÉ 1.20.1** | ❌ | — | — |
| **Dye'd biomes** | Datapack | 16 biomes d'eau colorée — **ne se génère PAS auto** (`/fillbiome`). Outil builder | ✅ | ✅ | aucune |

**Server-only (clients vanilla, rien à installer)** : Terralith (datapack), Geophilic (datapack), WWOO (datapack), Dye'd.
**Client requis (nouveaux blocs/mobs)** : RU, BoP, BWG, Wilder Wild, Promenade, Naturalist.

### Combiner les biomes (important)
- **TerraBlender** (ancien, requis par BoP/BWG) vs **Lithostitched** (moderne, Terralith/RU/CTOV). Peuvent
  coexister, mais **chaque mod de biomes prend une part de poids** → plus tu en empiles, **plus les biomes
  rétrécissent** (micro-biomes fragmentés). Garde **1 base + 1-2 extras max**.
- **Les datapacks de biomes ne s'empilent PAS** entre eux (pas d'arbitrage de régions) — un seul overhaul datapack.
- **Un seul générateur de terrain** : pour Tectonic-like avec Terralith, utiliser **Terratonic**, pas les deux séparés.
- Combo qui marche : **Terralith (base) + BoP *ou* BWG (extra via TerraBlender) + Geophilic/WWOO (polish vanilla)**.

## STRUCTURES (toutes inter-compatibles, server-side, clients vanilla)

| Nom | Type | Ce que ça ajoute | 1.21.x | Deps |
| --- | --- | --- | --- | --- |
| **Towns & Towers** | Datapack **et** mod | 50+ structures : variantes de villages, avant-postes, navires | ✅ (→1.21.11) | **Cristel Lib** |
| **When Dungeons Arise** | Mod | 30+ grands donjons/forteresses/navires, gros loot | ✅ | **Cloth Config** |
| **Repurposed Structures** | Mod | Variantes de structures vanilla dans + de biomes/dimensions | ✅ (7.5.x) | **MidnightLib** |
| **CTOV** (ChoiceTheorem's Overhauled Village) | Mod | Refonte **complète des villages** par biome + avant-postes | ✅ (3.5.x/3.6.x) | **Lithostitched** |
| **Structory** | Datapack **et** mod | Ruines, tours, cottages, cimetières atmosphériques (lore léger). Blocs vanilla | ✅ | **Cristel Lib** |
| **Structory: Towers** | Datapack **et** mod | Tours par biome (autonome ou add-on) | ✅ | **Cristel Lib** |
| **Dungeons and Taverns** | Datapack **et** mod | 100+ structures (tavernes, tours de guet, repaires, trials End/Nether) | ✅ (→1.21.11) | aucune (datapack) |
| **Explorify** | Datapack **et** mod | Donjons/structures légers vanilla-friendly | ✅ (→1.21.10) | aucune (datapack) |
| **Philip's Ruins** | Datapack **et** mod | 170-190+ ruines anciennes (souterraines & Nether) | ✅ (1.21.1) | Cristel Lib (mod) |
| **YUNG's Better Dungeons** | Mod | Donjons redessinés + Catacombes, Forteresses mortes, Cave Spiders | ✅ | **YUNG's API** + Cloth Config |
| **YUNG's Better Strongholds / Mineshafts / Desert Temples / Witch Huts / Nether Fortresses / Ocean Monuments** | Mod | Refonte de chaque structure vanilla correspondante | ✅ | **YUNG's API** + Cloth Config |

> Toute la suite **YUNG's** partage la chaîne **YUNG's API + Fabric API + Cloth Config** (installer YUNG's API une fois).
> **Cristel Lib** = dépendance commune de la famille « datapacks atmosphériques » (T&T, Structory, Explorify, Philip's).

### Villages & donjons (spécifique)
- **Villages** : **CTOV** (meilleur, par biome) > **Towns & Towers** (variantes + navires + avant-postes) > **Repurposed Structures**. Les 3 se combinent.
- **Donjons** : **When Dungeons Arise** (gros set-pieces) + **YUNG's Better Dungeons** + **Dungeons and Taverns** — niches différentes, s'empilent proprement.

## Combos recommandés
- **A. Vanilla-friendly, server-side (joueurs n'installent RIEN), monde neuf** :
  Terralith (datapack) + Geophilic/WWOO + **Towns & Towers + CTOV** + When Dungeons Arise + suite **YUNG's** +
  Structory(+Towers) + Dungeons and Taverns + Explorify. Libs : Cristel Lib, YUNG's API, Cloth Config, MidnightLib, Lithostitched, Fabric API.
- **B. Pack moddé « nouveaux blocs » (tous installent le modpack), monde neuf** :
  Terralith + **un** gros injecteur de biomes (BoP/BWG/RU) + Wilder Wild + Promenade + Naturalist, + la stack structures de A.
  ⚠️ **1 seul injecteur majeur en plus de Terralith** pour éviter les micro-biomes ; pré-générer.

## Perf
- Biomes/terrain = **lourd** (gen plus lente) → **pré-générer (Chunky)**. Wilder Wild ajoute coût entités/particules.
- Structures datapack = **léger** (coût uniquement à la gen). YUNG's/WDA = modéré à la gen, négligeable ensuite.
