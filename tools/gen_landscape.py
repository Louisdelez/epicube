#!/usr/bin/env python3
# Phase F — landscape: imported-tree greenbelt, soil gradients (de-grid), talus on steep edges.
import sys, math, nbtlib; sys.path.insert(0,"/tmp")
from schem2func import convert
CX,CZ=32,-64
L=[]
def F(x1,y1,z1,x2,y2,z2,b): L.append(f"fill {x1} {y1} {z1} {x2} {y2} {z2} {b}")
def S(x,y,z,b): L.append(f"setblock {x} {y} {z} {b}")
def H(x,y,z): return (x*73856093 ^ z*19349663 ^ (y+5)*83492791) & 0x7fffffff
def pad(x,z,y,r):
    F(x-r,y,z-r,x+r,y,z+r,"grass_block"); F(x-r,y+1,z-r,x+r,y+30,z+r,"air")
def place(schem,cx,cz,ybase):
    f=nbtlib.load(f'/tmp/schems/{schem}.schem')['Schematic']
    W,Lg=int(f['Width']),int(f['Length']); ox,oz=cx-W//2,cz-Lg//2
    cmds,_=convert(f'/tmp/schems/{schem}.schem',ox,ybase,oz); L.extend(cmds)

# --- terrace band geometry (must match Phase E) ---
TERR=[(61,64,97),(65,68,94),(69,72,91),(73,76,88),(77,80,85),(81,84,82),(85,88,79)]
def cells(a,b):
    out=[]
    for e in (a,b) if b-a<=1 else range(a,b+1):
        pass
    for x in range(CX-b,CX+b+1):
        for z in range(CZ-b,CZ+b+1):
            ch=max(abs(x-CX),abs(z-CZ))
            if a<=ch<=b: out.append((x,z))
    return out

# --- 1) soil gradients + foliage on terrace treads (sampled, breaks the geometry) ---
GRAD=["coarse_dirt","podzol","rooted_dirt","gravel","moss_block"]
FOL=["fern","short_grass","azure_bluet","cornflower","oxeye_daisy","moss_carpet","short_grass","short_grass"]
for (a,b,ty) in TERR:
    for (x,z) in cells(a,b):
        if (x+z)%2: continue                       # sample half the cells
        h=H(x,ty,z); r=h%14
        if r<3: S(x,ty,z,GRAD[h%5])                # swap surface -> gradient
        elif r<9: S(x,ty+1,z,FOL[h%8])             # add foliage on top
# blend the OUTER edge into the wild: scatter beyond the last terrace
for (x,z) in cells(89,93):
    h=H(x,79,z)
    if h%3==0:
        S(x,79-(h%4),z,["andesite","tuff","cobbled_deepslate","gravel"][h%4])

# --- 2) talus on the steep S/W faces (soften the cliff into terrain) ---
for s in range(-60,61):
    # south face at z=CZ+88 (=24), west face at x=CX-88 (=-56)
    for (bx,bz,axis) in [(CX+s,CZ+88,'s'),(CX-88,CZ+s,'w')]:
        h=H(bx,70,bz); depth=6+h%8
        for d in range(depth):
            y=78-d
            if (H(bx,y,bz))%3:
                S(bx+(0 if axis=='s' else (d if h%2 else -d))*0, y, bz, ["stone","andesite","tuff","cobbled_deepslate","gravel"][(h+d)%5])
        # occasional bush spilling down
        if h%7==0: S(bx,79,bz,"oak_leaves")

# --- 3) greenbelt: real imported trees at 8 compass points on the wide Y88 terrace ---
ring75=[("cherry-tree",32,-139),("oak-tree",32,11),("cherry-tree",107,-64),("oak-tree",-43,-64),
        ("oak-tree",85,-117),("cherry-tree",-21,-117),("cherry-tree",85,-11),("oak-tree",-21,-11)]
# terrace top Y at extent ~75 is 88; pad+tree base
for (sp,x,z) in ring75:
    pad(x,z,88,6); place(sp,x,z,89)
# a few extra trees flanking the south park entry
for (sp,x,z) in [("cherry-tree",6,40),("oak-tree",58,40)]:
    pad(x,z,79,5); place(sp,x,z,80)

import os
open("/tmp/citydp/data/epicube/function/landscape.mcfunction","w").write("\n".join(L)+"\n")
print("landscape:",len(L),"commandes,",len(ring75)+2,"arbres importés")
