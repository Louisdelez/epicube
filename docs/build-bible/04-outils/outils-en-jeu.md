# Outils en jeu (pour un humain, ou pilotables via console)

| Outil | Rôle | Pilotable headless ? |
| --- | --- | --- |
| **WorldEdit** | `//set`, `//walls`, `//sphere`, `//copy/paste`, `//replace`, brushes, schematics | ⚠️ via **RCON** (commandes console), mais `//paste` exige un joueur connecté |
| **FAWE** (FastAsyncWorldEdit) | WorldEdit async, gros pastes sans OOM, schem v1-v3 | idem WE |
| **Litematica** | superpose un « fantôme » de schematic à reconstruire à la main ; **vue par couche** + **material list** | ❌ (client) — mais sa logique inspire la notation BGN |
| **Axiom** | éditeur 3D moderne (UI, preview temps réel, blueprints `.bp`) | ❌ **GUI only, pas d'API** |
| **VoxelSniper** | brushes de terrain/organique à grande échelle | ⚠️ via commandes |
| **Structure block / `/place template`** | poser des `.nbt` (≤48³) ; **headless via datapack** | ✅ `/place template ns:nom x y z [rot] [mirror] [integrity]` |
| **Plotz / générateurs de cercles** | calcule sphères/cercles/arches → coords | hors-jeu (web) |

## Quand utiliser quoi (humain)
- **Masse / terrain / copier-coller modules** → WorldEdit/FAWE, VoxelSniper.
- **Détail à hauteur d'œil, asymétrie, caractère** → main.
- **Sculpter un landmark héros avec UI moderne** → Axiom (toi).
- **Reconstruire un schematic à la main** → Litematica (fantôme + material list).

## Pour MOI (IA, headless)
- `/place template` (datapack `.nbt`) = le seul « outil en jeu » vraiment headless natif (cap 48³).
- WorldEdit n'est pilotable que par **commandes RCON** et **`//paste` a besoin d'un joueur** → on contourne en
  **parsant le `.schem` nous-mêmes** (cf. [`formats-schematics.md`](formats-schematics.md) et le pipeline).
- Tout le reste du build se fait par **datapack `/function`** + générateurs Python.

> Détail des outils programmatiques : [`outils-cli-programmatique.md`](outils-cli-programmatique.md).
