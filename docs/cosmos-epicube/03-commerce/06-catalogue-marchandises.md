# 🗂️ Catalogue des marchandises

> *« Tout ce qui se transporte porte un nom. Le manifeste d'Orbita ne connaît que des goods. »*

Une marchandise est identifiée par un **good** : un identifiant qui **correspond à un item Minecraft**. La règle générale est simple :

> **`good_id` = item Minecraft** (ex. `iron_ore` → `minecraft:iron_ore`), **sauf alias**.

Certains goods portent un **préfixe** ou un nom de commodité (notamment les **REFINED**, préfixe `r_`) : ce sont des **alias** vers l'item réel. La table de correspondance complète et faisant autorité vit dans [`../04-architecture-technique/04-mapping-good-item.md`](../04-architecture-technique/04-mapping-good-item.md). Ci-dessous, le catalogue **par famille**, tel que défini dans `data.js`.

## ⛏️ BLOCKS — la matière brute

Minerais bruts, pierres, bois. Le socle de toute économie.

| Good | Item Minecraft (indicatif) |
|---|---|
| `coal` | `minecraft:coal` |
| `iron_ore` | `minecraft:raw_iron` / minerai |
| `copper_ore` | `minecraft:raw_copper` / minerai |
| `gold_ore` | `minecraft:raw_gold` / minerai |
| `redstone_ore` | `minecraft:redstone` / minerai |
| `lapis_ore` | minerai de lapis |
| `diamond_ore` | `minecraft:diamond` / minerai |
| `cobblestone` | `minecraft:cobblestone` |
| `wood` | bûches |

## 🔧 REFINED — la matière transformée (préfixe `r_`)

Tout ce qui sort d'un four ou d'un raffinage. **Le préfixe `r_` est un alias** : `r_iron` désigne le lingot de fer, pas le minerai.

| Good | Sens | Item (indicatif) |
|---|---|---|
| `r_stone` | pierre cuite | `minecraft:stone` |
| `r_smooth_stone` | pierre lisse | `minecraft:smooth_stone` |
| `r_glass` | verre | `minecraft:glass` |
| `r_planks` | planches | planches |
| `r_flint` | silex | `minecraft:flint` |
| `r_copper` | lingot de cuivre | `minecraft:copper_ingot` |
| `r_iron` | lingot de fer | `minecraft:iron_ingot` |
| `r_gold` | lingot d'or | `minecraft:gold_ingot` |
| `r_redstone` | poudre de redstone | `minecraft:redstone` |
| `r_lapis` | lapis-lazuli | `minecraft:lapis_lazuli` |
| `r_emerald` | émeraude | `minecraft:emerald` |
| `r_diamond` | diamant | `minecraft:diamond` |

## 🍞 COOKED — la nourriture cuisinée

| Good | Item |
|---|---|
| `bread` | `minecraft:bread` |
| `baked_potato` | `minecraft:baked_potato` |
| `cooked_beef` | `minecraft:cooked_beef` |
| `cooked_porkchop` | `minecraft:cooked_porkchop` |
| `cooked_chicken` | `minecraft:cooked_chicken` |
| `cooked_mutton` | `minecraft:cooked_mutton` |
| `cooked_rabbit` | `minecraft:cooked_rabbit` |

## ⚙️ PRODUCTS — les objets fabriqués

| Good | Item |
|---|---|
| `stick` | `minecraft:stick` |
| `iron_bars` | `minecraft:iron_bars` |
| `rail` | `minecraft:rail` |
| `iron_door` | `minecraft:iron_door` |
| `shears` | `minecraft:shears` |
| `iron_sword` | `minecraft:iron_sword` |
| `piston` | `minecraft:piston` |
| `iron_pickaxe` | `minecraft:iron_pickaxe` |
| `minecart` | `minecraft:minecart` |
| `compass` | `minecraft:compass` |
| `hopper` | `minecraft:hopper` |
| `clock` | `minecraft:clock` |

## 🌾 CROPS — les cultures

| Good | Item |
|---|---|
| `wheat` | `minecraft:wheat` |
| `carrot` | `minecraft:carrot` |
| `potato` | `minecraft:potato` |
| `beetroot` | `minecraft:beetroot` |
| `sugar_cane` | `minecraft:sugar_cane` |
| `pumpkin` | `minecraft:pumpkin` |
| `cocoa_beans` | `minecraft:cocoa_beans` |
| `sweet_berries` | `minecraft:sweet_berries` |
| `nether_wart` | `minecraft:nether_wart` |

## 🐄 ANIMAL_DROPS — les produits d'élevage

| Good | Item |
|---|---|
| `egg` | `minecraft:egg` |
| `feather` | `minecraft:feather` |
| `chicken_raw` | `minecraft:chicken` |
| `porkchop` | `minecraft:porkchop` |
| `mutton` | `minecraft:mutton` |
| `beef` | `minecraft:beef` |
| `leather` | `minecraft:leather` |
| `milk` | `minecraft:milk_bucket` |
| `wool` | `minecraft:white_wool` |

## 👹 MOB_DROPS — le butin des créatures

| Good | Item |
|---|---|
| `rotten_flesh` | `minecraft:rotten_flesh` |
| `bone` | `minecraft:bone` |
| `arrow` | `minecraft:arrow` |
| `string` | `minecraft:string` |
| `spider_eye` | `minecraft:spider_eye` |
| `gunpowder` | `minecraft:gunpowder` |
| `slime_ball` | `minecraft:slime_ball` |
| `magma_cream` | `minecraft:magma_cream` |
| `prismarine_shard` | `minecraft:prismarine_shard` |
| `prismarine_crystals` | `minecraft:prismarine_crystals` |
| `phantom_membrane` | `minecraft:phantom_membrane` |
| `ender_pearl` | `minecraft:ender_pearl` |
| `blaze_rod` | `minecraft:blaze_rod` |
| `nautilus_shell` | `minecraft:nautilus_shell` |
| `ghast_tear` | `minecraft:ghast_tear` |
| `wither_skeleton_skull` | `minecraft:wither_skeleton_skull` |
| `shulker_shell` | `minecraft:shulker_shell` |

> **Sur les alias :** la plupart des goods sont des correspondances directes (`good_id` = item). Les exceptions — préfixe `r_`, ou noms de commodité comme `chicken_raw` / `milk` / `wool` — sont résolues par la **table de mapping** faisant autorité : [`../04-architecture-technique/04-mapping-good-item.md`](../04-architecture-technique/04-mapping-good-item.md). En cas de doute, **c'est elle qui tranche**, pas ce catalogue (illustratif).

## 🌍🚀 D'où vient quoi ? (raisonnement, pas dogme)

Le canon ne **fige** pas l'origine des goods — un good peut transiter dans les deux sens. Mais par la **nature** des deux mondes, certaines familles « viennent » plutôt de l'un :

| Famille | Origine plausible | Pourquoi |
|---|---|---|
| **BLOCKS**, **REFINED**, **PRODUCTS** | 🌍 **Genesis** | Le monde-souche, vanilla, est le bon producteur de minerais bruts, de lingots et d'objets industriels « ordinaires ». L'économie de base. |
| **CROPS**, **COOKED**, **ANIMAL_DROPS** | 🌍 **Genesis** | L'agriculture et l'élevage tempérés sont le cœur du foyer. Le grenier du Cosmos. |
| **MOB_DROPS exotiques** (`blaze_rod`, `ghast_tear`, `shulker_shell`, `nether_wart`, `prismarine_*`, `nautilus_shell`…) | 🚀 **Nova** | Le monde-laboratoire, modded, regorge de biomes inédits, de mobs rares et de dimensions dangereuses. C'est là qu'on récolte l'exotique. |

> **Le sens du commerce naît de là :** Genesis exporte le **fond** (matière, nourriture, outils) ; Nova exporte le **rare** et le **dangereux**. Chacun a besoin de l'autre — et **tout passe par Orbita**. C'est exactement la friction décrite dans [`01-doctrine-orbita.md`](01-doctrine-orbita.md) qui donne sa **valeur** à chaque convoi.
>
> ⚠️ Ceci reste un **raisonnement de design**, pas une loi : rien n'interdit de cultiver du blé sur Nova ou de raffiner du fer côté Genesis. C'est la **tendance naturelle**, pas une contrainte du canon.

## 🔗 Voir aussi

- [Mapping good → item (autorité)](../04-architecture-technique/04-mapping-good-item.md) — la table technique complète et les alias.
- [Anatomie d'un convoi](02-anatomie-d-un-convoi.md) — le manifeste, liste des goods.
- [Doctrine d'Orbita](01-doctrine-orbita.md) — pourquoi l'échange a de la valeur.
- [Genesis](../01-mondes/01-genesis.md) · [Nova](../01-mondes/02-nova.md) — les deux producteurs.
