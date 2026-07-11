import sys, os, json
sys.path.insert(0,'/home/louisdelez/dev/epicube/tools')
from mcbuild import Model
import nbtlib
from nbtlib import Compound, List, Int, String
def H3(x,y,z): return (x*73856093 ^ y*19349663 ^ z*83492791)&0x7fffffff
OUT="/tmp/dp_struct"
def w(p,o): os.makedirs(os.path.dirname(p),exist_ok=True); open(p,'w').write(json.dumps(o,indent=2))

def serialize(m, name, chest_nbt=None):
    bb=m.bounds(); m.translate(-bb[0],-bb[1],-bb[2]); bb=m.bounds()
    W,Hh,L=bb[3]+1,bb[4]+1,bb[5]+1
    palette=[]; idx={}
    def pid(b):
        if b in idx: return idx[b]
        nm=b.split('[')[0]; props={}
        if '[' in b:
            for kv in b[b.index('[')+1:-1].split(','): k,v=kv.split('='); props[k]=v
        c=Compound({'Name':String(nm)})
        if props: c['Properties']=Compound({k:String(v) for k,v in props.items()})
        idx[b]=len(palette); palette.append(c); return idx[b]
    blocks=[]
    for (x,y,z),b in m.cells.items():
        e=Compound({'state':Int(pid(b)),'pos':List[Int]([Int(x),Int(y),Int(z)])})
        if chest_nbt and b.split('[')[0]=="minecraft:chest":
            e['nbt']=Compound({'id':String('minecraft:chest'),'LootTable':String(chest_nbt)})
        blocks.append(e)
    root=Compound({'DataVersion':Int(4790),'size':List[Int]([Int(W),Int(Hh),Int(L)]),
       'palette':List[Compound](palette),'blocks':List[Compound](blocks),'entities':List[Compound]([])})
    os.makedirs(f"{OUT}/data/epicube/structure",exist_ok=True)
    nbtlib.File(root).save(f"{OUT}/data/epicube/structure/{name}.nbt", gzipped=True)
    print(f"  {name}: {W}x{Hh}x{L}, {len(blocks)} blocs")

def jigsaw(name, step, ymin, ymax, adapt, spacing, sep, salt, heightmap=None):
    sj={"type":"minecraft:jigsaw","biomes":"#minecraft:is_overworld","step":step,
        "start_pool":f"epicube:{name}/start","size":1,"use_expansion_hack":False,
        "max_distance_from_center":80,"terrain_adaptation":adapt}
    if heightmap: sj["start_height"]={"absolute":0}; sj["project_start_to_heightmap"]=heightmap
    else: sj["start_height"]={"type":"minecraft:uniform","value":{"min_inclusive":{"absolute":ymin},"max_inclusive":{"absolute":ymax}}}
    w(f"{OUT}/data/epicube/worldgen/structure/{name}.json",sj)
    w(f"{OUT}/data/epicube/worldgen/template_pool/{name}/start.json",{"fallback":"minecraft:empty","elements":[{"weight":1,"element":{"element_type":"minecraft:single_pool_element","location":f"epicube:{name}","projection":"rigid","processors":"minecraft:empty"}}]})
    w(f"{OUT}/data/epicube/worldgen/structure_set/{name}.json",{"structures":[{"structure":f"epicube:{name}","weight":1}],"placement":{"type":"minecraft:random_spread","spacing":spacing,"separation":sep,"salt":salt}})

# ---------- 1) SANCTUAIRE SCULK ----------
def shrine():
    m=Model(); R,Hh=5,7
    DB="minecraft:deepslate_bricks"; PD="minecraft:polished_deepslate"; SC="minecraft:sculk"; CH="minecraft:chiseled_deepslate"; SL="minecraft:soul_lantern"
    m.box(-R,0,-R,R,0,R,SC); m.box(-R,-1,-R,R,-1,R,PD); m.hollow_box(-R,1,-R,R,Hh,R,DB); m.box(-R,Hh,-R,R,Hh,R,PD)
    for sx in (-R+1,R-1):
        for sz in (-R+1,R-1): m.box(sx,1,sz,sx,Hh-1,sz,CH); m.set(sx,Hh-1,sz,SL)
    for (ax,az) in [(0,-R),(0,R),(-R,0),(R,0)]: m.box(ax,1,az,ax,3,az,"minecraft:air")
    for y in (3,5):
        for t in range(-R+2,R-1,2): m.set(t,y,-R,SC); m.set(t,y,R,SC); m.set(-R,y,t,SC); m.set(R,y,t,SC)
    m.box(-1,1,-1,1,1,1,PD); m.set(0,2,0,"minecraft:sculk_catalyst")
    for (dx,dz) in [(1,1),(-1,-1),(1,-1),(-1,1)]: m.set(dx,1,dz,"minecraft:soul_sand"); m.set(dx,2,dz,"minecraft:soul_fire")
    for (dx,dz) in [(2,0),(-2,0),(0,2),(0,-2)]: m.set(dx,1,dz,"minecraft:sculk_shrieker[can_summon=true]")
    m.set(0,1,2,"minecraft:chest[facing=north]")
    return m
serialize(shrine(),"sculk_shrine","epicube:chests/sculk_shrine")
jigsaw("sculk_shrine","underground_decoration",-45,-15,"encapsulate",28,10,487213)

# ---------- 2) CRYPTE ----------
def crypt():
    m=Model(); W2,Hh,L2=9,6,11
    MB="minecraft:mossy_stone_bricks"; CB="minecraft:cracked_stone_bricks"; SB="minecraft:stone_bricks"; CH="minecraft:chiseled_stone_bricks"; PD="minecraft:polished_deepslate"
    for x in range(W2):
        for y in range(Hh):
            for z in range(L2):
                if x in (0,W2-1) or y in (0,Hh-1) or z in (0,L2-1):
                    r=H3(x,y,z)%6; m.set(x,y,z, MB if r<2 else (CB if r<3 else SB))
    for x in range(1,W2-1):
        for z in range(1,L2-1): m.set(x,0,z,PD)
    for z in range(2,L2-1,3):
        for x in (2,W2-3): m.box(x,1,z,x,Hh-2,z,CH)
    for z in range(2,L2-2,2): m.set(1,1,z,"minecraft:smooth_stone_slab"); m.set(W2-2,1,z,"minecraft:smooth_stone_slab")
    for (x,z) in [(1,1),(W2-2,1),(1,L2-2),(W2-2,L2-2)]: m.set(x,Hh-2,z,"minecraft:cobweb")
    cx=W2//2; m.box(cx-1,1,L2-2,cx+1,1,L2-2,CH); m.set(cx,1,L2-3,"minecraft:chest[facing=south]")
    m.set(cx,2,L2-2,"minecraft:candle[candles=3,lit=true]")
    for dx in (-2,2): m.set(cx+dx,Hh-2,1,"minecraft:soul_lantern")
    m.box(cx,1,0,cx,3,0,"minecraft:air")
    return m
serialize(crypt(),"crypt","epicube:chests/crypt")
jigsaw("crypt","underground_decoration",-30,10,"bury",26,9,771244)

# ---------- 3) TOUR EN RUINE (surface) ----------
def tower():
    m=Model(); R,Hh=3,11
    CB="minecraft:cobblestone"; MC="minecraft:mossy_cobblestone"; SB="minecraft:stone_bricks"; CR="minecraft:cracked_stone_bricks"; MB="minecraft:mossy_stone_bricks"
    for y in range(0,Hh):
        for x in range(-R,R+1):
            for z in range(-R,R+1):
                if x in (-R,R) or z in (-R,R):
                    if (H3(x,y,z)%10) < (2 if y>Hh-4 else 0): continue  # haut effondré
                    r=H3(x,y,z)%7; m.set(x,y,z, MC if r<2 else (MB if r<3 else (CR if r<4 else SB)))
    for x in range(-R+1,R):
        for z in range(-R+1,R): m.set(x,0,z,CB)  # sol
    m.box(0,1,-R,0,3,-R,"minecraft:air")  # porte
    # créneaux partiels au sommet
    for x in range(-R,R+1,2): m.set(x,Hh-1,-R,SB); m.set(x,Hh-1,R,SB)
    # vines/lierre
    for y in range(2,Hh-2,2): m.set(-R,y,0,"minecraft:vine[east=true]"); m.set(R,y,0,"minecraft:vine[west=true]")
    # coffre + torche au 1er niveau
    m.set(0,1,1,"minecraft:chest[facing=south]"); m.set(0,2,-R+1,"minecraft:lantern[hanging=false]")
    # plancher cassé au milieu (étage)
    for x in range(-R+1,R):
        for z in range(-R+1,R):
            if H3(x,5,z)%3: m.set(x,5,z,"minecraft:oak_planks")
    return m
serialize(tower(),"ruined_tower","epicube:chests/ruined_tower")
jigsaw("ruined_tower","surface_structures",0,0,"beard_thin",24,8,553197,heightmap="WORLD_SURFACE_WG")

# ---------- LOOT TABLES (vanilla + Croptopia = la colle) ----------
def loot(name, pools): w(f"{OUT}/data/epicube/loot_table/chests/{name}.json",{"type":"minecraft:chest","pools":pools})
def item(n,wt,cmin=1,cmax=1): 
    e={"type":"minecraft:item","weight":wt,"name":n}
    if cmax>1: e["functions"]=[{"function":"minecraft:set_count","add":False,"count":{"type":"minecraft:uniform","min":cmin,"max":cmax}}]
    return e
loot("sculk_shrine",[{"rolls":{"type":"minecraft:uniform","min":3,"max":5},"entries":[
  item("minecraft:echo_shard",10,1,3),item("minecraft:experience_bottle",12,2,6),item("minecraft:diamond",8,1,3),
  item("minecraft:enchanted_book",6),item("minecraft:sculk_catalyst",5,1,2),item("minecraft:amethyst_shard",10,2,5),
  item("minecraft:enchanted_golden_apple",2),item("croptopia:tomato_seed",8,1,3)]}])
loot("crypt",[{"rolls":{"type":"minecraft:uniform","min":2,"max":4},"entries":[
  item("minecraft:bone",12,2,6),item("minecraft:rotten_flesh",12,2,6),item("minecraft:emerald",8,1,4),
  item("minecraft:gold_ingot",9,1,4),item("minecraft:golden_apple",5,1,2),item("minecraft:name_tag",4),
  item("croptopia:tomato_seed",8,1,3),item("minecraft:wither_rose",2,1,2)]}])
loot("ruined_tower",[{"rolls":{"type":"minecraft:uniform","min":2,"max":4},"entries":[
  item("minecraft:iron_ingot",12,1,5),item("minecraft:bread",10,2,5),item("minecraft:apple",10,2,5),
  item("minecraft:emerald",7,1,3),item("croptopia:tomato_seed",10,1,4),item("croptopia:tomato",8,2,6),
  item("minecraft:saddle",3),item("minecraft:iron_pickaxe",4)]}])
print("loot tables: 3")

# ---------- RECETTES (colle, items sûrs) ----------
REC="/tmp/dp_recipes"
def rec(name,o): p=f"{REC}/data/epicube/recipe/{name}.json"; os.makedirs(os.path.dirname(p),exist_ok=True); open(p,'w').write(json.dumps(o,indent=2))
os.makedirs(REC,exist_ok=True); open(f"{REC}/pack.mcmeta","w").write('{"pack":{"description":"Epicube Recipes","pack_format":101,"min_format":[101,0],"max_format":[200,0]}}\n')
rec("tomato_to_red_dye",{"type":"minecraft:crafting_shapeless","category":"misc","ingredients":["croptopia:tomato","croptopia:tomato"],"result":{"id":"minecraft:red_dye","count":2}})
rec("tomato_seed_from_tomato",{"type":"minecraft:crafting_shapeless","category":"misc","ingredients":["croptopia:tomato"],"result":{"id":"croptopia:tomato_seed","count":1}})
print("recettes: 2")
print("OK content généré")
