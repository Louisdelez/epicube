import sys, os, math, json, gzip
sys.path.insert(0,'/home/louisdelez/dev/epicube/tools')
from mcbuild import Model
import nbtlib
from nbtlib import Compound, List, Int, String

# ---- construit le Sanctuaire Sculk (deep-dark) ----
m = Model()
R, H = 5, 7   # rayon, hauteur
DB="minecraft:deepslate_bricks"; PD="minecraft:polished_deepslate"; SC="minecraft:sculk"
CH="minecraft:chiseled_deepslate"; SL="minecraft:soul_lantern"; CAT="minecraft:sculk_catalyst"
# sol sculk + dalle deepslate dessous
m.box(-R,0,-R, R,0,R, SC)
m.box(-R,-1,-R, R,-1,R, PD)
# murs (hollow box) en deepslate bricks
m.hollow_box(-R,1,-R, R,H,R, DB)
# toit
m.box(-R,H,-R, R,H,R, PD)
# 4 piliers d'angle chiselés
for sx in (-R+1,R-1):
    for sz in (-R+1,R-1):
        m.box(sx,1,sz, sx,H-1,sz, CH)
# ouvertures (portes) sur 4 faces
for (ax,az) in [(0,-R),(0,R),(-R,0),(R,0)]:
    m.box(ax,1,az, ax,3,az, "minecraft:air")
# fenêtres sculk_vein-ish : on met du sculk sur les murs
for y in (3,5):
    for t in range(-R+2,R-1,2):
        m.set(t,y,-R,SC); m.set(t,y,R,SC); m.set(-R,y,t,SC); m.set(R,y,t,SC)
# autel central : catalyst + soul fire + shriekers
m.box(-1,1,-1, 1,1,1, PD)
m.set(0,2,0, CAT)
[(m.set(dx,1,dz,"minecraft:soul_sand"),m.set(dx,2,dz,"minecraft:soul_fire")) for (dx,dz) in [(1,1),(-1,-1),(1,-1),(-1,1)]]
for (dx,dz) in [(2,0),(-2,0),(0,2),(0,-2)]:
    m.set(dx,1,dz, "minecraft:sculk_shrieker[can_summon=true]")
# lanternes suspendues aux angles
for sx in (-R+1,R-1):
    for sz in (-R+1,R-1):
        m.set(sx,H-1,sz, SL)
# coffre de loot au fond
m.set(0,1,2, "minecraft:chest[facing=north]")
# normaliser coin min -> (0,0,0)
bb=m.bounds(); m.translate(-bb[0],-bb[1],-bb[2])
bb=m.bounds(); W,Hh,L = bb[3]+1, bb[4]+1, bb[5]+1
print("dims:", W,Hh,L, "| cellules:", len(m.cells))

# ---- sérialise en structure .nbt vanilla ----
palette=[]; idx={}
def pid(b):
    if b in idx: return idx[b]
    name=b.split('[')[0]; props={}
    if '[' in b:
        for kv in b[b.index('[')+1:-1].split(','):
            k,v=kv.split('='); props[k]=v
    c=Compound({'Name':String(name)})
    if props: c['Properties']=Compound({k:String(v) for k,v in props.items()})
    idx[b]=len(palette); palette.append(c); return idx[b]
blocks=[]
for (x,y,z),b in m.cells.items():
    blocks.append(Compound({'state':Int(pid(b)),'pos':List[Int]([Int(x),Int(y),Int(z)])}))
root=Compound({
    'DataVersion':Int(4790),
    'size':List[Int]([Int(W),Int(Hh),Int(L)]),
    'palette':List[Compound](palette),
    'blocks':List[Compound](blocks),
    'entities':List[Compound]([]),
})
out="/tmp/dp_struct"
os.makedirs(f"{out}/data/epicube/structure",exist_ok=True)
nbtlib.File(root).save(f"{out}/data/epicube/structure/sculk_shrine.nbt", gzipped=True)
print("nbt:", len(palette),"palette,",len(blocks),"blocs")

# ---- les JSON worldgen ----
def w(p,o): os.makedirs(os.path.dirname(p),exist_ok=True); open(p,'w').write(json.dumps(o,indent=2))
open(f"{out}/pack.mcmeta","w").write('{"pack":{"description":"Epicube Structures","pack_format":101,"min_format":[101,0],"max_format":[200,0]}}\n')
w(f"{out}/data/epicube/worldgen/structure/sculk_shrine.json",{
 "type":"minecraft:jigsaw","biomes":"#minecraft:is_overworld","step":"underground_decoration",
 "start_pool":"epicube:sculk_shrine/start","size":1,"start_height":{"type":"minecraft:uniform","value":{"min_inclusive":{"absolute":-45},"max_inclusive":{"absolute":-15}}},
 "use_expansion_hack":False,"max_distance_from_center":80,"terrain_adaptation":"encapsulate"})
w(f"{out}/data/epicube/worldgen/template_pool/sculk_shrine/start.json",{
 "fallback":"minecraft:empty","elements":[{"weight":1,"element":{
   "element_type":"minecraft:single_pool_element","location":"epicube:sculk_shrine","projection":"rigid","processors":"minecraft:empty"}}]})
w(f"{out}/data/epicube/worldgen/structure_set/sculk_shrine.json",{
 "structures":[{"structure":"epicube:sculk_shrine","weight":1}],
 "placement":{"type":"minecraft:random_spread","spacing":28,"separation":10,"salt":487213}})
print("datapack epicube_structures généré")
