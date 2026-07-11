# Biomes (la sélection)

Détail complet : [`../../worldgen-mods/02-biomes-structures.md`](../../worldgen-mods/02-biomes-structures.md).

## Principe : ne PAS empiler à l'infini
Chaque mod de biomes prend une **part de poids** → trop de mods = **micro-biomes** fragmentés.
**Règle : 1 base (Terralith) + 1-2 injecteurs MAX.**

## Le pick
| Mod | Apport | Côté | Note |
| --- | --- | --- | --- |
| **Terralith** | 95+ biomes, blocs vanilla (la base) | server-side | inclus dans le terrain (cf. 01) |
| **Nature's Spirit** | arbres + **fleurs** + biomes (déserts fleuris, plages cocotiers) | client requis | via **TerraBlender** |
| **Regions Unexplored** | 70+ biomes lush/fantasy + énorme flore | client requis | beaucoup de variété |
| *(option vanilla-only)* **Geophilic / WWOO** | enrichit/refond les biomes vanilla, **blocs vanilla** | server-side | si on veut rester clients vanilla |

## Deux profils
- **A. Clients vanilla (rien à installer)** : Terralith + **Geophilic** (ou WWOO). 100 % server-side.
- **B. Modpack assumé (clients installent)** : Terralith + **un** injecteur (Nature's Spirit *ou* Regions Unexplored).
  → biomes/flore beaucoup plus riches, mais tout le monde installe le pack.

## Couche de coexistence
**TerraBlender** (BoP/BWG) **ou** **Biolith**/**Lithostitched** (moderne). Apparier les versions aux mods.
**Include/exclude** des biomes (identité) → [`../03-monde/identite-unique.md`](../03-monde/identite-unique.md).
