# Formats de schematics — structure & conversion

Tous = **palette de blockstates** + **index par cellule** d'une boîte `W(X)×H(Y)×L(Z)`, itérée **YZX**
(Y externe = couches, puis Z, puis X). L'air est soit explicite, soit **omis = vide natif**.

| Format | Encodage | Ordre / index | Vide | WorldEdit `//paste` | `/place` |
| --- | --- | --- | --- | --- | --- |
| `.schem` Sponge **v3** | varint dense | `x + z*W + y*W*L` | `minecraft:air` explicite | ✅ natif | ✗ |
| `.schematic` MCEdit (legacy) | bytes (ID num.) | `(y*L+z)*W+x` | ID 0 | ✅ (couche de conv.) | ✗ |
| `.litematic` Litematica | longs bit-packés | `(y*L+z)*W+x` | palette[0]=air | ✗ (convertir) | ✗ |
| structure `.nbt` vanilla | **liste éparse** `{state,pos}` | pos explicite | **omis** (+structure_void) | ✗ | ✅ `/place template` |

## Détails utiles
- **Sponge v3** : `Blocks.Palette` (map `blockstate→int`) + `Blocks.Data` (varint[] len `W*H*L`) + `BlockEntities`.
  Blockstate canonique = `namespace:id[prop=val,prop=val]`. C'est ce que **notre `schem2func.py`** parse.
- **`.litematic`** : multi-régions ; `bits = max(2, ceil(log2(taille_palette)))` ; **pas chargeable par WorldEdit**
  → convertir en `.schem`.
- **structure `.nbt`** : `size [X,Y,Z]`, `palette [{Name,Properties}]`, `blocks [{state,pos[x,y,z],nbt?}]`.
  **Cap 48×48×48** (historiquement 32³). Air **omis** = équivalent natif du « vide » de notre notation BGN.
  `structure_void` = laisser le bloc existant intact à la pose.

## Conversion
- `.litematic`/`.nbt` → `.schem` : **SchemConvert**, Abfielder/Bloxelizer (online), litemapy (read) + mcschematic (write).
- `.schematic` legacy → `.schem` : charger sur 1.21 (WorldEdit convertit) puis `//schem save`.
- `.obj` (mesh 3D) → `.schem`/`.litematic`/`.nbt` : **ObjToSchematic** (CLI).
- `//schem listformats` en jeu = lecteurs supportés par ta version.

## Pièges de compat (legacy → 1.21)
Cassure majeure = **1.13 (Flattening)** : IDs numériques → blockstates string. WorldEdit convertit en best-effort
mais **panneaux/bannières/têtes/spawners** souvent perdus ; **1.21.5** a changé le format texte (panneaux).
Toujours charger sur version **≥** celle du schematic. Modded = air si mod absent.

## Import headless (notre voie)
WorldEdit `//paste` exige **un joueur** → on **parse le `.schem` et on émet des blocs** (`schem2func.py`) :
rebuild bloc-par-bloc de n'importe quelle taille, sans joueur. Cf.
[`../05-pipeline-ia/pipeline-actuel.md`](../05-pipeline-ia/pipeline-actuel.md) §5.
