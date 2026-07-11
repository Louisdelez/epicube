# 🕳️ Caves / souterrain / Deep Dark / End — couverture TOTALE 26.1.2

> Pour « tout change, y compris grottes et End ». Données 2026-06-19 (Modrinth API + CurseForge).

## ⚠️ Le split de version (décisif)
**26.1.2 ≠ 26.2** — plusieurs mods clés sont sur l'un PAS l'autre :
- **26.1.2** a **Terralith (cave-biomes)** + **Nullscape (End)** — mais PAS les overhauls D&T / Tectonic-26.2 / Stellarity-26.2.
- **26.2** a **Tectonic** + **Stellarity** + **Eternal Nether** + **D&T overhauls** — mais PAS Terralith / Nullscape (pas portés).
- **Tu es en 26.1.2 → on prend l'Option A** (la plus riche en cave-biomes + End-terrain).

## 1. Grottes (forme de carving)
| Mod | 26.1.2 | Type | Licence | Ce que ça change sous terre |
| --- | --- | --- | --- | --- |
| **Worlium** ⭐ | ✅ (v2.5) | mod | GPL-3.0 | **générateur Worley-noise** → tunnels sinueux/interconnectés. **Le vrai overhaul de FORME de grotte sur 26.1.2.** (successeur de Worley's Caves) |
| **Cave Overhaul** | ✅ | mod | GPL-2.0 | nouvelles noise-caves alternatives |
| **Infinity Cave** | ✅ (26.2 aussi) | mod | LGPL-3.0 | système de cavernes **infini sous la bedrock** (étend vers le bas) |
| ❌ YUNG's Better Caves / Spelunkery / Underground Worlds | — | — | — | **pas de build 26.x** |
| ❌ **Alex's Caves** | — | — | — | **Forge/NeoForge only → ne charge PAS sur Fabric** |

## 2. Cave-biomes (ambiances souterraines)
| Mod | 26.1.2 | Licence | Apport |
| --- | --- | --- | --- |
| **Terralith** ⭐ | ✅ | Stardust | cave-biomes : Underground Jungle, Thermal/Mantle/Infested/Frostfire/Lush/Dripstone Caves (`#terralith:caves`) |
| **Jean Caves** | ✅ | ARR | 5 cave-biomes (Redstone, Amethyst, Dry, Cold, Pale) + structures + disques |

## 3. Deep Dark / Ancient City — ⚠️ trou sur 26.1.2
- **Deeper and Darker** (dimension Otherside) → ❌ **pas de 26.x** (cap 1.21.1, tous loaders).
- Les overhauls Ancient City + Sculk Dimension (**D&T Ancient City Overhaul**, **Heights and Caves**) sont **26.2 only**.
- **Sur 26.1.2 = pas d'équivalent install** → seule voie : **datapack** (dimension sculk vanilla-blocks, cf. bas).

## 4. End — « nouvel End » total
| Mod | 26.1.2 | Licence | Apport |
| --- | --- | --- | --- |
| **Nullscape** ⭐ | ✅ (v1.2.19) | Stardust | **refonte terrain End** : hauteur 384, îles fractales en couches, 3 biomes, ambiance vide/désolée. **Le meilleur « nouvel End » terrain sur 26.1.2.** |
| **Stellarity** | ✅ (26.1.2 + 26.2) | custom | **expansion contenu** End : 8 biomes, boss (Empress of Light), loot. ⚠️ **incompatible avec Nullscape** → en choisir UN |
| **MES – Moog's End Structures** | ✅ | LGPL-3.0 | structures pour peupler l'End (compagnon de Nullscape) |

> **Multi-mods End = NON** : deux refontes de terrain End se battent sur la même biome-source. **Nullscape OU Stellarity.**
> Reco 26.1.2 : **Nullscape (terrain) + MES (structures)**. *(Stellarity seulement si tu préfères du contenu à une refonte terrain — pas les deux.)*

## 5. Nether
**Incendium** (8 biomes, 9 structures, hauteur 192) **OU** **Amplified Nether** (pas les deux) + **MNS – Moog's Nether Structures**. Tous ✅ 26.1.2.

## 6. Structures souterraines — ⚠️ trou sur 26.1.2
- **YUNG's Better Mineshafts** (cap 1.21.4), **Hopo** → ❌ pas de 26.x.
- **Simple Structures: Caves** / **Stone Rooms** / **D&T Stronghold/Ancient City Overhaul** = **26.2 only**.
- **Sur 26.1.2** : peu d'overhaul de mineshaft/donjon souterrain dispo → **datapack** (cf. bas).

---

## ⭐ Stack souterrain + End « install » sur 26.1.2 (Option A)
```
Grottes forme   : Worlium (Worley-noise)  [+ Infinity Cave pour le sous-bedrock]
Cave-biomes     : Terralith  [+ Jean Caves en option]
End             : Nullscape  +  MES (Moog's End Structures)
Nether          : Incendium (OU Amplified Nether)  +  MNS
Deep Dark       : ❌ aucun mod → datapack (dimension/biome sculk vanilla)
Struct. souter. : ❌ peu → datapack (mineshaft/donjons via jigsaw + .nbt)
```
⚠️ **Worlium + Terralith** : Worlium remplace les carvers/density, Terralith livre ses noise-settings → **risque de
conflit sur `final_density`**. **Tester sur un monde jetable.** Si conflit : garder Terralith (cave-biomes) + Infinity Cave, lâcher Worlium.

## 🔧 Ce qui reste à RECRÉER en datapack (les trous réels)
| Trou | Faisable en datapack ? | Comment / risque |
| --- | --- | --- |
| **Forme de grotte custom** (si pas Worlium) | ⚠️ oui mais **destructif** | override `worldgen/noise_settings/overworld.json` (`final_density` = surface **ET** caves) → **collisionne** avec Terralith/Tectonic/Worlium. **Voie chirurgicale** : n'override que les `configured_carver/cave*.json` + aquifères → change les carver-caves sans casser la surface (mais pas les noise-caves cheese/spaghetti). |
| **Dimension Deep Dark** (Otherside) | ⚠️ partiel | datapack = nouvelle dimension + biomes + structures **en blocs vanilla** ; pas les blocs/mobs/progression custom (→ besoin d'un mod Polymer pour ça). |
| **Overhaul de mineshaft** | ✅ oui (non destructif) | override `worldgen/structure/mineshaft*.json` + template_pools, ou `.nbt` custom (cf. [`04-recreer-structures.md`](04-recreer-structures.md)). |
| **Distribution minerais/features souterrains** | ✅ oui (non destructif) | `worldgen/placed_feature` + listes `features` des biomes. |

→ Fichier de référence pour la voie datapack : `data/minecraft/worldgen/noise_settings/overworld.json` (`final_density`).

## 🧭 Si tu veux le MAXIMUM de couverture souterraine
Le **26.2** a Tectonic + D&T Stronghold/Ancient City Overhaul + Simple Structures: Caves + Stone Rooms + Heights and
Caves (Sculk Dimension) — **mais perd Terralith + Nullscape** (pas portés). **Sur 26.1.2** : Deep Dark + mineshaft
overhauls restent des **trous à combler en datapack**. → Décision : **rester 26.1.2** (cave-biomes Terralith + End Nullscape)
et **recréer** Deep Dark + mineshafts en datapack, OU accepter ces 2 trous.
