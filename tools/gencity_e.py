#!/usr/bin/env python3
# Phase E — blend terrace↔terrain + hero details (stairs, fountain, neon, foliage)
import math
CX, CZ, Y0 = 32, -64, 100
LE = []
def F(L,x1,y1,z1,x2,y2,z2,b,m=""):
    dx=abs(x2-x1)+1; dy=abs(y2-y1)+1; dz=abs(z2-z1)+1
    if m or dx*dy*dz<=30000:
        L.append(f"fill {x1} {y1} {z1} {x2} {y2} {z2} {b}"+(f" {m}" if m else "")); return
    ylo,yhi=min(y1,y2),max(y1,y2); zlo,zhi=min(z1,z2),max(z1,z2)
    for yy in range(ylo,yhi+1):
        if dx*dz<=30000: L.append(f"fill {x1} {yy} {z1} {x2} {yy} {z2} {b}")
        else:
            step=max(1,30000//dx)
            for zz in range(zlo,zhi+1,step):
                L.append(f"fill {x1} {yy} {zz} {x2} {yy} {min(zz+step-1,zhi)} {b}")
def S(L,x,y,z,b): L.append(f"setblock {x} {y} {z} {b}")
def band(L,a,b,y1,y2,blk):   # square frame between half-extents a..b
    F(L,CX-b,y1,CZ-b,CX+b,y2,CZ-a,blk)
    F(L,CX-b,y1,CZ+a,CX+b,y2,CZ+b,blk)
    F(L,CX-b,y1,CZ-a+1,CX-a,y2,CZ+a-1,blk)
    F(L,CX+a,y1,CZ-a+1,CX+b,y2,CZ+a-1,blk)

# ---- 1) TERRACED LANDSCAPED APRON (softens city -> terrain) ----
# 7 grass terraces, band width 4, descending 3 blocks each from the parapet outward.
TERR=[(61,64,97),(65,68,94),(69,72,91),(73,76,88),(77,80,85),(81,84,82),(85,88,79)]
for a,b,ty in TERR:                         # body (stone) down to Y62; outer drawn fine (frames don't touch interior)
    band(LE,a,b,62,ty,"stone")
for a,b,ty in TERR:                         # tread surface = grass
    band(LE,a,b,ty,ty,"grass_block")
    band(LE,a,b,ty-1,ty-1,"dirt")
# foliage + lamps scattered along each terrace tread
def realtree(x,zb,kind,h,yb):
    F(LE,x,yb+1,zb,x,yb+h,zb,f"{kind}_log")
    F(LE,x-2,yb+h-1,zb-2,x+2,yb+h-1,zb+2,f"{kind}_leaves")
    F(LE,x-1,yb+h,zb-1,x+1,yb+h,zb+1,f"{kind}_leaves"); S(LE,x,yb+h+1,zb,f"{kind}_leaves")
FLOW=["cornflower","azure_bluet","oxeye_daisy","blue_orchid","lily_of_the_valley"]
KIND=["oak","spruce","cherry","birch"]
ti=0
for a,b,ty in TERR:
    mid=(a+b)//2
    per=2*mid
    for ang in range(0,360,18):
        x=CX+round(mid*math.cos(math.radians(ang))); z=CZ+round(mid*math.sin(math.radians(ang)))
        # keep clear of the 4 gate axes (where stairs go)
        if abs(x-CX)<=4 or abs(z-CZ)<=4: continue
        r=(ti*7+ang)%10
        if r<3: realtree(x,z,KIND[ti%4],4+ti%2,ty)
        elif r<5: S(LE,x,ty+1,z,FLOW[ti%5])
        elif r<6:
            F(LE,x,ty+1,z,x,ty+3,z,"polished_blackstone_wall"); S(LE,x,ty+4,z,"sea_lantern")
        ti+=1

# ---- 2) GRAND STAIRWAYS through the terraces at the 4 gates ----
DIRS=[(0,1),(0,-1),(1,0),(-1,0)]
STN={(0,1):"north",(0,-1):"south",(1,0):"west",(-1,0):"east"}  # stair faces back toward city
for (ux,uz) in DIRS:
    px,pz=-uz,ux                       # perpendicular
    face=STN[(ux,uz)]
    for s in range(0,30):
        d=60+s; yy=98-(s*2)//3
        for t in range(-3,4):
            x=CX+ux*d+px*t; z=CZ+uz*d+pz*t
            F(LE,x,yy+1,z,x,Y0+6,z,"air")            # clear terrace above the path
            S(LE,x,yy-1,z,"smooth_quartz"); S(LE,x,yy,z,f"quartz_stairs[facing={face}]")
            if abs(t)==3:                            # railings + neon
                S(LE,x,yy+1,z,"polished_deepslate")
                if s%3==0: S(LE,x,yy+2,z,"sea_lantern")
                if s%6==0: S(LE,x,yy+2,z,"soul_lantern")
        if s%5==0:                                   # landing lamps
            S(LE,CX+ux*d+px*4,yy+1,CZ+uz*d+pz*4,"soul_lantern")
            S(LE,CX+ux*d-px*4,yy+1,CZ+uz*d-pz*4,"soul_lantern")

# ---- 3) PLAZA FOUNTAIN around the monument base ----
for ang in range(0,360,2):                           # quartz rim r=7
    S(LE,CX+round(7*math.cos(math.radians(ang))),Y0,CZ+round(7*math.sin(math.radians(ang))),"smooth_quartz")
for dz in range(-6,7):
    h=int((36-dz*dz)**0.5)
    F(LE,CX-h,Y0,CZ+dz,CX+h,Y0,CZ+dz,"water")        # water disc r=6
    F(LE,CX-h,Y0-1,CZ+dz,CX+h,Y0-1,CZ+dz,"prismarine")
for (dx,dz) in [(5,0),(-5,0),(0,5),(0,-5)]:          # 4 lit jets
    F(LE,CX+dx,Y0,CZ+dz,CX+dx,Y0+1,CZ+dz,"sea_lantern"); S(LE,CX+dx,Y0+2,CZ+dz,"water")
for ang in range(0,360,30):                          # neon ring of soul lanterns
    S(LE,CX+round(8*math.cos(math.radians(ang))),Y0+1,CZ+round(8*math.sin(math.radians(ang))),"soul_lantern")

# ---- 4) NEON INDIGO accents along the main avenues ----
for d in range(10,57):
    for (x,z) in [(CX+d,CZ),(CX-d,CZ),(CX,CZ+d),(CX,CZ-d)]:
        if d%4==0: S(LE,x,Y0,z,"blue_stained_glass")
        if d%8==0: S(LE,x,Y0-1,z,"soul_lantern")
# tower-base indigo collars
TOWERS=[(-22,-22,4),(22,-22,3),(-22,22,3),(22,22,4),(-44,-14,3),(-44,14,3),(44,-14,4),(44,14,3),
        (-14,-44,3),(14,-44,4),(-14,44,3),(14,44,3),(-40,-40,3),(40,40,3)]
for (dx,dz,w) in TOWERS:
    x,z=CX+dx,CZ+dz
    for t in range(-w,w+1):
        for (a,b) in [(t,-w-1),(t,w+1),(-w-1,t),(w+1,t)]:
            S(LE,x+a,Y0,z+b,"blue_stained_glass")
    for (a,b) in [(-w-1,-w-1),(w+1,w+1),(-w-1,w+1),(w+1,-w-1)]:
        S(LE,x+a,Y0,z+b,"soul_lantern")

import os
base="/tmp/citydp/data/epicube/function"
open(f"{base}/e_blend.mcfunction","w").write("\n".join(LE)+"\n")
print("phase E:",len(LE),"commandes")
