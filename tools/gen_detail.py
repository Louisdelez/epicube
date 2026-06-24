#!/usr/bin/env python3
# Phase G — details & relief: tiered plaza gardens, tower-base treatment, avenue furniture, neon bands.
import math
CX,CZ,Y0=32,-64,100
L=[]
def F(x1,y1,z1,x2,y2,z2,b,m=""):
    dx=abs(x2-x1)+1; dy=abs(y2-y1)+1; dz=abs(z2-z1)+1
    if m or dx*dy*dz<=30000: L.append(f"fill {x1} {y1} {z1} {x2} {y2} {z2} {b}"+(f" {m}" if m else "")); return
    for yy in range(min(y1,y2),max(y1,y2)+1): L.append(f"fill {x1} {yy} {z1} {x2} {yy} {z2} {b}")
def S(x,y,z,b): L.append(f"setblock {x} {y} {z} {b}")
def Hh(x,z): return (x*73856093 ^ z*19349663) & 0x7fffffff
def disc(cx,cz,r,y,b):
    for dz in range(-r,r+1):
        h=int((r*r-dz*dz)**0.5); F(cx-h,y,cz+dz,cx+h,y,cz+dz,b)
FLOW=["cornflower","oxeye_daisy","azure_bluet","blue_orchid","flowering_azalea_leaves"]
def planter(x,z,y):
    S(x,y,z,"polished_deepslate"); S(x,y+1,z,"grass_block"); S(x,y+2,z,FLOW[Hh(x,z)%5])
def lamp(x,z,y,hh=4):
    F(x,y,z,x,y+hh,z,"polished_blackstone_wall"); S(x,y+hh+1,z,"sea_lantern"); S(x,y+hh+2,z,"end_rod")

PRI="light_gray_concrete"; SEC="polished_deepslate"; GLB="blue_stained_glass"; LAMP="sea_lantern"

# ---- 1) tiered plaza: 4 raised diagonal gardens around the fountain ----
for (gx,gz) in [(CX+11,CZ+11),(CX+11,CZ-11),(CX-11,CZ+11),(CX-11,CZ-11)]:
    disc(gx,gz,3,Y0,"deepslate_tiles")                  # base
    disc(gx,gz,2,Y0+1,"grass_block")                    # raised grass (relief +1)
    for a in range(0,360,30):                           # quartz-stair skirt facing in
        x=gx+round(3*math.cos(math.radians(a))); z=gz+round(3*math.sin(math.radians(a)))
        S(x,Y0+1,z,"smooth_quartz_slab[type=top]")
    F(gx,Y0+1,gz,gx,Y0+4,gz,"oak_log")                  # small ornamental tree
    F(gx-2,Y0+4,gz-2,gx+2,Y0+5,gz+2,"flowering_azalea_leaves")
    for (dx,dz) in [(2,2),(-2,-2),(2,-2),(-2,2)]: S(gx+dx,Y0+2,gz+dz,FLOW[Hh(gx+dx,gz+dz)%5])
    lamp(gx+3,Y0,gz,3); S(gx-3,Y0+1,gz,"polished_blackstone_stairs[facing=east]")  # bench

# ---- 2) tower-base treatment (flared plinth, entrance canopy, corner planters, neon mid-band) ----
TOWERS=[(-22,-22,4,34),(22,22,4,40),(44,-14,4,32),(22,-22,3,28),(44,14,3,26),(14,44,3,28),
        (-44,14,3,22),(-14,-44,3,24),(40,40,3,22),(-22,22,3,30),(14,-44,4,30),
        (-44,-14,3,24),(-14,44,3,22),(-40,-40,3,20)]
SDIR={'n':'south','s':'north','e':'west','w':'east'}
for (dx,dz,w,h) in TOWERS:
    x,z=CX+dx,CZ+dz; pw=w+1
    # flared base: stairs skirt facing toward tower (rising lip) at ground ring
    for t in range(-pw,pw+1):
        S(x+t,Y0+1,z-pw,"polished_blackstone_stairs[facing=south]")
        S(x+t,Y0+1,z+pw,"polished_blackstone_stairs[facing=north]")
        S(x-pw,Y0+1,z+t,"polished_blackstone_stairs[facing=east]")
        S(x+pw,Y0+1,z+t,"polished_blackstone_stairs[facing=west]")
    # corner planters
    for (a,b) in [(-pw,-pw),(pw,pw),(-pw,pw),(pw,-pw)]: planter(x+a,z+b,Y0+1)
    # entrance canopy on the side facing the plaza (toward center)
    fx,fz=(1 if dx>0 else -1),(1 if dz>0 else -1)
    ex,ez=x-fx*(w+1),z-fz*(w+1)
    lamp(ex+1,Y0,ez,3); lamp(ex-1,Y0,ez,3)
    F(ex-1,Y0+4,ez-1,ex+1,Y0+4,ez+1,"smooth_quartz_slab[type=top]")
    # neon mid-band on facade
    yb=Y0+1+h//2
    for t in range(-w,w+1):
        for (a,b) in [(t,-w),(t,w),(-w,t),(w,t)]: S(x+a,yb,z+b,GLB)

# ---- 3) avenue furniture along the 4 main avenues (curb at +-6 from axis) ----
for d in range(14,57,8):
    for (x,z,bf) in [(CX+d,CZ-6,'north'),(CX+d,CZ+6,'south'),(CX-d,CZ-6,'north'),(CX-d,CZ+6,'south'),
                     (CX-6,CZ+d,'west'),(CX+6,CZ+d,'east'),(CX-6,CZ-d,'west'),(CX+6,CZ-d,'east')]:
        hsh=Hh(x,z)%3
        if hsh==0: lamp(x,Y0+1,z,4)
        elif hsh==1: planter(x,z,Y0+1)
        else: S(x,Y0+1,z,f"polished_blackstone_stairs[facing={bf}]")  # bench

import os
open("/tmp/citydp/data/epicube/function/detail.mcfunction","w").write("\n".join(L)+"\n")
print("detail:",len(L),"commandes")
