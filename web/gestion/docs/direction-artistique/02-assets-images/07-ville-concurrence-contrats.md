# 07 — Ville, concurrence, contrats

> Trois familles d'assets pour la couche « société & marché » de Epicube Gestion : la **ville** qui grandit par niveaux (vignettes iso d'un établissement voxel), les **concurrents** (écussons / blasons de sociétés rivales — PAS des bâtiments), et les **contrats** (portraits-cartouches d'acheteurs + un sceau de parchemin). Tout partage l'ancre cozy-voxel, la lumière haut-gauche, la palette charte (jamais de neon, jamais de texte, jamais « Minecraft » → voxel/blocky/cubic).

---

## Série A — Ville par niveau

`art/city/city-lvl<n>.png` · vignette iso 3/4 d'un **établissement voxel qui grandit** du niveau 1 au niveau 5. Le **même** point de vue iso, la même direction de lumière, le même socle (une petite plateforme/colline cubique). Seules **densité, hauteur et richesse** augmentent. **Un** détail vivant par niveau (fumée de cheminée, drapeau, lanternes). Niveau 1 = hameau modeste de jour ; niveau 5 = métropole prospère illuminée d'ambre.

### Template commun (corps de prompt)
- **Usage** : vignette d'état de développement de la ville (onglet Ville).
- **Format** : 1024×1024, fond transparent, vue iso 3/4 top-down, sujet centré.
- **Quality** : haute qualité, rendu propre, cohérent sur les 5 niveaux.
- **Asset type** : `isometric 3/4 top-down view, single voxel settlement on a small cubic plot, centered`.
- **Key details** : a voxel settlement on a small cubic ground plot, cozy timber-and-stone blocky buildings with soft beveled roofs; growing density/height/wealth with each level; one small living detail (chimney smoke, banner, glowing windows).

### Variantes — les 5 niveaux

| Fichier | Niveau | Densité / hauteur / richesse (Key details) |
|---|---|---|
| `art/city/city-lvl1.png` | 1 — Hameau | 3–4 small one-storey timber cottages, a dirt path, a single lantern; sparse, humble, daytime cool light; modest |
| `art/city/city-lvl2.png` | 2 — Village | 6–8 cottages plus a small market stall and a well, low timber fences, a couple of lanterns; a little warmer |
| `art/city/city-lvl3.png` | 3 — Bourg | denser two-storey timber-and-stone houses, a small town square, a clock-less bell tower, copper-roof workshop, several warm windows |
| `art/city/city-lvl4.png` | 4 — Ville | taller stone-and-copper buildings, a couple of three-storey blocks, paved streets, market awnings, many warm amber windows, banners |
| `art/city/city-lvl5.png` | 5 — Métropole | prosperous voxel metropolis, several tall towers with copper and amber trim, bustling paved plazas, glowing amber windows everywhere, banners and rooftop lanterns, rich golden evening glow |

### Prompt exact — `art/city/city-lvl1.png`
```
STYLE ANCHOR — Epicube Gestion "cozy voxel workshop":
cozy voxel game art, blocky cubic shapes, soft low-poly 3D render with gentle bevels and soft
ambient occlusion, hand-crafted indie tycoon aesthetic. Warm cozy-industrial palette: deep indigo
base (#0a0d3a, #1e2353), miner's-lantern amber-gold key light (#f0c040), with timber brown
(#6b4a2b), copper (#c8772e), iron grey (#5a5f66), cool indigo stone (#3a4060); blurple (#5865f2)
rim/bounce light. Single warm directional light from the upper-left, soft shadows falling
lower-right, gentle ambient occlusion. Rounded soft geometry, chunky readable shapes, matte
materials. NOT photorealistic, NO thick black outlines, NO neon, NO bright saturated red unless a
crisis is requested, NO text, NOT Minecraft (say "voxel/blocky/cubic").

Subject: a humble little voxel hamlet, the first settlement tier.
Asset type: isometric 3/4 top-down view, single voxel settlement on a small cubic ground plot,
centered.
View: isometric 3/4 top-down, fixed camera height shared across the five city tiers.
Key details: 3 to 4 small one-storey cozy timber cottages with soft beveled roofs on a small cubic
ground plot, a simple dirt path, a low fence, a single lantern; sparse and humble; one small living
detail (a thin wisp of chimney smoke).
Palette: timber brown walls (#6b4a2b), cool indigo stone foundations (#3a4060), iron grey details
(#5a5f66), a touch of amber lantern glow (#f0c040); blurple bounce light (#5865f2).
Lighting: single warm amber directional light from the upper-left, soft shadows lower-right, gentle
ambient occlusion; daytime-cool overall, only a small warm accent.
Background: fully transparent, no scenery, subject centered.
Format: 1024x1024 square.
Constraints: NO text, NO thick black outlines, NO neon, NOT Minecraft (voxel/blocky/cubic), matte
materials, chunky readable shapes.
```
*(Pour les niveaux 2 à 5 : reprendre ce prompt à l'identique, remplacer **Subject** et la clause bâtiments des **Key details** par la ligne correspondante du tableau. Faire monter progressivement la chaleur de la lumière : froid-jour au niveau 1 → riche lueur ambre du soir au niveau 5. Garder le **même socle cubique et le même angle iso** sur les 5. Tout le reste inchangé.)*

**Post-traitement** : détourer en transparence ; PNG puis WebP ; aligner les 5 niveaux côte à côte pour vérifier la progression lisible de densité/hauteur/richesse et la cohérence d'angle et de socle.

---

## Série B — Concurrents (écussons)

`art/competitors/rival-<n>.png` · **écusson / logo de société rivale** — un **blason/badge**, PAS un bâtiment. 4 rivaux, 4 identités visuelles distinctes : chacun a **une couleur dominante** (prise dans la charte, sans neon) + **un emblème** clair (pioche dorée, engrenage, marteau, diamant). Même gabarit de blason iso (forme d'écusson chunky avec léger biseau et ombre interne), même éclairage, pour qu'ils forment une famille tout en étant immédiatement distinguables.

### Template commun (corps de prompt)
- **Usage** : logo/emblème d'une société concurrente (onglet Concurrence).
- **Format** : 1024×1024, fond transparent, blason iso 3/4 centré.
- **Quality** : haute qualité, rendu propre, cohérent sur les 4 rivaux.
- **Asset type** : `single company crest / heraldic badge, NOT a building, centered`.
- **Key details** : a chunky beveled shield/crest emblem with a soft inner shadow and a metallic rim, one bold central symbol; clean, readable as a small logo.

### Variantes (4 identités distinctes)

| Fichier | Identité | Couleur dominante (charte) | Emblème central |
|---|---|---|---|
| `art/competitors/rival-1.png` | « La Pioche d'Or » | amber-gold (#f0c040) | a golden voxel pickaxe |
| `art/competitors/rival-2.png` | « Rouages & Cie » | copper (#c8772e) | a single copper voxel cog/gear |
| `art/competitors/rival-3.png` | « Marteau de Fer » | iron grey (#5a5f66) | a crossed pair of iron voxel hammers |
| `art/competitors/rival-4.png` | « Éclat d'Indigo » | blurple (#5865f2) | a faceted indigo voxel diamond/gem |

### Prompt exact — `art/competitors/rival-1.png`
```
STYLE ANCHOR — Epicube Gestion "cozy voxel workshop":
cozy voxel game art, blocky cubic shapes, soft low-poly 3D render with gentle bevels and soft
ambient occlusion, hand-crafted indie tycoon aesthetic. Warm cozy-industrial palette: deep indigo
base (#0a0d3a, #1e2353), miner's-lantern amber-gold key light (#f0c040), with timber brown
(#6b4a2b), copper (#c8772e), iron grey (#5a5f66), cool indigo stone (#3a4060); blurple (#5865f2)
rim/bounce light. Single warm directional light from the upper-left, soft shadows falling
lower-right, gentle ambient occlusion. Rounded soft geometry, chunky readable shapes, matte
materials. NOT photorealistic, NO thick black outlines, NO neon, NO bright saturated red unless a
crisis is requested, NO text, NOT Minecraft (say "voxel/blocky/cubic").

Subject: the crest emblem of a rival mining company, "the golden pickaxe" identity.
Asset type: single company crest / heraldic badge, NOT a building, centered.
View: iso 3/4 badge, slight bevel and inner shadow, faces the viewer.
Key details: a chunky beveled shield/crest with a soft inner shadow and a subtle metallic rim;
one bold central symbol — a golden voxel pickaxe; amber-gold as the dominant identity color; clean,
readable as a small logo.
Palette: dominant amber-gold (#f0c040, #f2c14e) for the pickaxe and trim, deep indigo crest field
(#1e2353), iron grey rim (#5a5f66); blurple bounce light (#5865f2).
Lighting: single warm amber directional light from the upper-left, soft shadow lower-right, gentle
ambient occlusion around the bevel.
Background: fully transparent, badge centered, no scenery.
Format: 1024x1024 square.
Constraints: NO text, NO thick black outlines, NO neon, NOT Minecraft (voxel/blocky/cubic), within
brand palette only, matte materials, chunky readable shapes.
```

### Prompt exact — `art/competitors/rival-2.png`
```
STYLE ANCHOR — Epicube Gestion "cozy voxel workshop":
cozy voxel game art, blocky cubic shapes, soft low-poly 3D render with gentle bevels and soft
ambient occlusion, hand-crafted indie tycoon aesthetic. Warm cozy-industrial palette: deep indigo
base (#0a0d3a, #1e2353), miner's-lantern amber-gold key light (#f0c040), with timber brown
(#6b4a2b), copper (#c8772e), iron grey (#5a5f66), cool indigo stone (#3a4060); blurple (#5865f2)
rim/bounce light. Single warm directional light from the upper-left, soft shadows falling
lower-right, gentle ambient occlusion. Rounded soft geometry, chunky readable shapes, matte
materials. NOT photorealistic, NO thick black outlines, NO neon, NO bright saturated red unless a
crisis is requested, NO text, NOT Minecraft (say "voxel/blocky/cubic").

Subject: the crest emblem of a rival mining company, "the cog & co." industrial identity.
Asset type: single company crest / heraldic badge, NOT a building, centered.
View: iso 3/4 badge, slight bevel and inner shadow, faces the viewer.
Key details: a chunky beveled shield/crest with a soft inner shadow and a subtle metallic rim;
one bold central symbol — a single copper voxel cog/gear; copper as the dominant identity color;
clean, readable as a small logo.
Palette: dominant copper (#c8772e) for the gear and trim, deep indigo crest field (#1e2353), iron
grey rim (#5a5f66), small amber highlight (#f0c040); blurple bounce light (#5865f2).
Lighting: single warm amber directional light from the upper-left, soft shadow lower-right, gentle
ambient occlusion around the bevel.
Background: fully transparent, badge centered, no scenery.
Format: 1024x1024 square.
Constraints: NO text, NO thick black outlines, NO neon, NOT Minecraft (voxel/blocky/cubic), within
brand palette only, matte materials, chunky readable shapes.
```

### Prompt exact — `art/competitors/rival-3.png`
```
STYLE ANCHOR — Epicube Gestion "cozy voxel workshop":
cozy voxel game art, blocky cubic shapes, soft low-poly 3D render with gentle bevels and soft
ambient occlusion, hand-crafted indie tycoon aesthetic. Warm cozy-industrial palette: deep indigo
base (#0a0d3a, #1e2353), miner's-lantern amber-gold key light (#f0c040), with timber brown
(#6b4a2b), copper (#c8772e), iron grey (#5a5f66), cool indigo stone (#3a4060); blurple (#5865f2)
rim/bounce light. Single warm directional light from the upper-left, soft shadows falling
lower-right, gentle ambient occlusion. Rounded soft geometry, chunky readable shapes, matte
materials. NOT photorealistic, NO thick black outlines, NO neon, NO bright saturated red unless a
crisis is requested, NO text, NOT Minecraft (say "voxel/blocky/cubic").

Subject: the crest emblem of a rival mining company, "the iron hammer" heavy-industry identity.
Asset type: single company crest / heraldic badge, NOT a building, centered.
View: iso 3/4 badge, slight bevel and inner shadow, faces the viewer.
Key details: a chunky beveled shield/crest with a soft inner shadow and a subtle metallic rim;
one bold central symbol — a crossed pair of iron voxel hammers; iron grey as the dominant identity
color; clean, readable as a small logo.
Palette: dominant iron grey (#5a5f66) for the hammers and trim, deep indigo crest field (#1e2353),
small amber highlight on the rim (#f0c040); blurple bounce light (#5865f2).
Lighting: single warm amber directional light from the upper-left, soft shadow lower-right, gentle
ambient occlusion around the bevel.
Background: fully transparent, badge centered, no scenery.
Format: 1024x1024 square.
Constraints: NO text, NO thick black outlines, NO neon, NOT Minecraft (voxel/blocky/cubic), within
brand palette only, matte materials, chunky readable shapes.
```

### Prompt exact — `art/competitors/rival-4.png`
```
STYLE ANCHOR — Epicube Gestion "cozy voxel workshop":
cozy voxel game art, blocky cubic shapes, soft low-poly 3D render with gentle bevels and soft
ambient occlusion, hand-crafted indie tycoon aesthetic. Warm cozy-industrial palette: deep indigo
base (#0a0d3a, #1e2353), miner's-lantern amber-gold key light (#f0c040), with timber brown
(#6b4a2b), copper (#c8772e), iron grey (#5a5f66), cool indigo stone (#3a4060); blurple (#5865f2)
rim/bounce light. Single warm directional light from the upper-left, soft shadows falling
lower-right, gentle ambient occlusion. Rounded soft geometry, chunky readable shapes, matte
materials. NOT photorealistic, NO thick black outlines, NO neon, NO bright saturated red unless a
crisis is requested, NO text, NOT Minecraft (say "voxel/blocky/cubic").

Subject: the crest emblem of a rival mining company, "indigo gem" premium identity.
Asset type: single company crest / heraldic badge, NOT a building, centered.
View: iso 3/4 badge, slight bevel and inner shadow, faces the viewer.
Key details: a chunky beveled shield/crest with a soft inner shadow and a subtle metallic rim;
one bold central symbol — a faceted indigo voxel diamond/gem; blurple/indigo as the dominant
identity color; clean, readable as a small logo.
Palette: dominant blurple/indigo (#5865f2) for the gem, deep indigo crest field (#1e2353), iron
grey rim (#5a5f66), small amber highlight (#f0c040).
Lighting: single warm amber directional light from the upper-left, soft shadow lower-right, gentle
ambient occlusion around the bevel; a soft cool sparkle on the gem (not neon).
Background: fully transparent, badge centered, no scenery.
Format: 1024x1024 square.
Constraints: NO text, NO thick black outlines, NO neon, NOT Minecraft (voxel/blocky/cubic), within
brand palette only, matte materials, chunky readable shapes.
```

**Post-traitement** : détourer en transparence ; PNG puis WebP ; vérifier que les 4 écussons partagent la même forme/biseau de blason et que chaque couleur dominante reste dans la charte (aucun neon).

---

## Série C — Contrats / clients

`art/contracts/client-<x>.png` · **portraits-cartouches d'acheteurs voxel** (buste iso) pour personnifier les contrats : un marchand, un bâtisseur, un noble/maire. Même gabarit de cartouche (buste voxel mignon dans un cadre ovale/écusson chunky biseauté), même éclairage. Plus **un cartouche générique** `contract-seal.png` : un parchemin scellé à la cire ambre.

### Template commun — portraits (corps de prompt)
- **Usage** : portrait-cartouche d'un client de contrat (onglet Contrats).
- **Format** : 1024×1024, fond transparent, buste iso 3/4 centré dans un cartouche.
- **Quality** : haute qualité, rendu propre, cohérent sur les 3 clients.
- **Asset type** : `single voxel character bust portrait inside a chunky beveled cartouche frame, 3/4 view, centered`.
- **Key details** : a cute low-poly voxel character bust (head + shoulders), friendly readable face, framed in a chunky beveled oval/shield cartouche with a soft inner shadow; one prop hinting the role.

### Variantes — clients

| Fichier | Client | Buste & accessoires (Key details) |
|---|---|---|
| `art/contracts/client-merchant.png` | Marchand | a plump cheerful voxel merchant in a copper-trimmed coat, holding a small coin pouch, a feathered cap |
| `art/contracts/client-builder.png` | Bâtisseur | a sturdy voxel builder in timber-brown work clothes and a hard hat, a rolled blueprint on the shoulder |
| `art/contracts/client-noble.png` | Noble / maire | a dignified voxel noble/mayor in an indigo robe with amber-gold trim, a small chain of office and a modest crown/medallion |

### Prompt exact — `art/contracts/client-merchant.png`
```
STYLE ANCHOR — Epicube Gestion "cozy voxel workshop":
cozy voxel game art, blocky cubic shapes, soft low-poly 3D render with gentle bevels and soft
ambient occlusion, hand-crafted indie tycoon aesthetic. Warm cozy-industrial palette: deep indigo
base (#0a0d3a, #1e2353), miner's-lantern amber-gold key light (#f0c040), with timber brown
(#6b4a2b), copper (#c8772e), iron grey (#5a5f66), cool indigo stone (#3a4060); blurple (#5865f2)
rim/bounce light. Single warm directional light from the upper-left, soft shadows falling
lower-right, gentle ambient occlusion. Rounded soft geometry, chunky readable shapes, matte
materials. NOT photorealistic, NO thick black outlines, NO neon, NO bright saturated red unless a
crisis is requested, NO text, NOT Minecraft (say "voxel/blocky/cubic").

Subject: a friendly voxel merchant client, bust portrait for a contract card.
Asset type: single voxel character bust portrait inside a chunky beveled cartouche frame, 3/4 view,
centered.
View: iso 3/4 bust (head and shoulders), facing slightly to the side, friendly readable face.
Key details: a plump cheerful low-poly voxel merchant in a copper-trimmed coat with a feathered
cap, holding a small amber coin pouch; framed in a chunky beveled oval cartouche with a soft inner
shadow.
Palette: copper coat trim (#c8772e), timber brown (#6b4a2b), amber-gold coins and accents
(#f0c040), deep indigo cartouche field (#1e2353), iron grey frame (#5a5f66); blurple bounce
(#5865f2).
Lighting: single warm amber directional light from the upper-left, soft shadow lower-right, gentle
ambient occlusion in the frame and under the chin.
Background: fully transparent, portrait centered, no scenery.
Format: 1024x1024 square.
Constraints: NO text, NO thick black outlines, NO neon, NOT Minecraft (voxel/blocky/cubic), cute
friendly not realistic, matte materials, chunky readable shapes.
```
*(Pour `client-builder.png` et `client-noble.png` : reprendre ce prompt à l'identique, remplacer **Subject** et la clause buste des **Key details** par la ligne du tableau, et adapter la **Palette** au personnage — timber brown + iron grey pour le bâtisseur, indigo + amber pour le noble. Garder le **même cadre cartouche biseauté** et le même angle de buste. Tout le reste inchangé.)*

### Prompt exact — `art/contracts/contract-seal.png`
```
STYLE ANCHOR — Epicube Gestion "cozy voxel workshop":
cozy voxel game art, blocky cubic shapes, soft low-poly 3D render with gentle bevels and soft
ambient occlusion, hand-crafted indie tycoon aesthetic. Warm cozy-industrial palette: deep indigo
base (#0a0d3a, #1e2353), miner's-lantern amber-gold key light (#f0c040), with timber brown
(#6b4a2b), copper (#c8772e), iron grey (#5a5f66), cool indigo stone (#3a4060); blurple (#5865f2)
rim/bounce light. Single warm directional light from the upper-left, soft shadows falling
lower-right, gentle ambient occlusion. Rounded soft geometry, chunky readable shapes, matte
materials. NOT photorealistic, NO thick black outlines, NO neon, NO bright saturated red unless a
crisis is requested, NO text, NOT Minecraft (say "voxel/blocky/cubic").

Subject: a generic sealed contract scroll, the default contract cartouche.
Asset type: single object icon, centered.
View: iso 3/4, the rolled parchment slightly angled toward the viewer.
Key details: a chunky rolled cream-parchment voxel scroll, partly unrolled, closed with a round
amber wax seal embossed with a simple blank pickaxe-and-cog mark (NO letters, NO text); a thin
ribbon; soft beveled edges.
Palette: cream parchment, amber-gold wax seal (#f0c040, #f2c14e), timber brown ribbon (#6b4a2b),
deep indigo shadow (#1e2353); blurple bounce light (#5865f2).
Lighting: single warm amber directional light from the upper-left, soft shadow lower-right, gentle
ambient occlusion in the scroll's curl.
Background: fully transparent, object centered, no scenery.
Format: 1024x1024 square.
Constraints: NO text, NO letters on the seal, NO thick black outlines, NO neon, NOT Minecraft
(voxel/blocky/cubic), matte materials, chunky readable shapes.
```

**Post-traitement** : détourer en transparence ; PNG puis WebP ; vérifier que les 3 portraits partagent le même cadre cartouche et le même cadrage de buste, et que le sceau ne porte aucune lettre.

---

### Récap fichier 07
- **5** niveaux de ville (`city-lvl1..5`) dans `art/city/`
- **4** écussons rivaux (`rival-1..4`) dans `art/competitors/`
- **3** clients (`client-merchant/builder/noble`) + **1** sceau (`contract-seal`) dans `art/contracts/`
- = **13 assets**.
