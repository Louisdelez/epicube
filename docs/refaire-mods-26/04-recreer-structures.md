# Recréer les structures (datapack) — 26.1.2

> **La meilleure nouvelle** : les packs de structures sont **100 % datapack, ZÉRO Java**. Towns & Towers et
> Dungeons-and-Taverns **sont** des datapacks. Sur 26.1.2 il suffit d'un bump `pack_format`.

## 1. Les fichiers (4 JSON + des `.nbt`)
```
data/epicube/worldgen/structure/manor.json            # la structure (type minecraft:jigsaw)
data/epicube/worldgen/structure_set/manor.json         # où / fréquence d'apparition
data/epicube/worldgen/template_pool/manor/start.json   # pool(s) jigsaw
data/epicube/worldgen/processor_list/manor_aging.json  # (option) swaps de blocs (vieillissement)
data/epicube/structure/manor/base.nbt                  # les pièces NBT (dossier SINGULIER 'structure' en 1.21+/26.x)
```

## 2. Structure (jigsaw)
```json
{ "type": "minecraft:jigsaw",
  "biomes": "#epicube:has_structure/manor",
  "step": "surface_structures",
  "start_pool": "epicube:manor/start",
  "size": 7,
  "start_height": { "absolute": 0 },
  "project_start_to_heightmap": "WORLD_SURFACE_WG",
  "max_distance_from_center": 80,
  "terrain_adaptation": "beard_thin" }
```
- `size` (0-20) = profondeur de récursion jigsaw. `terrain_adaptation` (`beard_thin`/`beard_box`/`bury`/`encapsulate`)
  = **fond la structure dans le terrain** (ce qui fait que les donjons WDA sont propres).

## 3. Structure set (placement)
```json
{ "structures": [ { "structure": "epicube:manor", "weight": 1 } ],
  "placement": { "type": "minecraft:random_spread", "spacing": 24, "separation": 8, "salt": 165745296 } }
```
`spacing`/`separation` en chunks ; **`salt` unique** par structure pour éviter les chevauchements.

## 4. Template pool (jigsaw) — pièces pondérées
```json
{ "fallback": "minecraft:empty",
  "elements": [ { "weight": 1, "element": {
      "element_type": "minecraft:single_pool_element",
      "location": "epicube:manor/base",
      "projection": "rigid",
      "processors": "epicube:manor_aging" } } ] }
```
- `element_type` : `single_pool_element` (1 NBT), `list_`, `feature_pool_element` (placer un placed_feature), `empty_`.
- **Les Jigsaw Blocks dans chaque NBT** définissent les **points de connexion** → chacun nomme un **pool cible**, donc
  `start` → `corridors` → `rooms`, récursif jusqu'à `size`. **C'est tout le mécanisme branché de WDA/YUNG's.**
- `processor_list` = swaps à la pose (ex. remplacer aléatoirement stone_bricks par cracked/mossy → look « ruine vieillie »).

## 5. Créer les `.nbt` (outillage — headless OK)
- En jeu : **Structure Block** (mode save) sur le build + **Jigsaw Blocks** pour les connexions → `/structure save epicube:manor/base`
  → fichier dans `generated/…/structures/` → copier dans `data/epicube/structure/manor/base.nbt`.
- **Headless** (on build via SSH sur .230) : construire dans un monde creative jetable + `/structure save`, ou
  `/place template`. Le NBT est du **NBT-gzip binaire** → **l'éditer via le structure block**, pas à la main.
- Nos outils : on construit les pièces avec **`mcbuild`/générateurs**, on capture en `.nbt` via structure block, on assemble en jigsaw.

> Effort : le **building des pièces** est le coût ; la **colle JSON est petite et bien documentée**. Cette phase
> à elle seule réplique l'essentiel de Towns & Towers / Dungeons-and-Taverns — **sans aucun mod**.
