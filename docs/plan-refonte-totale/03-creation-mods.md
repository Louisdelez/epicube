# 03 — CRÉER ce qui manque (datapacks + mod Polymer + colle)

> On ne crée QUE les **trous réels** + la **colle** qui fait « nouveau jeu ». Le reste est installé (01).
> Détails techniques : [`../refaire-mods-26/03..06`](../refaire-mods-26/) (recréation biomes/structures/Polymer).

## Les 3 trous à combler + la colle

### 1. Deep Dark / dimension sculk (Deeper&Darker absent en 26.x) — **datapack**
- **Datapack** : nouvelle dimension + biomes sculk + structures, **en blocs vanilla** (sculk, sculk_*, deepslate).
  `data/epicube/dimension/`, `worldgen/biome/`, `worldgen/noise_settings/` (preset End-like ou custom), structures jigsaw.
- **Limite** : pas de blocs/mobs/progression custom sans Java → si on veut des blocs custom, **mod Polymer** (PolymerBlock).
- Réaliste v1 : une **dimension obscure sculk** explorable en blocs vanilla + Ancient-City-like via jigsaw.

### 2. Overhaul de mineshaft / donjons souterrains (YUNG's absent) — **datapack pur**
- Override `worldgen/structure/mineshaft*.json` + `template_pool` + `.nbt` custom (non destructif, scoping mineshaft).
- Ajouter des **donjons souterrains** maison (jigsaw + `.nbt`) — même technique que [`../refaire-mods-26/04-recreer-structures.md`](../refaire-mods-26/04-recreer-structures.md).
- On **construit les pièces** via notre pipeline headless (`mcbuild`, structure block) puis on les assemble en jigsaw.

### 3. Contenu 100 % maison (optionnel) — **mod Polymer « Epicube Harvest »**
- Si on veut des **crops/food/blocs custom à nous** (au-delà de Croptopia) : mod Polymer (clients vanilla), même toolchain
  que cargo/aegis. **Contrainte** : budget `PLANT_BLOCK` ~21 → hybride (quelques crops héros + aliments datapack).
  Détail : [`../refaire-mods-26/05-recreer-contenu-polymer.md`](../refaire-mods-26/05-recreer-contenu-polymer.md).
- **Souvent inutile** vu Croptopia/Farmer's Delight déjà installés → à faire **seulement** pour de l'identité unique.

### 4. La COLLE (datapacks) — ce qui transforme « mods empilés » en « jeu »
- **Recettes custom** : plats Croptopia liés à des ingrédients droppés par nos structures/donjons.
- **Loot-tables** : nos structures droppent graines Croptopia / matériaux signature → boucle exploration↔farming.
- **Tags** : ponter Croptopia ↔ Farmer's Delight (un seul système de nourriture).
- **Poids biomes/structures** : datapack `structure_set`/weights pour réduire la surpopulation, mettre en avant nos biomes/structures signature.
- **Advancements / quêtes légères** : un fil narratif (livre d'intro, ou FTB Quests si on assume un mod) qui cadre le monde.

## Outillage qu'on a déjà (on ne part pas de zéro)
- **Build headless** : datapack `/function`, **`mcbuild`** (notation BGN + primitives), **`schem2func`** (.schem→blocs) →
  pour **construire les pièces** de structures/donjons et capturer en `.nbt`.
- **Mods Polymer** existants (cargo/aegis/revenant) = modèle pour tout contenu custom.
- **Générateurs Python** → émettre des JSON worldgen (biomes/features/recettes) en masse.
- **BlueMap** → vérifier biomes/structures/caves en jeu.

## Ordre de création (Phase 3)
1. **Mineshaft/donjons souterrains** (datapack pur, le plus sûr) — comble un trou + peuple le souterrain.
2. **Colle recettes/loot/tags** (datapack) — cohésion, gros impact/effort faible.
3. **Dimension Deep Dark** (datapack, blocs vanilla) — comble le 2ᵉ trou.
4. **Epicube Harvest (Polymer)** — seulement si on veut du contenu signature au-delà de Croptopia.

> Pré-requis technique 26.1.2 : `pack_format 101`, dossiers singuliers, Polymer 26.1.2. Cf. [`../refaire-mods-26/06-plan-build.md`](../refaire-mods-26/06-plan-build.md).
