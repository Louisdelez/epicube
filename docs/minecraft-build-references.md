# Références de build Minecraft — pour élever le spawn Nexus au niveau "pro"

Synthèse de recherche (3 axes) : **principes de design pro**, **sources de schematics + import**, et **éléments concrets réutilisables**. Objectif : passer d'un spawn « procédural/géométrique » à un build qui paraît fait main.

---

## A. Les 10 leviers pro (ce qui sépare amateur de pro)

Le fossé n'est jamais le *concept* — c'est **profondeur, palette, variété de silhouette, lumière en couches, raccord terrain**.

1. **Casser la grille** — courber un boulevard, ajouter des diagonales/plazas décalées ; orienter toutes les lignes de vue vers le monument (héros). Une grille parfaite = signe n°1 du procédural.
2. **Donner de la profondeur à chaque façade** — vitres **encastrées de 1 bloc** (ligne d'ombre), piliers **en saillie de 1 bloc**, balcons/ailerons, **volumes qui se chevauchent** (pas un simple prisme extrudé).
3. **Setbacks + varier les 14 tours** en 4–5 familles de silhouette (couronnes cuivre distinctes, toits variés : jardin, antenne, penthouse, toit incliné). Jamais 14× la même couronne.
4. **Curtain-wall** : motif de meneaux verticaux (`deepslate` + `tinted_glass` répétés) au lieu d'une façade de verre plate.
5. **Lumière en couches** — verre rétro-éclairé, sea-lantern cachées sous dalles, **néon indigo** (`blue/light_blue_stained_glass` sur `glowstone/sea_lantern`) en liseré sur toits/routes/monument.
6. **Terrasser le bord** + murs de soutènement multi-matériaux + débord de végétation (✅ commencé en Phase E ; renforcer le côté sud).
7. **Dégradés sol** stone/dirt/grass aux jointures bâti↔nature (≤7 blocs en ligne droite, jamais de couture nette) : `grass→coarse_dirt→podzol→rooted_dirt→gravel→andesite/tuff` + `moss`, `azalea`.
8. **Vrais arbres custom** (troncs épais mixtes, canopée en grappes nuageuses, moss + glow_berries) au lieu d'arbres-blobs ; ou jardinières tech éclairées.
9. **Palette 4–5 blocs/structure** (60% primaire / 30% secondaire / 10% accent + détail). Le **contraste de texture compte plus que la couleur**. Tester en swatch 5×5.
10. **Détailler par passes** : massing → ossature → verre → détail → lumière → paysage (toujours en dernier).

### Palettes vanilla prêtes (ville tech indigo #5865f2)
```
Tours  : white_concrete, light_gray_concrete, smooth_quartz (primaire)
         deepslate_tiles, polished_deepslate, gray_concrete (secondaire)
         cut_copper (couronnes), blue/light_blue_stained_glass (néon), tinted_glass (curtain)
         iron_bars, iron_trapdoor, chiseled_deepslate/quartz (détail) ; sea_lantern, end_rod, froglight (glow)
Monument: polished_deepslate/deepslate_tiles/black_concrete + blue/light_blue glass sur glowstone + end_rod/lightning_rod + iron_block
Sol/plaza: smooth_stone, polished_andesite, light_gray_concrete, polished_blackstone (inlay) ; route gray+black_concrete + liseré verre bleu
Raccord : cobbled/polished_deepslate, deepslate_bricks (soutènement) ; dégradé grass→coarse_dirt→podzol→gravel→tuff ; moss/azalea
Arbres  : oak_log + stripped_oak_log + packed_mud (tronc mixte) + *_wall/fence (taper) ; oak_leaves+moss+flowering_azalea_leaves ; glow_berries, vines, mangrove_roots
```
Blocs qui « font tech » : concrete lisses, deepslate/blackstone, **copper oxydé**, tinted/stained glass, chiseled_*, iron_bars/trapdoor, froglight, sea_lantern, end_rod.

---

## B. Importer de VRAIS builds — pipeline + contrainte clé

**Contrainte headless** : les commandes WorldEdit (`//schem load`/`//paste`) ont besoin d'un **joueur** (presse-papier + position) → ne marchent PAS depuis la console. Deux voies :
- **Gros builds (tours, hub)** → il faut **toi en jeu** (ou un bot caméra) : déposer le `.schem` dans `config/worldedit/schematics/`, puis `//schem load X` → `//paste -a` (`-n` pour preview, `//rotate 90`, `//flip`).
- **Petits éléments ≤48³ (arbres, fontaines, lampadaires, véhicules, statues)** → **convertir `.schem`→`.nbt`** (SchemConvert), mettre dans un datapack `data/<ns>/structure/`, puis **`/place template <ns>:<nom> x y z`** depuis la console → **100% headless** ✅. C'est notre voie privilégiée pour peupler la ville.

**Formats** : `.schem` (Sponge, moderne, idéal 1.21) ; `.schematic` (MCEdit legacy = IDs numériques, conversion best-effort, risques sur panneaux/têtes) ; `.litematic` (Litematica, **pas chargeable par WE** → convertir) ; `.nbt` (vanilla, **cap 48³**, `/place template`). Préférer **`.schem` ≥1.18**. Pour gros pastes, **FAWE** (async, pas d'OOM).

**Pièges compat** : la cassure majeure = **1.13 (Flattening)** ; 1.13→1.21 géré auto par WE mais panneaux/bannières/têtes/spawners souvent à refaire ; **1.21.5** a changé le format texte (panneaux). Toujours charger sur version ≥ celle du schematic. Modded = air si le mod absent.

### Recette `/place template` (headless, pour props)
```
# .schem -> .nbt via SchemConvert, puis :
world/datapacks/<pack>/data/epicube/structure/<nom>.nbt
/reload
/place template epicube:<nom> <x y z> [none|clockwise_90|180] [none|front_back] [1.0]
```

---

## C. Éléments concrets gratuits, 1.21-safe (sans login = ✅ à privilégier)

| Élément | Source | Format | Note |
| --- | --- | --- | --- |
| **Daniye's Tree Bundle (132 arbres custom)** ⭐ | curseforge.com/.../daniyes-tree-bundle | .schem + .litematic | 1.21.10, vanilla, le meilleur pack d'arbres. Usage perso OK (pas de redistribution). |
| **Props gratuits (statues, fontaine-obélisque, arbres, villas)** ⭐ | **buildingguide.app/schematics** | .schem | **Sans signup/watermark**, charge ≥1.18. Friction zéro. |
| **Abfielder** (gazebo, pergola, arbres 6 essences) | abfielder.com | .schem/.litematic/.nbt | Gratuit + **convertisseur + viewer 3D** intégrés. |
| **Vehicles Pack (100+ véhicules)** | curseforge.com/.../vehicles-pack-100-schematics | .schem | 1.19–1.21.5, voitures modernes pour les rues. |
| **SCIFI Vibrant Spawn (159×159, néon/holos)** | minecraft-schematics.com/schematic/25373 | schematic/world | 1.21, le plus proche "ville cyberpunk" — récolter des tours. Login requis. |
| Lampadaires (25+ styles) | minecraft-schematics.com/schematic/22810 | .schem | props de rue. Login. |
| Hubs/spawns gratuits complets (réf.) | builtbybit.com (free), polymart.org (free 1.21), planetminecraft (tag hub/spawn, filtrer 1.21) | .schem/map | pour s'inspirer ou récolter des morceaux. |

**Outils** : SchemConvert (round-trip tous formats), FAWE/FabricAsyncWorldEdit (gros pastes), Litematica (fantôme pour reconstruire à la main), `//schem listformats`.

**Licence** : OK d'**utiliser** sur notre serveur ; ne **PAS committer** dans le repo public Epicube sans licence permissive explicite (sinon référencer/télécharger au déploiement).

---

## D. Plan d'élévation Nexus (recommandé)

1. **Refondre les tours** (datapack v2) : setbacks, façades à profondeur (vitres encastrées, piliers saillants), curtain-wall, 4–5 silhouettes + couronnes variées, toits détaillés, néon indigo. *(headless)*
2. **Casser la grille** : 1 boulevard courbe + diagonales + plazas décalées. *(headless)*
3. **Lumière en couches** + liserés néon toits/routes/monument. *(headless)*
4. **Renforcer terrasses sud** + dégradés sol stone/dirt/grass + moss aux jointures. *(headless)*
5. **Peupler avec de vrais éléments** : convertir arbres custom (Daniye/buildingguide) + fontaine + lampadaires + véhicules en `.nbt`, `/place template` partout. *(headless via pipeline B)*
6. **Hero buildings importés** (tours sci-fi, statue centrale) : nécessite **toi en jeu** pour `//paste`, ou je prépare les `.schem` et te donne la liste de commandes.

---

## E. Bases de données de schematics gratuites / open-source (recherche dédiée)

**Constat clé** : il n'existe **PAS de gros repo GitHub open-licence de milliers de `.schem` modernes**. Les repos GitHub avec des fichiers de build plafonnent à ~50–120 each. Les vrais réservoirs *en masse* sont : (a) **datasets académiques voxel** (open, scriptables, mais format voxel/NBT ≠ `.schem`), et (b) **sites communautaires** (minecraft-schematics ~19k, abfielder ~1000s) qui sont en masse mais **bot-bloqués (403) + presque tous "free download, all-rights-reserved"** (non redistribuables).

| Source | ~Nb | Format | Licence | Accès headless |
| --- | --- | --- | --- | --- |
| **buildingguide.app** ⭐ | 104 | `.schem` v3 (1.21) | gratuit, reuse non précisé | ✅ download direct, **marche avec notre `schem2func.py`** |
| **3D-Craft (Meta AI)** | ~2 500 maisons | voxel texte (x,y,z,bloc) | code CC-BY-NC (non-commercial) | ✅ 1 `curl` (562 Mo) ; **à convertir** (IDs anciens) |
| **eddoww/modded-schematics** | 101 | `.schematic` legacy 1.12.2 | **MIT** ✅ | `git clone` ; **format legacy** (parser à écrire + map 1.12→1.21) |
| **nate2014jatc/Schematics** (ville) | 121 | `.schematic` legacy | flou (NOASSERTION) | `git clone` ; legacy |
| **tomgidden/minecraft_schematics** | 75 | `.schematic` 1.12.2 | flou | `git clone` ; legacy |
| **HF assskelad/minecraftbuildings** | 1 982 | CSV/Parquet voxel | non précisé | `huggingface-cli` ; voxel, à convertir |
| **GDMC** (compétition) | générateurs + settlements 2018-25 | NBT prefabs | **open-source par équipe** (souvent MIT/GPL) | `git clone` par équipe |
| minecraft-schematics.com / abfielder / schemat.io / mineschematic / planetminecraft | 19k / 1000s | `.schem`/`.schematic` | **all-rights-reserved** | ⛔ 403 aux scripts, **picking manuel only**, non redistribuable |

**Conclusion pratique** :
- **Headless tout de suite** = **buildingguide.app** (`.schem` v3, compatible notre convertisseur). C'est notre source propre actuelle.
- **Masse + redistribuable** = repos **MIT** (eddoww, ERGeorgiev) + **GDMC** + **3D-Craft** (non-commercial) — mais **legacy/voxel** → nécessite d'**étendre `schem2func.py`** : (1) parser `.schematic` legacy (Blocks+Data, IDs numériques) + **table de mapping 1.12→1.21**, et/ou (2) parser le voxel 3D-Craft. Projet faisable mais conséquent.
- **Masse pour piocher à la main** (non headless, non redistribuable) = minecraft-schematics.com (~19k), abfielder.
- ⚠️ Pour le **repo public Epicube** : ne committer que du **MIT/CC0** ou nos propres builds.
