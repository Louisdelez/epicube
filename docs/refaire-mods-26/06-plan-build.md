# Plan de build concret — recréer le contenu pour 26.1.2

> Spécifs version 26.1.2 : **datapack `pack_format = 101`** (26.1-26.1.2 = 101.1 ; 26.2 = 107.1). Depuis 25w31a,
> `pack.mcmeta` utilise **`min_format`/`max_format`** (ranges) ; un `pack_format: 101` simple parse encore. Dossiers
> **singuliers** depuis 1.21 (`function`, `structure`, `loot_table`, `recipe`, `tags/item`…). Le **schéma worldgen est
> stable 1.21→26.x** → les datapacks 1.21 chargent avec juste le bump de format.

## Le split (rappel)
| Contenu | Voie | Phase |
| --- | --- | --- |
| Structures | **datapack pur** (jigsaw + .nbt) | B (le moins risqué) |
| Biomes | **datapack** + injection via **Biolith**/Fabric Biome API | A |
| Recettes/loot/aliments-vanilla | **datapack pur** | D |
| Crops/food/items custom | **mod Polymer** | C (le plus de travail) |

## Phase A — Datapack `epicube_biomes`
1. `pack.mcmeta` → format 101.
2. Biomes JSON `data/epicube/worldgen/biome/*.json` (copier un vanilla via data generator, retuner effects/spawners/features).
3. `configured_feature` + `placed_feature` pour végétation/minerais ; référencés dans `features` du biome.
4. **Placement** : fichier datapack **Biolith** (non destructif) **ou** override `multi_noise_…/overworld.json` (re-déclarer
   vanilla) si total-conversion. Features dans biomes existants → `BiomeModifications.addFeature` dans notre mod.
- ⚠️ **Vérifier un build Biolith pour 26.1.2** avant de s'appuyer dessus (risque externe n°1).

## Phase B — Datapack `epicube_structures` (pur datapack, ZÉRO Java) ⭐ commencer ici
1. Construire les pièces (creative, headless OK sur .230), poser **Jigsaw Blocks**, `/structure save epicube:manor/base`.
2. Copier les `.nbt` dans `data/epicube/structure/manor/*.nbt`.
3. Écrire `worldgen/structure/manor.json` (jigsaw), `template_pool/manor/*.json` (pools pondérés), option `processor_list` (vieillissement).
4. `structure_set/manor.json` (fréquence) + tag biome `#epicube:has_structure/manor`.
- **Réplique l'essentiel de Towns & Towers / Dungeons-and-Taverns sans mod.** Le building = le coût ; la colle JSON = petite.

## Phase C — Mod Polymer `Epicube Harvest` (crops/food/plantes)
1. Nouveau mod Fabric sur `eu.pb4` (même toolchain que cargo/aegis) : `polymer-core` + `polymer-blocks` + `polymer-resource-pack` (26.1.2).
2. **Aliments** : `PolymerItem` avec composants `FOOD`+`CONSUMABLE` + `item_model` custom. Pour la largeur, **compléter**
   par un datapack/RP d'aliments « Reg's-style » sur items vanilla (évite de gonfler les registres).
3. **Crops** : quelques cultures héros `extends CropBlock` + `PolymerTexturedBlock`, **mapper 8 âges → ≤4 modèles
   PLANT_BLOCK** (budget ~21), graines en `PolymerBlockItem`. Vérifier `getBlocksLeft`, échouer proprement.
4. **Assets** : `PolymerRPUtils.addAssetSource("epicube_harvest")`, textures/modèles dans le mod, générer l'autohost zip,
   le brancher sur `server-resource-pack` (Polymer ne l'envoie pas).

## Phase D — Datapack colle (recettes/loot/advancements, pur datapack)
- Recettes (craft/four/campfire) des aliments, loot crop→graine (copier wheat), loot des coffres de structures, advancements.
- Tout en JSON dossiers singuliers, livrable dans les mêmes packs.

## Ordre recommandé & risques
1. **Phase B (structures)** d'abord = **gain le plus sûr** (datapack pur, zéro risque hors `pack_format`).
2. **Phase A (biomes)** = dépend de **Biolith/26.1.2** (à vérifier) ou de notre mod (Biome API).
3. **Phase C (Polymer crops/food)** = le plus de travail, contrainte **PLANT_BLOCK** → hybride.
4. **Phase D (colle)** = facile, à la fin.

## Outillage qu'on a déjà
- Build headless (datapack `/function`, `mcbuild`, `schem2func`) → produire les pièces de structures et capturer en `.nbt`.
- Génération de JSON par script (comme nos générateurs) → des dizaines de biomes/features/recettes.
- Mods Polymer existants (cargo/aegis) comme **modèle** pour Epicube Harvest.
- **BlueMap** pour vérifier biomes/structures/cultures en jeu.

> Statut open-source des mods existants (pour forker au lieu de recréer) : [`01-statut-opensource.md`](01-statut-opensource.md)
> et la stratégie par mod : [`02-strategie-portage.md`](02-strategie-portage.md).
