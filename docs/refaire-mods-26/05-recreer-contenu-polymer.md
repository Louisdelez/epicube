# Recréer le contenu (crops/food/plantes) — mod Polymer « Epicube Harvest » 26.1.2

> Les **nouveaux blocs/items** ne sont **PAS** faisables en datapack → il faut du **Java**. **Polymer** (qu'on
> utilise déjà pour cargo/aegis, `eu.pb4`, **confirmé sur 26.1.2**) les sert aux **clients vanilla** sans mod côté joueur.

## 1. Datapack pur : aliments « à la Reg's More Foods » (zéro Java)
On ajoute des aliments **portés par un item vanilla** :
- **Composants** (depuis 1.21.2 le food est scindé) : `minecraft:food` (`nutrition`, `saturation`, `can_always_eat`)
  **+** `minecraft:consumable` (`consume_seconds`, `animation`, `sound`, `on_consume_effects`).
- **Apparence** : composant `minecraft:item_model` → modèle custom (deux « carottes » peuvent différer).
- **Recettes + loot** : datapack pur (dossiers singuliers `recipe`/`loot_table`).
- **Limite** : ce ne sont **pas de nouveaux IDs** d'items (override de composants sur items vanilla). OK pour « 200
  aliments », **inadapté** aux graines/fruits stackables distincts et aux **blocs de culture**. → pour un vrai Croptopia : Polymer.

## 2. Polymer : crops & foods de niveau Croptopia, clients vanilla
**Items custom** — `PolymerItem` :
- `getPolymerItem(stack, ctx)` → l'item vanilla rendu côté client (ex. `Items.APPLE`). Non-null.
- `getPolymerItemModel(...)` → `item_model` custom (notre texture).
- Bases : `SimplePolymerItem`, `PolymerBlockItem` (graine→bloc), `PolymerSpawnEggItem`.
- Les **stats food** restent des composants normaux (`.component(FOOD, …)` + `CONSUMABLE`) — Polymer ne gère que le visuel client.
- Onglets créatifs server-side : `PolymerItemGroupUtils.builder()` + `registerPolymerItemGroup`.

**Blocs de culture** — `extends CropBlock` + `PolymerTexturedBlock` (extension **polymer-blocks**) :
- Vanilla : `extends CropBlock`, `getSeedsItem()`, propriété `age` (0-7), `ticksRandomly()`, bonemeal, placement sur
  farmland — **gratuit** via `CropBlock`. Settings : `.noCollision().ticksRandomly().breakInstantly().sounds(CROP)`.
- Polymer : un modèle par âge (`PolymerBlockModel.of(...)`), demander un blockstate client via
  **`PolymerBlockResourceUtils.requestBlock(BlockModelType.PLANT_BLOCK, model)`**, le renvoyer depuis `getPolymerBlockState(state, ctx)` selon `age`.

### ⚠️ LA contrainte qui dimensionne tout : budget `PLANT_BLOCK`
`BlockModelType.PLANT_BLOCK` n'a qu'un **budget d'~21 blockstates** server-wide (autres : FULL_BLOCK 799,
TRANSPARENT 104, CACTUS 15, KELP 25, FARMLAND 5). Une culture à **8 stades = 8 allocations** → on ne case que
**~2 cultures 8-stades** avant épuisement (`requestBlock` renvoie **null** → toujours vérifier `getBlocksLeft(type)`).

**Conséquences design pour « Epicube Harvest »** :
- **Moins de stades visibles** (ex. mapper 8 âges logiques → 3-4 modèles) pour étirer le budget.
- Ou rendre des cultures via **item-display/display entities** Polymer plutôt que de vrais `PLANT_BLOCK`.
- Ou **hybride** : quelques cultures « héros » en vrais `PLANT_BLOCK` + le reste en **aliments datapack sur items vanilla** (§1).
  → **l'hybride est la seule voie réaliste** pour la largeur de Croptopia sur 26.1.2.

## 3. Servir les textures (autohost)
Polymer collecte les assets des mods enregistrés via `PolymerRPUtils.addAssetSource("epicube_harvest")` (+ ajouts à
la volée via `RESOURCE_PACK_CREATION_EVENT` → `PolymerRPBuilder.addData`). `/polymer generate` → `polymer-resourcepack.zip`.
⚠️ **Polymer n'envoie PAS le pack lui-même** → le brancher sur le `server-resource-pack` vanilla (ou un host mod) ;
gater via `PolymerRPUtils.hasPack(player)` / `markAsRequired()`.

## 4. On part pas de zéro
On code **déjà** des mods Polymer (cargo a un bloc custom `depot` + block-entity, géré pour le registry-sync). « Epicube
Harvest » = même toolchain : `polymer-core` + `polymer-blocks` + `polymer-resource-pack` pour 26.1.2.

> Effort : le plus élevé des 3 phases, mais c'est **exactement notre type de travail Polymer**. Le **plafond
> PLANT_BLOCK** est la contrainte architecturale n°1 → dimensionner le nombre de cultures autour.
