# 05 — Vignettes d'entités (machines, usines, fabrique, entrepôts, logements, confort, véhicules, R&D, pioches)

> Chaque entité du jeu a sa **vignette-diorama** : un petit objet/bâtiment voxel en **vue isométrique 3/4 top-down**, fond **transparent**, format **1024x1024**. On la pense comme une **carte à collectionner** : au sein d'une série, le **tier supérieur est la version plus grosse / plus riche / plus détaillée du même concept** — la progression doit se lire d'un coup d'œil quand on aligne les vignettes d'une série.

## Conventions de cette catégorie

- **Format** : `1024x1024`, sujet **centré**, **marge généreuse** (l'objet n'atteint pas les bords) pour le détourage.
- **Fond** : générer sur **fond uni neutre** (gris moyen ou indigo plat) → **détourage en transparence** en post. L'ombre portée douce reste sous l'objet.
- **Vue** : **TOUTE** une série partage le **même angle isométrique 3/4 top-down**, la **même hauteur de caméra**, la **même lumière** (chaude haut-gauche, ombres bas-droite), la **même palette** et le **même socle/pastille**. Un objet de travers casse la série.
- **Socle de série** : chaque item d'une série repose sur une **petite pastille/dalle voxel ronde-carrée** identique (matériau & teinte constants par série) — c'est le liant visuel qui dit « même collection ».
- **Micro-récit** : **un seul** détail vivant par item (fumée, étincelle, lanterne, drapeau, voyant) — pas zéro, pas dix.
- **Progression par tier** : même silhouette de base, on **ajoute matière / taille / lumière / complexité** au fur et à mesure. Garder le **budget de détail homogène** à l'intérieur d'un tier donné entre les différentes séries.

> Méthode de série : générer d'abord le **tier le plus haut** comme image-ancre, puis réutiliser en entrée (`same style, same socle, same light — simpler/smaller version`) pour descendre les tiers et garantir la cohérence.

---

## 1. PIOCHES — `art/entities/pickaxe-<x>.png`

Objet **seul** (pas de bâtiment), posé en lévitation douce au-dessus d'une petite pastille de pierre, **vue iso 3/4**. Seuls le **matériau du manche et de la tête** changent selon le tier. La **netherite** est la plus sombre/prestige (reflets violacés sobres, pas de néon).

**TEMPLATE de série (remplir `<VARIANTE>`)**
```
STYLE ANCHOR — Epicube Gestion "cozy voxel workshop":
cozy voxel game art, blocky cubic shapes, soft low-poly 3D render with gentle bevels and soft ambient occlusion, hand-crafted indie tycoon aesthetic. Warm cozy-industrial palette: deep indigo base (#0a0d3a, #1e2353), miner's-lantern amber-gold key light (#f0c040), with timber brown (#6b4a2b), copper (#c8772e), iron grey (#5a5f66), cool indigo stone (#3a4060); blurple (#5865f2) rim/bounce light. Single warm directional light from the upper-left, soft shadows falling lower-right, gentle ambient occlusion. Rounded soft geometry, chunky readable shapes, matte materials. NOT photorealistic, NO thick black outlines, NO neon, NO bright saturated red unless a crisis is requested, NO text, NOT Minecraft (say "voxel/blocky/cubic").

Subject: a single blocky voxel pickaxe — <VARIANTE>.
Asset type: collectible entity vignette, single object centered, hovering just above a small round-cornered indigo-stone base pad.
View: isometric 3/4 top-down view, same camera height across the whole pickaxe series.
Key details: chunky cubic pickaxe head and squared handle, gentle bevels, one small living detail (a soft glint on the metal); the base pad is the same indigo stone for the whole series.
Palette: per-tier material described in the variant, indigo-stone base pad, amber key glint, blurple rim light.
Lighting: single warm light from upper-left, soft shadows lower-right onto the pad, gentle ambient occlusion.
Background: flat neutral fill for clean cut-out (object centered, generous margins).
Format: 1024x1024, transparent-ready, subject centered with wide margins.
Constraints: NO text, NO thick outlines, NO neon, NOT Minecraft.
```

| `<VARIANTE>` | Fichier |
|---|---|
| a basic WOOD pickaxe: timber-brown (#6b4a2b) wooden handle and a rough wooden head, humble starter tool, smallest of the set | `art/entities/pickaxe-wood.png` |
| a STONE pickaxe: timber handle with a grey cool-indigo stone (#3a4060) blocky head, slightly sturdier | `art/entities/pickaxe-stone.png` |
| an IRON pickaxe: timber handle with a polished iron-grey (#5a5f66) metal head, clean metallic glint | `art/entities/pickaxe-iron.png` |
| a GOLD pickaxe: warm amber-gold (#f0c040) head with copper (#c8772e) trim on a timber handle, luxurious soft sheen | `art/entities/pickaxe-gold.png` |
| a DIAMOND pickaxe: pale cyan-tinted crystalline blocky head with soft inner glow, iron handle binding, premium feel | `art/entities/pickaxe-diamond.png` |
| a NETHERITE pickaxe: dark charcoal-indigo head with subtle violet-purple sheen and faint amber ember edges, heaviest and most prestigious, darker than all others | `art/entities/pickaxe-netherite.png` |

**Post-traitement** · détourer en transparence (conserver l'ombre sur la pastille) · vérifier l'alignement de taille croissante quand on aligne les 6 · PNG → WebP.

---

## 2. MACHINES auto-minage — `art/entities/machine-<x>.png`

Du petit outil manuel au **gros engin laser futuriste-voxel**. Même socle de série (dalle de roche indigo avec rail), même iso. La taille et la sophistication croissent par tier.

**TEMPLATE de série (remplir `<VARIANTE>`)**
```
STYLE ANCHOR — Epicube Gestion "cozy voxel workshop":
cozy voxel game art, blocky cubic shapes, soft low-poly 3D render with gentle bevels and soft ambient occlusion, hand-crafted indie tycoon aesthetic. Warm cozy-industrial palette: deep indigo base (#0a0d3a, #1e2353), miner's-lantern amber-gold key light (#f0c040), with timber brown (#6b4a2b), copper (#c8772e), iron grey (#5a5f66), cool indigo stone (#3a4060); blurple (#5865f2) rim/bounce light. Single warm directional light from the upper-left, soft shadows falling lower-right, gentle ambient occlusion. Rounded soft geometry, chunky readable shapes, matte materials. NOT photorealistic, NO thick black outlines, NO neon, NO bright saturated red unless a crisis is requested, NO text, NOT Minecraft (say "voxel/blocky/cubic").

Subject: a voxel automatic-mining machine — <VARIANTE>.
Asset type: collectible entity vignette, single machine centered on a small round-cornered indigo-stone base pad with a short mining rail.
View: isometric 3/4 top-down view, same camera height across the whole machine series.
Key details: chunky cubic mechanical forms with copper gears and iron framing, one small living detail (amber spark or puff of steam where it meets rock); each higher tier is visibly bigger and more advanced than the previous.
Palette: iron grey machinery, copper (#c8772e) gears, indigo-stone base pad, amber spark glow, blurple rim light.
Lighting: single warm light from upper-left, soft shadows lower-right onto the pad, gentle ambient occlusion.
Background: flat neutral fill for clean cut-out (object centered, generous margins).
Format: 1024x1024, transparent-ready, subject centered with wide margins.
Constraints: NO text, NO thick outlines, NO neon, NO bright red, NOT Minecraft.
```

| `<VARIANTE>` | Fichier |
|---|---|
| a HAND DRILL: a small handheld manual drill with a timber grip and a copper bit, the humble smallest tier, a tiny amber spark at the tip | `art/entities/machine-hand.png` |
| an ELECTRIC DRILL: a compact powered drill on a small iron mount with a copper motor housing and a soft blurple power light, medium size | `art/entities/machine-electric.png` |
| an EXCAVATOR: a chunky cubic mechanical digging arm with a toothed bucket scooping stone, iron body, copper pistons, clearly bigger | `art/entities/machine-excavator.png` |
| a QUARRY: a large boxy quarry rig spanning the pad with a moving frame, multiple drills and a conveyor of stone, big industrial footprint | `art/entities/machine-quarry.png` |
| a LASER DRILL: a futuristic-voxel laser mining rig, sleek iron-and-copper hull with a focused amber-gold laser beam cutting into the rock, soft blurple energy coils, the largest and most advanced tier | `art/entities/machine-laser.png` |

**Post-traitement** · détourer (garder ombre + rail) · contrôler l'échelle croissante alignée · doser la lueur du laser (ambre, pas néon) · PNG → WebP.

---

## 3. USINES de raffinage — `art/entities/factory-<x>.png`

Cheminées + fumée + **coulée ambre** qui croissent par tier. Même socle (dalle industrielle iron/indigo). La fumée est **un petit panache discret** (micro-récit), pas un nuage.

**TEMPLATE de série (remplir `<VARIANTE>`)**
```
STYLE ANCHOR — Epicube Gestion "cozy voxel workshop":
cozy voxel game art, blocky cubic shapes, soft low-poly 3D render with gentle bevels and soft ambient occlusion, hand-crafted indie tycoon aesthetic. Warm cozy-industrial palette: deep indigo base (#0a0d3a, #1e2353), miner's-lantern amber-gold key light (#f0c040), with timber brown (#6b4a2b), copper (#c8772e), iron grey (#5a5f66), cool indigo stone (#3a4060); blurple (#5865f2) rim/bounce light. Single warm directional light from the upper-left, soft shadows falling lower-right, gentle ambient occlusion. Rounded soft geometry, chunky readable shapes, matte materials. NOT photorealistic, NO thick black outlines, NO neon, NO bright saturated red unless a crisis is requested, NO text, NOT Minecraft (say "voxel/blocky/cubic").

Subject: a voxel ore-refining facility — <VARIANTE>.
Asset type: collectible entity vignette, single building centered on a small round-cornered iron-and-indigo industrial base pad.
View: isometric 3/4 top-down view, same camera height across the whole factory series.
Key details: chunky cubic furnace structures with copper pipes and iron plating, a glowing amber stream of molten metal, gentle indigo-grey smoke puff from the chimney as the single living detail; each higher tier has taller/more chimneys, more smoke, and a bigger molten pour.
Palette: iron grey and copper structures, amber molten metal glow, indigo base pad, soft grey smoke, blurple rim light.
Lighting: single warm light from upper-left, soft shadows lower-right onto the pad, gentle ambient occlusion.
Background: flat neutral fill for clean cut-out (object centered, generous margins).
Format: 1024x1024, transparent-ready, subject centered with wide margins.
Constraints: NO text, NO thick outlines, NO neon, NO bright red flames, NOT Minecraft.
```

| `<VARIANTE>` | Fichier |
|---|---|
| a FURNACE: a small single cozy stone-and-iron smelting furnace with one short chimney and a tiny amber molten trickle, smallest tier | `art/entities/factory-furnace.png` |
| a BLAST FURNACE: a taller blast furnace with a bulbous iron body, two chimneys with bigger smoke puffs, copper bellows and a steady amber molten pour, medium tier | `art/entities/factory-blast.png` |
| an INDUSTRIAL PLANT: a large multi-stack industrial refinery building with several tall chimneys, copper pipework wrapping around, a wide glowing amber casting channel, the biggest and busiest tier | `art/entities/factory-industrial.png` |

**Post-traitement** · détourer (garder ombre + fumée + lueur) · vérifier croissance des cheminées/fumée par tier · PNG → WebP.

---

## 4. FABRIQUE / assembleurs — `art/entities/assembler-<x>.png`

Convoyeurs + **bras mécaniques** qui croissent par tier. Même socle (dalle atelier timber/iron).

**TEMPLATE de série (remplir `<VARIANTE>`)**
```
STYLE ANCHOR — Epicube Gestion "cozy voxel workshop":
cozy voxel game art, blocky cubic shapes, soft low-poly 3D render with gentle bevels and soft ambient occlusion, hand-crafted indie tycoon aesthetic. Warm cozy-industrial palette: deep indigo base (#0a0d3a, #1e2353), miner's-lantern amber-gold key light (#f0c040), with timber brown (#6b4a2b), copper (#c8772e), iron grey (#5a5f66), cool indigo stone (#3a4060); blurple (#5865f2) rim/bounce light. Single warm directional light from the upper-left, soft shadows falling lower-right, gentle ambient occlusion. Rounded soft geometry, chunky readable shapes, matte materials. NOT photorealistic, NO thick black outlines, NO neon, NO bright saturated red unless a crisis is requested, NO text, NOT Minecraft (say "voxel/blocky/cubic").

Subject: a voxel manufacturing / assembly station — <VARIANTE>.
Asset type: collectible entity vignette, single station centered on a small round-cornered timber-and-iron workshop base pad.
View: isometric 3/4 top-down view, same camera height across the whole assembler series.
Key details: chunky cubic assembly machinery with copper rollers and iron framing, a finished blocky part with an amber highlight as the single living detail; each higher tier adds conveyors and mechanical arms and grows in size.
Palette: timber-brown and iron grey, copper (#c8772e) mechanisms, indigo base pad, amber highlight on finished parts, blurple rim light.
Lighting: single warm light from upper-left, soft shadows lower-right onto the pad, gentle ambient occlusion.
Background: flat neutral fill for clean cut-out (object centered, generous margins).
Format: 1024x1024, transparent-ready, subject centered with wide margins.
Constraints: NO text, NO thick outlines, NO neon, NOT Minecraft.
```

| `<VARIANTE>` | Fichier |
|---|---|
| a WORKBENCH: a cozy timber crafting workbench with hand tools and a single finished cubic part on top, no automation, smallest tier | `art/entities/assembler-workbench.png` |
| a HYDRAULIC PRESS: a chunky iron hydraulic press with copper cylinders stamping a part, a short conveyor feeding it, medium tier | `art/entities/assembler-press.png` |
| an INDUSTRIAL CHAIN: a full automated assembly chain with long conveyor belts, two or three robotic arms placing parts, the biggest and most automated tier | `art/entities/assembler-chain.png` |

**Post-traitement** · détourer · vérifier progression manuel→automatisé · PNG → WebP.

---

## 5. ENTREPÔTS — `art/entities/warehouse-<x>.png`

**Capacité visiblement croissante** par tier. Même socle (dalle timber/sol). Empilements de caisses voxel comme indicateur de capacité.

**TEMPLATE de série (remplir `<VARIANTE>`)**
```
STYLE ANCHOR — Epicube Gestion "cozy voxel workshop":
cozy voxel game art, blocky cubic shapes, soft low-poly 3D render with gentle bevels and soft ambient occlusion, hand-crafted indie tycoon aesthetic. Warm cozy-industrial palette: deep indigo base (#0a0d3a, #1e2353), miner's-lantern amber-gold key light (#f0c040), with timber brown (#6b4a2b), copper (#c8772e), iron grey (#5a5f66), cool indigo stone (#3a4060); blurple (#5865f2) rim/bounce light. Single warm directional light from the upper-left, soft shadows falling lower-right, gentle ambient occlusion. Rounded soft geometry, chunky readable shapes, matte materials. NOT photorealistic, NO thick black outlines, NO neon, NO bright saturated red unless a crisis is requested, NO text, NOT Minecraft (say "voxel/blocky/cubic").

Subject: a voxel storage facility — <VARIANTE>.
Asset type: collectible entity vignette, single structure centered on a small round-cornered ground base pad.
View: isometric 3/4 top-down view, same camera height across the whole warehouse series.
Key details: chunky cubic timber-and-iron storage forms with stacked crates and ore blocks showing capacity, one small living detail (a stacked crate with an amber tag glow); each higher tier visibly holds more and is larger.
Palette: timber-brown crates, iron grey structure, copper trim, indigo base pad, amber tag glow, blurple rim light.
Lighting: single warm light from upper-left, soft shadows lower-right onto the pad, gentle ambient occlusion.
Background: flat neutral fill for clean cut-out (object centered, generous margins).
Format: 1024x1024, transparent-ready, subject centered with wide margins.
Constraints: NO text, NO thick outlines, NO neon, NOT Minecraft.
```

| `<VARIANTE>` | Fichier |
|---|---|
| CRATES: just a small cluster of stacked timber crates and a few ore blocks on the pad, no building, smallest capacity tier | `art/entities/warehouse-crates.png` |
| a SHED: a small timber-and-iron storage shed with an open door showing crates inside, modest capacity | `art/entities/warehouse-shed.png` |
| a SILO: a tall cylindrical metal silo with a ladder and a top hatch, holding bulk material, larger capacity | `art/entities/warehouse-silo.png` |
| a LOGISTICS HUB: a large warehouse building with loading bays, many stacked crates and pallets, a small forklift, the biggest capacity tier | `art/entities/warehouse-hub.png` |

**Post-traitement** · détourer · vérifier capacité croissante lisible · PNG → WebP.

---

## 6. LOGEMENTS — `art/entities/housing-<x>.png`

**Confort/taille croissants**, **fenêtres éclairées chaud** (amber) comme signature « foyer ». Même socle (dalle sol/herbe). Micro-récit : une fenêtre allumée, une cheminée qui fume.

**TEMPLATE de série (remplir `<VARIANTE>`)**
```
STYLE ANCHOR — Epicube Gestion "cozy voxel workshop":
cozy voxel game art, blocky cubic shapes, soft low-poly 3D render with gentle bevels and soft ambient occlusion, hand-crafted indie tycoon aesthetic. Warm cozy-industrial palette: deep indigo base (#0a0d3a, #1e2353), miner's-lantern amber-gold key light (#f0c040), with timber brown (#6b4a2b), copper (#c8772e), iron grey (#5a5f66), cool indigo stone (#3a4060); blurple (#5865f2) rim/bounce light. Single warm directional light from the upper-left, soft shadows falling lower-right, gentle ambient occlusion. Rounded soft geometry, chunky readable shapes, matte materials. NOT photorealistic, NO thick black outlines, NO neon, NO bright saturated red unless a crisis is requested, NO text, NOT Minecraft (say "voxel/blocky/cubic").

Subject: a voxel miner housing — <VARIANTE>.
Asset type: collectible entity vignette, single dwelling centered on a small round-cornered ground base pad.
View: isometric 3/4 top-down view, same camera height across the whole housing series.
Key details: chunky cubic dwelling with warmly lit amber windows as the cozy "home" signature, one small living detail (a wisp of chimney smoke or a lit lantern by the door); each higher tier is taller, more comfortable and more refined.
Palette: timber-brown and iron grey building, amber lit windows, copper accents, indigo base pad, blurple rim light.
Lighting: single warm light from upper-left, soft shadows lower-right onto the pad, gentle ambient occlusion.
Background: flat neutral fill for clean cut-out (object centered, generous margins).
Format: 1024x1024, transparent-ready, subject centered with wide margins.
Constraints: NO text, NO thick outlines, NO neon, NOT Minecraft.
```

| `<VARIANTE>` | Fichier |
|---|---|
| a TENT: a small cozy canvas-and-timber miner's tent with a soft amber glow from the opening, smallest/least comfortable tier | `art/entities/housing-tent.png` |
| a HOUSE: a small one-storey timber cottage with a pitched roof, a chimney with a gentle smoke wisp and two warmly lit windows | `art/entities/housing-house.png` |
| an APARTMENT: a medium multi-storey apartment block with a grid of warmly lit windows and a small balcony, more capacity and comfort | `art/entities/housing-apartment.png` |
| a TOWER: a tall residential tower with many lit windows, a roof terrace and copper trim, the most comfortable and largest tier | `art/entities/housing-tower.png` |

**Post-traitement** · détourer · vérifier confort/hauteur croissants · garder les fenêtres bien ambrées · PNG → WebP.

---

## 7. CONFORT / QoL — `art/entities/amenity-<x>.png`

**Petits bâtiments cosy** (pas une série de tiers du même objet, mais 3 équipements distincts en style cohérent). Même socle, même iso, même budget de détail.

**TEMPLATE de série (remplir `<VARIANTE>`)**
```
STYLE ANCHOR — Epicube Gestion "cozy voxel workshop":
cozy voxel game art, blocky cubic shapes, soft low-poly 3D render with gentle bevels and soft ambient occlusion, hand-crafted indie tycoon aesthetic. Warm cozy-industrial palette: deep indigo base (#0a0d3a, #1e2353), miner's-lantern amber-gold key light (#f0c040), with timber brown (#6b4a2b), copper (#c8772e), iron grey (#5a5f66), cool indigo stone (#3a4060); blurple (#5865f2) rim/bounce light. Single warm directional light from the upper-left, soft shadows falling lower-right, gentle ambient occlusion. Rounded soft geometry, chunky readable shapes, matte materials. NOT photorealistic, NO thick black outlines, NO neon, NO bright saturated red unless a crisis is requested, NO text, NOT Minecraft (say "voxel/blocky/cubic").

Subject: a small cozy voxel amenity building — <VARIANTE>.
Asset type: collectible entity vignette, single small building centered on a small round-cornered ground base pad.
View: isometric 3/4 top-down view, same camera height across the whole amenity series.
Key details: chunky cubic cozy building with a clear single function read, one small living detail described in the variant; keep the detail budget consistent with the rest of the amenity set.
Palette: timber-brown and iron grey, copper accents, amber warm glow, indigo base pad, blurple rim light.
Lighting: single warm light from upper-left, soft shadows lower-right onto the pad, gentle ambient occlusion.
Background: flat neutral fill for clean cut-out (object centered, generous margins).
Format: 1024x1024, transparent-ready, subject centered with wide margins.
Constraints: NO text, NO thick outlines, NO neon, NOT Minecraft.
```

| `<VARIANTE>` | Fichier |
|---|---|
| a CANTEEN: a cozy timber canteen / mess hall with a chimney puff, an awning and a warmly lit serving window, a small steaming pot detail | `art/entities/amenity-canteen.png` |
| a PARK: a small green park plot with a blocky tree, a bench, a lamppost with amber glow and a tidy path, a couple of bushes as the living detail | `art/entities/amenity-park.png` |
| a CLINIC: a small tidy clinic building with a soft blurple-glowing cross sign (NOT red), a stretcher by the door, calm reassuring mood | `art/entities/amenity-clinic.png` |

**Post-traitement** · détourer · pour la clinique, **forcer une croix blurple/ambre, jamais rouge** · PNG → WebP.

---

## 8. VÉHICULES — `art/entities/vehicle-<x>.png`

**Point émotionnel — soigner.** Chargés de **caisses voxel**, ils font le **pont visuel vers le serveur Minecraft** (l'expédition réelle des ressources). Même socle (dalle quai/piste), même iso. Progression du camion à la fusée.

**TEMPLATE de série (remplir `<VARIANTE>`)**
```
STYLE ANCHOR — Epicube Gestion "cozy voxel workshop":
cozy voxel game art, blocky cubic shapes, soft low-poly 3D render with gentle bevels and soft ambient occlusion, hand-crafted indie tycoon aesthetic. Warm cozy-industrial palette: deep indigo base (#0a0d3a, #1e2353), miner's-lantern amber-gold key light (#f0c040), with timber brown (#6b4a2b), copper (#c8772e), iron grey (#5a5f66), cool indigo stone (#3a4060); blurple (#5865f2) rim/bounce light. Single warm directional light from the upper-left, soft shadows falling lower-right, gentle ambient occlusion. Rounded soft geometry, chunky readable shapes, matte materials. NOT photorealistic, NO thick black outlines, NO neon, NO bright saturated red unless a crisis is requested, NO text, NOT Minecraft (say "voxel/blocky/cubic").

Subject: a voxel cargo vehicle loaded with crates — <VARIANTE>.
Asset type: hero-quality collectible entity vignette, single vehicle centered on a small round-cornered dock/runway base pad.
View: isometric 3/4 top-down view, same camera height across the whole vehicle series.
Key details: a chunky cubic vehicle clearly loaded with stacked voxel crates and ore blocks (the "shipping to the world" emotional payload), one warm living detail (an amber headlight, a flag, or an exhaust puff); friendly, characterful, well-crafted — this is an emotional highlight asset.
Palette: iron grey and copper vehicle, timber-brown crates, amber lights/glow, indigo base pad, blurple rim light.
Lighting: single warm light from upper-left, soft shadows lower-right onto the pad, gentle ambient occlusion.
Background: flat neutral fill for clean cut-out (object centered, generous margins).
Format: 1024x1024, transparent-ready, subject centered with wide margins.
Constraints: NO text, NO thick outlines, NO neon, NOT Minecraft.
```

| `<VARIANTE>` | Fichier |
|---|---|
| a TRUCK: a cute chunky cargo truck with a flatbed of stacked voxel crates, copper grille and amber headlights, an exhaust puff, smallest tier | `art/entities/vehicle-truck.png` |
| a CARGO SHIP: a stout blocky cargo ship with a deck of stacked shipping containers and crates, a little smokestack puff, a tiny flag, on a small water section of the pad | `art/entities/vehicle-ship.png` |
| a CARGO PLANE: a friendly chunky cargo plane with an open rear ramp and crates being loaded, amber wing/nav lights, parked on a runway pad section | `art/entities/vehicle-plane.png` |
| a ROCKET / CARGO SHUTTLE: a charming blocky cargo rocket on a launch pad, crates clamped to its sides, a soft amber engine glow and gentle blurple energy, the grandest tier — the emotional bridge to shipping resources to the world | `art/entities/vehicle-rocket.png` |

**Post-traitement** · détourer (garder ombre + caisses + lueurs) · soigner le rendu, ce sont des assets "héros" · vérifier la cohérence du chargement de caisses sur les 4 · PNG → WebP.

---

## 9. R&D — laboratoire + branches techno

### 9a. Laboratoire — `art/entities/lab-<x>.png`

Le bâtiment R&D, en vignette-diorama iso comme les autres entités. Une seule entrée ici (`lab`), mais slot prévu pour d'éventuels tiers (`lab-1`, `lab-2`…) sur le même template.

**TEMPLATE (remplir `<VARIANTE>`)**
```
STYLE ANCHOR — Epicube Gestion "cozy voxel workshop":
cozy voxel game art, blocky cubic shapes, soft low-poly 3D render with gentle bevels and soft ambient occlusion, hand-crafted indie tycoon aesthetic. Warm cozy-industrial palette: deep indigo base (#0a0d3a, #1e2353), miner's-lantern amber-gold key light (#f0c040), with timber brown (#6b4a2b), copper (#c8772e), iron grey (#5a5f66), cool indigo stone (#3a4060); blurple (#5865f2) rim/bounce light. Single warm directional light from the upper-left, soft shadows falling lower-right, gentle ambient occlusion. Rounded soft geometry, chunky readable shapes, matte materials. NOT photorealistic, NO thick black outlines, NO neon, NO bright saturated red unless a crisis is requested, NO text, NOT Minecraft (say "voxel/blocky/cubic").

Subject: a voxel research & development laboratory — <VARIANTE>.
Asset type: collectible entity vignette, single building centered on a small round-cornered base pad.
View: isometric 3/4 top-down view, matching the entity-series camera height.
Key details: a chunky cubic cozy lab building with a domed or skylight roof, flasks and a small tech-tree board visible through a window, a soft blurple research glow contrasting the warm amber lamp by the door as the single living detail.
Palette: iron grey and timber building, copper instruments, blurple research glow, amber lamp warmth, indigo base pad.
Lighting: single warm light from upper-left, soft shadows lower-right onto the pad, gentle ambient occlusion.
Background: flat neutral fill for clean cut-out (object centered, generous margins).
Format: 1024x1024, transparent-ready, subject centered with wide margins.
Constraints: NO text, NO thick outlines, NO neon, NOT Minecraft.
```

| `<VARIANTE>` | Fichier |
|---|---|
| a cozy R&D laboratory building with a domed skylight roof, glowing blurple flasks visible inside and a warm amber lamp at the entrance | `art/entities/lab-lab.png` |

### 9b. Icônes de branches techno — `art/entities/tech-<x>.png`

Les **4 branches** de l'arbre techno, en **style icône iso cohérent** (un symbole sur une pastille). Même pastille, même iso, même taille de symbole, même budget de détail — pensées comme un **jeu de 4 icônes** qui vont ensemble. Chaque branche a une teinte d'accent mais reste dans la charte (ambre / blurple / cuivre).

**TEMPLATE de série (remplir `<VARIANTE>`)**
```
STYLE ANCHOR — Epicube Gestion "cozy voxel workshop":
cozy voxel game art, blocky cubic shapes, soft low-poly 3D render with gentle bevels and soft ambient occlusion, hand-crafted indie tycoon aesthetic. Warm cozy-industrial palette: deep indigo base (#0a0d3a, #1e2353), miner's-lantern amber-gold key light (#f0c040), with timber brown (#6b4a2b), copper (#c8772e), iron grey (#5a5f66), cool indigo stone (#3a4060); blurple (#5865f2) rim/bounce light. Single warm directional light from the upper-left, soft shadows falling lower-right, gentle ambient occlusion. Rounded soft geometry, chunky readable shapes, matte materials. NOT photorealistic, NO thick black outlines, NO neon, NO bright saturated red unless a crisis is requested, NO text, NOT Minecraft (say "voxel/blocky/cubic").

Subject: a single tech-branch icon — <VARIANTE>.
Asset type: clean collectible tech-tree icon, one centered blocky 3D symbol resting on a small round-cornered indigo base pad, part of a coherent set of four matching icons.
View: isometric 3/4 top-down view, same camera height and same symbol size across all four tech icons.
Key details: one chunky cubic symbol with gentle bevels, a single soft accent glow, minimal and instantly readable; keep the detail budget identical across the four-icon set.
Palette: iron grey / copper symbol, indigo base pad, accent glow described in the variant, blurple rim light.
Lighting: single warm light from upper-left, soft shadows lower-right onto the pad, gentle ambient occlusion.
Background: flat neutral fill for clean cut-out (symbol centered, generous margins).
Format: 1024x1024, transparent-ready, subject centered with wide margins.
Constraints: NO text, NO thick outlines, NO neon, NOT Minecraft.
```

| `<VARIANTE>` | Fichier |
|---|---|
| AUTOMATION: a single chunky copper-and-iron cog/gear symbol with a small amber glint, representing automation | `art/entities/tech-automation.png` |
| MARKET: a small rising bar-chart/graph block topped with a glowing amber coin, representing market & economy | `art/entities/tech-market.png` |
| ENGINEERING: a crossed wrench and a small anvil in iron and copper, representing engineering & construction | `art/entities/tech-engineering.png` |
| SCIENCE: a glowing blurple flask beside a small cubic atom symbol, representing science & research | `art/entities/tech-science.png` |

**Post-traitement** · détourer les 4 sur la même pastille · vérifier que les 4 symboles ont la **même taille perçue** et la même épaisseur de trait voxel · PNG → WebP.

---

## Récapitulatif (37 assets d'entités)

| Série | Préfixe | Items | Nb |
|---|---|---|---|
| Pioches | `art/entities/pickaxe-*` | wood, stone, iron, gold, diamond, netherite | 6 |
| Machines | `art/entities/machine-*` | hand, electric, excavator, quarry, laser | 5 |
| Usines | `art/entities/factory-*` | furnace, blast, industrial | 3 |
| Fabrique | `art/entities/assembler-*` | workbench, press, chain | 3 |
| Entrepôts | `art/entities/warehouse-*` | crates, shed, silo, hub | 4 |
| Logements | `art/entities/housing-*` | tent, house, apartment, tower | 4 |
| Confort | `art/entities/amenity-*` | canteen, park, clinic | 3 |
| Véhicules | `art/entities/vehicle-*` | truck, ship, plane, rocket | 4 |
| R&D labo | `art/entities/lab-*` | lab | 1 |
| Branches techno | `art/entities/tech-*` | automation, market, engineering, science | 4 |
| **Total** | | | **37** |

> Tous en vue iso 3/4 top-down, fond transparent (détourage post), 1024x1024, sujet centré, même lumière chaude haut-gauche, même socle/pastille par série, progression de tier visible à l'alignement.
