# Terrain & organique (terraforming, raccords, arbres)

## La règle d'or : pas de ligne droite > 7 blocs
Dans la nature, **évite lignes droites et angles droits**. Collines, crêtes, côtes, rivières : casse tous les
≤7 blocs par un décrochement/courbe. Ne build pas parallèle aux bords de parcelle. Injecte de l'aléatoire.

## Dégradés de sol (jamais de couture nette)
Transition bâti↔nature en **scatter** : `grass_block → coarse_dirt → podzol → rooted_dirt → gravel → andesite/tuff`,
intermélangés aux frontières (≤7 en ligne). Adoucir avec `moss_block`, `moss_carpet`, `azalea`, `flowering_azalea_leaves`, `vines`.

## Raccord plateforme → terrain (anti « plateforme flottante »)
- **Terrasser** : descendre par paliers, chaque palier tenu par un mur de soutènement (mix `deepslate`/`polished_deepslate`/`cobbled_deepslate`) **coiffé de végétation** qui déborde → l'arête dure disparaît.
- **Éboulis / talus** au pied des pentes raides : scatter `stone`/`andesite`/`tuff`/`cobbled_deepslate`/`gravel` qui dégringole.
- Mesurer le **profil du terrain** autour (sondage `execute if block`) pour adapter la profondeur par côté.

## Falaises & rochers
Mélange de familles de pierre (`stone`, `andesite`, `tuff`, `cobbled_deepslate`, `gravel`) avec **surplombs et
creux** (mêmes règles de profondeur que les murs). Pas de face verticale plate — creuser/saillir.

## Arbres custom (battent le bonemeal)
1. **Tronc épais & varié** : 2×2 ou irrégulier, logs mixtes (`oak_log` + `stripped_oak_log` + `packed_mud`) ;
   `*_wall`/`*_fence` pour affiner/évaser.
2. **Branches** : logs diagonaux montants, puis **blobs de feuilles séparés** (nuages) avec des trous pour la lumière.
3. **Canopée texturée** : `oak_leaves` + `moss_block` + `flowering_azalea_leaves` ; `glow_berries`/`vines` pour profondeur+glow.
4. **Racines** : évaser la base (`mangrove_roots`, logs).
→ Ou **importer** de vrais arbres `.schem` (buildingguide.app, Daniye's Tree Bundle) via le pipeline.

## Chemins
`coarse_dirt`, `podzol`, `brown_terracotta`, `gravel`, boutons en « cailloux », bords irréguliers. Jamais droits/uniformes.

> Composition d'avant-plan/cadrage : [`../01-fondamentaux/orientation-composition.md`](../01-fondamentaux/orientation-composition.md).
