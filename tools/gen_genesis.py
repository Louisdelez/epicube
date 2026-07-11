#!/usr/bin/env python3
# GENESIS SPAWN — "Le Premier Quai" : ville-pionniere du monde-souche (serveur vanilla),
# reliee a Orbita par une antenne-relais. Style rustique/colonial (bois, pierre, cobble),
# AUCUN high-tech (ca c'est Nova). Terrasse surelevee (acropole) robuste vs terrain.
# Sortie : datapack /tmp/genesisdp (data/epicube/function/*.mcfunction).
import math, os

CX, CZ = -736, -1078   # centre ville (plaine temperee reperee via /locate biome)
Y = 72                 # niveau de la terrasse (sol de la ville)
R = 48                 # demi-largeur de la terrasse (96x96)
WALL = 44              # demi-largeur de la palissade

# --- parametrage : python3 gen_genesis.py [CX CZ Y] [nova] ---
import sys as _sys
_NOVA = "nova" in _sys.argv[1:]
_a = [x for x in _sys.argv[1:] if x != "nova"]
if len(_a) >= 3:
    CX, CZ, Y = int(_a[0]), int(_a[1]), int(_a[2])

CLR, A, B, C, D, E = [], [], [], [], [], []

# ---------- helpers (repris de gencity, fill auto-split <30000) ----------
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
def disc(L,r,y,b,cx=CX,cz=CZ):
    for dz in range(-r,r+1):
        h=int((r*r-dz*dz)**0.5); F(L,cx-h,y,cz+dz,cx+h,y,cz+dz,b)
def ring(L,r,y,b,cx=CX,cz=CZ):
    seen=set()
    for a in range(0,360,2):
        x=cx+round(r*math.cos(math.radians(a))); z=cz+round(r*math.sin(math.radians(a)))
        if (x,z) not in seen: seen.add((x,z)); S(L,x,y,z,b)
def sign_text(lines):
    msgs=",".join('{"text":"%s"}'%l.replace('"','') for l in (lines+["","","",""])[:4])
    return "{front_text:{messages:[%s]},is_waxed:1b}"%msgs

# ============ CLEAR : forceload + nettoyage colonne d'air + socle ============
CLR.append(f"forceload add {CX-R-2} {CZ-R-2} {CX+R+2} {CZ+R+2}")
CLR.append("kill @e[tag=gen_genesis]")
# enleve tout au-dessus de la terrasse (terrain/arbres) sur l'emprise
F(CLR, CX-R, Y+1, CZ-R, CX+R, Y+60, CZ+R, "air")

# ============ A : TERRASSE (mesa) + chemins ============
# socle plein 5 couches sous la surface (epaisseur/portance)
F(A, CX-R, Y-5, CZ-R, CX+R, Y-1, CZ+R, "dirt")
# jupe de soutenement en cobble, de Y-1 jusqu'a Y-16 (cache le decrochage terrain / ile)
for yy in range(Y-16, Y):
    b = "mossy_cobblestone" if (yy%4==0) else "cobblestone"
    F(A, CX-R, yy, CZ-R, CX+R, yy, CZ-R, b)
    F(A, CX-R, yy, CZ+R, CX+R, yy, CZ+R, b)
    F(A, CX-R, yy, CZ-R, CX-R, yy, CZ+R, b)
    F(A, CX+R, yy, CZ-R, CX+R, yy, CZ+R, b)
# bouchon de fond pour ne pas inonder l'interieur de la mesa
F(A, CX-R, Y-16, CZ-R, CX+R, Y-16, CZ+R, "stone")
# surface : herbe
F(A, CX-R, Y, CZ-R, CX+R, Y, CZ+R, "grass_block")
# liseré de bord en pierre taillee
for s in range(-R,R+1):
    for (x,z) in [(CX+s,CZ-R),(CX+s,CZ+R),(CX-R,CZ+s),(CX+R,CZ+s)]:
        S(A,x,Y,z,"stone_bricks")

# --- chemins en croix + anneau (gravel/coarse_dirt rustique) ---
def path_x(L,z0,w,b="gravel"):
    F(L,CX-WALL,Y,z0-w,CX+WALL,Y,z0+w,b)
def path_z(L,x0,w,b="gravel"):
    F(L,x0-w,Y,CZ-WALL,x0+w,Y,CZ+WALL,b)
path_x(A,CZ,2); path_z(A,CX,2)            # axes principaux vers les 4 portes
# anneau de promenade (carre) a +-30
for s in range(-30,31):
    for (x,z) in [(CX+s,CZ-30),(CX+s,CZ+30),(CX-30,CZ+s),(CX+30,CZ+s)]:
        S(A,x,Y,z,"gravel")

# ============ B : PALISSADE + PORTES + TOURS D'ANGLE ============
def palis_seg(x1,z1,x2,z2):
    # base cobble (Y..Y) + rondins spruce (Y+1..Y+3) + creneaux
    F(B,x1,Y,z1,x2,Y,z2,"cobblestone")
    F(B,x1,Y+1,z1,x2,Y+3,z2,"spruce_log[axis=y]")
    # chemin de ronde derriere ? simple : creneaux alternes en haut
    for s in range(0, max(abs(x2-x1),abs(z2-z1))+1, 2):
        xx = x1 + (1 if x2>x1 else -1 if x2<x1 else 0)*s
        zz = z1 + (1 if z2>z1 else -1 if z2<z1 else 0)*s
        S(B,xx,Y+4,zz,"cobblestone_wall")
W=WALL
palis_seg(CX-W,CZ-W,CX+W,CZ-W)   # nord
palis_seg(CX-W,CZ+W,CX+W,CZ+W)   # sud
palis_seg(CX-W,CZ-W,CX-W,CZ+W)   # ouest
palis_seg(CX+W,CZ-W,CX+W,CZ+W)   # est
# 4 ouvertures de porte (largeur 5) sur les axes
for (gx,gz,ax) in [(CX,CZ-W,'x'),(CX,CZ+W,'x'),(CX-W,CZ,'z'),(CX+W,CZ,'z')]:
    if ax=='x': F(B,gx-2,Y+1,gz,gx+2,Y+4,gz,"air")
    else:       F(B,gx,Y+1,gz-2,gx,Y+4,gz+2,"air")
    # portail spruce (montants + linteau)
    if ax=='x':
        for dx in (-3,3): F(B,gx+dx,Y+1,gz,gx+dx,Y+5,gz,"spruce_log[axis=y]")
        F(B,gx-3,Y+5,gz,gx+3,Y+5,gz,"spruce_log[axis=x]")
        S(B,gx-3,Y+6,gz,"lantern"); S(B,gx+3,Y+6,gz,"lantern")
    else:
        for dz in (-3,3): F(B,gx,Y+1,gz+dz,gx,Y+5,gz+dz,"spruce_log[axis=y]")
        F(B,gx,Y+5,gz-3,gx,Y+5,gz+3,"spruce_log[axis=z]")
        S(B,gx,Y+6,gz-3,"lantern"); S(B,gx,Y+6,gz+3,"lantern")
# tours d'angle (5x5, Y+1..Y+7)
for (tx,tz) in [(CX-W,CZ-W),(CX+W,CZ-W),(CX-W,CZ+W),(CX+W,CZ+W)]:
    F(B,tx-2,Y+1,tz-2,tx+2,Y+6,tz+2,"cobblestone",  "hollow")
    F(B,tx-1,Y+1,tz-1,tx+1,Y+6,tz+1,"air")
    # toit spruce + lanterne + creneaux
    F(B,tx-2,Y+7,tz-2,tx+2,Y+7,tz+2,"spruce_planks")
    for s in (-2,0,2):
        S(B,tx+s,Y+8,tz-2,"cobblestone_wall"); S(B,tx+s,Y+8,tz+2,"cobblestone_wall")
        S(B,tx-2,Y+8,tz+s,"cobblestone_wall"); S(B,tx+2,Y+8,tz+s,"cobblestone_wall")
    S(B,tx,Y+8,tz,"lantern")
    # fenetres
    S(B,tx,Y+3,tz-2,"glass_pane"); S(B,tx,Y+3,tz+2,"glass_pane")
    S(B,tx-2,Y+3,tz,"glass_pane"); S(B,tx+2,Y+3,tz,"glass_pane")

# ============ C : PLAZA + ANTENNE D'ORBITA (relais) + SPAWN ============
disc(C,13,Y,"stone_bricks")
for r,bb in [(13,"mossy_stone_bricks"),(10,"cobblestone"),(7,"stone_bricks"),(4,"polished_andesite")]:
    ring(C,r,Y,bb)
# anneau de lanternes au sol
for a in range(0,360,30):
    x=CX+round(11*math.cos(math.radians(a))); z=CZ+round(11*math.sin(math.radians(a)))
    S(C,x,Y,z,"cobblestone"); S(C,x,Y+1,z,"lantern")
# --- ANTENNE D'ORBITA : tour pierre+spruce 7x7 montant a Y+22, beacon bleu ---
tb=Y+1; tt=Y+22
F(C,CX-3,Y,CZ-3,CX+3,Y,CZ+3,"polished_andesite")        # socle
F(C,CX-3,tb,CZ-3,CX+3,tt,CZ+3,"stone_bricks","hollow")  # fut creux
F(C,CX-2,tb,CZ-2,CX+2,tt,CZ+2,"air")
# montants en rondins aux 4 coins
for (dx,dz) in [(-3,-3),(3,-3),(-3,3),(3,3)]:
    F(C,CX+dx,tb,CZ+dz,CX+dx,tt,CZ+dz,"spruce_log[axis=y]")
# fenetres verticales lumineuses
for yy in range(tb+2,tt-1,3):
    for (dx,dz) in [(0,-3),(0,3),(-3,0),(3,0)]:
        S(C,CX+dx,yy,CZ+dz,"glass_pane")
        S(C,CX+(2 if dx>0 else -2 if dx<0 else 0),yy-1,CZ+(2 if dz>0 else -2 if dz<0 else 0),"lantern")
# porte de la tour (sud) + interieur lanterne
F(C,CX-1,tb,CZ+3,CX+1,tb+2,CZ+3,"air")
S(C,CX,tb+1,CZ,"sea_lantern")
# couronne + plateforme du relais + BEACON (faisceau = lien vers Orbita)
F(C,CX-3,tt,CZ-3,CX+3,tt,CZ+3,"spruce_planks")
for s in (-3,-1,1,3):
    S(C,CX+s,tt+1,CZ-3,"spruce_fence"); S(C,CX+s,tt+1,CZ+3,"spruce_fence")
    S(C,CX-3,tt+1,CZ+s,"spruce_fence"); S(C,CX+3,tt+1,CZ+s,"spruce_fence")
F(C,CX-1,tt+1,CZ-1,CX+1,tt+1,CZ+1,"iron_block")   # base beacon
S(C,CX,tt+2,CZ,"beacon")
F(C,CX-1,tt+3,CZ-1,CX+1,tt+5,CZ+1,"air")
S(C,CX,tt+6,CZ,"cyan_stained_glass")              # teinte le faisceau en cyan
# banderoles aux montants
for (dx,dz) in [(-3,-3),(3,-3),(-3,3),(3,3)]:
    S(C,CX+dx,Y+5,CZ+dz,"light_blue_wall_banner[facing=south]")
# point d'apparition : devant la tour, cote sud, face au monument (nord=180)
C.append(f"setworldspawn {CX} {Y+1} {CZ+10} 0 0")
# plaque de spawn
S(C,CX,Y,CZ+10,"chiseled_stone_bricks")

# ============ D : BATIMENTS (Halle, Depot, maisons, marche, puits) ============
def house(L,ox,oz,w,d,h,wood="spruce",roof="spruce_stairs"):
    # base cobble, murs planches, coins rondins, toit en bâtière
    F(L,ox,Y,oz,ox+w,Y,oz+d,"cobblestone")
    F(L,ox,Y+1,oz,ox+w,Y+h,oz+d,f"{wood}_planks","hollow")
    for (cx,cz) in [(ox,oz),(ox+w,oz),(ox,oz+d),(ox+w,oz+d)]:
        F(L,cx,Y+1,cz,cx,Y+h,cz,f"{wood}_log[axis=y]")
    F(L,ox+1,Y+1,oz+1,ox+w-1,Y+h,oz+d-1,"air")
    # fenetres
    for s in range(2,w-1,2):
        S(L,ox+s,Y+2,oz,"glass_pane"); S(L,ox+s,Y+2,oz+d,"glass_pane")
    for s in range(2,d-1,2):
        S(L,ox,Y+2,oz+s,"glass_pane"); S(L,ox+w,Y+2,oz+s,"glass_pane")
    # porte (face sud)
    dx=ox+w//2
    F(L,dx,Y+1,oz+d,dx,Y+2,oz+d,"air"); S(L,dx,Y+1,oz+d,f"{wood}_door[facing=north,half=lower]"); S(L,dx,Y+2,oz+d,f"{wood}_door[facing=north,half=upper]")
    S(L,dx-1,Y+3,oz+d,"lantern")
    # toit en bâtière (pignon sur Z)
    cz0=oz; cz1=oz+d; mid=(oz+oz+d)//2
    for i in range(0,(d//2)+2):
        zz=oz+i; zz2=oz+d-i
        yy=Y+h+i
        if zz<=zz2:
            F(L,ox-1,yy,zz,ox+w+1,yy,zz,roof+"[facing=south]")
            F(L,ox-1,yy,zz2,ox+w+1,yy,zz2,roof+"[facing=north]")
        if zz==zz2:
            F(L,ox-1,yy+1,zz,ox+w+1,yy+1,zz,f"{wood}_slab")
    # cheminee + interieur
    S(L,ox+1,Y+1,oz+1,"crafting_table"); S(L,ox+w-1,Y+1,oz+1,"barrel")

def hall(L,ox,oz):  # Halle des Pionniers (longhouse) 14x9
    w,d,h=14,9,5
    F(L,ox,Y,oz,ox+w,Y,oz+d,"stone_bricks")
    F(L,ox,Y+1,oz,ox+w,Y+h,oz+d,"spruce_planks","hollow")
    F(L,ox+1,Y+1,oz+1,ox+w-1,Y+h,oz+d-1,"air")
    for (cx,cz) in [(ox,oz),(ox+w,oz),(ox,oz+d),(ox+w,oz+d)]:
        F(L,cx,Y+1,cz,cx,Y+h,cz,"spruce_log[axis=y]")
    # grandes fenetres
    for s in range(2,w-1,3):
        F(L,ox+s,Y+2,oz,ox+s,Y+3,oz,"glass_pane"); F(L,ox+s,Y+2,oz+d,ox+s,Y+3,oz+d,"glass_pane")
    # double porte sud
    F(L,ox+w//2-1,Y+1,oz+d,ox+w//2,Y+2,oz+d,"air")
    S(L,ox+w//2-1,Y+1,oz+d,"spruce_door[facing=north,half=lower]"); S(L,ox+w//2-1,Y+2,oz+d,"spruce_door[facing=north,half=upper]")
    S(L,ox+w//2,Y+1,oz+d,"spruce_door[facing=north,half=lower,hinge=right]"); S(L,ox+w//2,Y+2,oz+d,"spruce_door[facing=north,half=upper,hinge=right]")
    # toit bâtière
    for i in range(0,(d//2)+2):
        zz=oz+i; zz2=oz+d-i; yy=Y+h+i
        if zz<=zz2:
            F(L,ox-1,yy,zz,ox+w+1,yy,zz,"spruce_stairs[facing=south]")
            F(L,ox-1,yy,zz2,ox+w+1,yy,zz2,"spruce_stairs[facing=north]")
        if zz==zz2: F(L,ox-1,yy+1,zz,ox+w+1,yy+1,zz,"spruce_slab")
    # interieur : lutrins de lore + cheminee + bancs
    S(L,ox+2,Y+1,oz+2,"lectern[facing=east]")
    S(L,ox+2,Y+1,oz+4,"lectern[facing=east]")
    S(L,ox+w-2,Y+1,oz+2,"campfire")
    F(L,ox+4,Y+1,oz+4,ox+w-3,Y+1,oz+4,"spruce_stairs[facing=north]")  # banc
    for s in range(2,w-1,4): S(L,ox+s,Y+h+1,oz+d//2,"lantern")  # suspension? (sur slab)

def depot(L,ox,oz):  # Le Depot (quai de fret) — hangar ouvert 9x7 + cargo:depot
    w,d,h=9,7,4
    F(L,ox,Y,oz,ox+w,Y,oz+d,"cobblestone")
    for (cx,cz) in [(ox,oz),(ox+w,oz),(ox,oz+d),(ox+w,oz+d)]:
        F(L,cx,Y+1,cz,cx,Y+h,cz,"spruce_log[axis=y]")
    # mur arriere + cotes, FACADE OUVERTE (face plaza = ouest)
    F(L,ox,Y+1,oz,ox+w,Y+h,oz,"spruce_planks")            # mur nord
    F(L,ox,Y+1,oz+d,ox+w,Y+h,oz+d,"spruce_planks")        # mur sud
    F(L,ox+w,Y+1,oz,ox+w,Y+h,oz+d,"spruce_planks")        # mur est (fond)
    # toit plat en dalles + appentis
    F(L,ox-1,Y+h+1,oz-1,ox+w+1,Y+h+1,oz+d+1,"spruce_slab")
    # tonneaux + coffres + le Depot
    for s in range(1,w,2):
        S(L,ox+s,Y+1,oz+1,"barrel[facing=up]"); S(L,ox+s,Y+2,oz+1,"barrel[facing=up]")
    S(L,ox+w-1,Y+1,oz+d-1,"chest[facing=west]"); S(L,ox+w-2,Y+1,oz+d-1,"chest[facing=west]")
    S(L,ox+w//2,Y+1,oz+d-1,"cargo:depot")   # vrai bloc Depot (mod cargo present)
    S(L,ox+1,Y+1,oz+d-1,"campfire")
    for s in (1,w-1): S(L,ox+s,Y+h+1,oz,"lantern")

# placements (autour de la plaza r=13, dans la palissade r=44)
hall(D, CX-7, CZ-40)                 # Halle des Pionniers au nord
depot(D, CX+18, CZ-4)                # Depot a l'est
house(D, CX-40, CZ-10, 8, 8, 4)      # maisons ouest
house(D, CX-40, CZ+8, 7, 7, 4)
house(D, CX-30, CZ+22, 8, 8, 4)      # sud-ouest
house(D, CX+22, CZ+20, 7, 7, 4)      # sud-est
# puits central (bord plaza)
wx,wz=CX-16,CZ
F(D,wx-1,Y,wz-1,wx+1,Y,wz+1,"cobblestone")
F(D,wx-1,Y+1,wz-1,wx+1,Y+1,wz+1,"cobblestone_wall")
S(D,wx,Y,wz,"water")
for (dx,dz) in [(-1,-1),(1,-1),(-1,1),(1,1)]: S(D,wx+dx,Y+1,wz+dz,"spruce_fence")
F(D,wx-1,Y+3,wz-1,wx+1,Y+3,wz+1,"spruce_stairs[facing=south]")
S(D,wx,Y+4,wz,"lantern")
# marche au sud : 4 etals (poteau + auvent laine + tonneau)
for i,(sx,sz,col) in enumerate([(CX-8,CZ+18,"red"),(CX-2,CZ+18,"yellow"),(CX+4,CZ+18,"lime"),(CX+10,CZ+18,"orange")]):
    S(D,sx,Y+1,sz,"oak_fence"); S(D,sx,Y+2,sz,"oak_fence")
    F(D,sx-1,Y+3,sz-1,sx+1,Y+3,sz+1,f"{col}_wool")
    S(D,sx,Y+1,sz,"barrel[facing=up]"); S(D,sx+1,Y+1,sz,"composter")

# ============ E : VIE (champs, arbres, lanternes, feu, signes/lore) ============
def field(L,ox,oz,w,d):
    F(L,ox,Y-1,oz,ox+w,Y-1,oz+d,"dirt")
    F(L,ox,Y,oz,ox+w,Y,oz+d,"farmland[moisture=7]")
    F(L,ox+1,Y+1,oz+1,ox+w-1,Y+1,oz+d-1,"wheat[age=7]")
    # rigole d'eau centrale
    F(L,ox+w//2,Y,oz,ox+w//2,Y,oz+d,"water")
    S(L,ox,Y+1,oz,"hay_block"); S(L,ox+w,Y+1,oz+d,"hay_block")
field(E, CX-40, CZ-40, 9, 9)        # champ NO
field(E, CX+28, CZ+28, 9, 9)        # champ SE
field(E, CX+28, CZ-40, 9, 9)        # champ NE
# verger (oak) au SO
for (tx,tz) in [(CX-38,CZ+30),(CX-32,CZ+34),(CX-26,CZ+30)]:
    F(E,tx,Y+1,tz,tx,Y+4,tz,"oak_log[axis=y]")
    F(E,tx-2,Y+4,tz-2,tx+2,Y+5,tz+2,"oak_leaves[persistent=true]")
    S(E,tx,Y+6,tz,"oak_leaves[persistent=true]")
# lanternes sur poteaux le long des axes
for s in range(-WALL+6, WALL-5, 8):
    for (x,z) in [(CX+s,CZ+3),(CX+s,CZ-3),(CX+3,CZ+s),(CX-3,CZ+s)]:
        S(E,x,Y+1,z,"oak_fence"); S(E,x,Y+2,z,"oak_fence"); S(E,x,Y+3,z,"lantern")
# feu communal pres de la plaza
S(E,CX+16,Y,CZ,"campfire");
for (dx,dz) in [(-1,0),(1,0),(0,-1),(0,1)]: S(E,CX+16+dx,Y,CZ+dz,"spruce_stairs[facing=south]")

# --- SIGNES / LECTERNS de lore ---
def sgn(L,x,y,z,facing,lines):
    S(L,x,y,z,f"oak_sign[rotation={facing}]"+sign_text(lines))
def wsgn(L,x,y,z,facing,lines):
    S(L,x,y,z,f"oak_wall_sign[facing={facing}]"+sign_text(lines))
# panneau d'accueil au pied de la tour (sud)
wsgn(E,CX-1,Y+2,CZ+3,"south",["GENESIS","le monde-souche","- - -","bienvenue, pionnier"])
wsgn(E,CX+1,Y+2,CZ+3,"south",["Tout fret passe","par ORBITA","gestion","epicube.ch"])
# aux portes
sgn(E,CX,Y+1,CZ-W+1,8,["Porte Nord","Halle des","Pionniers"])
sgn(E,CX,Y+1,CZ+W-1,0,["Porte Sud","Marche &","Vergers"])
sgn(E,CX-W+1,Y+1,CZ,12,["/server nova","->","l'Aventure","(Nova, modded)"])
sgn(E,CX+W-1,Y+1,CZ,4,["Le Depot","confie ton fret","a la station"])
# lecterns Halle (placeholder, livres ajoutables ensuite)
# baniere/embleme : 4 banderoles bleu clair deja sur la tour

# ============ F : DENSIFICATION (plus de batiments, verdure, lampadaires) ============
DENS=[]
def tree(L,tx,tz,kind="oak"):
    h=4 if kind=="oak" else 5
    F(L,tx,Y+1,tz,tx,Y+h,tz,f"{kind}_log[axis=y]")
    F(L,tx-2,Y+h,tz-2,tx+2,Y+h+1,tz+2,f"{kind}_leaves[persistent=true]")
    F(L,tx-1,Y+h+2,tz-1,tx+1,Y+h+2,tz+1,f"{kind}_leaves[persistent=true]")
    S(L,tx,Y+h+3,tz,f"{kind}_leaves[persistent=true]")
def flowers(L,ox,oz,w,d):
    fl=["poppy","dandelion","cornflower","oxeye_daisy","azure_bluet"]
    for i,x in enumerate(range(ox,ox+w)):
        for j,z in enumerate(range(oz,oz+d)):
            if (i*3+j*5)%4==0: S(L,x,Y+1,z,fl[(i+j)%len(fl)])
def inn(L,ox,oz):  # auberge 11x8, R+1 (etage), toit bâtière spruce
    w,d=11,8
    F(L,ox,Y,oz,ox+w,Y,oz+d,"cobblestone")
    F(L,ox,Y+1,oz,ox+w,Y+6,oz+d,"spruce_planks","hollow")
    F(L,ox+1,Y+1,oz+1,ox+w-1,Y+6,oz+d-1,"air")
    # bandeau d'etage en rondins
    F(L,ox,Y+3,oz,ox+w,Y+3,oz,"spruce_log[axis=x]"); F(L,ox,Y+3,oz+d,ox+w,Y+3,oz+d,"spruce_log[axis=x]")
    F(L,ox,Y+3,oz,ox,Y+3,oz+d,"spruce_log[axis=z]"); F(L,ox+w,Y+3,oz,ox+w,Y+3,oz+d,"spruce_log[axis=z]")
    for (cx,cz) in [(ox,oz),(ox+w,oz),(ox,oz+d),(ox+w,oz+d)]:
        F(L,cx,Y+1,cz,cx,Y+6,cz,"spruce_log[axis=y]")
    for s in range(2,w-1,3):
        F(L,ox+s,Y+2,oz,ox+s,Y+2,oz,"glass_pane"); F(L,ox+s,Y+5,oz,ox+s,Y+5,oz,"glass_pane")
        F(L,ox+s,Y+2,oz+d,ox+s,Y+2,oz+d,"glass_pane"); F(L,ox+s,Y+5,oz+d,ox+s,Y+5,oz+d,"glass_pane")
    # porte sud
    S(L,ox+w//2,Y+1,oz+d,"spruce_door[facing=north,half=lower]"); S(L,ox+w//2,Y+2,oz+d,"spruce_door[facing=north,half=upper]")
    S(L,ox+w//2-1,Y+3,oz+d,"lantern"); S(L,ox+w//2+1,Y+3,oz+d,"lantern")
    # toit
    for i in range(0,(d//2)+2):
        zz=oz+i; zz2=oz+d-i; yy=Y+6+i
        if zz<=zz2:
            F(L,ox-1,yy,zz,ox+w+1,yy,zz,"spruce_stairs[facing=south]")
            F(L,ox-1,yy,zz2,ox+w+1,yy,zz2,"spruce_stairs[facing=north]")
        if zz==zz2: F(L,ox-1,yy+1,zz,ox+w+1,yy+1,zz,"spruce_slab")
    # enseigne + tonneaux + cheminee
    S(L,ox-1,Y+3,oz+2,"spruce_wall_sign[facing=west]"+sign_text(["L'Auberge","du","Premier Quai"]))
    S(L,ox+1,Y+1,oz+1,"barrel[facing=up]"); S(L,ox+2,Y+1,oz+1,"barrel[facing=up]")
    F(L,ox+w-2,Y+7,oz+1,ox+w-2,Y+9,oz+1,"bricks")  # cheminee
    S(L,ox+w-2,Y+10,oz+1,"campfire")

# placer auberge + maisons supplementaires dans les vides
inn(DENS, CX-32, CZ-24)
house(DENS, CX+6, CZ-24, 7, 7, 4)
house(DENS, CX+30, CZ+6, 7, 7, 4)
house(DENS, CX-20, CZ+24, 7, 7, 4)
house(DENS, CX+12, CZ-12, 6, 6, 4)
# granary / silo (rond) pres du champ NE
gx,gz=CX+34,CZ-30
for yy in range(Y+1,Y+6): ring(DENS,2,yy,"spruce_planks",gx,gz)
disc(DENS,2,Y+6,"spruce_slab",gx,gz); S(DENS,gx,Y+7,gz,"hay_block"); S(DENS,gx,Y+8,gz,"lantern")
S(DENS,gx,Y+1,gz,"hay_block"); S(DENS,gx,Y+2,gz,"hay_block")
# arbres interieurs (verdure)
for (tx,tz) in [(CX-22,CZ+6),(CX+14,CZ+14),(CX-12,CZ+28),(CX+24,CZ-22),(CX-26,CZ-12),(CX+2,CZ+28)]:
    tree(DENS,tx,tz,"oak")
# parterres de fleurs
for (ox,oz) in [(CX-12,CZ-10),(CX+8,CZ+6),(CX-24,CZ+12),(CX+18,CZ-14),(CX-6,CZ+22)]:
    flowers(DENS,ox,oz,4,4)
# lampadaires denses le long des 2 avenues principales (tous les 5 blocs)
for s in range(-WALL+5, WALL-4, 5):
    for (x,z) in [(CX+s,CZ+4),(CX+s,CZ-4),(CX+4,CZ+s),(CX-4,CZ+s)]:
        S(DENS,x,Y+1,z,"oak_fence"); S(DENS,x,Y+2,z,"oak_fence"); S(DENS,x,Y+3,z,"lantern")
# bancs + barriques autour de la plaza
for a in range(0,360,45):
    bx=CX+round(12*math.cos(math.radians(a))); bz=CZ+round(12*math.sin(math.radians(a)))
    S(DENS,bx,Y+1,bz,"spruce_stairs[facing=south]")
# pots decores le long de la grande rue
for s in range(-30,31,10):
    S(DENS,CX+s,Y+1,CZ+5,"flower_pot"); S(DENS,CX+5,Y+1,CZ+s,"flower_pot")

# ============ G : TOUR-RELAIS MONUMENTALE + BANNIERES ============
GTOW=[]
# nettoyer la colonne centrale (ancienne tour)
F(GTOW,CX-6,Y+1,CZ-6,CX+6,Y+44,CZ+6,"air")
b=Y+1; top=Y+28
# socle a degres 11x11 -> 9x9
F(GTOW,CX-5,Y,CZ-5,CX+5,Y,CZ+5,"stone_bricks")
F(GTOW,CX-5,Y,CZ-5,CX+5,Y,CZ+5,"stone_brick_stairs[facing=south]","outline") if False else None
for s,bb in [(5,"stone_brick_slab[type=double]"),(4,"chiseled_stone_bricks")]:
    F(GTOW,CX-s,Y,CZ-s,CX+s,Y,CZ-s,bb); F(GTOW,CX-s,Y,CZ+s,CX+s,Y,CZ+s,bb)
    F(GTOW,CX-s,Y,CZ-s,CX-s,Y,CZ+s,bb); F(GTOW,CX+s,Y,CZ-s,CX+s,Y,CZ+s,bb)
# fut 9x9 creux pierre + mousse
F(GTOW,CX-4,b,CZ-4,CX+4,top,CZ+4,"stone_bricks","hollow")
F(GTOW,CX-3,b,CZ-3,CX+3,top,CZ+3,"air")
for yy in range(b,top,5):
    F(GTOW,CX-4,yy,CZ-4,CX+4,yy,CZ-4,"mossy_stone_bricks"); F(GTOW,CX-4,yy,CZ+4,CX+4,yy,CZ+4,"mossy_stone_bricks")
    F(GTOW,CX-4,yy,CZ-4,CX-4,yy,CZ+4,"mossy_stone_bricks"); F(GTOW,CX+4,yy,CZ-4,CX+4,yy,CZ+4,"mossy_stone_bricks")
# contreforts d'angle (rondins, depassent)
for (dx,dz) in [(-4,-4),(4,-4),(-4,4),(4,4)]:
    F(GTOW,CX+dx,b,CZ+dz,CX+dx,top+2,CZ+dz,"spruce_log[axis=y]")
    F(GTOW,CX+dx+(1 if dx<0 else -1),b,CZ+dz,CX+dx+(1 if dx<0 else -1),Y+6,CZ+dz,"stone_bricks")
# hautes fenetres en ogive (glass_pane) sur les 4 faces, 3 niveaux
for lvl in (b+3,b+10,b+17):
    for (fx,fz) in [(CX,CZ-4),(CX,CZ+4),(CX-4,CZ),(CX+4,CZ)]:
        F(GTOW,fx,lvl,fz,fx,lvl+2,fz,"glass_pane")
        S(GTOW,fx,lvl+3,fz,"stone_brick_stairs[facing=north,half=top]")
# galerie/balcon a mi-hauteur (encorbellement + barrieres)
gy=b+13
for s in range(-5,6):
    for (x,z) in [(CX+s,CZ-5),(CX+s,CZ+5),(CX-5,CZ+s),(CX+5,CZ+s)]:
        S(GTOW,x,gy,z,"stone_brick_slab[type=double]"); S(GTOW,x,gy+1,z,"spruce_fence")
# porte (sud) + interieur lumineux
F(GTOW,CX-1,b,CZ+4,CX+1,b+2,CZ+4,"air")
S(GTOW,CX-2,b+2,CZ+4,"spruce_stairs[facing=west,half=top]"); S(GTOW,CX+2,b+2,CZ+4,"spruce_stairs[facing=east,half=top]")
for yy in range(b+2,top,4): S(GTOW,CX,yy,CZ,"sea_lantern")
# couronne creneaux + plateforme du relais
F(GTOW,CX-5,top+1,CZ-5,CX+5,top+1,CZ+5,"stone_brick_slab[type=double]")
for s in range(-5,6,2):
    for (x,z) in [(CX+s,CZ-5),(CX+s,CZ+5),(CX-5,CZ+s),(CX+5,CZ+s)]:
        S(GTOW,x,top+2,z,"cobblestone_wall"); S(GTOW,x,top+3,z,"soul_lantern") if s%4==0 else None
# fleche / mat du relais + BEACON cyan (faisceau visible de loin)
F(GTOW,CX-2,top+1,CZ-2,CX+2,top+5,CZ+2,"stone_bricks","hollow")
F(GTOW,CX-1,top+1,CZ-1,CX+1,top+1,CZ+1,"iron_block")
S(GTOW,CX,top+2,CZ,"beacon")
F(GTOW,CX-1,top+3,CZ-1,CX+1,top+8,CZ+1,"air")
S(GTOW,CX,top+9,CZ,"cyan_stained_glass")
# 4 grandes bannieres "Genesis" sur les faces (embleme : relais) + signes de nom
BAN='{patterns:[{pattern:"minecraft:stripe_center",color:"white"},{pattern:"minecraft:triangle_top",color:"cyan"},{pattern:"minecraft:circle",color:"light_blue"}]}'
for (fx,fz,fc) in [(CX,CZ-5,"north"),(CX,CZ+5,"south"),(CX-5,CZ,"west"),(CX+5,CZ,"east")]:
    S(GTOW,fx,Y+7,fz,f"light_blue_wall_banner[facing={fc}]"+BAN)
S(GTOW,CX-1,Y+5,CZ+5,"oak_wall_sign[facing=south]"+sign_text(["L'Antenne","d'ORBITA","- - -","Genesis vous parle"]))

# ============ H : INTERIEURS MEUBLES (Halle lutrins+livres, maisons, auberge) ============
HINT=[]
def book(pages,title,author="Le Contremaitre"):
    ps=",".join('{text:"%s"}'%p.replace('"','') for p in pages)
    return '{Book:{id:"minecraft:written_book",count:1,components:{"minecraft:written_book_content":{title:{raw:"%s"},author:"%s",pages:[%s]}}}}'%(title,author,ps)
def lectern(L,x,y,z,facing,pages,title):
    S(L,x,y,z,f"lectern[facing={facing},has_book=true]"+book(pages,title))
# --- Halle des Pionniers (ox=CX-7,oz=CZ-40 ; 14x9) ---
hx,hz=CX-7,CZ-40
lectern(HINT,hx+2,Y+1,hz+2,"east",
    ["Le Cosmos Epicube","","Deux mondes que le Vide separe :","Genesis (ici) et Nova.","","Une seule station les relie : Orbita."],"Le Cosmos")
lectern(HINT,hx+2,Y+1,hz+4,"east",
    ["La Grande Scission","","Le monde unique s'est fendu.","Genesis garda les lois naturelles,","Nova fut reecrite et mute encore.","","La Dechirure les separe a jamais."],"La Scission")
lectern(HINT,hx+2,Y+1,hz+6,"east",
    ["Le fret & Orbita","","Rien ne passe d'un monde a l'autre","sans transiter par Orbita.","","Depose au Depot, gere sur","gestion.epicube.ch."],"Le Fret")
# table + bancs + cheminee + etageres + tapis
F(HINT,hx+6,Y+1,hz+3,hx+9,Y+1,hz+3,"oak_planks")     # table (plateau sur clotures)
for s in range(6,10): S(HINT,hx+s,Y+1,hz+3,"oak_fence")
F(HINT,hx+5,Y+2,hz+3,hx+10,Y+2,hz+3,"spruce_planks")
S(HINT,hx+6,Y+1,hz+2,"spruce_stairs[facing=south]"); S(HINT,hx+9,Y+1,hz+2,"spruce_stairs[facing=south]")
S(HINT,hx+6,Y+1,hz+4,"spruce_stairs[facing=north]"); S(HINT,hx+9,Y+1,hz+4,"spruce_stairs[facing=north]")
F(HINT,hx+11,Y+1,hz+1,hx+12,Y+3,hz+1,"bookshelf")
S(HINT,hx+12,Y+1,hz+7,"campfire"); F(HINT,hx+11,Y+1,hz+7,hx+13,Y+4,hz+7,"bricks","outline") if False else None
F(HINT,hx+3,Y+1,hz+3,hx+5,Y+1,hz+6,"red_carpet")
S(HINT,hx+1,Y+1,hz+1,"barrel[facing=up]"); S(HINT,hx+13,Y+1,hz+2,"bell[facing=north,attachment=ceiling]") if False else None
S(HINT,hx+7,Y+5,hz+4,"lantern"); S(HINT,hx+4,Y+5,hz+4,"lantern")
# bannieres interieures
S(HINT,hx+1,Y+4,hz+4,"light_blue_wall_banner[facing=east]")
# --- Depot : 2 lutrins explicatifs + cadres ---
dxx,dzz=CX+18,CZ-4
lectern(HINT,dxx+1,Y+1,dzz+1,"south",
    ["Le Depot","","/cargo link  -> lie ton compte","/cargo claim -> recois ton fret","/cargo send  -> envoie vers Orbita","","Balise allumee = arrivee sure."],"Le Depot")
# --- furnish 3 maisons (D: -40,-10 ; -30,22 ; DENS: 6,-24) ---
def furnish(L,ox,oz,w,d):
    S(L,ox+1,Y+1,oz+1,"red_bed[facing=south,part=foot]"); S(L,ox+1,Y+1,oz+2,"red_bed[facing=south,part=head]")
    S(L,ox+w-1,Y+1,oz+1,"crafting_table"); S(L,ox+w-1,Y+1,oz+2,"furnace[facing=west]"); S(L,ox+w-1,Y+1,oz+3,"barrel[facing=up]")
    F(L,ox+2,Y+1,oz+d-2,ox+w-2,Y+1,oz+d-2,"oak_planks"); S(L,ox+2,Y+2,oz+d-2,"oak_fence")
    S(L,ox+2,Y+1,oz+d-2,"spruce_stairs[facing=north]")
    S(L,ox+w//2,Y+1,oz+d//2,"brown_carpet"); S(L,ox+1,Y+1,oz+d-1,"flower_pot")
furnish(HINT,CX-40,CZ-10,8,8); furnish(HINT,CX-30,CZ+22,8,8); furnish(HINT,CX+6,CZ-24,7,7)
# --- Auberge (DENS: -32,-24 ; 11x8) : bar + tables + lits etage ---
ax,az=CX-32,CZ-24
F(HINT,ax+1,Y+1,az+1,ax+1,Y+1,az+4,"spruce_planks");
for s in range(1,5): S(HINT,ax+1,Y+2,az+s,"oak_trapdoor[facing=west,half=top,open=true]")
S(HINT,ax+2,Y+1,az+1,"barrel[facing=up]"); S(HINT,ax+2,Y+1,az+2,"barrel[facing=up]"); S(HINT,ax+2,Y+1,az+3,"cauldron")
for (tx,tz) in [(ax+5,az+2),(ax+8,az+5)]:
    S(HINT,tx,Y+1,tz,"oak_fence"); S(HINT,tx,Y+2,tz,"oak_pressure_plate")
    S(HINT,tx-1,Y+1,tz,"spruce_stairs[facing=east]"); S(HINT,tx+1,Y+1,tz,"spruce_stairs[facing=west]")
S(HINT,ax+9,Y+4,az+1,"red_bed[facing=south,part=foot]"); S(HINT,ax+9,Y+4,az+2,"red_bed[facing=south,part=head]")
S(HINT,ax+3,Y+3,az+4,"lantern"); S(HINT,ax+7,Y+3,az+3,"lantern")

# ============ I : FAUBOURGS (hors les murs) + QUAI sur le lac ============
IEXT=[]
# route sud sortant de la porte sud, + faubourg de 3 maisons hors les murs
F(IEXT,CX-1,Y,CZ+W,CX+1,Y,CZ+W+22,"gravel")
F(IEXT,CX-1,Y-1,CZ+W,CX+1,Y-1,CZ+W+22,"dirt")   # support sous la route
house(IEXT, CX-12, CZ+W+6, 7,7,4); house(IEXT, CX+6, CZ+W+6, 7,7,4); house(IEXT, CX-3, CZ+W+14, 8,8,4)
for s in range(2,22,5):
    S(IEXT,CX-2,Y+1,CZ+W+s,"oak_fence"); S(IEXT,CX-2,Y+2,CZ+W+s,"lantern")
    S(IEXT,CX+2,Y+1,CZ+W+s,"oak_fence"); S(IEXT,CX+2,Y+2,CZ+W+s,"lantern")
S(IEXT,CX,Y+1,CZ+W+22,"oak_sign"+sign_text(["Faubourg","du","Premier Quai"]))
# QUAI : jetee de bois sortant de la porte EST (CX+W) vers le lac (+x)
qy=Y-1   # niveau du lac suppose ~Y-1..Y ; pont a Y
qx0=CX+W+1
F(IEXT,qx0,Y,CZ-3,qx0+18,Y,CZ+3,"spruce_planks")           # tablier
for x in range(qx0,qx0+19,3):                              # pilotis
    for dz in (-3,3):
        F(IEXT,x,Y-6,CZ+dz,x,Y-1,CZ+dz,"spruce_log[axis=y]")
for x in range(qx0,qx0+19,2):                              # garde-corps + lanternes
    S(IEXT,x,Y+1,CZ-3,"spruce_fence"); S(IEXT,x,Y+1,CZ+3,"spruce_fence")
for x in range(qx0+2,qx0+18,6):
    S(IEXT,x,Y+2,CZ-3,"lantern"); S(IEXT,x,Y+2,CZ+3,"lantern")
# tete de quai : appontement elargi + tonneaux + grue simple + cargo:depot d'accostage
F(IEXT,qx0+16,Y,CZ-4,qx0+20,Y,CZ+4,"spruce_planks")
S(IEXT,qx0+18,Y+1,CZ-3,"barrel[facing=up]"); S(IEXT,qx0+18,Y+1,CZ+3,"barrel[facing=up]")
F(IEXT,qx0+20,Y+1,CZ,qx0+20,Y+5,CZ,"spruce_log[axis=y]"); S(IEXT,qx0+20,Y+5,CZ,"spruce_fence")
S(IEXT,qx0+19,Y+5,CZ,"spruce_fence"); S(IEXT,qx0+19,Y+4,CZ,"iron_bars"); S(IEXT,qx0+19,Y+3,CZ,"iron_bars")
S(IEXT,qx0+17,Y+1,CZ,"cargo:depot")
S(IEXT,qx0+1,Y+1,CZ+3,"oak_wall_sign[facing=north]"+sign_text(["LE QUAI","fret par eau","vers Orbita",""])) if False else None
S(IEXT,qx0,Y+2,CZ-3,"oak_sign"+sign_text(["LE QUAI","",">> fret","par eau"]))

# ============ PALETTE NOVA (exotique/tech) : re-skin de la ville + lore Nova ============
phases=[("clear",CLR),("a_terrasse",A),("b_palissade",B),("c_centre",C),("d_batiments",D),("e_vie",E),("f_densite",DENS),
        ("g_tour",GTOW),("h_interieurs",HINT),("i_faubourgs",IEXT)]
if _NOVA:
    import re
    SWAP={
        # blocs -> palette deepslate/basalte (monde-laboratoire exotique)
        "spruce_planks":"polished_deepslate","spruce_log":"polished_basalt",
        "spruce_stairs":"polished_deepslate_stairs","spruce_slab":"polished_deepslate_slab",
        "spruce_fence":"deepslate_brick_wall","spruce_door":"iron_door",
        "cobblestone_wall":"cobbled_deepslate_wall","cobblestone_stairs":"cobbled_deepslate_stairs",
        "mossy_cobblestone":"cobbled_deepslate","cobblestone":"cobbled_deepslate",
        "mossy_stone_bricks":"cracked_deepslate_bricks","chiseled_stone_bricks":"chiseled_deepslate",
        "stone_brick_stairs":"deepslate_brick_stairs","stone_brick_slab":"deepslate_brick_slab",
        "stone_bricks":"deepslate_bricks","polished_andesite":"polished_deepslate","stone":"deepslate",
        "grass_block":"moss_block","gravel":"tuff","sea_lantern":"sea_lantern","lantern":"soul_lantern","campfire":"soul_campfire",
        "glass_pane":"light_blue_stained_glass_pane","bricks":"deepslate_bricks",
        "oak_fence":"deepslate_brick_wall","hay_block":"moss_block",
        # textes -> lore Nova (le foyer/Genesis devient la destination de retour)
        "/server nova":"/server genesis","GENESIS":"NOVA","monde-souche":"monde-laboratoire",
        "Genesis (ici)":"Nova (ici)","Genesis vous parle":"Nova vous parle",
        "bienvenue, pionnier":"bienvenue, arpenteur","Pionniers":"Arpenteurs","Pionnier":"Arpenteur",
        "l'Aventure":"le Foyer","(Nova, modded)":"(Genesis, vanilla)",
    }
    rx=re.compile("|".join(re.escape(k) for k in sorted(SWAP,key=len,reverse=True)))
    for _,L in phases: L[:]=[rx.sub(lambda m:SWAP[m.group(0)],c) for c in L]

# ============ ECRITURE DATAPACK ============
OUT="/tmp/novadp" if _NOVA else "/tmp/genesisdp"
base=f"{OUT}/data/epicube/function"; os.makedirs(base,exist_ok=True)
open(f"{OUT}/pack.mcmeta","w").write('{"pack":{"description":"Spawn - %s","pack_format":101,"min_format":[101,0],"max_format":[101,0]}}\n'%("Nova" if _NOVA else "Genesis"))
for name,L in phases:
    open(f"{base}/{name}.mcfunction","w").write("\n".join(L)+"\n")
open(f"{base}/build_all.mcfunction","w").write(
    "\n".join(f"function epicube:{n}" for n,_ in phases)+"\n")
# nettoyage de l'ancien chantier a (0,0) (terrasse + structures) -> air, puis deforceload
OLD=[]
OLD.append("forceload add -52 -52 52 52")
OLD.append("kill @e[tag=gen_genesis]")
F(OLD,-52,55,-52,52,100,52,"air")
OLD.append("forceload remove -52 -52 52 52")
open(f"{base}/clear_old.mcfunction","w").write("\n".join(OLD)+"\n")
print("commandes par phase:", {n:len(L) for n,L in phases})
print("datapack -> /tmp/genesisdp")
