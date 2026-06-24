# `mcbuild` — l'outil réutilisable (IMPLÉMENTÉ ✅)

`dev/epicube/tools/mcbuild.py` — l'« imprimante 3D » de Minecraft. **Réutilisable pour n'importe quel build**,
100 % headless. Prend une forme (notation **BGN** texte *ou* API Python à primitives) → modèle voxel →
**optimiseur `/fill`** (fusion gloutonne + auto-split 32 768) → datapack → **déploiement + exécution** sur .230.

## A. Depuis un fichier BGN (grille texte)
```bash
python3 mcbuild.py stats   build.bgn               # cellules, boîte, nb de commandes, material list
python3 mcbuild.py compile build.bgn --out f.mcfunction [--origin X Y Z]
python3 mcbuild.py print   build.bgn --name demo   # compile + déploie + IMPRIME sur le serveur
```
`origin` : pris du header BGN (`origin: X Y Z`) sinon `--origin`. Forceload auto autour de la boîte.

Exemple `.bgn` (cf. [notation-voxel](../06-notation-voxel/notation-voxel.md) pour la spec complète) :
```
name: Tour
origin: 100 100 100
legend:
  . = <void>
  # = minecraft:deepslate_tiles
  G = minecraft:tinted_glass
layer 0..9:
  ###
  #G#
  ###
```

## B. Depuis l'API Python (primitives)
```python
from mcbuild import Model
m = Model()
m.box(0,0,0, 10,0,10, "minecraft:smooth_quartz")          # dalle
m.hollow_box(0,1,0, 10,8,10, "minecraft:light_gray_concrete")  # murs
m.cylinder(5,9,5, 4, 3, "minecraft:tinted_glass", hollow=True)  # tambour vitré
m.sphere(5,14,5, 3, "minecraft:sea_lantern")               # dôme lumineux
m.line(0,0,0, 10,8,10, "minecraft:waxed_copper_block")     # diagonale
m.print_to_server("ma_tour", origin=(100,100,100))         # IMPRIME (headless)
# ou : m.write_function("out.mcfunction", origin=(100,100,100))
```
Primitives : `set, box, hollow_box, line, sphere, cylinder` (+ `bounds`, `optimize`, `commands`).

## C. Transforms (rotate / mirror / scale / array)
Sur le `Model` (API) ou via le header BGN / les flags CLI. **Rotate/mirror remappent les blockstates
directionnels** (`facing`, `axis`, `rotation`). Après transforms, le coin min est normalisé à l'origine.
```python
m.rotate(90)              # autour de Y, horaire ; facing east->south, axis x->z
m.mirror("x")             # miroir est-ouest ; facing east<->west
m.scale(2)                # chaque bloc -> cube 2x2x2
m.array(5, (16,0,0))      # 5 copies espacées de 16 sur X
m.translate(0,10,0); m.paste(autre_model, at=(20,0,0))
```
```
# en header BGN :              # ou en CLI :
rotate: 90                     python3 mcbuild.py print t.bgn --name x --rotate 90 --mirror x
mirror: x
scale: 2
array: 5 16 0 0                # n dx dy dz
```

## D. Palette-thème (builds abstraits, remappables)
Décris un build avec des **clés abstraites** `@wall @accent @roof @glass @floor @light @trim @detail`, puis
applique un **thème** → même build, n'importe quel style.
```bash
python3 mcbuild.py themes                         # liste : tech, rustic, medieval, gothic, desert, japanese
python3 mcbuild.py print build.bgn --name x --theme rustic
```
```
# BGN : legend en clés abstraites + header theme
theme: tech
legend:
  W = @wall
  G = @glass
  L = @light
```
```python
m.set(0,0,0,"@wall"); m.apply_theme("medieval")   # @wall -> stone_bricks
```
Thèmes fournis (clés `wall/accent/roof/glass/floor/light/trim/detail`) : **tech** (indigo Epicube), **rustic**,
**medieval**, **gothic**, **desert**, **japanese**. Ajouter un thème = une entrée dans `THEMES` en tête de `mcbuild.py`.

## Ce que fait l'optimiseur
Transforme N cellules en **un minimum de boîtes `fill`** (fusion +X puis +Z puis +Y de blocs identiques),
`setblock` pour les singletons, et **découpe à 32 768** (32³). Ex. mesurés : maison BGN 81 → 16 cmds ;
sphère creuse r=6 : 450 → 118 cmds.

## Config serveur (en tête de `mcbuild.py`)
`SSH=louis@192.168.0.230`, `DATAPACK=epicube_city`, `NAMESPACE=epicube`, `SCREEN=minecraft`.
`print` fait : `scp` → `cp`+`chown` → `reload` → `forceload` → `function epicube:mcb_<name>`.

## État / TODO (cf. [roadmap](lacunes-et-roadmap.md))
- ✅ Fait : optimiseur `/fill` (+split 32768), BGN, API primitives, **transforms** (rotate/mirror/scale/array/translate/paste
  avec remap des blockstates), **palette-thème** (6 thèmes), déploiement+impression headless.
- ⬜ Reste : **RCON** (remplacer screen), sortie **`.schem`/`.litematic`**, boucle **verify** (read-back/diff),
  primitives `roof`/`stairs`/`pyramid`, import depuis `.vox`/`.schem`.
- Spec complète visée : [`outil-cli-propose.md`](outil-cli-propose.md).
