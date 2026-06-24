# Recréer les biomes (datapack) — 26.1.2

> Un biome = **100 % JSON** (datapack). Le difficile n'est pas de *définir* le biome, c'est de le faire
> **apparaître** sans détruire la génération vanilla.

## 1. Ce qui est datapack pur
```
data/epicube/worldgen/biome/alpine_meadow.json            # le biome (temp, downfall, effects, spawners, features)
data/epicube/worldgen/configured_feature/meadow_flowers.json   # le "QUOI" (feature + config)
data/epicube/worldgen/placed_feature/meadow_flowers.json       # le "OÙ/fréquence" (count, rarity, heightmap…)
```
- `biome.json` : `temperature`, `downfall`, `effects` (couleurs ciel/brouillard/eau/herbe, musique, sons), `spawners`,
  `carvers`, et une liste `features` (par étape) référant des `placed_feature`. **Tout en JSON.**
- `configured_feature` = feature + config (ex. `minecraft:flower` + provider de blockstate).
- `placed_feature` = ce configured_feature + **modificateurs de placement** (`count`, `rarity_filter`, `in_square`, `heightmap`, filtre `biome`).
  → c'est exactement comme Terralith ajoute sa végétation.

## 2. Le point dur : faire générer le biome
Créer le JSON **ne suffit pas**. Le placement des biomes overworld est décidé par un **multi-noise biome source**
sur 6 axes (`temperature, humidity, continentalness, erosion, depth, weirdness`). Il faut ajouter le biome au
`multi_noise_biome_source_parameter_list/overworld.json` (chaque entrée = biome + ranges `[min,max]` sur les 6 axes).

⚠️ **Limite du datapack pur** : ce fichier au chemin `minecraft:overworld` **remplace TOUTE la liste** → il faut
**re-déclarer aussi tous les biomes vanilla** sinon ils disparaissent. Idem pour `noise_settings`/`density_function`
(override = on possède toute la forme du terrain). C'est pour ça que **TerraBlender/Biolith existent** : ils
**injectent/mergent** au lieu de remplacer.

## 3. Frameworks à utiliser sur 26.x
- **Biolith** (TerraformersMC, 1.21+, maven `com.terraformersmc:biolith-fabric`) : **placement de biomes + surface
  rules par DATAPACK** (depuis 2.0.0-alpha), compatible TerraBlender + Fabric Biome API. **La meilleure voie** pour
  injecter beaucoup de biomes **sans détruire** le vanilla. ⚠️ **Vérifier un build qui matche 26.1.2** (3.0.x cible la
  ligne 1.21) — c'est le **risque externe n°1** du plan.
- **Fabric Biome Modification API** (`net.fabricmc.fabric.api.biome.v1.BiomeModifications`) : modifie les biomes
  **déjà placés** (`addFeature`, `addSpawn`, `addCarver`) → parfait pour **injecter nos fleurs/arbres/minerais dans
  les biomes vanilla** sans toucher au noise source. À faire **dans notre mod Java** (on en a déjà un).
- **TerraBlender** : port Fabric existe (1.21), tend à retarder — fallback.

## 4. Reco pour notre stack
- Nouveaux biomes **qui doivent apparaître comme régions** → **Biolith** (placement datapack sur lib Java).
- Features ajoutées **dans des biomes existants** → **Fabric Biome Modification API** dans notre mod.
- **Éviter** l'override total de l'overworld sauf si on veut une total-conversion assumée.

## 5. Outillage
- **misode.github.io** (Data Pack Generators) + **syldium/worldgen** pour scaffolder biome/dimension.
- Partir d'un **copier d'un biome vanilla** (data generator) puis retuner `effects`/`spawners`/`features`.
- On peut **émettre les JSON par script** (comme nos générateurs) pour produire des dizaines de biomes/features.

> Effort : modéré par biome ; le tuning des points de bruit (6 axes) est le plus fiddly. Structures = bien plus simple (cf. 04).
