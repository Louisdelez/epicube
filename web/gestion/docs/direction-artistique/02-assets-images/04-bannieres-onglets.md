# 04 — Bannières d'onglets

> Petit en-tête illustré (**bandeau large, ratio 3:1**) en haut de chaque onglet du panneau droit. L'illustration est **thématique mais discrète** : elle vit derrière/autour du titre, **jamais dessus**. Le titre de l'onglet est ajouté en **CSS** dans une **safe area à gauche** (tiers gauche du bandeau gardé calme/sombre) — **aucun texte dans l'image**.

## Conventions de cette catégorie

- **Format de génération** : `1536x1024`, puis **recadrage 3:1 → 1536x512** en post (on génère plus haut pour avoir de la marge de cadrage).
- **Composition** : sujet illustré **décalé à droite**, **tiers gauche assombri/dégradé indigo** (safe area titre). Profondeur de champ : illustration légèrement **floutée et désaturée**, **teintée indigo** pour ne pas écraser le contenu sous le bandeau.
- **Tonalité** : plus sombre et plus calme que les vignettes d'entités — c'est un décor d'ambiance, pas une carte héroïque. Ambre utilisé en **petites lueurs ponctuelles** (lanterne, coulée, fenêtre), pas en grand aplat.
- **Lumière** : ancre standard (source chaude haut-gauche, ombres bas-droite). Une seule source pour que les 14 bandeaux « tiennent » ensemble.
- **Micro-récit** : **un seul** détail vivant par bandeau (une fumée, une étincelle, une lanterne) — jamais dix.
- **Fond** : non transparent (bandeau plein largeur), mais le **bord gauche se fond vers l'indigo profond** `#0a0d3a` pour le titre CSS.

> Les 14 bannières partagent : même hauteur, même profondeur de champ, même teinte indigo de fond, même règle de safe area gauche. C'est ce qui fait la cohérence du set.

---

### Dashboard / Bilan — `art/banners/tab-dash.png`
**Usage** · en-tête de l'onglet Bilan (vue d'ensemble gestion) · **Format** 1536x1024 → recadré 3:1 · **Quality** High

**Prompt**
```
STYLE ANCHOR — Epicube Gestion "cozy voxel workshop":
cozy voxel game art, blocky cubic shapes, soft low-poly 3D render with gentle bevels and soft ambient occlusion, hand-crafted indie tycoon aesthetic. Warm cozy-industrial palette: deep indigo base (#0a0d3a, #1e2353), miner's-lantern amber-gold key light (#f0c040), with timber brown (#6b4a2b), copper (#c8772e), iron grey (#5a5f66), cool indigo stone (#3a4060); blurple (#5865f2) rim/bounce light. Single warm directional light from the upper-left, soft shadows falling lower-right, gentle ambient occlusion. Rounded soft geometry, chunky readable shapes, matte materials. NOT photorealistic, NO thick black outlines, NO neon, NO bright saturated red unless a crisis is requested, NO text, NOT Minecraft (say "voxel/blocky/cubic").

Subject: a cozy management desk overview for a mining company office.
Asset type: wide thematic tab banner, decorative header, 3:1 letterbox composition.
View: shallow 3/4 desktop view, subject offset to the RIGHT third.
Key details: a warm wooden manager's desk with an open ledger book, a small stack of glowing amber coins, a tiny extruded bar-chart in soft relief, a brass desk lamp casting amber glow, a cup; calm and orderly cozy-industrial office.
Palette: indigo office background, timber-brown desk, amber-gold coins and lamp glow, soft blurple ambient light.
Lighting: single warm light from upper-left, soft shadows lower-right, gentle ambient occlusion.
Background: deep indigo, LEFT third kept dark and empty (safe area), illustration slightly blurred and indigo-tinted to sit behind a UI title.
Format: 1536x1024, framed so the lower 3:1 crops to a clean banner; generous margins.
Constraints: NO text, NO logos, NO thick outlines, NOT Minecraft, decorative low-contrast background mood.
```
**Post-traitement** · recadrer en 3:1 (1536x512) · renforcer le **dégradé vers l'indigo sur le tiers gauche** (safe area titre) · descendre l'opacité/contraste global à ~80 % si trop présent sous le texte · export PNG → WebP.

---

### Pioches / Pickaxes — `art/banners/tab-mine.png`
**Usage** · en-tête onglet Pioches (clic/minage) · **Format** 1536x1024 → 3:1 · **Quality** High

**Prompt**
```
STYLE ANCHOR — Epicube Gestion "cozy voxel workshop":
cozy voxel game art, blocky cubic shapes, soft low-poly 3D render with gentle bevels and soft ambient occlusion, hand-crafted indie tycoon aesthetic. Warm cozy-industrial palette: deep indigo base (#0a0d3a, #1e2353), miner's-lantern amber-gold key light (#f0c040), with timber brown (#6b4a2b), copper (#c8772e), iron grey (#5a5f66), cool indigo stone (#3a4060); blurple (#5865f2) rim/bounce light. Single warm directional light from the upper-left, soft shadows falling lower-right, gentle ambient occlusion. Rounded soft geometry, chunky readable shapes, matte materials. NOT photorealistic, NO thick black outlines, NO neon, NO bright saturated red unless a crisis is requested, NO text, NOT Minecraft (say "voxel/blocky/cubic").

Subject: a craftsman's workbench wall displaying a row of voxel pickaxes from wood to diamond.
Asset type: wide thematic tab banner, decorative header, 3:1 letterbox composition.
View: shallow 3/4 view of a tool wall, subject offset to the RIGHT third.
Key details: blocky cubic pickaxes hung neatly in progression order (timber-brown wood handle, grey stone, iron, gold, glowing cyan-tinted diamond), a workbench with wood shavings, a hanging miner's lantern with amber glow; cozy tool-shop mood.
Palette: indigo workshop background, timber brown, iron grey, copper accents, amber lantern glow, subtle blurple rim.
Lighting: single warm light from upper-left, soft shadows lower-right, gentle ambient occlusion.
Background: deep indigo, LEFT third kept dark and empty (safe area), illustration slightly blurred and indigo-tinted.
Format: 1536x1024, framed for a clean 3:1 crop; generous margins.
Constraints: NO text, NO thick outlines, NOT Minecraft, decorative low-contrast background mood.
```
**Post-traitement** · recadrer 3:1 · dégradé indigo tiers gauche · désaturer légèrement · PNG → WebP.

---

### Machines — `art/banners/tab-mach.png`
**Usage** · en-tête onglet Machines (auto-minage) · **Format** 1536x1024 → 3:1 · **Quality** High

**Prompt**
```
STYLE ANCHOR — Epicube Gestion "cozy voxel workshop":
cozy voxel game art, blocky cubic shapes, soft low-poly 3D render with gentle bevels and soft ambient occlusion, hand-crafted indie tycoon aesthetic. Warm cozy-industrial palette: deep indigo base (#0a0d3a, #1e2353), miner's-lantern amber-gold key light (#f0c040), with timber brown (#6b4a2b), copper (#c8772e), iron grey (#5a5f66), cool indigo stone (#3a4060); blurple (#5865f2) rim/bounce light. Single warm directional light from the upper-left, soft shadows falling lower-right, gentle ambient occlusion. Rounded soft geometry, chunky readable shapes, matte materials. NOT photorealistic, NO thick black outlines, NO neon, NO bright saturated red unless a crisis is requested, NO text, NOT Minecraft (say "voxel/blocky/cubic").

Subject: voxel mining drills and an excavator at work in an underground gallery.
Asset type: wide thematic tab banner, decorative header, 3:1 letterbox composition.
View: shallow 3/4 view, machinery offset to the RIGHT third.
Key details: a chunky cubic mechanical drill biting into indigo stone, a small excavator arm, exposed copper gears and pistons, faint amber sparks where the bit meets rock, a hint of steam; busy but cozy industrial feel.
Palette: indigo cavern stone, iron grey machinery, copper gears, amber spark glow, blurple rim light.
Lighting: single warm light from upper-left, soft shadows lower-right, gentle ambient occlusion.
Background: deep indigo cavern, LEFT third kept dark and empty (safe area), illustration slightly blurred and indigo-tinted.
Format: 1536x1024, framed for a clean 3:1 crop; generous margins.
Constraints: NO text, NO thick outlines, NOT Minecraft, decorative low-contrast background mood.
```
**Post-traitement** · recadrer 3:1 · dégradé indigo tiers gauche · PNG → WebP.

---

### Améliorations / Upgrades — `art/banners/tab-up.png`
**Usage** · en-tête onglet Améliorations · **Format** 1536x1024 → 3:1 · **Quality** High

**Prompt**
```
STYLE ANCHOR — Epicube Gestion "cozy voxel workshop":
cozy voxel game art, blocky cubic shapes, soft low-poly 3D render with gentle bevels and soft ambient occlusion, hand-crafted indie tycoon aesthetic. Warm cozy-industrial palette: deep indigo base (#0a0d3a, #1e2353), miner's-lantern amber-gold key light (#f0c040), with timber brown (#6b4a2b), copper (#c8772e), iron grey (#5a5f66), cool indigo stone (#3a4060); blurple (#5865f2) rim/bounce light. Single warm directional light from the upper-left, soft shadows falling lower-right, gentle ambient occlusion. Rounded soft geometry, chunky readable shapes, matte materials. NOT photorealistic, NO thick black outlines, NO neon, NO bright saturated red unless a crisis is requested, NO text, NOT Minecraft (say "voxel/blocky/cubic").

Subject: a blacksmith's anvil mid-upgrade, with amber enhancement sparks and glowing runes.
Asset type: wide thematic tab banner, decorative header, 3:1 letterbox composition.
View: shallow 3/4 view, anvil offset to the RIGHT third.
Key details: a chunky cubic iron anvil with a glowing amber pickaxe head resting on it, a small fountain of warm amber sparks, faint amber-gold rune glyphs floating softly above, a forge ember glow; satisfying "level-up" mood.
Palette: indigo forge background, iron grey anvil, amber sparks and runes, copper accents, blurple rim.
Lighting: single warm light from upper-left, soft shadows lower-right, gentle ambient occlusion.
Background: deep indigo forge, LEFT third kept dark and empty (safe area), illustration slightly blurred and indigo-tinted.
Format: 1536x1024, framed for a clean 3:1 crop; generous margins.
Constraints: NO text, NO thick outlines, NOT Minecraft, NO bright red, decorative low-contrast background mood.
```
**Post-traitement** · recadrer 3:1 · dégradé indigo tiers gauche · PNG → WebP.

---

### Gestion / Workforce — `art/banners/tab-gest.png`
**Usage** · en-tête onglet Gestion (mineurs / équipe) · **Format** 1536x1024 → 3:1 · **Quality** High

**Prompt**
```
STYLE ANCHOR — Epicube Gestion "cozy voxel workshop":
cozy voxel game art, blocky cubic shapes, soft low-poly 3D render with gentle bevels and soft ambient occlusion, hand-crafted indie tycoon aesthetic. Warm cozy-industrial palette: deep indigo base (#0a0d3a, #1e2353), miner's-lantern amber-gold key light (#f0c040), with timber brown (#6b4a2b), copper (#c8772e), iron grey (#5a5f66), cool indigo stone (#3a4060); blurple (#5865f2) rim/bounce light. Single warm directional light from the upper-left, soft shadows falling lower-right, gentle ambient occlusion. Rounded soft geometry, chunky readable shapes, matte materials. NOT photorealistic, NO thick black outlines, NO neon, NO bright saturated red unless a crisis is requested, NO text, NOT Minecraft (say "voxel/blocky/cubic").

Subject: a small team of cute blocky voxel miners working together near their barracks.
Asset type: wide thematic tab banner, decorative header, 3:1 letterbox composition.
View: shallow 3/4 view, the group offset to the RIGHT third.
Key details: two or three chunky low-poly miner characters with hard-hats and amber headlamps, a cozy timber barracks with a lit warm window, a wheelbarrow, a hanging lantern; friendly team-spirit mood, soft rounded characters.
Palette: indigo background, timber-brown barracks, iron grey tools, amber headlamp and window glow, blurple rim.
Lighting: single warm light from upper-left, soft shadows lower-right, gentle ambient occlusion.
Background: deep indigo, LEFT third kept dark and empty (safe area), illustration slightly blurred and indigo-tinted.
Format: 1536x1024, framed for a clean 3:1 crop; generous margins.
Constraints: NO text, NO thick outlines, NOT Minecraft, decorative low-contrast background mood.
```
**Post-traitement** · recadrer 3:1 · dégradé indigo tiers gauche · PNG → WebP.

---

### Usines / Factories — `art/banners/tab-fact.png`
**Usage** · en-tête onglet Usines (raffinage) · **Format** 1536x1024 → 3:1 · **Quality** High

**Prompt**
```
STYLE ANCHOR — Epicube Gestion "cozy voxel workshop":
cozy voxel game art, blocky cubic shapes, soft low-poly 3D render with gentle bevels and soft ambient occlusion, hand-crafted indie tycoon aesthetic. Warm cozy-industrial palette: deep indigo base (#0a0d3a, #1e2353), miner's-lantern amber-gold key light (#f0c040), with timber brown (#6b4a2b), copper (#c8772e), iron grey (#5a5f66), cool indigo stone (#3a4060); blurple (#5865f2) rim/bounce light. Single warm directional light from the upper-left, soft shadows falling lower-right, gentle ambient occlusion. Rounded soft geometry, chunky readable shapes, matte materials. NOT photorealistic, NO thick black outlines, NO neon, NO bright saturated red unless a crisis is requested, NO text, NOT Minecraft (say "voxel/blocky/cubic").

Subject: smoking voxel blast furnaces with a stream of molten amber metal being poured.
Asset type: wide thematic tab banner, decorative header, 3:1 letterbox composition.
View: shallow 3/4 view, furnaces offset to the RIGHT third.
Key details: chunky cubic blast furnaces with copper pipes, gentle puffs of indigo-grey smoke rising from stacks, a glowing amber stream of molten metal pouring into a mould, warm ember light inside the furnace mouths; hot but cozy foundry mood.
Palette: indigo background, iron grey and copper furnaces, amber molten metal glow, soft smoke, blurple rim.
Lighting: single warm light from upper-left, soft shadows lower-right, gentle ambient occlusion.
Background: deep indigo, LEFT third kept dark and empty (safe area), illustration slightly blurred and indigo-tinted.
Format: 1536x1024, framed for a clean 3:1 crop; generous margins.
Constraints: NO text, NO thick outlines, NOT Minecraft, NO bright red flames, decorative low-contrast background mood.
```
**Post-traitement** · recadrer 3:1 · dégradé indigo tiers gauche · PNG → WebP.

---

### Fabrique / Assembly — `art/banners/tab-manu.png`
**Usage** · en-tête onglet Fabrique (assemblage) · **Format** 1536x1024 → 3:1 · **Quality** High

**Prompt**
```
STYLE ANCHOR — Epicube Gestion "cozy voxel workshop":
cozy voxel game art, blocky cubic shapes, soft low-poly 3D render with gentle bevels and soft ambient occlusion, hand-crafted indie tycoon aesthetic. Warm cozy-industrial palette: deep indigo base (#0a0d3a, #1e2353), miner's-lantern amber-gold key light (#f0c040), with timber brown (#6b4a2b), copper (#c8772e), iron grey (#5a5f66), cool indigo stone (#3a4060); blurple (#5865f2) rim/bounce light. Single warm directional light from the upper-left, soft shadows falling lower-right, gentle ambient occlusion. Rounded soft geometry, chunky readable shapes, matte materials. NOT photorealistic, NO thick black outlines, NO neon, NO bright saturated red unless a crisis is requested, NO text, NOT Minecraft (say "voxel/blocky/cubic").

Subject: a voxel assembly line with conveyor belts carrying finished blocky parts.
Asset type: wide thematic tab banner, decorative header, 3:1 letterbox composition.
View: shallow 3/4 view, the conveyor line offset to the RIGHT third.
Key details: a chunky conveyor belt moving neatly stacked finished cubic components, a small robotic arm placing a part, copper rollers and iron framing, a tidy crate of finished goods with an amber highlight; orderly productive workshop mood.
Palette: indigo background, iron grey conveyor, copper rollers, amber highlights on finished parts, blurple rim.
Lighting: single warm light from upper-left, soft shadows lower-right, gentle ambient occlusion.
Background: deep indigo, LEFT third kept dark and empty (safe area), illustration slightly blurred and indigo-tinted.
Format: 1536x1024, framed for a clean 3:1 crop; generous margins.
Constraints: NO text, NO thick outlines, NOT Minecraft, decorative low-contrast background mood.
```
**Post-traitement** · recadrer 3:1 · dégradé indigo tiers gauche · PNG → WebP.

---

### R&D — `art/banners/tab-rd.png`
**Usage** · en-tête onglet Recherche & Développement · **Format** 1536x1024 → 3:1 · **Quality** High

**Prompt**
```
STYLE ANCHOR — Epicube Gestion "cozy voxel workshop":
cozy voxel game art, blocky cubic shapes, soft low-poly 3D render with gentle bevels and soft ambient occlusion, hand-crafted indie tycoon aesthetic. Warm cozy-industrial palette: deep indigo base (#0a0d3a, #1e2353), miner's-lantern amber-gold key light (#f0c040), with timber brown (#6b4a2b), copper (#c8772e), iron grey (#5a5f66), cool indigo stone (#3a4060); blurple (#5865f2) rim/bounce light. Single warm directional light from the upper-left, soft shadows falling lower-right, gentle ambient occlusion. Rounded soft geometry, chunky readable shapes, matte materials. NOT photorealistic, NO thick black outlines, NO neon, NO bright saturated red unless a crisis is requested, NO text, NOT Minecraft (say "voxel/blocky/cubic").

Subject: a cozy research laboratory with glowing flasks and a tech-tree board.
Asset type: wide thematic tab banner, decorative header, 3:1 letterbox composition.
View: shallow 3/4 view, the lab bench offset to the RIGHT third.
Key details: chunky cubic flasks and beakers with soft blurple-glowing liquid, a small pinboard showing a simple connected node tech-tree, a brass microscope, a warm desk lamp; a gentle blurple research glow contrasting the amber lamp; curious cozy-science mood.
Palette: indigo lab background, iron grey instruments, copper microscope, blurple flask glow, amber lamp warmth.
Lighting: single warm light from upper-left, soft shadows lower-right, gentle ambient occlusion.
Background: deep indigo, LEFT third kept dark and empty (safe area), illustration slightly blurred and indigo-tinted.
Format: 1536x1024, framed for a clean 3:1 crop; generous margins.
Constraints: NO text, NO thick outlines, NO neon, NOT Minecraft, decorative low-contrast background mood.
```
**Post-traitement** · recadrer 3:1 · dégradé indigo tiers gauche · doser la lueur blurple (rester sourd) · PNG → WebP.

---

### Contrats / Contracts — `art/banners/tab-contr.png`
**Usage** · en-tête onglet Contrats · **Format** 1536x1024 → 3:1 · **Quality** High

**Prompt**
```
STYLE ANCHOR — Epicube Gestion "cozy voxel workshop":
cozy voxel game art, blocky cubic shapes, soft low-poly 3D render with gentle bevels and soft ambient occlusion, hand-crafted indie tycoon aesthetic. Warm cozy-industrial palette: deep indigo base (#0a0d3a, #1e2353), miner's-lantern amber-gold key light (#f0c040), with timber brown (#6b4a2b), copper (#c8772e), iron grey (#5a5f66), cool indigo stone (#3a4060); blurple (#5865f2) rim/bounce light. Single warm directional light from the upper-left, soft shadows falling lower-right, gentle ambient occlusion. Rounded soft geometry, chunky readable shapes, matte materials. NOT photorealistic, NO thick black outlines, NO neon, NO bright saturated red unless a crisis is requested, NO text, NOT Minecraft (say "voxel/blocky/cubic").

Subject: a cozy job board pinned with rolled parchment contracts sealed with wax.
Asset type: wide thematic tab banner, decorative header, 3:1 letterbox composition.
View: shallow 3/4 front view of the board, content offset to the RIGHT third.
Key details: a timber-framed cork board with several blank rolled-up parchment scrolls (no readable text), each closed with a warm amber wax seal stamp, a small wax stamp tool and a feather quill resting nearby, a hanging lantern; trustworthy small-business mood.
Palette: indigo background, timber-brown board, parchment cream (muted), amber wax seals and lantern glow, blurple rim.
Lighting: single warm light from upper-left, soft shadows lower-right, gentle ambient occlusion.
Background: deep indigo, LEFT third kept dark and empty (safe area), illustration slightly blurred and indigo-tinted.
Format: 1536x1024, framed for a clean 3:1 crop; generous margins.
Constraints: NO text or writing on the parchment, NO thick outlines, NOT Minecraft, decorative low-contrast background mood.
```
**Post-traitement** · recadrer 3:1 · dégradé indigo tiers gauche · vérifier qu'aucun gribouillis de "texte" n'apparaît sur les parchemins (retoucher si besoin) · PNG → WebP.

---

### Ville / City — `art/banners/tab-ville.png`
**Usage** · en-tête onglet Ville · **Format** 1536x1024 → 3:1 · **Quality** High

**Prompt**
```
STYLE ANCHOR — Epicube Gestion "cozy voxel workshop":
cozy voxel game art, blocky cubic shapes, soft low-poly 3D render with gentle bevels and soft ambient occlusion, hand-crafted indie tycoon aesthetic. Warm cozy-industrial palette: deep indigo base (#0a0d3a, #1e2353), miner's-lantern amber-gold key light (#f0c040), with timber brown (#6b4a2b), copper (#c8772e), iron grey (#5a5f66), cool indigo stone (#3a4060); blurple (#5865f2) rim/bounce light. Single warm directional light from the upper-left, soft shadows falling lower-right, gentle ambient occlusion. Rounded soft geometry, chunky readable shapes, matte materials. NOT photorealistic, NO thick black outlines, NO neon, NO bright saturated red unless a crisis is requested, NO text, NOT Minecraft (say "voxel/blocky/cubic").

Subject: a distant skyline of a prosperous little voxel village at dusk.
Asset type: wide thematic tab banner, decorative header, 3:1 letterbox composition.
View: distant 3/4 skyline, village offset to the RIGHT third, foreground low and empty.
Key details: clusters of chunky cubic houses with pitched roofs and warmly lit amber windows, a small clock tower, gentle chimney smoke, soft rolling indigo hills behind; calm prosperous evening mood, the LEFT side fading into dark sky.
Palette: indigo dusk sky, timber-brown rooftops, iron grey stone, amber lit windows, blurple twilight rim.
Lighting: single warm light from upper-left, soft shadows lower-right, gentle ambient occlusion.
Background: deep indigo dusk, LEFT third kept dark and empty (safe area), illustration slightly blurred and indigo-tinted.
Format: 1536x1024, framed for a clean 3:1 crop; generous margins.
Constraints: NO text, NO thick outlines, NOT Minecraft, decorative low-contrast background mood.
```
**Post-traitement** · recadrer 3:1 · dégradé indigo tiers gauche · PNG → WebP.

---

### Concurrence / Competition — `art/banners/tab-conc.png`
**Usage** · en-tête onglet Concurrence · **Format** 1536x1024 → 3:1 · **Quality** High

**Prompt**
```
STYLE ANCHOR — Epicube Gestion "cozy voxel workshop":
cozy voxel game art, blocky cubic shapes, soft low-poly 3D render with gentle bevels and soft ambient occlusion, hand-crafted indie tycoon aesthetic. Warm cozy-industrial palette: deep indigo base (#0a0d3a, #1e2353), miner's-lantern amber-gold key light (#f0c040), with timber brown (#6b4a2b), copper (#c8772e), iron grey (#5a5f66), cool indigo stone (#3a4060); blurple (#5865f2) rim/bounce light. Single warm directional light from the upper-left, soft shadows falling lower-right, gentle ambient occlusion. Rounded soft geometry, chunky readable shapes, matte materials. NOT photorealistic, NO thick black outlines, NO neon, NO bright saturated red unless a crisis is requested, NO text, NOT Minecraft (say "voxel/blocky/cubic").

Subject: two rival blocky company crests facing off across a marketplace.
Asset type: wide thematic tab banner, decorative header, 3:1 letterbox composition.
View: symmetrical-ish face-off, the two shields offset to the RIGHT two-thirds.
Key details: two chunky cubic heraldic shields/crests (one amber-and-copper, one indigo-and-iron) tilted toward each other with a small gap of tension between them, a faint market-stall backdrop with awnings and crates; competitive but playful rivalry mood, NO bright red.
Palette: indigo marketplace background, copper and amber for one crest, iron grey and indigo for the other, blurple rim.
Lighting: single warm light from upper-left, soft shadows lower-right, gentle ambient occlusion.
Background: deep indigo, LEFT third kept dark and empty (safe area), illustration slightly blurred and indigo-tinted.
Format: 1536x1024, framed for a clean 3:1 crop; generous margins.
Constraints: NO text, NO heraldic letters, NO thick outlines, NO bright red, NOT Minecraft, decorative low-contrast background mood.
```
**Post-traitement** · recadrer 3:1 · dégradé indigo tiers gauche · PNG → WebP.

---

### Ferme / Farm — `art/banners/tab-ferme.png`
**Usage** · en-tête onglet Ferme · **Format** 1536x1024 → 3:1 · **Quality** High

**Prompt**
```
STYLE ANCHOR — Epicube Gestion "cozy voxel workshop":
cozy voxel game art, blocky cubic shapes, soft low-poly 3D render with gentle bevels and soft ambient occlusion, hand-crafted indie tycoon aesthetic. Warm cozy-industrial palette: deep indigo base (#0a0d3a, #1e2353), miner's-lantern amber-gold key light (#f0c040), with timber brown (#6b4a2b), copper (#c8772e), iron grey (#5a5f66), cool indigo stone (#3a4060); blurple (#5865f2) rim/bounce light. Single warm directional light from the upper-left, soft shadows falling lower-right, gentle ambient occlusion. Rounded soft geometry, chunky readable shapes, matte materials. NOT photorealistic, NO thick black outlines, NO neon, NO bright saturated red unless a crisis is requested, NO text, NOT Minecraft (say "voxel/blocky/cubic").

Subject: a warm pastoral voxel farm with crop fields, cubic animals and a barn.
Asset type: wide thematic tab banner, decorative header, 3:1 letterbox composition.
View: shallow 3/4 top-down field view, the barn offset to the RIGHT third.
Key details: tidy rows of blocky green-and-amber crops, a couple of cute cubic farm animals (a blocky cow and chicken), a timber barn with a warm lit window, a small fence and hay bales; sunny cozy pastoral mood with golden warmth.
Palette: indigo evening background, green crops, timber-brown barn, amber golden-hour warmth, blurple rim.
Lighting: single warm light from upper-left, soft shadows lower-right, gentle ambient occlusion.
Background: deep indigo, LEFT third kept dark and empty (safe area), illustration slightly blurred and indigo-tinted.
Format: 1536x1024, framed for a clean 3:1 crop; generous margins.
Constraints: NO text, NO thick outlines, NOT Minecraft, decorative low-contrast background mood.
```
**Post-traitement** · recadrer 3:1 · dégradé indigo tiers gauche · PNG → WebP.

---

### Logistique / Logistics — `art/banners/tab-logi.png`
**Usage** · en-tête onglet Logistique · **Format** 1536x1024 → 3:1 · **Quality** High

**Prompt**
```
STYLE ANCHOR — Epicube Gestion "cozy voxel workshop":
cozy voxel game art, blocky cubic shapes, soft low-poly 3D render with gentle bevels and soft ambient occlusion, hand-crafted indie tycoon aesthetic. Warm cozy-industrial palette: deep indigo base (#0a0d3a, #1e2353), miner's-lantern amber-gold key light (#f0c040), with timber brown (#6b4a2b), copper (#c8772e), iron grey (#5a5f66), cool indigo stone (#3a4060); blurple (#5865f2) rim/bounce light. Single warm directional light from the upper-left, soft shadows falling lower-right, gentle ambient occlusion. Rounded soft geometry, chunky readable shapes, matte materials. NOT photorealistic, NO thick black outlines, NO neon, NO bright saturated red unless a crisis is requested, NO text, NOT Minecraft (say "voxel/blocky/cubic").

Subject: a voxel transport hub with a truck, a cargo ship and a plane plus crates and a route map.
Asset type: wide thematic tab banner, decorative header, 3:1 letterbox composition.
View: shallow 3/4 view, vehicles and crates offset to the RIGHT third.
Key details: a chunky cubic delivery truck, a small cargo ship and a cargo plane grouped together, stacked voxel crates with amber highlights, a soft dotted route map line connecting points in the background; organized logistics-hub mood.
Palette: indigo background, iron grey vehicles, copper and timber crates, amber highlights, blurple route lines and rim.
Lighting: single warm light from upper-left, soft shadows lower-right, gentle ambient occlusion.
Background: deep indigo, LEFT third kept dark and empty (safe area), illustration slightly blurred and indigo-tinted.
Format: 1536x1024, framed for a clean 3:1 crop; generous margins.
Constraints: NO text, NO map labels, NO thick outlines, NOT Minecraft, decorative low-contrast background mood.
```
**Post-traitement** · recadrer 3:1 · dégradé indigo tiers gauche · PNG → WebP.

---

### Sac / Inventaire — `art/banners/tab-inv.png`
**Usage** · en-tête onglet Sac (inventaire) · **Format** 1536x1024 → 3:1 · **Quality** High

**Prompt**
```
STYLE ANCHOR — Epicube Gestion "cozy voxel workshop":
cozy voxel game art, blocky cubic shapes, soft low-poly 3D render with gentle bevels and soft ambient occlusion, hand-crafted indie tycoon aesthetic. Warm cozy-industrial palette: deep indigo base (#0a0d3a, #1e2353), miner's-lantern amber-gold key light (#f0c040), with timber brown (#6b4a2b), copper (#c8772e), iron grey (#5a5f66), cool indigo stone (#3a4060); blurple (#5865f2) rim/bounce light. Single warm directional light from the upper-left, soft shadows falling lower-right, gentle ambient occlusion. Rounded soft geometry, chunky readable shapes, matte materials. NOT photorealistic, NO thick black outlines, NO neon, NO bright saturated red unless a crisis is requested, NO text, NOT Minecraft (say "voxel/blocky/cubic").

Subject: an open voxel treasure chest overflowing with blocks and amber ore.
Asset type: wide thematic tab banner, decorative header, 3:1 letterbox composition.
View: shallow 3/4 view, the chest offset to the RIGHT third.
Key details: a chunky timber-and-iron chest with the lid open, brimming with cubic ore blocks and gems, a warm amber glow rising from inside, a few blocks spilling onto the ground, soft sparkles; rewarding "loot" mood.
Palette: indigo background, timber-brown and iron chest, amber ore glow and gold coins, copper trim, blurple rim.
Lighting: single warm light from upper-left, soft shadows lower-right, gentle ambient occlusion.
Background: deep indigo, LEFT third kept dark and empty (safe area), illustration slightly blurred and indigo-tinted.
Format: 1536x1024, framed for a clean 3:1 crop; generous margins.
Constraints: NO text, NO thick outlines, NOT Minecraft, decorative low-contrast background mood.
```
**Post-traitement** · recadrer 3:1 · dégradé indigo tiers gauche · PNG → WebP.

---

## Récapitulatif (14 bannières)

| Onglet | Fichier | Thème |
|---|---|---|
| Bilan | `art/banners/tab-dash.png` | Bureau de gestion cosy, registre, pièces, graphe relief |
| Pioches | `art/banners/tab-mine.png` | Établi mural de pioches voxel bois→diamant |
| Machines | `art/banners/tab-mach.png` | Foreuses/excavatrice en action, engrenages cuivre |
| Améliorations | `art/banners/tab-up.png` | Enclume + étincelles + runes ambre |
| Gestion | `art/banners/tab-gest.png` | Mineurs voxel au travail, baraquements |
| Usines | `art/banners/tab-fact.png` | Hauts-fourneaux fumants, coulée ambre |
| Fabrique | `art/banners/tab-manu.png` | Chaîne d'assemblage, convoyeurs, bras |
| R&D | `art/banners/tab-rd.png` | Labo cosy, fioles, arbre techno, lueur blurple |
| Contrats | `art/banners/tab-contr.png` | Tableau de parchemins scellés cire ambre |
| Ville | `art/banners/tab-ville.png` | Skyline village voxel prospère au loin |
| Concurrence | `art/banners/tab-conc.png` | Deux écussons rivaux, ambiance marché |
| Ferme | `art/banners/tab-ferme.png` | Champs + animaux cubiques + grange |
| Logistique | `art/banners/tab-logi.png` | Camion/navire/avion + caisses + carte routes |
| Sac | `art/banners/tab-inv.png` | Coffre voxel ouvert débordant d'ambre |
