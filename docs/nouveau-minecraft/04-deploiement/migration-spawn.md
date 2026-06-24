# Migration de la ville-spawn vers le monde neuf

On a **déjà** une ville-spawn moderne construite (datapack `epicube_city`, ~124×124 à x32 z-64). On la **réimporte**
telle quelle sur le monde neuf pour servir de **hub central** — pas besoin de la refaire.

## Option A — Datapack de fonctions (le plus simple, on l'a déjà)
Le spawn est généré par des `.mcfunction` (clear/a_structure/.../detail/signs). Sur le monde neuf :
1. Copier le datapack `epicube_city` dans `world/datapacks/`.
2. Choisir un emplacement de spawn **plat/dégagé** (ou aplanir une zone), forceload, `reload`.
3. Rejouer `function epicube:build_all` (+ les phases towers_v2/landscape/detail/signs).
4. `setworldspawn` au plaza. ✅ Reproductible à l'identique, 100 % headless.
> ⚠️ Les `.mcfunction` posent des blocs à des coords absolues → adapter l'origine si le spawn n'est pas à (32,-64),
> ou régénérer via `mcbuild`/générateurs avec une nouvelle origine.

## Option B — Capturer en `.schem` puis réimporter (portable)
1. Sur l'ancien monde, capturer la ville en **`.schem`** (WorldEdit `//copy` + `//schem save`, ou export région).
2. Sur le monde neuf : **rebuild headless** via notre **`schem2func.py`** (`.schem` → datapack → posé sans joueur),
   ou WorldEdit `//paste` avec un joueur. → cf. [`../../build-bible/05-pipeline-ia/`](../../build-bible/05-pipeline-ia/).

## Option C — `mcbuild` (régénérer proprement)
Comme le spawn est paramétré par des générateurs Python (`gencity.py`, `gen_towers.py`…), on peut **régénérer**
la ville à n'importe quelle origine sur le monde neuf via **`mcbuild.py` / les générateurs**, en changeant juste
l'origine. Avantage : on peut **adapter** la ville au nouveau terrain (la poser sur une île Continents, etc.).

## Intégration au terrain neuf
- Choisir un **site héros** (île, plateau, bord d'océan) repéré via BlueMap.
- **Raccorder** la plateforme au terrain (terrasses + dégradés — techniques déjà faites en Phase E/F).
- **Portails/waystones** depuis le hub vers les biomes/structures phares → invite à l'exploration.

## Après import
- `setworldspawn` au plaza, **spawn-protection** ou **claim Aegis**.
- Vérifier les **lettres cardinales** + panneaux d'info (commandes /ah, /cargo) toujours valides.
- Render BlueMap pour valider visuellement.
