# Notation voxel — « BGN » (Build Grid Notation)

> **La logique que tu demandais** : on définit une **boîte 3D bornée** (zone de build sur axes X/Y/Z), et on
> la remplit **cellule par cellule, couche par couche, y compris le VIDE** — comme un tableur où
> `A1 = bloc de terre`, `A2 = vide (rien)`. Format texte, lisible, versionnable (git), qui se **compile**
> en `setblock`/`fill`, `.schem` ou structure `.nbt`.

## 1. Le modèle universel (pourquoi ça marche)

**Tous** les formats Minecraft se réduisent à : une **palette** (liste de blockstates distincts) + un **index
par cellule** d'une boîte `Largeur(X) × Hauteur(Y) × Longueur(Z)`, itérée en **YZX** (Y la plus externe =
les « pages/couches », puis Z, puis X). L'air est soit une entrée de palette explicite, soit **omis = vide
natif** (structure `.nbt`).

| Format | Encodage | Ordre | Vide |
| --- | --- | --- | --- |
| `.schem` Sponge v3 | varint dense | YZX `x + z*W + y*W*L` | `minecraft:air` explicite |
| `.litematic` | longs bit-packés | YZX `(y*L+z)*W+x` | palette[0]=air |
| structure `.nbt` | **liste éparse** `{state,pos}` | pos explicite | **omis** (+ `structure_void`) |
| `.vox` MagicaVoxel | liste éparse `(x,y,z,couleur)` | éparse | absence |

→ La bonne notation texte fait **Y = la page** (une grille par couche, bas→haut) et **X/Z = la grille**.

## 2. Contrat d'axes (FIXE, non négociable — sinon build miroir/tourné)

- **X** = est/ouest, **+X = EST**. **Y** = altitude, **+Y = HAUT**. **Z** = nord/sud, **+Z = SUD**. (repère gaucher)
- **Colonnes** de la grille (gauche→droite) = **X**, croissant vers l'**est**. Étiquettes `A,B,C…Z,AA,AB…`.
- **Lignes** de la grille (haut→bas du texte) = **Z**, croissant vers le **sud**. → **1ʳᵉ ligne = nord (−Z)**.
- **Couches** listées (1ʳᵉ→dernière) = **Y**, croissant vers le **haut**. → **1ʳᵉ couche = bas (Y le plus bas)**.
- Cellule `(col,row)` de la couche `k` → monde `(originX+colIndex, originY+k, originZ+rowIndex)`.

Adressage type tableur : `L{y} {col}{row}` → `L0 C3` = (x=2, z=2, y=0).

## 3. Grammaire du fichier `.bgn`

```
# Commentaires avec '#'. Lignes vides ignorées hors grilles.
name: Petite Maison
size: 5 4 5            # W(X) H(Y) L(Z) — optionnel, déduit sinon
origin: 100 64 200     # ancre monde pour la sortie setblock ; défaut ~ ~ ~
facing: south          # "façade" du build (rotation à la pose)
mode: dense            # dense (grilles) | sparse (liste de coords)

legend:                # char -> blockstate ; '.' et ' ' réservés
  . = <void>                         # VIDE : ne touche pas le bloc existant (structure_void)
  _ = minecraft:air                  # air explicite (écrase en air)
  # = minecraft:stone
  P = minecraft:oak_planks
  L = minecraft:oak_log[axis=y]
  G = minecraft:glass
  D = minecraft:oak_door[facing=south,half=lower,hinge=left]
  S = minecraft:oak_stairs[facing=north,half=bottom]
  "campfire" = minecraft:campfire[lit=true]   # token multi-char entre guillemets

layer 0:        # y = origin.y + 0  (bas)
  #####         # ligne 1 (z=0, nord)
  #...#
  #...#
  #...#
  #####         # ligne 5 (z=4, sud)
layer 1:
  PPPPP
  P___P
  P_>_P
  P___P
  PPDPP
layer 2:
  PPPPP
  PGGGP
  PG_GP
  PG_GP
  PPGPP
layer 3:
  #####
  #####
  #####
  #####
  #####
```

## 4. Règles / sémantique

1. **1 caractère = 1 cellule**. Tokens multi-char : guillemets dans la légende + grille espacée, ou `cellwidth: N`.
2. **Réservés** : `.` = **VIDE** (ne modifie pas le monde → `structure_void` en `.nbt`, ou **aucune commande** en
   mcfunction) ; `_` = air explicite (écrase). L'indentation YAML de chaque ligne de grille est retirée avant lecture.
3. **Toutes les couches ont la même dimension** `W×L` (validé). `layer 3..7:` répète une grille sur une plage Y.
4. **Légende globale** ; `legend+:` l'étend. Char inconnu = **erreur dure** (évite l'air silencieux).
5. **Blockstates** = `namespace:id[prop=val,...]` (canonique, comme Sponge/WorldEdit). Sans propriété ⇒ défauts.
6. **Mode sparse** (`mode: sparse`) : on ne liste que les cellules non-vides `L{y} {col}{row} = token` (détails épars, boîtes quasi vides).

## 5. Compilation (déterministe)

**Vers `setblock`/`fill`** — ordre YZX :
```
pour k 0..H-1:            # couche (y)
  pour r 0..L-1:          # ligne (z)
    pour c 0..W-1:        # colonne (x)
      tok = grille[k][r][c]
      si tok == void: continue            # n'émet rien
      setblock (ox+c) (oy+k) (oz+r) legende[tok]
```
Optimisation : fusionner les runs identiques sur X (puis rectangles) en `fill` (auto-split à 32 768).

**Vers `.schem` Sponge** : `Palette` = blockstates distincts ; `Data[x + z*W + y*W*L] = index`. Mapping direct
car le contrat d'axes BGN = celui de Sponge.
**Vers `.nbt`** : `palette` = `{Name,Properties}` ; `blocks` = `{state, pos:[c,k,r]}` pour chaque cellule non-vide
(les vides omis ⇒ structure-void natif à `/place`).

## 6. Exemples

**(a) Colonne (répétition de couche)**
```
size: 1 5 1
legend:
  L = minecraft:oak_log[axis=y]
layer 0..4:
  L
```

**(b) Tranche équatoriale de sphère r=3** (le vide `.` garde les coins → paste non destructif)
```
size: 7 1 7
legend:
  . = <void>
  O = minecraft:white_concrete
layer 0:
  .OOOOO.
  OOOOOOO
  OOOOOOO
  OOOOOOO
  OOOOOOO
  OOOOOOO
  .OOOOO.
```

## 7. Avantages / limites

**+** On **voit** le build (topologie, symétrie, erreurs évidentes) · **diffable/git** (1 cellule = 1 char) ·
**blockstates losslessless** via la légende · **non destructif** via `.` · **multi-cible** (mcfunction/.schem/.nbt) ·
**material list gratuite** (compter les tokens par couche + total = « build by numbers »).

**−** Verbeux pour très grand/épars (→ `mode: sparse` ou formats binaires pour les builds capturés) ·
légende mono-char ≈ 80-90 blocs distincts confortables (→ tokens multi-char) · pas de courbes paramétriques
natives (tout est voxelisé à la main → une sphère = plusieurs grilles ; extension future : primitives
`sphere`/`cylinder` qui s'étendent en grilles à la compilation).

## 8. Implémentation (à développer)

Parser simple : (1) header `clé: valeur` ; (2) `legend:` → map `char→blockstate` (valide les réservés) ;
(3) chaque `layer N:`/`N..M:` → array 2D char (strip indent, valide rectangulaire) ; (4) assemble la 3D ;
(5) émet. Réutiliser l'index `x + z*W + y*W*L` pour le writer `.schem`, et la boucle `setblock` + collapse `fill`
pour mcfunction. Flag `--material-list`. → fait converger **vue par couche (GrabCraft)** + **material list
(Litematica)** + **sortie schematic (WorldEdit)** depuis **une seule source texte**.

> C'est le format d'entrée idéal de l'outil `mcbuild` proposé dans
> [`../05-pipeline-ia/outil-cli-propose.md`](../05-pipeline-ia/outil-cli-propose.md).

*Antériorité la plus proche : le mod Minetest **aaschems** (tables Lua de grilles ASCII + légende). BGN le
formalise pour Minecraft (blockstates, char vide, axes explicites).*
