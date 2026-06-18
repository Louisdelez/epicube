# 08 — Icônes illustrées des événements

> Petites **icônes illustrées** (512×512, fond transparent) pour les bandeaux d'événements / crises. Elles **remplacent les emojis dynamiques** générés côté serveur par un visuel cohérent maison. Style **icône iso** unifié : **un seul symbole central clair**, lisible à très petite taille, même lumière haut-gauche, même palette charte. Jamais de texte, jamais « Minecraft » (voxel/blocky/cubic). Le rouge saturé est **réservé aux crises explicites** (`event-crash`, `event-fine`) et reste sobre ; tous les autres événements négatifs utilisent gris/fumée/indigo plutôt que du rouge.

**Convention commune à toutes les icônes :**
- **Usage** : pictogramme d'un bandeau d'événement (bonne nouvelle ou crise).
- **Format** : 512×512, fond transparent, vue iso 3/4, symbole centré.
- **Quality** : haute qualité, rendu propre, contours nets sans outline noir, lisible en petit.
- **Asset type** : `small clean illustrated icon, single centered symbol, iso 3/4`.
- **Background** : fully transparent, symbol centered, no scenery.
- **Constraints** : `NO text, NO thick black outlines, NO neon, NOT Minecraft (voxel/blocky/cubic), matte materials, chunky readable shapes, readable at small size`.

> **Réutilisable** : le bloc ancre + la convention ci-dessus sont identiques partout ; seuls **Subject / Key details / Palette / Lighting accent** changent d'une icône à l'autre. Chaque prompt complet est donné ci-dessous, prêt-à-coller.

---

## Catégorie « bonne nouvelle » (chaud / ambre / vert)

### Filon découvert — `art/events/event-vein.png`
**Usage** événement positif (filon) · **Format** 512×512 transparent · **Quality** haute, lisible en petit.
**Prompt**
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

Subject: a freshly discovered ore vein, a happy-discovery event icon.
Asset type: small clean illustrated icon, single centered symbol, iso 3/4.
Key details: a chunky cool-indigo stone block split open to reveal a large glittering amber-gold
voxel ore nugget inside, a few sparkle motes around it.
Palette: cool indigo stone (#3a4060), bright amber-gold ore (#f0c040, #f2c14e); blurple bounce
(#5865f2).
Lighting: single warm amber directional light upper-left, soft shadow lower-right, the ore glows
warmly.
Background: fully transparent, symbol centered, no scenery.
Format: 512x512 square.
Constraints: NO text, NO thick black outlines, NO neon, NOT Minecraft (voxel/blocky/cubic), matte
materials, chunky readable shapes, readable at small size.
```
**Post-traitement** : détourer ; PNG + WebP ; tester à 32 px.

### Boom marché — `art/events/event-boom.png`
**Usage** événement positif (boom marché) · **Format** 512×512 transparent · **Quality** haute.
**Prompt**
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

Subject: a market boom, a rising-prices good-news event icon.
Asset type: small clean illustrated icon, single centered symbol, iso 3/4.
Key details: a chunky green upward-trending voxel arrow / bar chart climbing up, with a couple of
amber-gold voxel coins rising alongside it.
Palette: prosperity green arrow (#35ed7e), amber-gold coins (#f0c040), deep indigo base (#1e2353);
blurple bounce (#5865f2).
Lighting: single warm amber directional light upper-left, soft shadow lower-right, gentle ambient
occlusion.
Background: fully transparent, symbol centered, no scenery.
Format: 512x512 square.
Constraints: NO text, NO thick black outlines, NO neon, NOT Minecraft (voxel/blocky/cubic), matte
materials, chunky readable shapes, readable at small size.
```
**Post-traitement** : détourer ; PNG + WebP ; tester à 32 px.

### Subvention / don — `art/events/event-grant.png`
**Usage** événement positif (subvention) · **Format** 512×512 transparent · **Quality** haute.
**Prompt**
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

Subject: a grant or gift of money, a positive event icon.
Asset type: small clean illustrated icon, single centered symbol, iso 3/4.
Key details: a plump timber-brown voxel money sack full of amber-gold coins, tied with a cheerful
blurple ribbon and bow, a couple of coins spilling out.
Palette: timber brown sack (#6b4a2b), amber-gold coins (#f0c040, #f2c14e), blurple ribbon (#5865f2),
deep indigo base (#1e2353).
Lighting: single warm amber directional light upper-left, soft shadow lower-right, gentle ambient
occlusion in the sack folds.
Background: fully transparent, symbol centered, no scenery.
Format: 512x512 square.
Constraints: NO text, NO thick black outlines, NO neon, NOT Minecraft (voxel/blocky/cubic), matte
materials, chunky readable shapes, readable at small size.
```
**Post-traitement** : détourer ; PNG + WebP ; tester à 32 px.

### Nouveau contrat — `art/events/event-contract.png`
**Usage** événement neutre/positif (nouveau contrat) · **Format** 512×512 transparent · **Quality** haute.
**Prompt**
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

Subject: a new contract offer, a neutral-positive event icon.
Asset type: small clean illustrated icon, single centered symbol, iso 3/4.
Key details: a partly unrolled cream-parchment voxel scroll with a round amber wax seal (NO
letters, blank seal) and a small blurple ribbon; clean and inviting.
Palette: cream parchment, amber wax seal (#f0c040), blurple ribbon (#5865f2), timber brown accents
(#6b4a2b), deep indigo shadow (#1e2353).
Lighting: single warm amber directional light upper-left, soft shadow lower-right, gentle ambient
occlusion in the curl.
Background: fully transparent, symbol centered, no scenery.
Format: 512x512 square.
Constraints: NO text, NO letters on the seal, NO thick black outlines, NO neon, NOT Minecraft
(voxel/blocky/cubic), matte materials, chunky readable shapes, readable at small size.
```
**Post-traitement** : détourer ; PNG + WebP ; tester à 32 px. (Visuellement parent de `contract-seal.png` du fichier 07, en plus petit.)

---

## Catégorie « tension / panne » (gris / fumée / cuivre — pas de rouge)

### Panne machine — `art/events/event-breakdown.png`
**Usage** événement négatif (panne) · **Format** 512×512 transparent · **Quality** haute.
**Prompt**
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

Subject: a machine breakdown, a negative event icon (tension, not crisis).
Asset type: small clean illustrated icon, single centered symbol, iso 3/4.
Key details: a broken iron-and-copper voxel cog/gear cracked in half with a chipped tooth, a small
puff of grey smoke rising; no red.
Palette: iron grey (#5a5f66), copper (#c8772e), grey smoke, deep indigo base (#1e2353); a faint
warm amber rim (#f0c040).
Lighting: single warm amber directional light upper-left, soft shadow lower-right, gentle ambient
occlusion in the crack.
Background: fully transparent, symbol centered, no scenery.
Format: 512x512 square.
Constraints: NO text, NO thick black outlines, NO neon, NO red, NOT Minecraft (voxel/blocky/cubic),
matte materials, chunky readable shapes, readable at small size.
```
**Post-traitement** : détourer ; PNG + WebP ; tester à 32 px.

### Accident — `art/events/event-accident.png`
**Usage** événement négatif (accident, sobre) · **Format** 512×512 transparent · **Quality** haute.
**Prompt**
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

Subject: a work accident, a sober safety event icon.
Asset type: small clean illustrated icon, single centered symbol, iso 3/4.
Key details: a chunky amber-gold voxel safety helmet with a small green first-aid plus-cross
beside or on it; calm and sober, NOT gory, no blood, no red splashes.
Palette: amber-gold helmet (#f0c040), green health cross (#35ed7e), iron grey (#5a5f66), deep
indigo base (#1e2353); blurple bounce (#5865f2).
Lighting: single warm amber directional light upper-left, soft shadow lower-right, gentle ambient
occlusion.
Background: fully transparent, symbol centered, no scenery.
Format: 512x512 square.
Constraints: NO text, NO thick black outlines, NO neon, NO gore, NO blood, NOT Minecraft
(voxel/blocky/cubic), matte materials, chunky readable shapes, readable at small size.
```
**Post-traitement** : détourer ; PNG + WebP ; tester à 32 px.

### Grève — `art/events/event-strike.png`
**Usage** événement négatif (grève, sans texte) · **Format** 512×512 transparent · **Quality** haute.
**Prompt**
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

Subject: a workers' strike, a tension event icon.
Asset type: small clean illustrated icon, single centered symbol, iso 3/4.
Key details: a blocky voxel raised fist holding up a small blank timber protest placard on a stick
(the sign is completely empty, NO text, NO letters, NO symbols on it).
Palette: timber brown placard and stick (#6b4a2b), warm skin-tone or amber fist (#f0c040 accents),
iron grey (#5a5f66), deep indigo base (#1e2353); blurple bounce (#5865f2).
Lighting: single warm amber directional light upper-left, soft shadow lower-right, gentle ambient
occlusion.
Background: fully transparent, symbol centered, no scenery.
Format: 512x512 square.
Constraints: NO text, blank placard, NO thick black outlines, NO neon, NOT Minecraft
(voxel/blocky/cubic), matte materials, chunky readable shapes, readable at small size.
```
**Post-traitement** : détourer ; PNG + WebP ; tester à 32 px. **Vérifier que la pancarte est rigoureusement vide.**

### Cambriolage — `art/events/event-theft.png`
**Usage** événement négatif (vol) · **Format** 512×512 transparent · **Quality** haute.
**Prompt**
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

Subject: a burglary / theft, a negative event icon.
Asset type: small clean illustrated icon, single centered symbol, iso 3/4.
Key details: an open empty timber-brown voxel treasure chest with the lid up and nothing inside,
plus a small dark indigo burglar mask (bandit eye-mask) floating beside it; mischievous not scary.
Palette: timber brown chest (#6b4a2b), iron grey fittings (#5a5f66), dark indigo mask (#1e2353),
faint amber rim (#f0c040); blurple bounce (#5865f2).
Lighting: single warm amber directional light upper-left, soft shadow lower-right, gentle ambient
occlusion inside the empty chest.
Background: fully transparent, symbol centered, no scenery.
Format: 512x512 square.
Constraints: NO text, NO thick black outlines, NO neon, NOT Minecraft (voxel/blocky/cubic), matte
materials, chunky readable shapes, readable at small size.
```
**Post-traitement** : détourer ; PNG + WebP ; tester à 32 px.

### Coupure électrique — `art/events/event-blackout.png`
**Usage** événement négatif (blackout) · **Format** 512×512 transparent · **Quality** haute.
**Prompt**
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

Subject: a power blackout, a negative event icon.
Asset type: small clean illustrated icon, single centered symbol, iso 3/4.
Key details: a dark unlit voxel light bulb (grey, switched off) with a small lightning bolt crossed
out / slashed beside it; dim and powerless, no glow.
Palette: iron grey unlit bulb (#5a5f66), muted amber bolt dimmed (#6b4a2b tone), deep indigo base
(#1e2353); faint blurple rim (#5865f2).
Lighting: single warm amber directional light upper-left but very subdued, soft shadow lower-right,
gentle ambient occlusion; the bulb is clearly OFF.
Background: fully transparent, symbol centered, no scenery.
Format: 512x512 square.
Constraints: NO text, NO thick black outlines, NO neon, NOT Minecraft (voxel/blocky/cubic), matte
materials, chunky readable shapes, readable at small size.
```
**Post-traitement** : détourer ; PNG + WebP ; tester à 32 px.

### Effondrement — `art/events/event-collapse.png`
**Usage** événement négatif (effondrement) · **Format** 512×512 transparent · **Quality** haute.
**Prompt**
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

Subject: a mine cave-in / collapse, a negative event icon.
Asset type: small clean illustrated icon, single centered symbol, iso 3/4.
Key details: a small pile of tumbling cool-indigo stone voxel blocks and rubble with a cracked
broken timber support beam; a faint puff of grey dust; no red.
Palette: cool indigo stone (#3a4060), timber brown broken beam (#6b4a2b), grey dust, iron grey
(#5a5f66); faint amber rim (#f0c040).
Lighting: single warm amber directional light upper-left, soft shadow lower-right, gentle ambient
occlusion among the rubble.
Background: fully transparent, symbol centered, no scenery.
Format: 512x512 square.
Constraints: NO text, NO thick black outlines, NO neon, NO red, NOT Minecraft (voxel/blocky/cubic),
matte materials, chunky readable shapes, readable at small size.
```
**Post-traitement** : détourer ; PNG + WebP ; tester à 32 px.

---

## Catégorie « crise » (rouge sobre AUTORISÉ)

### Amende — `art/events/event-fine.png`
**Usage** crise (amende / sanction) · **Format** 512×512 transparent · **Quality** haute.
**Prompt**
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

Subject: a legal fine / penalty, a crisis event icon (sober red allowed).
Asset type: small clean illustrated icon, single centered symbol, iso 3/4.
Key details: a chunky timber-and-iron voxel judge's gavel striking a small round block, beside a
muted-red wax seal/stamp; sober, official, restrained red (NOT bright neon red).
Palette: timber brown gavel (#6b4a2b), iron grey band (#5a5f66), muted sober red seal (#ff6b6b used
sparingly and desaturated), deep indigo base (#1e2353); faint amber rim (#f0c040).
Lighting: single warm amber directional light upper-left, soft shadow lower-right, gentle ambient
occlusion.
Background: fully transparent, symbol centered, no scenery.
Format: 512x512 square.
Constraints: NO text, NO thick black outlines, NO neon, sober restrained red only, NOT Minecraft
(voxel/blocky/cubic), matte materials, chunky readable shapes, readable at small size.
```
**Post-traitement** : détourer ; PNG + WebP ; tester à 32 px ; vérifier que le rouge reste désaturé/sobre.

### Krach marché — `art/events/event-crash.png`
**Usage** crise (krach boursier) · **Format** 512×512 transparent · **Quality** haute.
**Prompt**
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

Subject: a market crash, a crisis event icon (sober red allowed).
Asset type: small clean illustrated icon, single centered symbol, iso 3/4.
Key details: a chunky downward-plunging voxel arrow / falling bar chart in a sober muted red,
heading sharply down, a coin tumbling off the edge.
Palette: sober muted red arrow (#ff6b6b, desaturated, not neon), iron grey chart (#5a5f66), amber
coin (#f0c040), deep indigo base (#1e2353); blurple bounce (#5865f2).
Lighting: single warm amber directional light upper-left, soft shadow lower-right, gentle ambient
occlusion.
Background: fully transparent, symbol centered, no scenery.
Format: 512x512 square.
Constraints: NO text, NO thick black outlines, NO neon, sober restrained red only, NOT Minecraft
(voxel/blocky/cubic), matte materials, chunky readable shapes, readable at small size.
```
**Post-traitement** : détourer ; PNG + WebP ; tester à 32 px ; garder le rouge sobre (pas de néon).

---

### Récap fichier 08
- **12** icônes d'événements dans `art/events/` (512×512, transparent) :
  - Positifs : `event-vein`, `event-boom`, `event-grant`, `event-contract`.
  - Tension (gris/fumée, pas de rouge) : `event-breakdown`, `event-accident`, `event-strike`, `event-theft`, `event-blackout`, `event-collapse`.
  - Crise (rouge sobre autorisé) : `event-fine`, `event-crash`.
