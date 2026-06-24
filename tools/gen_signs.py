#!/usr/bin/env python3
# Single BIG 3D pixel letter per gate: protruding dark frame + recessed multi-block glowing face.
CX,CZ=32,-64
SCALE=4; OY=132
L=[]
def S(x,y,z,b): L.append(f"setblock {x} {y} {z} {b}")
def F(x1,y1,z1,x2,y2,z2,b): L.append(f"fill {x1} {y1} {z1} {x2} {y2} {z2} {b}")
def H(x,y,z): return (x*73856093 ^ y*19349663 ^ z*83492791) & 0x7fffffff
FONT={
'N':["10001","11001","10101","10011","10001"],
'O':["01110","10001","10001","10001","01110"],
'S':["01111","10000","01110","00001","11110"],
'E':["11111","10000","11110","10000","11111"],
}
# nuanced palettes (hash-weighted)
GLOWB=["sea_lantern","sea_lantern","sea_lantern","sea_lantern","light_blue_stained_glass",
       "light_blue_stained_glass","white_concrete","light_blue_concrete"]
FRAMEB=["polished_deepslate","deepslate_tiles","chiseled_deepslate","polished_deepslate",
        "cobbled_deepslate","waxed_exposed_copper","deepslate_tiles"]
def pick(lst,x,y,z): return lst[H(x,y,z)%len(lst)]
def glyph_blocks(ch):
    g=FONT[ch]; pts=set()
    for r in range(5):
        for c in range(5):
            if g[r][c]=='1':
                for du in range(SCALE):
                    for dv in range(SCALE): pts.add((c*SCALE+du,r*SCALE+dv))
    return pts
def is_rim(pts,u,v): return any((u+a,v+b) not in pts for a,b in [(1,0),(-1,0),(0,1),(0,-1)])
def world(ca,cv,h,y): return (h,y,cv) if ca=='z' else (cv,y,h)
def place(ch,ca,const,face,hc,hd):
    pts=glyph_blocks(ch); Wu=5*SCALE; h0=hc-hd*(Wu//2)
    for (u,v) in pts:
        h=h0+hd*u; y=OY-v
        if is_rim(pts,u,v):
            for o in (-1,0,1,2):                       # protrude 1 + 3 deep -> relief frame
                x,Y,z=world(ca,const-face*o,h,y); S(x,Y,z,pick(FRAMEB,x,Y,z))
        else:
            x,Y,z=world(ca,const,h,y);        S(x,Y,z,pick(GLOWB,x,Y,z))   # glowing mixed face
            x,Y,z=world(ca,const-face,h,y);   S(x,Y,z,"sea_lantern")        # light behind (glass glows)
            x,Y,z=world(ca,const-face*2,h,y); S(x,Y,z,"polished_deepslate") # back

# clear previous letters
F(-10,110,-124,75,135,-115,"air")    # north
F(0,110,-12,65,135,-3,"air")          # south
F(83,110,-100,93,135,-28,"air")       # east
F(-28,110,-115,-19,135,-13,"air")     # west
# one letter per gate, facing the city
place('N','z',CZ-56,+1,CX,+1)   # north gate
place('S','z',CZ+56,-1,CX,-1)   # south gate
place('E','x',CX+56,-1,CZ,+1)   # east gate
place('O','x',CX-56,+1,CZ,-1)   # west gate (Ouest)
open("/tmp/citydp/data/epicube/function/signs.mcfunction","w").write("\n".join(L)+"\n")
print("signs:",len(L),"commandes (4 lettres 3D scale",SCALE,")")
