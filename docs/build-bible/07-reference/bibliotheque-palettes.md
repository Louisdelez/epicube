# Bibliothèque de palettes (block IDs, prêtes à l'emploi)

Appliquer en **60-30-10** (cf. [`../01-fondamentaux/couleurs-et-palettes.md`](../01-fondamentaux/couleurs-et-palettes.md)).

| Ambiance | Palette (block IDs) | Note ratio |
| --- | --- | --- |
| **Médiéval classique** | `cobblestone` 40 % + `oak_planks` 30 % + `stone_bricks` 20 % + `dark_oak_planks` 10 % | 60-30-10 |
| **Médiéval rustique** | `spruce_planks` (murs/toit) + `cobblestone` (fondation/cheminée) + `mossy_cobblestone` (âge) | bois chaud vs pierre froide |
| **Donjon sombre** | `deepslate_bricks` + `deepslate_tiles` mixés ; accents `blackstone` | texture-jitter |
| **Taverne** | `stripped_spruce_log` (bas) + `oak_planks` (haut) + `dark_oak_log`/`dark_oak_planks` (poutres) | |
| **Cathédrale gothique** | `deepslate_bricks` 42 % + `cobbled_deepslate` 16 % + `tuff` 12 % + `polished_deepslate` 8 % + `stone_bricks` 4 % + `cracked_stone_bricks` 4 % + `andesite`/`polished_andesite` 5 % + `cobblestone` 3 % + `blackstone` 2.5 % | jitter riche, clusters 2-3 |
| **Méditerranéen / désert** | `white_concrete`/`quartz_block` murs + `red`/`orange`/`yellow_terracotta` toit + `sandstone`/`smooth_sandstone`/`cut_sandstone` base + `dark_oak_wood` volets/poutres | 90 % primaire + 10 % accent |
| **Moderne** | `gray_concrete` + `black_concrete` + `white_concrete` + `glass`/`tinted_glass` + `stripped_*_log` (accent chaud) + `copper` stairs | 60-30-10, sobriété |
| **Futuriste / sci-fi** | `quartz_block`/`smooth_quartz` + `light_blue_concrete` + `light_blue_wool` + `dark_prismarine`/`prismarine` + `sea_lantern` (pop) + `glass` ; `observer` en panneaux | froid, glow 10 % |
| **Industriel / post-apo** | `iron_block` + `exposed_copper`→`weathered_copper` + `gray_concrete` + `cobbled_deepslate` (sols) + `polished_deepslate` (salles) + `tuff`/`dripstone_block` | gris utilitaires |
| **Cottagecore / rustique** | `oak_planks` + `spruce_log` (poutres) + `cobblestone`/`mossy_cobblestone` + `birch_planks` + `hay_block` (chaume) | primaire + secondaire fondus |
| **Palais fantasy** | `yellow_concrete` + `purple_terracotta` (complémentaire royal) | |
| **Oasis désert (énergique)** | `orange_terracotta` + `cyan_concrete` (complémentaire qui vibre) | |

## ⭐ Palette Epicube — ville tech indigo (#5865f2)

```
Tours   : white_concrete, light_gray_concrete, smooth_quartz (primaire 60%)
          deepslate_tiles, polished_deepslate, gray_concrete (secondaire 30%)
          waxed_*_cut_copper (couronnes), blue/light_blue_stained_glass (néon 10%),
          tinted_glass (curtain wall) ; iron_bars, chiseled_deepslate/quartz (détail)
          glow : sea_lantern, end_rod, *_froglight
Monument: polished_deepslate/deepslate_tiles/black_concrete
          + blue/light_blue_stained_glass sur glowstone/sea_lantern + end_rod/lightning_rod + iron_block
Sol/plaza: smooth_stone, polished_andesite, light_gray_concrete, polished_blackstone (inlay)
          route : gray+black_concrete + liseré verre bleu
Raccord : cobbled/polished_deepslate, deepslate_bricks (soutènement)
          dégradé : grass_block → coarse_dirt → podzol → rooted_dirt → gravel → andesite/tuff
          adoucir : moss_block, moss_carpet, azalea, flowering_azalea_leaves, vines
Arbres  : oak_log + stripped_oak_log + packed_mud (tronc mixte) + *_wall/fence (taper)
          oak_leaves + moss_block + flowering_azalea_leaves ; glow_berries, vines, mangrove_roots
```

## Dégradés réutilisables
- **Gris** : white → light_gray → gray → black (concrete).
- **Pierre humide** : stone_bricks → stone → cobblestone → tuff → basalt → smooth_basalt → cobbled_deepslate.
- **Deepslate jitter** : deepslate · cobbled · polished · bricks · cracked_bricks · tiles · cracked_tiles · chiseled.
- **Sol nature** : grass_block → coarse_dirt → podzol → rooted_dirt → gravel → andesite/tuff.
