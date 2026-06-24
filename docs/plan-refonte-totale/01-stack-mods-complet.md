# 01 — Stack complet à INSTALLER (26.1.2 Fabric)

> Tout confirmé sur 26.1.2 (cf. [`../refaire-mods-26/07-disponible-26x.md`](../refaire-mods-26/07-disponible-26x.md) +
> [`09`](../refaire-mods-26/09-caves-souterrain-end.md)). **C/S** = Client requis (nouveaux blocs) ou **S**erver-side (vanilla OK).

## A. Bibliothèques (installer en PREMIER)
| Lib | Rôle | C/S |
| --- | --- | --- |
| **Fabric API** | requis par tout | S |
| **Lithostitched** (MIT) | injection worldgen (Terralith, CTOV-style) | S |
| **TerraBlender** (LGPL) | régions de biomes (BoP) | S |
| **Biolith** (LGPL) | injection de biomes moderne | S |
| **Cristel Lib** | dep des datapacks atmosphériques | S |

## B. Terrain & grottes
| Mod | Apport | C/S |
| --- | --- | --- |
| **Tectonic** (MIT) | terrain dramatique + rivières/tunnels souterrains | S |
| **Terralith** | ~100 biomes + **cave-biomes**, blocs vanilla | S |
| **Worlium** (GPL-3) | **forme de grotte** Worley-noise *(⚠️ tester vs Terralith)* | S |
| **Infinity Cave** (LGPL) | cavernes infinies sous la bedrock | S |
| *(option)* **Jean Caves** | 5 cave-biomes de plus | C |

## C. Dimensions
| Mod | Apport | C/S |
| --- | --- | --- |
| **Incendium** | Nether refondu (8 biomes, structures) *(OU Amplified Nether — pas les deux)* | S |
| **MNS – Moog's Nether Structures** (LGPL) | structures Nether | S |
| **Nullscape** | **End refondu** (384, vide fractal) *(OU Stellarity — pas les deux)* | S |
| **MES – Moog's End Structures** (LGPL) | structures End | S |

## D. Biomes (1 base + 1-2 max)
| Mod | Apport | C/S |
| --- | --- | --- |
| **Biomes O' Plenty** (CF) | ~80 biomes + blocs/fleurs/bois (besoin TerraBlender) | C |
| *(alt open-source)* **Terrestria** (LGPL) + **Cinderscapes** (LGPL) | biomes + blocs | C |
| *(option)* **Wilder Wild** / **Promenade** | ambiance/biomes vanilla+ | C |

## E. Structures (toutes server-side, inter-compatibles)
| Mod | Apport |
| --- | --- |
| **Towns & Towers** | variantes de villages + navires (substitut CTOV) |
| **Dungeons and Taverns** (datapack) | 100+ tavernes/donjons + overhauls vanilla (substitut WDA) |
| **Repurposed Structures** (LGPL) | variantes de structures vanilla dans tous les biomes |
| **Structory** (+ Towers) | ruines/tours atmosphériques |
| **Explorify** (datapack) | petites structures vanilla-style |
| **Moog's Voyager Structures** (MIT) | structures d'exploration overworld |
| **The Lost Castle** (LGPL) | grand château explorable |

## F. Agriculture / cuisine / nourriture
| Mod | Apport | C/S |
| --- | --- | --- |
| **Croptopia** (CF, `croptopia-fabric-26.1.2-4.3.1`) | 58 cultures + 26 arbres + 250+ aliments | C |
| **Farmer's Delight Refabricated** (MIT) | station de cuisine + plats | C |
| **Reg's More Foods** | +200 aliments | C/datapack |
| *(option)* **Serene Seasons** | saisons (croissance des cultures) | C |

## G. Flore
| Mod | Apport | C/S |
| --- | --- | --- |
| **Wilder Flowers** (MIT) | fleurs sauvages en worldgen | C |
| **Dynamic Trees** (MIT) | arbres qui poussent branche par branche | C |

## H. Performance (cf. [`06-performance.md`](06-performance.md))
**C2ME** (gen multi-thread) + **Lithium** + **FerriteCore** + **ModernFix** + **Chunky** (pré-gen) + **spark** (profilage).

## I. Mods Epicube (déjà là)
cargo, aegis, revenant, /ah, simple-voice-chat, BlueMap, WorldEdit, Polymer + libs perf existantes.

## ⚠️ NE PAS installer
- **Croptopia Refabricated** (cap 1.21.10 — prendre l'original CF 26.1.2).
- **Aquaculture 2** (Forge only → ne charge pas Fabric).
- **YUNG's suite, Nature's Spirit, Regions Unexplored, BYG, When Dungeons Arise, CTOV, Deeper&Darker, Spelunkery, Alex's Caves** (pas de 26.x).

## Exclusivités à trancher (1 seul de chaque)
- **Nether** : Incendium **OU** Amplified Nether.
- **End** : Nullscape (terrain) **OU** Stellarity (contenu).
- **Terrain** : 1 driver (Tectonic+Terralith en combo, **pas** un 3ᵉ générateur).

## Load order & versions exactes
Versions épinglées + graphe de deps : à finaliser au moment de l'install via l'API Modrinth (`/v2/project/<slug>/version`
filtré `26.1.2`+`fabric`) et les pages CurseForge (Croptopia, BoP). Ordre : **libs → worldgen → dimensions → biomes →
structures → contenu → perf → mods Epicube**. Conflits/poids : [`02-config-mods.md`](02-config-mods.md).
