# 🌍 Mods de génération / biomes / structures / beauté — Fabric 1.21.x

Recherche complète (3 agents) des mods pour **changer le terrain, les biomes, ajouter des structures et
rendre Minecraft plus beau**, ciblée **Fabric 1.21.x** (notre serveur 26.1.2), point de vue **admin serveur**.

## ⚠️ LE point crucial à lire d'abord (ton spawn est déjà bâti)

**Changer la worldgen n'affecte QUE les chunks générés APRÈS.** Les chunks déjà générés sont **figés sur le
disque** — un mod change le *générateur*, pas les données existantes. Conséquences :

- ✅ **Ton spawn-ville n'est PAS détruit** : il est dans des chunks déjà générés, donc gelé. Le mod ne le
  touche pas.
- ⚠️ **Couture (« seam »)** : là où l'ancien terrain rencontre le nouveau, tu auras un **mur/falaise abrupt**
  (vanilla vs nouvelles montagnes). Terralith le dit cash : *« ne l'ajoute pas à un monde existant »*.
- 💥 Un build n'est détruit **que si tu régénères volontairement ses chunks** (WorldEdit, suppression de
  région). **Jamais près du spawn.**

**3 options réelles** :
1. **Nouveau monde** (le plus propre, terrain parfait, zéro couture) — on peut **réimporter le spawn** via schematic.
2. **Garder le monde + repousser la world-border** → le cœur reste vanilla, l'anneau extérieur devient beau
   (couture visible à la frontière).
3. **Régénérer des chunks précis** — seulement si presque rien n'est construit. Détruit les builds concernés.

**Règles d'or** : installer tous les mods worldgen **AVANT** de pré-générer (Chunky) ; **un seul générateur de
terrain par dimension** ; préférer les versions **mod** aux **datapack** quand on empile ; pré-générer **petit**
pour pouvoir agrandir plus tard.

## 🗂️ Fichiers

- [`01-terrain-generation.md`](01-terrain-generation.md) — overhauls de **terrain & worldgen** (Terralith, Tectonic, WWOO, Big Globe, Nether/End, caves) + l'analyse monde existant vs neuf + perf.
- [`02-biomes-structures.md`](02-biomes-structures.md) — mods de **biomes** (BoP, BYG, Regions Unexplored…) et de **structures** (Towns & Towers, When Dungeons Arise, CTOV, YUNG's…).
- [`03-beaute-rendu.md`](03-beaute-rendu.md) — **beauté/rendu** (Sodium+Iris+shaders, Distant Horizons, Fresh Animations, resource packs) + tri **client-side vs server-side**.
- [`04-nourriture-plantes.md`](04-nourriture-plantes.md) — **nourriture/cuisine/cultures** (Farmer's Delight, Croptopia, Let's Do, Aquaculture…) et **plantes/flore** (Nature's Spirit, Regions Unexplored, Botania…).

## 🎯 Combo recommandé (résumé)
« **Vanilla en plus beau**, compatible clients vanilla, server-side » :
**Tectonic** (forme du terrain) + **Terralith** (biomes+structures) + **YUNG's Better Caves** + un pack
Nether/End (**Incendium** *ou* **Amplified Nether**, + **Nullscape**) + **Chunky/C2ME/Lithium** (perf),
**sur un monde neuf**. Détails et alternatives dans les fichiers.
