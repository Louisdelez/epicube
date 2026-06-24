import sys; sys.path.insert(0,"/tmp")
from schem2func import convert
CX,CZ=32,-64
L=[]
def F(x1,y1,z1,x2,y2,z2,b): L.append(f"fill {x1} {y1} {z1} {x2} {y2} {z2} {b}")
# --- south park: flat raised garden pad at Y79, connected to the south grand stairs ---
PY=79
F(4,62,16,60,PY-1,60,"stone")          # body
F(4,PY,16,60,PY,60,"grass_block")       # grass surface
F(2,PY,16,4,PY,60,"polished_deepslate") # west rim
F(60,PY,16,62,PY,60,"polished_deepslate")
F(4,PY,60,60,PY,62,"polished_deepslate")
# winding path (gray concrete) instead of straight grid
for i,(x,z) in enumerate([(32,18),(30,24),(34,30),(30,38),(34,46),(32,54)]):
    F(x-1,PY,z-1,x+1,PY,z+1,"gray_concrete")
# lamps + flowers
for (x,z) in [(10,22),(54,22),(10,54),(54,54),(20,40),(46,40)]:
    F(x,PY+1,z,x,PY+4,z,"polished_blackstone_wall"); L.append(f"setblock {x} {PY+5} {z} sea_lantern")
for (x,z,fl) in [(14,30,"cornflower"),(50,34,"blue_orchid"),(24,50,"azure_bluet"),(44,48,"oxeye_daisy"),(18,46,"lily_of_the_valley")]:
    L.append(f"setblock {x} {PY+1} {z} {fl}")
# --- imported real elements (schem -> blocks) ---
def place(schem, cx, cz, ybase):
    import nbtlib
    f=nbtlib.load(f'/tmp/schems/{schem}.schem')['Schematic']
    W,Lg=int(f['Width']),int(f['Length'])
    ox,oz=cx-W//2, cz-Lg//2
    cmds,dim=convert(f'/tmp/schems/{schem}.schem', ox, ybase, oz)
    L.extend(cmds); return dim
place("cherry-tree", 32, 38, PY+1)      # centerpiece
place("oak-tree",    12, 24, PY+1)
place("oak-tree",    52, 50, PY+1)
place("black-truck", 18, 54, PY+1)
place("orange-truck",46, 20, PY+1)
open("/tmp/citydp/data/epicube/function/southpark.mcfunction","w").write("\n".join(L)+"\n")
print("southpark:",len(L),"commandes")
