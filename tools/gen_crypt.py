import sys, os, json
sys.path.insert(0,'/home/louisdelez/dev/epicube/tools')
from mcbuild import Model
import nbtlib
from nbtlib import Compound, List, Int, String

m = Model()
W2,H,L2 = 9,6,11
MB="minecraft:mossy_stone_bricks"; CB="minecraft:cracked_stone_bricks"; SB="minecraft:stone_bricks"
CH="minecraft:chiseled_stone_bricks"; PD="minecraft:polished_deepslate"
# coque (mix de stone bricks via hash pour la nuance)
def H3(x,y,z): return (x*73856093 ^ y*19349663 ^ z*83492791)&0x7fffffff
for x in range(0,W2):
  for y in range(0,H):
    for z in range(0,L2):
      if x in (0,W2-1) or y in (0,H-1) or z in (0,L2-1):
        r=H3(x,y,z)%6
        m.set(x,y,z, MB if r<2 else (CB if r<3 else SB))
# sol poli
for x in range(1,W2-1):
  for z in range(1,L2-1): m.set(x,0,z,PD)
# 2 rangées de colonnes
for z in range(2,L2-1,3):
  for x in (2,W2-3):
    m.box(x,1,z, x,H-2,z, CH)
# tombes (slabs + dalles) le long des murs
for z in range(2,L2-2,2):
  m.set(1,1,z,"minecraft:smooth_stone_slab"); m.set(W2-2,1,z,"minecraft:smooth_stone_slab")
# cobwebs aux angles haut
for (x,z) in [(1,1),(W2-2,1),(1,L2-2),(W2-2,L2-2)]:
  m.set(x,H-2,z,"minecraft:cobweb")
# autel au fond + coffre de loot + bougies + soul lantern
cx=W2//2
m.box(cx-1,1,L2-2, cx+1,1,L2-2, CH)
m.set(cx,1,L2-3,"minecraft:chest[facing=south]")
m.set(cx,2,L2-2,"minecraft:candle[candles=3,lit=true]")
for dx in (-2,2): m.set(cx+dx,H-2,1,"minecraft:soul_lantern")
# entrée (porte) face avant
m.box(cx,1,0, cx,3,0,"minecraft:air")
# normaliser
bb=m.bounds(); m.translate(-bb[0],-bb[1],-bb[2]); bb=m.bounds()
W,Hh,Ld=bb[3]+1,bb[4]+1,bb[5]+1
print("crypte dims:",W,Hh,Ld,"| cellules:",len(m.cells))
# sérialiser
palette=[]; idx={}
def pid(b):
    if b in idx: return idx[b]
    name=b.split('[')[0]; props={}
    if '[' in b:
        for kv in b[b.index('[')+1:-1].split(','): k,v=kv.split('='); props[k]=v
    c=Compound({'Name':String(name)})
    if props: c['Properties']=Compound({k:String(v) for k,v in props.items()})
    idx[b]=len(palette); palette.append(c); return idx[b]
blocks=[Compound({'state':Int(pid(b)),'pos':List[Int]([Int(x),Int(y),Int(z)])}) for (x,y,z),b in m.cells.items()]
root=Compound({'DataVersion':Int(4790),'size':List[Int]([Int(W),Int(Hh),Int(Ld)]),
   'palette':List[Compound](palette),'blocks':List[Compound](blocks),'entities':List[Compound]([])})
out="/tmp/dp_struct"   # on AJOUTE au datapack existant
os.makedirs(f"{out}/data/epicube/structure",exist_ok=True)
nbtlib.File(root).save(f"{out}/data/epicube/structure/crypt.nbt", gzipped=True)
def w(p,o): os.makedirs(os.path.dirname(p),exist_ok=True); open(p,'w').write(json.dumps(o,indent=2))
w(f"{out}/data/epicube/worldgen/structure/crypt.json",{"type":"minecraft:jigsaw","biomes":"#minecraft:is_overworld","step":"underground_decoration","start_pool":"epicube:crypt/start","size":1,"start_height":{"type":"minecraft:uniform","value":{"min_inclusive":{"absolute":-30},"max_inclusive":{"absolute":10}}},"use_expansion_hack":False,"max_distance_from_center":80,"terrain_adaptation":"bury"})
w(f"{out}/data/epicube/worldgen/template_pool/crypt/start.json",{"fallback":"minecraft:empty","elements":[{"weight":1,"element":{"element_type":"minecraft:single_pool_element","location":"epicube:crypt","projection":"rigid","processors":"minecraft:empty"}}]})
w(f"{out}/data/epicube/worldgen/structure_set/crypt.json",{"structures":[{"structure":"epicube:crypt","weight":1}],"placement":{"type":"minecraft:random_spread","spacing":26,"separation":9,"salt":771244}})
print("crypte ajoutée au datapack")
