# Profondeur & relief — le plus gros levier pro

## 1. La règle cardinale : « jamais de mur plat »
Un plan plat d'un seul bloc = tell n°1 d'amateur. Trois antidotes cumulables :

1. **Variation de blocs (jitter)** : mélange 2-3 textures de la même famille de couleur ; **cluster** les blocs
   identiques par groupes de 2-3 pour qu'aucun ne domine.
2. **Encastrer & saillir** : alterne creux et saillies **tous les 3-4 blocs**. Extrude des points puis rentre-les
   — les décalages projettent des ombres qui créent la profondeur.
3. **Piliers / poutres verticaux tous les 3-5 blocs** (logs, stripped_logs, colonnes de pierre) cassent la face
   et donnent des ancres à l'œil.

## 2. Trims qui captent la lumière
- **Encadrement de fenêtre** : stairs/slabs en **appui** (stairs inversées sous la fenêtre) et **linteau/auvent** au-dessus.
- **Lignes de toit** : stairs en rive, slabs en corniche, débord ~2 blocs pour la ligne d'ombre.
- stairs, slabs, walls, chains, lanterns, trapdoors (volets) : « captent lumière et ombre comme les blocs pleins ne le font pas ».

## 3. Greebling & densité de détail
- **Greebling** = micro-détails de surface (tuyaux, panneaux, grilles, engrenages) → ajoutent échelle et réalisme.
  Le plus dense en sci-fi / industriel / steampunk.
- **Gradient de densité** : détail concentré **à/sous hauteur d'œil (~0-3 blocs)**. Hauts de murs et toits = plus simples.

## 4. Technique « curtain wall » (façade vitrée pro)
Au lieu d'une face de verre plate : motif de **meneaux verticaux** = 1 colonne de `tinted_glass` encadrée par
1 bloc de `deepslate`, répété → look « mur-rideau » strié. Encastre le verre de 1 bloc → ligne d'ombre.

## 5. Setbacks (gratte-ciel)
Rentre la tour vers l'intérieur en montant (perd 1-2 blocs d'emprise tous les N étages) → lit instantanément
comme une vraie architecture, tue le « prisme extrudé ». Varie les couronnes (4-5 designs distincts), pas 14 fois la même.

## 6. Volumes qui se chevauchent
Conçois un bâtiment comme des **boîtes qui s'intersectent** (de tailles différentes), pas un seul prisme extrudé.
Balcons, ailerons, porte-à-faux (cantilevers), étages décalés → relief réel.

> Cf. profondeur appliquée à nos tours : [`../05-pipeline-ia/pipeline-actuel.md`](../05-pipeline-ia/pipeline-actuel.md)
> (gen_towers.py — 5 familles, setbacks, curtain-wall, néon).
