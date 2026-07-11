# Worldgen & terrain (la sélection)

Détail complet : [`../../worldgen-mods/01-terrain-generation.md`](../../worldgen-mods/01-terrain-generation.md). Ici = **les choix pour la refonte**.

## Le pick
| Rôle | Choix | Pourquoi |
| --- | --- | --- |
| **Forme du terrain** (overworld) | **Tectonic** | montagnes géantes (>y300), océans profonds, canyons → spectaculaire ; n'ajoute pas de biomes (hôte parfait) |
| **Biomes + détail terrain** | **Terralith** | 95+ biomes, blocs vanilla, intégré avec Tectonic (ou datapack **Terratonic** = le merge officiel) |
| **Caves** | **YUNG's Better Caves** | cavernes/lacs/rivières + garde les noise-caves vanilla |
| **Nether** | **Incendium** *(ou Amplified Nether — pas les deux)* | refonte complète, biomes+structures |
| **End** | **Nullscape** | dimension alien, îles fractales |
| **Distribution** (option) | **Continents** | spawn sur île/continent dans de vastes océans → « monde unique » dès le départ |

## Règles
- **1 seul générateur de terrain par dimension** (Tectonic OU WWOO OU Big Globe — pas plusieurs).
- Versions **mod** des deux (compat intégrée) **ou** datapack **Terratonic**. Pas de mix datapack-séparés.
- Exclusions : Incendium ✗ Amplified Nether ; Nullscape ✗ la plupart des mods End.
- Tout **server-side**, **blocs vanilla** (Terralith/Tectonic) → clients vanilla OK.

## Alternative « overhaul maximal »
**Big Globe** (overworld 2048 de haut, refonte totale des 3 dimensions) — **mais mod côté client requis** et
datapacks de compat pour le reste. Plus radical, moins compatible. Voir le détail dans worldgen-mods.

## Perf
**C2ME + Lithium** accélèrent la gen ; **Chunky** pré-génère ; **FerriteCore** réduit la RAM. Cf.
[`../03-monde/config-worldgen.md`](../03-monde/config-worldgen.md).
