#!/usr/bin/env python3
# "Nexus City" — modern energy-city spawn. 3 datapack phases (A structure, B buildings, C life).
import math
CX, CZ, Y0 = 32, -64, 100
LA, LB, LC, LD, LCLR = [], [], [], [], []
def F(L,x1,y1,z1,x2,y2,z2,b,m=""):
    dx=abs(x2-x1)+1; dy=abs(y2-y1)+1; dz=abs(z2-z1)+1
    if m or dx*dy*dz<=30000:   # modes (hollow/outline) stay small here; emit as-is
        L.append(f"fill {x1} {y1} {z1} {x2} {y2} {z2} {b}"+(f" {m}" if m else "")); return
    ylo,yhi=min(y1,y2),max(y1,y2); zlo,zhi=min(z1,z2),max(z1,z2)
    for yy in range(ylo,yhi+1):
        if dx*dz<=30000:
            L.append(f"fill {x1} {yy} {z1} {x2} {yy} {z2} {b}")
        else:
            step=max(1,30000//dx)
            for zz in range(zlo,zhi+1,step):
                L.append(f"fill {x1} {yy} {zz} {x2} {yy} {min(zz+step-1,zhi)} {b}")
def S(L,x,y,z,b): L.append(f"setblock {x} {y} {z} {b}")
def disc(L,r,y,b,cx=CX,cz=CZ):
    for dz in range(-r,r+1):
        h=int((r*r-dz*dz)**0.5); F(L,cx-h,y,cz+dz,cx+h,y,cz+dz,b)
def ring(L,r,y,b,cx=CX,cz=CZ):
    for a in range(0,360,2):
        S(L,cx+round(r*math.cos(math.radians(a))),y,cz+round(r*math.sin(math.radians(a))),b)

# ============ PHASE A — STRUCTURE ============
LA.append("forceload add -38 -134 102 6")
F(LA,CX-66,Y0+1,CZ-66,CX+66,Y0+70,CZ+66,"air")              # clear sky
F(LA,CX-64,Y0-6,CZ-64,CX+64,Y0-1,CZ+64,"polished_deepslate")# terrace base
F(LA,CX-62,Y0,CZ-62,CX+62,Y0,CZ+62,"polished_deepslate")    # ground plate

# --- roads: main cross avenues (w=9) + ring boulevard + secondary streets ---
def road_x(L,z0,w):  # avenue running along X at z0, half-width w
    F(L,CX-62,Y0,z0-w,CX+62,Y0,z0+w,"polished_blackstone")
    F(L,CX-62,Y0,z0,CX+62,Y0,z0,"cyan_stained_glass")       # circuit seam
    for x in range(CX-60,CX+61,1):
        if x%6==0: S(L,x,Y0-1,z0,"sea_lantern")
    F(L,CX-62,Y0,z0-w,CX+62,Y0,z0-w,"smooth_quartz"); F(L,CX-62,Y0,z0+w,CX+62,Y0,z0+w,"smooth_quartz")
def road_z(L,x0,w):
    F(L,x0-w,Y0,CZ-62,x0+w,Y0,CZ+62,"polished_blackstone")
    F(L,x0,Y0,CZ-62,x0,Y0,CZ+62,"cyan_stained_glass")
    for z in range(CZ-60,CZ+61,1):
        if z%6==0: S(L,x0,Y0-1,z,"sea_lantern")
    F(L,x0-w,Y0,CZ-62,x0-w,Y0,CZ+62,"smooth_quartz"); F(L,x0+w,Y0,CZ-62,x0+w,Y0,CZ+62,"smooth_quartz")
road_x(LA,CZ,4); road_z(LA,CX,4)               # main cross avenues
road_x(LA,CZ-30,2); road_x(LA,CZ+30,2)         # secondary
road_z(LA,CX-30,2); road_z(LA,CX+30,2)
# ring boulevard (square) at ±56
for s,(a,b,cc,d) in [(0,(-56,-56,56,-56)),(1,(-56,56,56,56)),(2,(-56,-56,-56,56)),(3,(56,-56,56,56))]:
    F(LA,CX+a-3,Y0,CZ+b-3,CX+cc+3,Y0,CZ+d+3,"polished_blackstone")
ring(LA,56,Y0,"cyan_stained_glass")

# --- central plaza (r=20) + mandala ---
disc(LA,20,Y0,"polished_deepslate")
for r,bb in [(20,"deepslate_tiles"),(16,"smooth_quartz"),(12,"polished_blackstone"),(8,"deepslate_bricks")]:
    ring(LA,r,Y0,bb)
for a in range(0,360,3):
    x=CX+round(10*math.cos(math.radians(a))); z=CZ+round(10*math.sin(math.radians(a)))
    S(LA,x,Y0-1,z,"sea_lantern"); S(LA,x,Y0,z,"blue_stained_glass")

# --- Core monument (geometric energy art, NO text) ---
F(LA,CX-1,Y0,CZ-1,CX+1,Y0,CZ+1,"iron_block"); S(LA,CX,Y0+1,CZ,"beacon")
F(LA,CX,Y0+2,CZ,CX,Y0+8,CZ,"blue_stained_glass")
y1,y2=Y0+9,Y0+17; x1,x2,z1,z2=CX-4,CX+4,CZ-4,CZ+4
F(LA,x1,y1,z1,x2,y2,z2,"blue_stained_glass","hollow")
for ax in range(x1,x2+1,2):
    for ay in range(y1,y2+1,2): S(LA,ax,ay,z1,"light_blue_stained_glass"); S(LA,ax,ay,z2,"light_blue_stained_glass")
for e in [(x1,y1,z1,x2,y1,z1),(x1,y1,z2,x2,y1,z2),(x1,y2,z1,x2,y2,z1),(x1,y2,z2,x2,y2,z2),
          (x1,y1,z1,x1,y1,z2),(x2,y1,z1,x2,y1,z2),(x1,y2,z1,x1,y2,z2),(x2,y2,z1,x2,y2,z2),
          (x1,y1,z1,x1,y2,z1),(x2,y1,z1,x2,y2,z1),(x1,y1,z2,x1,y2,z2),(x2,y1,z2,x2,y2,z2)]:
    F(LA,*e,"chiseled_deepslate")
F(LA,CX-1,y1+2,CZ-1,CX+1,y2-2,CZ+1,"sea_lantern")
S(LA,CX,y2+1,CZ,"end_rod")

# --- 4 grand gates at the ring (N/E/S/W) ---
for a in (0,90,180,270):
    ux,uz=int(round(math.cos(math.radians(a)))),int(round(math.sin(math.radians(a))))
    px,pz=-uz,ux; bx,bz=CX+56*ux,CZ+56*uz
    for s in range(-4,5):
        gx,gz=bx+px*s,bz+pz*s; hh=10-abs(s)
        for h in range(hh):
            b="sea_lantern" if (h==hh-1 and abs(s)<=1) else ("smooth_quartz" if h<2 else "polished_deepslate")
            S(LA,gx,Y0+1+h,gz,b)
    for s in (-4,4):
        S(LA,bx+px*s,Y0+1,bz+pz*s,"chiseled_deepslate"); S(LA,bx+px*s,Y0+11,bz+pz*s,"end_rod")

# ============ PHASE B — BUILDINGS (skyline) ============
def tower(L,x,z,w,h,style=0):
    # footprint 2w+1, height h. Deepslate corners + quartz columns + glass facade.
    for dy in range(h):
        yy=Y0+1+dy
        for (sx,sz) in [(-w,-w),(w,-w),(-w,w),(w,w)]: S(L,x+sx,yy,z+sz,"chiseled_deepslate")  # corners
        # facade ring
        for t in range(-w+1,w):
            for (a,b2) in [(t,-w),(t,w),(-w,t),(w,t)]:
                g = "blue_stained_glass" if (dy%3 and t%2==0) else ("light_blue_stained_glass" if t%2 else "smooth_quartz")
                S(L,x+a,yy,z+b2,g)
        if dy%4==0:  # banded floor seam
            for (a,b2) in [(-w,-w),(w,w),(-w,w),(w,-w)]: S(L,x+a,yy,z+b2,"sea_lantern")
    # crown
    F(L,x-w,Y0+1+h,z-w,x+w,Y0+1+h,z+w,"waxed_oxidized_cut_copper")
    F(L,x-w+1,Y0+2+h,z-w+1,x+w-1,Y0+2+h,z+w-1,"sea_lantern")
    S(L,x,Y0+3+h,z,"lightning_rod"); S(L,x,Y0+4+h,z,"end_rod")
def hall(L,x,z,w,d,h):  # low wide building with glass canopy
    F(L,x-w,Y0+1,z-d,x+w,Y0+h,z+d,"polished_deepslate","hollow")
    F(L,x-w+1,Y0+2,z-d,x+w-1,Y0+h-1,z-d,"blue_stained_glass")     # glass front
    F(L,x-w+1,Y0+2,z+d,x+w-1,Y0+h-1,z+d,"blue_stained_glass")
    F(L,x-w,Y0+h+1,z-d,x+w,Y0+h+1,z+d,"smooth_quartz")           # roof slab
    F(L,x-w+1,Y0+h+1,z-d+1,x+w-1,Y0+h+1,z+d-1,"light_blue_stained_glass")  # glass canopy
    for cxx in (x-w,x+w):
        for czz in (z-d,z+d): F(L,cxx,Y0+1,czz,cxx,Y0+h+1,czz,"quartz_pillar")

# place towers (downtown near centre) + halls per district. (dx,dz,w,h)
TOWERS=[(-22,-22,4,26),(22,-22,3,20),(-22,22,3,22),(22,22,4,28),
        (-44,-14,3,16),(-44,14,3,18),(44,-14,4,24),(44,14,3,18),
        (-14,-44,3,18),(14,-44,4,22),(-14,44,3,16),(14,44,3,20),
        (-40,-40,3,14),(40,40,3,16)]
for i,(dx,dz,w,h) in enumerate(TOWERS): tower(LB,CX+dx,CZ+dz,w,h,i%2)
# halls: market (SW) + civic (NW)
hall(LB,CX-40,CZ+38,6,4,7)   # market hall (SW)
hall(LB,CX-40,CZ-38,6,4,8)   # civic hall (NW)
# energy district (NE): "battery" cylinders with glowing cores
for (dx,dz) in [(36,-44),(46,-36),(40,-40)]:
    bx,bz=CX+dx,CZ+dz
    for dy in range(14):
        ring(LB,3,Y0+1+dy,"polished_blackstone" if dy%3 else "waxed_oxidized_copper",bx,bz)
    F(LB,bx,Y0+1,bz,bx,Y0+15,bz,"sea_lantern"); S(LB,bx,Y0+16,bz,"end_rod")

# ============ PHASE C — LIFE (green, water, light, function) ============
# park (SE): green basin + canal + trees
F(LC,CX+24,Y0,CZ+24,CX+50,Y0,CZ+50,"grass_block")
F(LC,CX+30,Y0,CZ+30,CX+44,Y0,CZ+44,"water")                # pond
F(LC,CX+29,Y0-1,CZ+29,CX+45,Y0-1,CZ+45,"blue_ice")
def tree(L,x,z,kind="oak",hh=5):
    F(L,x,Y0+1,z,x,Y0+hh,z,f"{kind}_log")
    F(L,x-2,Y0+hh-1,z-2,x+2,Y0+hh-1,z+2,f"{kind}_leaves")
    F(L,x-1,Y0+hh,z-1,x+1,Y0+hh,z+1,f"{kind}_leaves"); S(L,x,Y0+hh+1,z,f"{kind}_leaves")
import random
parkpts=[(28,28),(48,30),(30,48),(46,46),(38,28),(28,40)]
for i,(dx,dz) in enumerate(parkpts): tree(LC,CX+dx,CZ+dz,["oak","spruce","cherry"][i%3],5+i%2)
# tree-lined main avenues
for d in range(-54,55,12):
    for (x,z) in [(CX+d,CZ-6),(CX+d,CZ+6),(CX-6,CZ+d),(CX+6,CZ+d)]:
        if abs(abs(x-CX)-abs(z-CZ))>3 and (abs(x-CX)>10 or abs(z-CZ)>10):
            tree(LC,x,z,"oak",4)
# street lamps along avenues (pole + lantern + glow)
for d in range(-54,55,8):
    for (x,z) in [(CX+d,CZ-5),(CX+d,CZ+5),(CX-5,CZ+d),(CX+5,CZ+d)]:
        if abs(x-CX)>8 or abs(z-CZ)>8:
            F(LC,x,Y0+1,z,x,Y0+4,z,"polished_blackstone_wall"); S(LC,x,Y0+5,z,"sea_lantern"); S(LC,x,Y0+6,z,"end_rod")
# kiosks (hanging-sign info) near plaza gateways — 4 lines exactly (26.1.2)
def sign(L,x,z,lines):
    while len(lines)<4: lines.append("")
    msg=",".join("'\"%s\"'"%l for l in lines)
    L.append(f"setblock {x} {Y0+1} {z} oak_wall_sign[facing=south]{{front_text:{{messages:[{msg}]}}}}")
sign(LC,CX-2,CZ-22,["/ah","Hotel des","ventes",""])
sign(LC,CX+2,CZ-22,["/cargo","Lie ton","compte web",""])
sign(LC,CX-22,CZ+2,["Vocal de","proximite","",""])
sign(LC,CX+22,CZ+2,["Bienvenue","mc.epicube.ch","",""])
# gate "leaving city" signs
for a,(ddx,ddz) in [(0,(0,-52)),(90,(52,0)),(180,(0,52)),(270,(-52,0))]:
    sign(LC,CX+ddx,CZ+ddz,["-> La Wild","commence","ici",""])
# spawn point (south of plaza, facing the monument/north)
LC.append(f"setworldspawn {CX} {Y0+1} {CZ+14} 180 0")

# ============ PHASE D — POLISH (parapet rail + terrace plinth) ============
# perimeter square at ±60 (just inside ring boulevard)
P=60
# parapet rail on top edge + sea-lantern posts
for s in range(-P,P+1):
    for (x,z) in [(CX+s,CZ-P),(CX+s,CZ+P),(CX-P,CZ+s),(CX+P,CZ+s)]:
        S(LD,x,Y0,z,"smooth_quartz")
        b="sea_lantern" if s%8==0 else "polished_blackstone_wall"
        S(LD,x,Y0+1,z,b)
        if s%8==0: S(LD,x,Y0+2,z,"chiseled_quartz_block")
# retaining plinth: clean vertical face from terrace down to Y88, with a glow line
for yy in range(88,Y0):
    band = "sea_lantern" if yy==95 else ("smooth_quartz" if yy==Y0-1 else "polished_deepslate")
    F(LD,CX-P,yy,CZ-P,CX+P,yy,CZ-P,band)
    F(LD,CX-P,yy,CZ+P,CX+P,yy,CZ+P,band)
    F(LD,CX-P,yy,CZ-P,CX-P,yy,CZ+P,band)
    F(LD,CX+P,yy,CZ-P,CX+P,yy,CZ+P,band)
# fill interior plinth solid Y88..Y93 so no floating gap shows under the city
F(LD,CX-P,88,CZ-P,CX+P,93,CZ+P,"polished_deepslate")

# ============ CLEAR (layered, <32768 blocks/fill) ============
LCLR.append("forceload add -40 -136 104 8")
LCLR.append("kill @e[tag=epicube_spawn]")
F(LCLR,CX-66,Y0+1,CZ-66,CX+66,Y0+52,CZ+66,"air")   # auto-split into Y-layers

# ---- write datapack functions ----
import os
base="/tmp/citydp/data/epicube/function"; os.makedirs(base,exist_ok=True)
open("/tmp/citydp/pack.mcmeta","w").write('{"pack":{"description":"Nexus City","pack_format":101,"min_format":[101,0],"max_format":[101,0]}}\n')
open(f"{base}/clear.mcfunction","w").write("\n".join(LCLR)+"\n")
open(f"{base}/a_structure.mcfunction","w").write("\n".join(LA)+"\n")
open(f"{base}/b_buildings.mcfunction","w").write("\n".join(LB)+"\n")
open(f"{base}/c_life.mcfunction","w").write("\n".join(LC)+"\n")
open(f"{base}/d_polish.mcfunction","w").write("\n".join(LD)+"\n")
# convenience: build everything in order
open(f"{base}/build_all.mcfunction","w").write(
    "function epicube:clear\nfunction epicube:a_structure\nfunction epicube:b_buildings\n"
    "function epicube:c_life\nfunction epicube:d_polish\n")
print("clear:",len(LCLR),"| A:",len(LA),"| B:",len(LB),"| C:",len(LC),"| D:",len(LD),"commandes")
