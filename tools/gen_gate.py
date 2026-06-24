#!/usr/bin/env python3
# LA PORTE D'ORBITA — 3e zone, hors du spawn (-736,72,-900). Arche-relais de transfert + socle-console.
# Lore : on NE traverse PAS la Dechirure ; la console fait qu'Orbita ouvre un couloir vers Nova
# (techniquement : clic-droit sur la lodestone -> message cliquable /server nova, gere par EpicubeGuard).
# Esthetique Orbita-tech (plus avancee que la ville rustique) : blackstone, prismarine, verre cyan, sea_lantern.
import math, os, sys
CX, CZ, Y, R = -736, -900, 72, 24
_NOVA = "nova" in sys.argv[1:]
_a = [x for x in sys.argv[1:] if x != "nova"]
if len(_a) >= 3: CX, CZ, Y = int(_a[0]), int(_a[1]), int(_a[2])
CLR, B = [], []
def F(L,x1,y1,z1,x2,y2,z2,b,m=""):
    dx=abs(x2-x1)+1; dy=abs(y2-y1)+1; dz=abs(z2-z1)+1
    if m or dx*dy*dz<=30000: L.append(f"fill {x1} {y1} {z1} {x2} {y2} {z2} {b}"+(f" {m}" if m else "")); return
    for yy in range(min(y1,y2),max(y1,y2)+1): L.append(f"fill {x1} {yy} {z1} {x2} {yy} {z2} {b}")
def S(L,x,y,z,b): L.append(f"setblock {x} {y} {z} {b}")
def sign_text(lines):
    msgs=",".join('{"text":"%s"}'%l.replace('"','') for l in (lines+["","","",""])[:4])
    return "{front_text:{messages:[%s]},is_waxed:1b}"%msgs

# CLEAR
CLR.append(f"forceload add {CX-R-2} {CZ-R-2} {CX+R+2} {CZ+R+2}")
CLR.append("kill @e[tag=gen_gate]")
F(CLR,CX-R,Y+1,CZ-R,CX+R,Y+30,CZ+R,"air")

# --- terrasse (acropole tech) ---
F(B,CX-R,Y-5,CZ-R,CX+R,Y-1,CZ+R,"polished_blackstone")
for yy in range(Y-12,Y):
    F(B,CX-R,yy,CZ-R,CX+R,yy,CZ-R,"polished_blackstone_bricks"); F(B,CX-R,yy,CZ+R,CX+R,yy,CZ+R,"polished_blackstone_bricks")
    F(B,CX-R,yy,CZ-R,CX-R,yy,CZ+R,"polished_blackstone_bricks"); F(B,CX+R,yy,CZ-R,CX+R,yy,CZ+R,"polished_blackstone_bricks")
F(B,CX-R,Y-12,CZ-R,CX+R,Y-12,CZ+R,"stone")
# sol : dark_prismarine + motif prismarine + cercle central
F(B,CX-R,Y,CZ-R,CX+R,Y,CZ+R,"dark_prismarine")
for x in range(CX-R,CX+R+1):
    for z in range(CZ-R,CZ+R+1):
        if (x+z)%2==0: S(B,x,Y,z,"prismarine")
# cercle de transfert au sol (autour de l'arche)
for a in range(0,360,4):
    x=CX+round(7*math.cos(math.radians(a))); z=CZ+6+round(7*math.sin(math.radians(a)))
    S(B,x,Y,z,"sea_lantern"); S(B,x,Y-1,z,"sea_lantern")
for a in range(0,360,2):
    x=CX+round(8*math.cos(math.radians(a))); z=CZ+6+round(8*math.sin(math.radians(a)))
    S(B,x,Y,z,"prismarine_bricks")
# liseré de bord
for s in range(-R,R+1):
    for (x,z) in [(CX+s,CZ-R),(CX+s,CZ+R),(CX-R,CZ+s),(CX+R,CZ+s)]:
        S(B,x,Y,z,"polished_blackstone"); S(B,x,Y+1,z,"polished_blackstone_wall")
for s in range(-R,R+1,6):
    for (x,z) in [(CX+s,CZ-R),(CX+s,CZ+R),(CX-R,CZ+s),(CX+R,CZ+s)]:
        F(B,x,Y+1,z,x,Y+3,z,"polished_blackstone"); S(B,x,Y+4,z,"sea_lantern")

# --- ARCHE DE TRANSFERT (centree en AZ, au nord du socle) ---
AZ=CZ+6  # -894
# 2 piliers (5x5 -> noyau), Y+1..Y+13
for px in (CX-5,CX+5):
    F(B,px-1,Y+1,AZ-1,px+1,Y+13,AZ+1,"polished_blackstone_bricks","hollow")
    F(B,px,Y+1,AZ,px,Y+13,AZ,"polished_blackstone")
    for yy in range(Y+2,Y+13,3): S(B,px,yy,AZ-1,"sea_lantern")
    S(B,px,Y+14,AZ,"crying_obsidian"); S(B,px,Y+15,AZ,"sea_lantern")
# linteau / arc en haut
F(B,CX-5,Y+13,AZ,CX+5,Y+13,AZ,"polished_blackstone")
F(B,CX-4,Y+14,AZ,CX+4,Y+14,AZ,"crying_obsidian")
F(B,CX-3,Y+15,AZ,CX+3,Y+15,AZ,"polished_blackstone")
S(B,CX,Y+16,AZ,"sea_lantern")
# APERTURE : surface de transfert (verre cyan + cadre crying_obsidian + sea_lantern derriere)
F(B,CX-4,Y+1,AZ,CX+4,Y+12,AZ,"crying_obsidian")            # cadre
F(B,CX-3,Y+1,AZ,CX+3,Y+11,AZ,"light_blue_stained_glass")   # champ de transfert
F(B,CX-3,Y+1,AZ+1,CX+3,Y+11,AZ+1,"sea_lantern")            # lueur derriere
F(B,CX-3,Y+1,AZ-1,CX+3,Y+1,AZ-1,"soul_sand")               # base (feu d'ame possible)
for x in (CX-2,CX,CX+2): S(B,x,Y+1,AZ-1,"soul_fire")
# banderoles Orbita sur les piliers
for px in (CX-5,CX+5):
    S(B,px,Y+8,AZ-2,"light_blue_wall_banner[facing=south]")

# --- SOCLE / CONSOLE D'EMBARQUEMENT (la lodestone interactive) ---
KZ=CZ-2  # -902
F(B,CX-2,Y,KZ-2,CX+2,Y,KZ+2,"polished_blackstone")
F(B,CX-1,Y+1,KZ-1,CX+1,Y+1,KZ+1,"chiseled_polished_blackstone")
for (dx,dz) in [(-2,-2),(2,-2),(-2,2),(2,2)]:
    S(B,CX+dx,Y+1,KZ+dz,"lapis_block"); S(B,CX+dx,Y+2,KZ+dz,"sea_lantern")
S(B,CX,Y+1,KZ,"lodestone")                 # <-- BLOC-CONSOLE (clic-droit pour embarquer) = (-736,73,-902)
S(B,CX,Y+2,KZ,"light_blue_stained_glass")  # halo au-dessus (non bloquant ? glass solide -> on met au dessus)
# en realite on laisse l'air au-dessus de la lodestone pour cliquer ; on met le halo de cote
S(B,CX,Y+2,KZ,"air")
S(B,CX-1,Y+2,KZ,"soul_lantern"); S(B,CX+1,Y+2,KZ,"soul_lantern")

# --- SIGNES DE LORE ---
def wsgn(L,x,y,z,facing,lines): S(L,x,y,z,f"oak_wall_sign[facing={facing}]"+sign_text(lines))
def sgn(L,x,y,z,rot,lines): S(L,x,y,z,f"oak_sign[rotation={rot}]"+sign_text(lines))
sgn(B,CX,Y+1,KZ-2,0,["LA PORTE","D'ORBITA","clic-droit la","pierre -> Nova"])
sgn(B,CX-3,Y+1,KZ,12,["Tu ne traverses","PAS la","Dechirure.","Orbita t'achemine."])
sgn(B,CX+3,Y+1,KZ,4,["Destination :","NOVA","le monde-","laboratoire"])
# panneau a l'entree sud
sgn(B,CX,Y+1,CZ-R+1,0,["Sas de transfert","d'Orbita","- - -","vers l'Aventure"])

# --- approche : allee depuis le sud + lampadaires ---
F(B,CX-1,Y,KZ-2,CX+1,Y,CZ-R,"prismarine_bricks")
for s in range(2,R-1,4):
    S(B,CX-2,Y+1,CZ-R+s,"polished_blackstone_wall"); S(B,CX-2,Y+2,CZ-R+s,"sea_lantern")
    S(B,CX+2,Y+1,CZ-R+s,"polished_blackstone_wall"); S(B,CX+2,Y+2,CZ-R+s,"sea_lantern")
B.append("forceload remove all")

# --- depuis Nova, la Porte renvoie vers Genesis (le monde-souche) ---
if _NOVA:
    import re
    SW={"le monde-":"le monde-","NOVA":"GENESIS","Nova":"Genesis",
        "vers l'Aventure":"vers le Foyer","laboratoire":"souche"}
    rx=re.compile("|".join(re.escape(k) for k in sorted(SW,key=len,reverse=True)))
    B[:]=[rx.sub(lambda m:SW[m.group(0)],c) for c in B]

# ECRITURE
OUT="/tmp/novagatedp" if _NOVA else "/tmp/gatedp"
base=f"{OUT}/data/epicube/function"; os.makedirs(base,exist_ok=True)
open(f"{OUT}/pack.mcmeta","w").write('{"pack":{"description":"La Porte d Orbita","pack_format":101,"min_format":[101,0],"max_format":[101,0]}}\n')
open(f"{base}/gate_clear.mcfunction","w").write("\n".join(CLR)+"\n")
open(f"{base}/gate_build.mcfunction","w").write("\n".join(B)+"\n")
print(f"porte -> {OUT} | clear:",len(CLR)," build:",len(B))
