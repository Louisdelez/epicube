# `mcbuild` — spec de l'outil CLI à développer (build A→Z)

**But** : un seul outil qui prend une description haut niveau (YAML/JSON ou un fichier **BGN**
[notation voxel](../06-notation-voxel/notation-voxel.md)) et **émet datapack et/ou `.schem`/`.litematic`**,
avec gestion de palette, transforms, primitives, sortie multi-backend, et une étape de **preview**.

## Architecture (en couches)
```
mcbuild/
  parse/      # charge .mcbuild.yaml | .bgn | .vox(MagicaVoxel) | .schem | .json IR
  ir/         # modèle voxel épars en mémoire : dict[(x,y,z)] -> BlockState  +  table Palette
  primitives/ # box, hollow_box, sphere, cylinder, pyramid, wall, roof(gable/hip), stairs, line, torus
  transform/  # translate, rotate(90/180/270 + remap facing), mirror(x/y/z), scale(int), array(count,step), tile
  palette/    # registre de thèmes : "rustic"->{wall:cobblestone, accent:oak_log,...} ; remap(theme), variantes pondérées
  optimize/   # fusion gloutonne -> boîtes /fill max, auto-split à 32768, fallback setblock pour l'épars
  emit/
    datapack.py   # via beet -> fonctions namespacées + tag load (+ split mecha)
    schem.py      # via mcschematic/litemapy -> .schem/.litematic
    rcon.py       # stream les fills live via mcrcon/mcipc
    gdmc.py       # PUT /blocks vers GDMC-HTTP (placement live)
  render/     # appelle BlueMap OU isométrique offline (read-back amulet)
  verify/     # relit la région posée (amulet / GET blocks) -> diff vs IR
```

## IR — description de build (ex. `tower.mcbuild.yaml`)
```yaml
version: 1
mc_version: "1.21"
palette:
  theme: rustic
  map: { wall: cobblestone, accent: oak_log, roof: dark_oak_stairs, glass: glass_pane }
origin: [100, 64, -50]
build:
  - prim: hollow_box      # mur extérieur
    size: [12, 20, 12]
    block: "@wall"
  - prim: cylinder
    radius: 5
    height: 4
    at: [0, 20, 0]
    block: "@wall"
  - prim: roof
    style: cone
    radius: 6
    at: [0, 24, 0]
    block: "@roof"
  - prim: array           # créneaux
    of: { prim: box, size: [1,1,1], block: "@accent" }
    count: 12
    step: [1, 0, 0]
    at: [0, 20, 0]
output:
  - { format: datapack, path: "world/datapacks/tower" }
  - { format: schem,    path: "out/tower.schem" }
```

## Surface CLI
```bash
mcbuild build tower.mcbuild.yaml --emit datapack --out world/datapacks/tower
mcbuild build tower.mcbuild.yaml --emit schem    --out out/tower.schem --mc 1.21
mcbuild build tower.mcbuild.yaml --emit rcon     --host localhost:25575 --pass changeme
mcbuild build tower.mcbuild.yaml --emit gdmc     --host localhost:9000        # placement live
mcbuild from-bgn  house.bgn      --emit datapack --out world/datapacks/house  # depuis la notation voxel
mcbuild from-vox  model.vox --palette rustic --emit schem --out out/model.schem
mcbuild preview   out/tower.schem --render bluemap          # ou --render iso (png offline)
mcbuild verify    tower.mcbuild.yaml --world world/         # relit & diff les blocs posés
mcbuild transform out/a.schem --rotate 90 --mirror x --array 5,0,16,0 --out out/b.schem
mcbuild lint      tower.mcbuild.yaml                        # refs palette, bornes, nb de splits 32768
```

## Optimiseur (la pièce porteuse)
```python
def merge_to_fills(voxels: dict, max_per_fill=32768):
    """Glouton : grossit des boîtes axis-aligned de même BlockState, split à 32768."""
    fills, remaining = [], dict(voxels)
    while remaining:
        (x,y,z), b = next(iter(remaining.items()))
        x2 = grow(remaining,(x,y,z),b,axis=0)            # +x
        z2 = grow_plane(remaining,(x,y,z),(x2,y,z),b,axis=2)   # +z
        y2 = grow_volume(remaining,(x,y,z),(x2,y,z2),b,axis=1) # +y
        for box in split_box((x,y,z),(x2,y2,z2),max_per_fill): # 32x32x32 max
            fills.append(box); consume(remaining, box)
    return fills   # -> "fill x1 y1 z1 x2 y2 z2 <block>"
```

## Ordre de dev (réutilise notre stack)
1. `screen`→**RCON**. 2. wrapper notre `.schem` parser/emitter + **optimiseur `/fill`**. 3. `emit/datapack`
(beet) + primitives/transform/palette. 4. **boucle verify** (amulet/GDMC) → diff → feedback IA.
5. option : serveur GDMC-HTTP + WorldPainter `wpscript`.

> Tant que `mcbuild` n'existe pas, on continue avec les générateurs Python ad hoc de `dev/epicube/tools/`
> (`gencity.py`, `gen_towers.py`, `schem2func.py`…) qui en sont des prototypes spécialisés.
