# 🏛️ Build Bible — Construire dans Minecraft (niveau pro → 100 % headless par IA)

Documentation **exhaustive et hiérarchisée** sur la construction Minecraft : principes pro, thèmes,
techniques, outils (dont CLI/programmatique), le **pipeline IA « build A→Z »** d'Epicube, et un
**système de notation voxel** pour décrire n'importe quel build dans une boîte 3D, bloc par bloc.

> Cible : permettre à une IA (moi) de **concevoir et construire 100 % sans humain en jeu**, avec une
> logique reproductible, et de servir de référence de design pour des builds de qualité professionnelle.

---

## 🗂️ Arborescence

```
build-bible/
├── README.md                         ← (ce fichier) index + comment lire
├── 01-fondamentaux/
│   ├── principes-design.md           Les lois universelles d'un bon build
│   ├── nombres-et-proportions.md     Nombres IMPAIRS, règle des tiers, nombre d'or, ratios
│   ├── couleurs-et-palettes.md       Théorie couleur, 60-30-10, dégradés de blocs, combos prouvés
│   └── orientation-composition.md    Lignes de vue, focal, silhouette, symétrie/asymétrie, cadrage
├── 02-themes/
│   └── catalogue-themes.md           Médiéval, moderne, sci-fi, japonais, steampunk… (palette+codes)
├── 03-techniques/
│   ├── profondeur-et-relief.md       Encastrer/saillir, couches, « jamais de mur plat », greebling
│   ├── formes-et-courbes.md          Cercles, sphères, dômes, arches, diagonales, entasis
│   ├── terrain-et-organique.md       Terraforming, dégradés sol, falaises, arbres custom
│   ├── lumiere.md                    Lumière en couches, néon, light-level, ambiance jour/nuit
│   └── detaillage.md                 Trims, mobilier, textures, densité de détail à hauteur d'œil
├── 04-outils/
│   ├── outils-en-jeu.md              WorldEdit, FAWE, Litematica, Axiom, VoxelSniper, structure block
│   ├── outils-cli-programmatique.md  Python (mcschematic/litemapy/amulet/nbtlib), RCON, GDPC, Beet…
│   └── formats-schematics.md         .schem / .litematic / .nbt / .schematic : structure & conversion
├── 05-pipeline-ia/
│   ├── pipeline-actuel.md            CE QUE JE FAIS aujourd'hui (console, datapack, schem2func, BlueMap)
│   ├── lacunes-et-roadmap.md         Ce qui manque pour build A→Z, et quoi développer
│   └── outil-cli-propose.md          Spec d'un outil CLI `mcbuild` à développer
├── 06-notation-voxel/
│   └── notation-voxel.md             Le système de grille (A1=terre, A2=vide…) pour build n'importe quoi
└── 07-reference/
    ├── catalogue-blocs.md            Blocs classés par usage (masse/structure/verre/glow/détail…)
    └── bibliotheque-palettes.md      Palettes prêtes à l'emploi (block IDs) par ambiance
```

---

## 🎯 Comment lire selon le besoin

| Je veux… | Lire |
| --- | --- |
| Comprendre pourquoi mes builds font « amateur » | `01-fondamentaux/` (les 4 fichiers) |
| Choisir une palette qui marche | `01-fondamentaux/couleurs-et-palettes.md` + `07-reference/bibliotheque-palettes.md` |
| Pourquoi build en nombres impairs | `01-fondamentaux/nombres-et-proportions.md` |
| Faire un build dans un thème précis | `02-themes/catalogue-themes.md` |
| Donner du relief / éviter les murs plats | `03-techniques/profondeur-et-relief.md` |
| Construire par code sans être en jeu | `04-outils/outils-cli-programmatique.md` + `05-pipeline-ia/` |
| Décrire un build au format texte/grille | `06-notation-voxel/notation-voxel.md` |

---

## 🧭 Principe directeur (résumé en 1 écran)

1. **Un build = des passes** : masse → coque → profondeur → détail → lumière → paysage. Jamais tout d'un coup.
2. **Le fossé pro/amateur n'est pas le concept, c'est l'exécution** : profondeur, palette disciplinée,
   variété de silhouette, lumière en couches, raccord au terrain.
3. **Géométrie d'abord** : on pense en **boîte 3D bornée** (zone de build sur axes X/Y/Z), puis on
   remplit cellule par cellule — y compris le **vide** — via une **notation** (cf. `06-notation-voxel`).
4. **Headless par construction** : tout build doit pouvoir s'exprimer en **commandes** (`setblock`/`fill`)
   ou en **schematic**, donc être généré par code et posé sans joueur (cf. `05-pipeline-ia`).
5. **Toujours vérifier visuellement** (BlueMap) après chaque passe.

> Voir aussi la recherche d'origine : [`../minecraft-build-references.md`](../minecraft-build-references.md)
> (sources de schematics, principes, pipeline d'import) — cette bible la prolonge et l'organise.
