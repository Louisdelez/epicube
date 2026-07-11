#!/usr/bin/env python3
# Tower refonte v2 — 5 silhouette families, setbacks, curtain-wall, neon, detailed roofs.
import math
CX,CZ,Y0=32,-64,101   # Y0 = ground+1 (build base)
L=[]
def F(x1,y1,z1,x2,y2,z2,b,m=""):
    dx=abs(x2-x1)+1; dy=abs(y2-y1)+1; dz=abs(z2-z1)+1
    if m or dx*dy*dz<=30000:
        L.append(f"fill {x1} {y1} {z1} {x2} {y2} {z2} {b}"+(f" {m}" if m else "")); return
    ylo,yhi=min(y1,y2),max(y1,y2); zlo,zhi=min(z1,z2),max(z1,z2)
    for yy in range(ylo,yhi+1):
        if dx*dz<=30000: L.append(f"fill {x1} {yy} {z1} {x2} {yy} {z2} {b}")
        else:
            step=max(1,30000//dx)
            for zz in range(zlo,zhi+1,step): L.append(f"fill {x1} {yy} {zz} {x2} {yy} {min(zz+step-1,zhi)} {b}")
def S(x,y,z,b): L.append(f"setblock {x} {y} {z} {b}")
def ringpts(r):
    s=set()
    for a in range(0,360,4): s.add((round(r*math.cos(math.radians(a))),round(r*math.sin(math.radians(a)))))
    return s
def ring(r,y,b,x,z):
    for (dx,dz) in ringpts(r): S(x+dx,y,z+dz,b)

# palette
PRI="light_gray_concrete"; PRI2="white_concrete"
SEC="polished_deepslate"; SEC2="deepslate_tiles"
GL="tinted_glass"; GLB="blue_stained_glass"; GLB2="light_blue_stained_glass"
COP="waxed_exposed_cut_copper"; COP2="waxed_oxidized_cut_copper"; LAMP="sea_lantern"

def shaft(x,z,w,y0,y1,prim,glass,accent):
    if y1<=y0: return
    F(x-w,y0,z-w,x+w,y1,z+w,prim,"hollow")                 # primary shell
    for sx in (-w,w):                                       # dark corner pillars
        for sz in (-w,w): F(x+sx,y0,z+sz,x+sx,y1,z+sz,SEC2)
    for i,t in enumerate(range(-w+1,w)):                    # curtain-wall: glass mullions
        if i%2==0:
            for (a,b) in [(t,-w),(t,w),(-w,t),(w,t)]: F(x+a,y0+1,z+b,x+a,y1-1,z+b,glass)
    for yy in range(y0+3,y1,4): F(x-w,yy,z-w,x+w,yy,z+w,accent,"hollow")  # floor bands
    F(x,y0+1,z,x,y1-1,z,LAMP)                               # interior glow core
    for sx in (-w,w):                                       # neon corner dots
        for sz in (-w,w):
            for yy in range(y0+2,y1,6): S(x+sx,yy,z+sz,GLB)

def famA(x,z,w,h):   # setback skyscraper + antenna
    t1=Y0+int(h*0.45); t2=Y0+int(h*0.75); top=Y0+h
    shaft(x,z,w,Y0,t1,PRI,GL,COP); shaft(x,z,w-1,t1,t2,PRI2,GLB2,COP); shaft(x,z,max(1,w-2),t2,top,PRI,GL,COP)
    ww=max(1,w-2)
    F(x-ww,top,z-ww,x+ww,top,z+ww,SEC)
    F(x-ww,top+1,z-ww,x+ww,top+1,z+ww,"iron_bars","hollow")
    S(x+1,top+1,z+1,SEC2); S(x-1,top+1,z-1,SEC2)
    F(x,top+1,z,x,top+5,z,"lightning_rod"); S(x,top+6,z,"end_rod")
    for sx in (-ww,ww): S(x+sx,top+1,z,LAMP)

def famB(x,z,w,h):   # shaft + extended corner pillars + central spire
    top=Y0+h; shaft(x,z,w,Y0,top,PRI,GL,COP2)
    for sx in (-w,w):
        for sz in (-w,w):
            F(x+sx,Y0,z+sz,x+sx,top+4,z+sz,SEC2); S(x+sx,top+5,z+sz,LAMP)
    F(x,top+1,z,x,top+7,z,"end_rod"); S(x,top,z,GLB2)

def famC(x,z,w,h):   # circular + copper bands + roof garden dome
    top=Y0+h
    for yy in range(Y0,top+1): ring(w,yy, COP if yy%4==0 else (GL if yy%3==0 else PRI), x,z)
    F(x,Y0,z,x,top,z,LAMP)
    ring(w,top+1,COP2,x,z); ring(max(1,w-1),top+2,COP2,x,z); S(x,top+3,z,COP2)
    for (dx,dz) in [(0,0),(1,0),(-1,0),(0,1),(0,-1)]: S(x+dx,top+1,z+dz,"flowering_azalea_leaves")

def famD(x,z,w,h):   # cantilever (wider lit top over dark narrow base)
    mid=Y0+int(h*0.55); top=Y0+h
    shaft(x,z,max(1,w-1),Y0,mid,SEC,GL,COP); shaft(x,z,w+1,mid,top,PRI2,GLB2,COP)
    F(x-(w+1),top,z-(w+1),x+(w+1),top,z+(w+1),SEC)
    F(x-(w+1),top+1,z-(w+1),x+(w+1),top+1,z+(w+1),GLB2,"hollow")
    S(x,top+1,z,"lightning_rod")

def famE(x,z,w,h):   # lattice tech-spire + helipad
    top=Y0+h; ww=max(2,w-1)
    for sx in (-ww,ww):
        for sz in (-ww,ww): F(x+sx,Y0,z+sz,x+sx,top,z+sz,SEC2)
    for yy in range(Y0,top+1,3): F(x-ww,yy,z-ww,x+ww,yy,z+ww,"iron_bars","hollow")
    for yy in range(Y0+1,top):
        if yy%2:
            for (a,b) in [(0,-ww),(0,ww),(-ww,0),(ww,0)]: S(x+a,yy,z+b,GLB2)
    F(x,Y0,z,x,top,z,LAMP)
    F(x-ww,top+1,z-ww,x+ww,top+1,z+ww,"gray_concrete"); ring(ww,top+1,LAMP,x,z)
    F(x,top+2,z,x,top+8,z,"lightning_rod"); S(x,top+9,z,"end_rod")

FAM={'A':famA,'B':famB,'C':famC,'D':famD,'E':famE}
TOWERS=[(-22,-22,4,34,'A'),(22,22,4,40,'A'),(44,-14,4,32,'A'),
        (22,-22,3,28,'B'),(44,14,3,26,'B'),(14,44,3,28,'B'),
        (-44,14,3,22,'C'),(-14,-44,3,24,'C'),(40,40,3,22,'C'),
        (-22,22,3,30,'D'),(14,-44,4,30,'D'),
        (-44,-14,3,24,'E'),(-14,44,3,22,'E'),(-40,-40,3,20,'E')]
# clear old towers (air above ground over each footprint)
for (dx,dz,w,h,fam) in TOWERS:
    F(CX+dx-(w+2),Y0,CZ+dz-(w+2),CX+dx+(w+2),Y0+49,CZ+dz+(w+2),"air")
# build v2
for (dx,dz,w,h,fam) in TOWERS:
    FAM[fam](CX+dx,CZ+dz,w,h)

import os
open("/tmp/citydp/data/epicube/function/towers_v2.mcfunction","w").write("\n".join(L)+"\n")
print("towers_v2:",len(L),"commandes,",len(TOWERS),"tours")
