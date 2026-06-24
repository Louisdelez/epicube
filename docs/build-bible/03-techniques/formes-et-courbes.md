# Formes & courbes (cercles, sphères, dômes, arches, diagonales)

## Cercles & sphères
- Diamètre **impair → sommet pointu** ; **pair → sommet plat** (cf. [`../01-fondamentaux/nombres-et-proportions.md`](../01-fondamentaux/nombres-et-proportions.md)).
- Générer par code : pour chaque angle, `x=cx+round(r·cosθ)`, `z=cz+round(r·sinθ)` (dédupliquer en points entiers,
  pas tous les 2-5°). **Sphère** : pour chaque couche Y, anneau de rayon `√(r²−dy²)`.
- Cercles « parfaits » de référence : Plotz/générateurs. Lisser les marches avec **stairs/slabs**.

## Arches (cf. nombres)
- Petites (3-7) : « monter 1, rentrer 1 » répété pour centrer. Grandes : cercle généré + transitions stairs/slabs.
- **Superposer 2-3 blocs de profondeur** → ombre = lecture « massive ». Plein cintre 1:1, brisée 2:1, segmentaire 3:2.

## Dômes
- Empilement d'anneaux décroissants (chaque couche `r` plus petit) ; finir au sommet par 1 bloc ou un lanternon.
- **Onion/oignon** : élargir avant de resserrer. **Géodésique** : facettes droites au lieu d'anneaux.

## Diagonales & escaliers de blocs
- Diagonale 45° = stairs alternées ou décalage 1/1. Pentes douces = ratios `2:1`, `3:1` (monter 1 tous les 2-3).
- Pour **casser une grille** orthogonale : un boulevard/diagonale, des plazas tournées à 45°.

## Courbes organiques (entasis, S-curves)
- **Entasis** : léger renflement convexe d'une colonne/tour (sinon elle paraît concave) — décaler de 1 au milieu.
- Murs organiques : jamais > **7 blocs droits** ; alterner bombé/creux ; varier l'épaisseur.

## Génération par code (rappel)
Nos générateurs (`ring()`, `disc()`) font cercles/anneaux ; les sphères/dômes = boucle de couches.
Pour des courbes complexes : voxeliser dans la **notation BGN** ([`../06-notation-voxel/notation-voxel.md`](../06-notation-voxel/notation-voxel.md))
ou primitives `sphere`/`cylinder` du futur `mcbuild`.
