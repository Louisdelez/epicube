#!/usr/bin/env python3
# CIMETIERE "Le Champ du Repos" — hors du spawn (-940,-1078), point de reaparition a la mort.
# Lore : ici reposent les pionniers que la Dechirure a repris ; on en revient.
# Ambiance sombre/paisible : pierre, mousse, blackstone, grilles de fer, soul_lantern (bleu),
# obelisque memorial, rangees de tombes a epitaphes, arbres sombres, brume de cobweb.
import math, os, sys
CX, CZ, Y, R = -940, -1078, 72, 24
_NOVA = "nova" in sys.argv[1:]
_a = [x for x in sys.argv[1:] if x != "nova"]
if len(_a) >= 3: CX, CZ, Y = int(_a[0]), int(_a[1]), int(_a[2])
CLR, B = [], []
def F(L,x1,y1,z1,x2,y2,z2,b,m=""):
    dx=abs(x2-x1)+1; dy=abs(y2-y1)+1; dz=abs(z2-z1)+1
    if m or dx*dy*dz<=30000:
        L.append(f"fill {x1} {y1} {z1} {x2} {y2} {z2} {b}"+(f" {m}" if m else "")); return
    for yy in range(min(y1,y2),max(y1,y2)+1): L.append(f"fill {x1} {yy} {z1} {x2} {yy} {z2} {b}")
def S(L,x,y,z,b): L.append(f"setblock {x} {y} {z} {b}")
def sign_text(lines):
    msgs=",".join('{"text":"%s"}'%l.replace('"','') for l in (lines+["","","",""])[:4])
    return "{front_text:{messages:[%s]},is_waxed:1b}"%msgs

# CLEAR
CLR.append(f"forceload add {CX-R-2} {CZ-R-2} {CX+R+2} {CZ+R+2}")
CLR.append("kill @e[tag=gen_cem]")
F(CLR,CX-R,Y+1,CZ-R,CX+R,Y+40,CZ+R,"air")

# --- terrasse sombre (mesa basse) ---
F(B,CX-R,Y-5,CZ-R,CX+R,Y-1,CZ+R,"dirt")
for yy in range(Y-12,Y):
    F(B,CX-R,yy,CZ-R,CX+R,yy,CZ-R,"cobblestone"); F(B,CX-R,yy,CZ+R,CX+R,yy,CZ+R,"cobblestone")
    F(B,CX-R,yy,CZ-R,CX-R,yy,CZ+R,"cobblestone"); F(B,CX+R,yy,CZ-R,CX+R,yy,CZ+R,"cobblestone")
F(B,CX-R,Y-12,CZ-R,CX+R,Y-12,CZ+R,"stone")
# sol : herbe + podzol/coarse_dirt par plaques (sombre)
F(B,CX-R,Y,CZ-R,CX+R,Y,CZ+R,"grass_block")
for x in range(CX-R,CX+R+1):
    for z in range(CZ-R,CZ+R+1):
        if (x*7+z*3)%5==0: S(B,x,Y,z,"podzol")
        elif (x*3+z*7)%6==0: S(B,x,Y,z,"coarse_dirt")
# allee centrale gravier (porte sud -> memorial)
F(B,CX-1,Y,CZ,CX+1,Y,CZ+R,"gravel")
F(B,CX-1,Y,CZ-R,CX+1,Y,CZ,"gravel")

# --- mur d'enceinte : socle pierre + grilles de fer + piliers + soul_lantern ---
for s in range(-R,R+1):
    for (x,z) in [(CX+s,CZ-R),(CX+s,CZ+R),(CX-R,CZ+s),(CX+R,CZ+s)]:
        S(B,x,Y,z,"stone_bricks"); S(B,x,Y+1,z,"iron_bars")
for s in range(-R,R+1,6):
    for (x,z) in [(CX+s,CZ-R),(CX+s,CZ+R),(CX-R,CZ+s),(CX+R,CZ+s)]:
        F(B,x,Y+1,z,x,Y+2,z,"mossy_stone_bricks"); S(B,x,Y+3,z,"soul_lantern")
# coins : piliers blackstone
for (x,z) in [(CX-R,CZ-R),(CX+R,CZ-R),(CX-R,CZ+R),(CX+R,CZ+R)]:
    F(B,x,Y+1,z,x,Y+3,z,"polished_blackstone"); S(B,x,Y+4,z,"soul_lantern")
# portail sud (ouverture + arche)
F(B,CX-1,Y+1,CZ+R,CX+1,Y+3,CZ+R,"air")
for dx in (-2,2): F(B,CX+dx,Y+1,CZ+R,CX+dx,Y+4,CZ+R,"polished_blackstone")
F(B,CX-2,Y+4,CZ+R,CX+2,Y+4,CZ+R,"polished_blackstone")
S(B,CX-2,Y+5,CZ+R,"soul_lantern"); S(B,CX+2,Y+5,CZ+R,"soul_lantern")
S(B,CX,Y+3,CZ+R+1,"oak_wall_sign[facing=south]"+sign_text(["LE CHAMP","DU REPOS","- - -","pionniers de Genesis"]))

# --- OBELISQUE MEMORIAL (centre) ---
ox,oz=CX,CZ-6
F(B,ox-3,Y,oz-3,ox+3,Y,oz+3,"stone_bricks")          # parvis
F(B,ox-2,Y+1,oz-2,ox+2,Y+1,oz+2,"mossy_stone_bricks","outline")
F(B,ox-2,Y+1,oz-2,ox+2,Y+2,oz+2,"chiseled_stone_bricks","hollow") if False else None
# socle etage
F(B,ox-2,Y+1,oz-2,ox+2,Y+1,oz+2,"stone_brick_slab[type=double]")
F(B,ox-1,Y+2,oz-1,ox+1,Y+2,oz+1,"chiseled_stone_bricks")
# fut de l'obelisque (3x3 -> coiffe)
F(B,ox-1,Y+3,oz-1,ox+1,Y+11,oz+1,"polished_blackstone")
F(B,ox-1,Y+3,oz-1,ox+1,Y+11,oz+1,"polished_blackstone_bricks","hollow")
F(B,ox,Y+3,oz,ox,Y+12,oz,"polished_blackstone")
S(B,ox,Y+12,oz,"chiseled_polished_blackstone")
S(B,ox,Y+13,oz,"soul_lantern")
# inscriptions + lanternes au pied
S(B,ox,Y+2,oz+3,"oak_wall_sign[facing=south]"+sign_text(["Aux pionniers","que la","Dechirure","a repris"]))
for (dx,dz) in [(-3,-3),(3,-3),(-3,3),(3,3)]: S(B,ox+dx,Y+1,oz+dz,"soul_lantern")

# --- RANGEES DE TOMBES ---
EPI=[["Un convoi","parti","jamais","revenu"],["Repris par","la","Dechirure",""],
     ["Pionnier","de la","premiere","heure"],["Que les","fenetres","te","portent"],
     ["Au quai","pour","toujours",""],["Sa balise","s'est","eteinte",""],
     ["Parti vers","Nova","jamais","arrive"],["Repose","sous le","Cube",""]]
def grave(L,gx,gz,facing,epi):
    S(L,gx,Y,gz,"podzol")
    S(L,gx,Y+1,gz,"cobblestone_wall")                      # pierre tombale
    S(L,gx,Y+2,gz,"stone_brick_stairs[facing="+facing+",half=top]")
    S(L,gx,Y+1,gz-1 if facing=="south" else gz+1,"oak_sign"+sign_text(epi))
    if (gx+gz)%3==0: S(L,gx+1,Y+1,gz,"dead_bush")
    if (gx+gz)%4==0: S(L,gx-1,Y+1,gz,"soul_lantern")
k=0
for row_z in (CZ-2,CZ+3,CZ+8):
    for gx in range(CX-R+4, CX-2, 3):
        grave(B,gx,row_z,"north",EPI[k%len(EPI)]); k+=1
    for gx in range(CX+3, CX+R-3, 3):
        grave(B,gx,row_z,"north",EPI[k%len(EPI)]); k+=1

# --- arbres sombres + brume (cobweb) + ambiance ---
for (tx,tz) in [(CX-R+5,CZ-R+5),(CX+R-5,CZ-R+5),(CX-R+5,CZ+R-6),(CX+R-6,CZ+R-6)]:
    F(B,tx,Y+1,tz,tx,Y+5,tz,"dark_oak_log[axis=y]")
    F(B,tx-2,Y+5,tz-2,tx+2,Y+6,tz+2,"dark_oak_leaves[persistent=true]")
    S(B,tx,Y+7,tz,"dark_oak_leaves[persistent=true]")
    S(B,tx-2,Y+6,tz,"cobweb"); S(B,tx,Y+6,tz+2,"cobweb")
# quelques cobwebs bas + dead bush epars
for (dx,dz) in [(-10,-8),(8,-10),(-12,6),(10,8),(-6,10),(6,-6)]:
    S(B,CX+dx,Y+1,CZ+dz,"dead_bush")
# allee : lanternes sur poteaux
for s in range(-R+4, R-3, 6):
    S(B,CX+2,Y+1,CZ+s,"cobblestone_wall"); S(B,CX+2,Y+2,CZ+s,"soul_lantern")
    S(B,CX-2,Y+1,CZ+s,"cobblestone_wall"); S(B,CX-2,Y+2,CZ+s,"soul_lantern")
# plaque de respawn (devant le memorial, face nord)
S(B,CX,Y,CZ-2,"chiseled_stone_bricks")
B.append("forceload remove all")

# --- lore Nova (arpenteurs au lieu de pionniers) ---
if _NOVA:
    import re
    SW={"Parti vers Nova":"Parti vers Genesis","pionniers":"arpenteurs","Pionnier":"Arpenteur","Genesis":"Nova"}
    rx=re.compile("|".join(re.escape(k) for k in sorted(SW,key=len,reverse=True)))
    B[:]=[rx.sub(lambda m:SW[m.group(0)],c) for c in B]

# ECRITURE
OUT="/tmp/novacemdp" if _NOVA else "/tmp/cemeterydp"
base=f"{OUT}/data/epicube/function"; os.makedirs(base,exist_ok=True)
open(f"{OUT}/pack.mcmeta","w").write('{"pack":{"description":"Cimetiere","pack_format":101,"min_format":[101,0],"max_format":[101,0]}}\n')
open(f"{base}/cem_clear.mcfunction","w").write("\n".join(CLR)+"\n")
open(f"{base}/cem_build.mcfunction","w").write("\n".join(B)+"\n")
print(f"cimetiere -> {OUT} | clear:",len(CLR)," build:",len(B))
