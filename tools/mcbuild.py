#!/usr/bin/env python3
"""
mcbuild — l'imprimante 3D de Minecraft (réutilisable, headless).

Pipeline : (BGN texte | API Python primitives) -> Model voxel -> optimiseur /fill
           -> commandes -> datapack .mcfunction -> déploiement + impression sur le serveur.

Usage CLI :
  mcbuild.py compile build.bgn [--origin X Y Z] [--out out.mcfunction]
  mcbuild.py print   build.bgn --name demo [--origin X Y Z]   # compile+déploie+exécute sur .230
  mcbuild.py stats   build.bgn

API Python :
  from mcbuild import Model
  m = Model()
  m.box(0,0,0, 8,0,8, "minecraft:stone")
  m.sphere(4,6,4, 3, "minecraft:sea_lantern", hollow=True)
  m.print_to_server("demo", origin=(100,100,100))
"""
import sys, os, re, math, subprocess, argparse

# ---- config serveur (overridable par args/env) ----
SSH        = os.environ.get("MCBUILD_SSH", "louis@192.168.0.230")
SRV_ROOT   = "/home/minecraft/minecraft-server"
DATAPACK   = "epicube_city"          # datapack existant déjà chargé
NAMESPACE  = "epicube"
SCREEN     = "minecraft"
MAX_FILL   = 32768                    # limite vanilla /fill (32x32x32)
SEG        = 32                       # 32^3 = 32768

# ================= PALETTE-THÈMES (clés abstraites -> blocs) =================
THEMES = {
    "tech":     {"wall": "minecraft:light_gray_concrete", "accent": "minecraft:waxed_exposed_cut_copper",
                 "roof": "minecraft:polished_deepslate", "glass": "minecraft:tinted_glass",
                 "floor": "minecraft:smooth_quartz", "light": "minecraft:sea_lantern",
                 "trim": "minecraft:deepslate_tiles", "detail": "minecraft:blue_stained_glass"},
    "rustic":   {"wall": "minecraft:cobblestone", "accent": "minecraft:oak_log[axis=y]",
                 "roof": "minecraft:dark_oak_stairs", "glass": "minecraft:glass_pane",
                 "floor": "minecraft:spruce_planks", "light": "minecraft:lantern",
                 "trim": "minecraft:stripped_oak_log[axis=y]", "detail": "minecraft:oak_trapdoor"},
    "medieval": {"wall": "minecraft:stone_bricks", "accent": "minecraft:dark_oak_log[axis=y]",
                 "roof": "minecraft:spruce_stairs", "glass": "minecraft:glass_pane",
                 "floor": "minecraft:oak_planks", "light": "minecraft:lantern",
                 "trim": "minecraft:cobblestone", "detail": "minecraft:cracked_stone_bricks"},
    "gothic":   {"wall": "minecraft:deepslate_bricks", "accent": "minecraft:blackstone",
                 "roof": "minecraft:deepslate_tiles", "glass": "minecraft:gray_stained_glass_pane",
                 "floor": "minecraft:polished_andesite", "light": "minecraft:soul_lantern",
                 "trim": "minecraft:cobbled_deepslate", "detail": "minecraft:chiseled_deepslate"},
    "desert":   {"wall": "minecraft:smooth_sandstone", "accent": "minecraft:dark_oak_log[axis=y]",
                 "roof": "minecraft:orange_terracotta", "glass": "minecraft:glass_pane",
                 "floor": "minecraft:cut_sandstone", "light": "minecraft:lantern",
                 "trim": "minecraft:chiseled_sandstone", "detail": "minecraft:terracotta"},
    "japanese": {"wall": "minecraft:white_concrete", "accent": "minecraft:dark_oak_log[axis=y]",
                 "roof": "minecraft:deepslate_tiles", "glass": "minecraft:glass_pane",
                 "floor": "minecraft:stripped_spruce_log[axis=y]", "light": "minecraft:lantern",
                 "trim": "minecraft:dark_oak_planks", "detail": "minecraft:dark_prismarine"},
}

# ---- remap des blockstates directionnels (pour rotate/mirror) ----
_FACING = ["north", "east", "south", "west"]   # ordre horaire (CW)
def _edit_props(block, fn):
    m = re.match(r'^([^\[]+)(?:\[(.*)\])?$', block)
    name = m.group(1); props = {}
    if m.group(2):
        for kv in m.group(2).split(','):
            if "=" in kv: k, v = kv.split("=", 1); props[k.strip()] = v.strip()
    fn(props)
    return name + ("[" + ",".join(f"{k}={v}" for k, v in props.items()) + "]" if props else "")
def _rot_state(block, deg):
    n = (deg // 90) % 4
    def fn(p):
        if p.get("facing") in _FACING: p["facing"] = _FACING[(_FACING.index(p["facing"]) + n) % 4]
        if p.get("axis") in ("x", "z") and n % 2: p["axis"] = "z" if p["axis"] == "x" else "x"
        if "rotation" in p:
            try: p["rotation"] = str((int(p["rotation"]) + n * 4) % 16)
            except ValueError: pass
    return _edit_props(block, fn)
def _mirror_state(block, axis):
    def fn(p):
        f = p.get("facing")
        if axis == "x" and f in ("east", "west"): p["facing"] = "west" if f == "east" else "east"
        if axis == "z" and f in ("north", "south"): p["facing"] = "south" if f == "north" else "north"
    return _edit_props(block, fn)

# ================= MODEL (modèle voxel épars) =================
class Model:
    def __init__(self):
        self.cells = {}               # (x,y,z) -> blockstate string
    # --- primitives ---
    def set(self, x, y, z, block):
        if block is None: self.cells.pop((x, y, z), None)
        else: self.cells[(x, y, z)] = block
    def box(self, x1, y1, z1, x2, y2, z2, block):
        for x in range(min(x1, x2), max(x1, x2) + 1):
            for y in range(min(y1, y2), max(y1, y2) + 1):
                for z in range(min(z1, z2), max(z1, z2) + 1):
                    self.cells[(x, y, z)] = block
        return self
    def hollow_box(self, x1, y1, z1, x2, y2, z2, block):
        xs, ys, zs = sorted((x1, x2)), sorted((y1, y2)), sorted((z1, z2))
        for x in range(xs[0], xs[1] + 1):
            for y in range(ys[0], ys[1] + 1):
                for z in range(zs[0], zs[1] + 1):
                    if x in xs or y in ys or z in zs:
                        self.cells[(x, y, z)] = block
        return self
    def line(self, x1, y1, z1, x2, y2, z2, block):
        n = max(abs(x2 - x1), abs(y2 - y1), abs(z2 - z1)) or 1
        for i in range(n + 1):
            t = i / n
            self.cells[(round(x1 + (x2 - x1) * t), round(y1 + (y2 - y1) * t),
                        round(z1 + (z2 - z1) * t))] = block
        return self
    def sphere(self, cx, cy, cz, r, block, hollow=False):
        for x in range(-r, r + 1):
            for y in range(-r, r + 1):
                for z in range(-r, r + 1):
                    d = math.sqrt(x * x + y * y + z * z)
                    if d <= r + 0.5 and (not hollow or d >= r - 0.5):
                        self.cells[(cx + x, cy + y, cz + z)] = block
        return self
    def cylinder(self, cx, cy, cz, r, h, block, hollow=False):
        for y in range(h):
            for x in range(-r, r + 1):
                for z in range(-r, r + 1):
                    d = math.sqrt(x * x + z * z)
                    if d <= r + 0.5 and (not hollow or d >= r - 0.5):
                        self.cells[(cx + x, cy + y, cz + z)] = block
        return self
    # --- transforms ---
    def _rebuild(self, fpos, fblock=lambda b: b):
        self.cells = {fpos(x, y, z): fblock(b) for (x, y, z), b in self.cells.items()}; return self
    def translate(self, dx, dy, dz):
        return self._rebuild(lambda x, y, z: (x + dx, y + dy, z + dz))
    def rotate(self, deg):                       # autour de Y, horaire (remap facing/axis)
        deg %= 360
        if deg == 0: return self
        pm = {90: lambda x, y, z: (-z, y, x), 180: lambda x, y, z: (-x, y, -z),
              270: lambda x, y, z: (z, y, -x)}[deg]
        return self._rebuild(pm, lambda b: _rot_state(b, deg))
    def mirror(self, axis):                      # 'x' ou 'z'
        if axis == "x": return self._rebuild(lambda x, y, z: (-x, y, z), lambda b: _mirror_state(b, "x"))
        if axis == "z": return self._rebuild(lambda x, y, z: (x, y, -z), lambda b: _mirror_state(b, "z"))
        raise SystemExit("mirror: axe 'x' ou 'z'")
    def scale(self, s):
        new = {}
        for (x, y, z), b in self.cells.items():
            for dx in range(s):
                for dy in range(s):
                    for dz in range(s): new[(x * s + dx, y * s + dy, z * s + dz)] = b
        self.cells = new; return self
    def array(self, n, step):
        dx, dy, dz = step; base = list(self.cells.items())
        for i in range(1, n):
            for (x, y, z), b in base: self.cells[(x + dx * i, y + dy * i, z + dz * i)] = b
        return self
    def paste(self, other, at=(0, 0, 0)):
        ox, oy, oz = at
        for (x, y, z), b in other.cells.items(): self.cells[(x + ox, y + oy, z + oz)] = b
        return self
    # --- palette-thème ---
    def apply_theme(self, theme):
        t = THEMES.get(theme) if isinstance(theme, str) else theme
        if not isinstance(t, dict):
            raise SystemExit(f"Thème inconnu: {theme}. Dispo: {', '.join(THEMES)}")
        miss = set()
        for k, b in list(self.cells.items()):
            if b.startswith("@"):
                key = b[1:]
                if key in t: self.cells[k] = t[key]
                else: miss.add(key)
        if miss: raise SystemExit(f"Clés absentes du thème '{theme}': {', '.join(sorted(miss))} "
                                  f"(dispo: {', '.join(t)})")
        return self
    def has_abstract(self):
        return any(b.startswith("@") for b in self.cells.values())
    # --- compile ---
    def bounds(self):
        if not self.cells: return None
        xs = [p[0] for p in self.cells]; ys = [p[1] for p in self.cells]; zs = [p[2] for p in self.cells]
        return (min(xs), min(ys), min(zs), max(xs), max(ys), max(zs))
    def optimize(self):
        """Fusion gloutonne en boîtes axis-aligned de même bloc."""
        rem = dict(self.cells); boxes = []
        while rem:
            x, y, z = min(rem); b = rem[(x, y, z)]
            x2 = x
            while (x2 + 1, y, z) in rem and rem[(x2 + 1, y, z)] == b: x2 += 1
            z2 = z
            while all(rem.get((xx, y, z2 + 1)) == b for xx in range(x, x2 + 1)): z2 += 1
            y2 = y
            while all(rem.get((xx, y2 + 1, zz)) == b
                      for xx in range(x, x2 + 1) for zz in range(z, z2 + 1)): y2 += 1
            for xx in range(x, x2 + 1):
                for yy in range(y, y2 + 1):
                    for zz in range(z, z2 + 1): del rem[(xx, yy, zz)]
            boxes.append((x, y, z, x2, y2, z2, b))
        return boxes
    def commands(self, origin=(0, 0, 0)):
        ox, oy, oz = origin
        def segs(a, b):
            s = a
            while s <= b:
                e = min(s + SEG - 1, b); yield (s, e); s = e + 1
        out = []
        for (x1, y1, z1, x2, y2, z2, b) in self.optimize():
            for sx1, sx2 in segs(x1, x2):
                for sy1, sy2 in segs(y1, y2):
                    for sz1, sz2 in segs(z1, z2):
                        if sx1 == sx2 and sy1 == sy2 and sz1 == sz2:
                            out.append(f"setblock {ox+sx1} {oy+sy1} {oz+sz1} {b}")
                        else:
                            out.append(f"fill {ox+sx1} {oy+sy1} {oz+sz1} {ox+sx2} {oy+sy2} {oz+sz2} {b}")
        return out
    # --- output / deploy ---
    def write_function(self, path, origin=(0, 0, 0)):
        open(path, "w").write("\n".join(self.commands(origin)) + "\n")
    def print_to_server(self, name, origin=(0, 0, 0), forceload=True, run=True):
        cmds = self.commands(origin)
        fn = f"/tmp/mcb_{name}.mcfunction"; open(fn, "w").write("\n".join(cmds) + "\n")
        dst = f"{SRV_ROOT}/world/datapacks/{DATAPACK}/data/{NAMESPACE}/function/mcb_{name}.mcfunction"
        subprocess.run(["scp", "-q", fn, f"{SSH}:/tmp/"], check=True)
        subprocess.run(["ssh", SSH, f"sudo -n cp /tmp/mcb_{name}.mcfunction {dst} && "
                                    f"sudo -n chown minecraft:minecraft {dst}"], check=True)
        bb = self.bounds()
        def inject(c):
            subprocess.run(["ssh", SSH, f"sudo -n -u minecraft screen -S {SCREEN} -p 0 -X stuff "
                                        f"\"$(printf '{c}\\r')\""], check=True)
        inject("reload")
        if forceload and bb:
            x1 = origin[0] + bb[0] - 2; z1 = origin[2] + bb[2] - 2
            x2 = origin[0] + bb[3] + 2; z2 = origin[2] + bb[5] + 2
            inject(f"forceload add {x1} {z1} {x2} {z2}")
        if run: inject(f"function {NAMESPACE}:mcb_{name}")
        return len(cmds)

# ================= PARSER BGN =================
def parse_bgn(text):
    """BGN -> (Model, header). Couches X-Z empilées sur +Y (bas->haut)."""
    legend = {}; header = {}; layers = []   # layers[k] = list of rows (strings)
    lines = text.split("\n"); i = 0; mode = None
    cur_grid = None; cur_range = None
    def flush():
        nonlocal cur_grid, cur_range
        if cur_grid is not None:
            a, b = cur_range
            for k in range(a, b + 1):
                while len(layers) <= k: layers.append(None)
                layers[k] = cur_grid
        cur_grid = None; cur_range = None
    while i < len(lines):
        raw = lines[i]; line = raw.strip(); i += 1
        if mode == "grid":
            if line == "" or re.match(r"^(layer|legend|[a-zA-Z_]+\s*:)", line):
                flush(); mode = None
            else:
                cur_grid.append(raw.strip("\n").lstrip()); continue
        # légende AVANT le skip-commentaire ('#' peut être un char de bloc)
        if mode == "legend":
            mm = re.match(r'^("?)(.+?)\1\s*=\s*(.+)$', line)
            if mm:
                ch = mm.group(2); val = mm.group(3).strip()
                legend[ch] = None if val in ("<void>", "void") else val
                continue
            else: mode = None
        if line == "" or line.startswith("#"): continue
        m = re.match(r"^layer\s+(\d+)(?:\.\.(\d+))?\s*:", line)
        if m:
            flush(); a = int(m.group(1)); b = int(m.group(2) or a)
            cur_grid = []; cur_range = (a, b); mode = "grid"; continue
        if line.rstrip(":") == "legend" or line == "legend:":
            mode = "legend"; continue
        if ":" in line:
            k, v = line.split(":", 1); header[k.strip()] = v.strip()
    flush()
    legend.setdefault(".", None); legend.setdefault(" ", None)
    model = Model()
    for k, rows in enumerate(layers):
        if not rows: continue
        for r, row in enumerate(rows):
            for c, ch in enumerate(row):
                blk = legend.get(ch, "MISSING")
                if blk == "MISSING": raise SystemExit(f"Char inconnu '{ch}' couche {k} ligne {r+1}")
                if blk is not None: model.set(c, k, r, blk)
    return model, header

def material_list(model):
    from collections import Counter
    return Counter(model.cells.values())

# ================= CLI =================
def apply_header(model, header, theme_override=None):
    """thème + transforms (depuis header BGN ou override), puis normalise le coin min à (0,0,0)."""
    if "scale" in header: model.scale(int(header["scale"]))
    theme = theme_override or header.get("theme")
    if theme: model.apply_theme(theme)
    elif model.has_abstract():
        raise SystemExit(f"Build abstrait (@clés) : préciser --theme ou 'theme:'. Thèmes: {', '.join(THEMES)}")
    if "rotate" in header: model.rotate(int(header["rotate"]))
    if "mirror" in header: model.mirror(header["mirror"].strip())
    if "array" in header:
        v = [int(x) for x in header["array"].split()]; model.array(v[0], tuple(v[1:4]))
    bb = model.bounds()
    if bb: model.translate(-bb[0], -bb[1], -bb[2])   # coin min -> (0,0,0)
    return model

def main():
    ap = argparse.ArgumentParser(prog="mcbuild", description="Imprimante 3D Minecraft (BGN -> datapack).")
    sub = ap.add_subparsers(dest="cmd", required=True)
    sub.add_parser("themes")
    for name in ("compile", "print", "stats"):
        p = sub.add_parser(name)
        p.add_argument("file")
        p.add_argument("--origin", nargs=3, type=int, default=[0, 0, 0])
        p.add_argument("--theme", default=None)
        p.add_argument("--rotate", type=int, default=None)
        p.add_argument("--mirror", default=None)
        if name == "compile": p.add_argument("--out", default=None)
        if name == "print":   p.add_argument("--name", required=True)
    a = ap.parse_args()
    if a.cmd == "themes":
        for n, t in THEMES.items(): print(f"{n:9s}: {', '.join(t)}")
        return
    model, header = parse_bgn(open(a.file).read())
    if a.rotate is not None: header["rotate"] = str(a.rotate)
    if a.mirror is not None: header["mirror"] = a.mirror
    apply_header(model, header, a.theme)
    org = header.get("origin")
    origin = tuple(int(v) for v in org.split()) if org else tuple(a.origin)
    if a.cmd == "stats":
        bb = model.bounds(); cmds = model.commands(origin)
        print(f"cellules: {len(model.cells)} | boîte: {bb} | commandes: {len(cmds)}")
        for blk, n in material_list(model).most_common(): print(f"  {n:5d}  {blk}")
    elif a.cmd == "compile":
        out = a.out or (os.path.splitext(a.file)[0] + ".mcfunction")
        model.write_function(out, origin); print(f"{out}: {len(model.commands(origin))} commandes")
    elif a.cmd == "print":
        n = model.print_to_server(a.name, origin); print(f"imprimé '{a.name}': {n} commandes à {origin}")

if __name__ == "__main__":
    main()
