# 03 — Fonds d'ambiance des 8 zones de minage

> Ces fonds habillent le **panneau gauche / l'arrière-plan** quand le joueur change de zone de minage (transition en **crossfade**). Ils sont **painterly, atmosphériques**, et volontairement **désaturés / teintés indigo** pour rester **sous le HUD** : l'illustration vit autour du contenu, jamais devant.
>
> **Plaine** = la **zone de départ** (la plus douce/accueillante) ; elle s'affiche en 1ᵉʳ dans le sélecteur. Ordre : Plaine → Mine → Forêt → Désert → Océan → Montagne → Nether → End.
>
> Chaque fond garde une **safe area centrale** propre/calme pour le **cube 3D interactif** et le **sélecteur de zone**. Tous partagent l'**ancre de style** (collée verbatim), la **même lumière chaude haut-gauche** et l'**angle iso** — mais chacun adopte l'**ambiance propre de sa zone**. Le **rouge** n'est autorisé que pour le **Nether** (couleur d'ambiance), nulle part ailleurs.
>
> Conseils transverses de post-traitement (s'appliquent aux 7) : désaturation modérée + teinte indigo + vignettage + flou léger possible → l'image reste lisible derrière le HUD ; la **safe area centrale** doit rester dégagée pour le cube et le sélecteur.

---

### Zone Plaine — `art/zones/zone-plaine.png`
**Usage** : fond de la zone de surface herbeuse — **zone de départ** des nouveaux joueurs (la plus douce et accueillante, légèrement plus lumineuse/ouverte que les autres tout en restant lisible sous le HUD). On y mine l'herbe, la terre, la glace et les **arbres basiques** (chêne, bouleau, sapin).
**Format** : 1536x1024 16:9 scène  ·  **Quality** : high
**Prompt** (copier-coller) :
```
STYLE ANCHOR — Epicube Gestion "cozy voxel workshop":
cozy voxel game art, blocky cubic shapes, soft low-poly 3D render with gentle bevels and soft ambient occlusion, hand-crafted indie tycoon aesthetic. Warm cozy-industrial palette: deep indigo base (#0a0d3a, #1e2353), miner's-lantern amber-gold key light (#f0c040), with timber brown (#6b4a2b), copper (#c8772e), iron grey (#5a5f66), cool indigo stone (#3a4060); blurple (#5865f2) rim/bounce light. Single warm directional light from the upper-left, soft shadows falling lower-right, gentle ambient occlusion. Rounded soft geometry, chunky readable shapes, matte materials. NOT photorealistic, NO thick black outlines, NO neon, NO bright saturated red unless a crisis is requested, NO text, NOT Minecraft (say "voxel/blocky/cubic").
Subject: a sunny cozy voxel grassland plain — gentle rolling cubic hills of soft green grass with visible dirt cross-sections, a few scattered chunky cubic trees (a rounded oak, a slim pale-barked birch, a conical spruce), tufts of tall grass and tiny wildflowers, a small calm pond with a rim of pale cubic ice at one edge, drifting pollen motes, a wide open friendly daytime sky. Welcoming "starting zone" feel, a touch brighter and more open than the other zones.
Asset type / use: painterly cozy game illustration, wide atmospheric ZONE BACKGROUND meant to sit BEHIND the HUD (slightly muted, indigo-tinted).
View / framing: wide gentle landscape; trees, hills and tall grass toward the EDGES/top, the CENTER kept calmer and clearer as a safe area for a 3D cube and a zone selector.
Key details: cubic grass blocks with dirt undersides, blocky oak/birch/spruce trees, tall-grass tufts, small wildflowers, a little pond with a pale-ice rim, soft pollen/butterfly motes, open welcoming mood; greens kept gently desaturated toward the indigo+amber palette.
Palette: muted meadow greens, soft dirt brown, deep indigo shadows, amber-gold sunlight, pale ice-blue accents, blurple ambient ; no neon, no bright reds (sauf crise)
Lighting / mood: warm amber sunlight from upper-left, cool blurple ambient in shade, bright, open, gentle and welcoming (it is the friendly starting zone).
Background: atmospheric scene, slightly desaturated and indigo-tinted for HUD readability; keep the CENTER calm (safe area for 3D cube + zone selector)
Format: 1536x1024 16:9, quality high
Constraints: blocky voxel cubic, NOT Minecraft, no text, no thick outlines
```
**Post-traitement** : désaturer les verts vers la charte + teinte indigo + vignettage léger (garder un poil plus de luminosité que les autres zones, c'est l'accueil) ; safe area centrale dégagée.

---

### Zone Mine — `art/zones/zone-mine.png`
**Usage** : fond de la zone souterraine (minerais & pierres).
**Format** : 1536x1024 16:9 scène  ·  **Quality** : high
**Prompt** (copier-coller) :
```
STYLE ANCHOR — Epicube Gestion "cozy voxel workshop":
cozy voxel game art, blocky cubic shapes, soft low-poly 3D render with gentle bevels and soft ambient occlusion, hand-crafted indie tycoon aesthetic. Warm cozy-industrial palette: deep indigo base (#0a0d3a, #1e2353), miner's-lantern amber-gold key light (#f0c040), with timber brown (#6b4a2b), copper (#c8772e), iron grey (#5a5f66), cool indigo stone (#3a4060); blurple (#5865f2) rim/bounce light. Single warm directional light from the upper-left, soft shadows falling lower-right, gentle ambient occlusion. Rounded soft geometry, chunky readable shapes, matte materials. NOT photorealistic, NO thick black outlines, NO neon, NO bright saturated red unless a crisis is requested, NO text, NOT Minecraft (say "voxel/blocky/cubic").
Subject: a cozy underground voxel mine cavern — timber-shored tunnels and supports (#6b4a2b), walls of cool indigo stone (#3a4060) laced with glowing amber and copper ore veins (#f0c040, #c8772e), hanging lanterns, a few mine carts on rails, pickaxes leaning, wooden crates.
Asset type / use: painterly cozy game illustration, wide atmospheric ZONE BACKGROUND meant to sit BEHIND the HUD (slightly muted, indigo-tinted).
View / framing: wide environment; rich detail toward the EDGES/top, the CENTER kept calmer and clearer as a safe area for a 3D cube and a zone selector.
Key details: warm lantern pools, glowing ore veins, drifting dust, copper pipes, cozy underground industrial mood.
Palette: deep indigo, amber-gold veins, timber brown, copper, iron grey, cool indigo stone, blurple bounce ; no neon, no bright reds (sauf crise)
Lighting / mood: warm amber lantern key from upper-left, cool blurple ambient in shadows, cozy and inviting underground.
Background: atmospheric scene, slightly desaturated and indigo-tinted for HUD readability; keep the CENTER calm (safe area for 3D cube + zone selector)
Format: 1536x1024 16:9, quality high
Constraints: blocky voxel cubic, NOT Minecraft, no text, no thick outlines
```
**Post-traitement** : désaturer + teinter indigo + vignettage ; safe area centrale dégagée. Sert aussi de référence d'ambiance pour les autres zones (même lumière).

---

### Zone Forêt — `art/zones/zone-foret.png`
**Usage** : fond de la zone forestière.
**Format** : 1536x1024 16:9 scène  ·  **Quality** : high
**Prompt** (copier-coller) :
```
STYLE ANCHOR — Epicube Gestion "cozy voxel workshop":
cozy voxel game art, blocky cubic shapes, soft low-poly 3D render with gentle bevels and soft ambient occlusion, hand-crafted indie tycoon aesthetic. Warm cozy-industrial palette: deep indigo base (#0a0d3a, #1e2353), miner's-lantern amber-gold key light (#f0c040), with timber brown (#6b4a2b), copper (#c8772e), iron grey (#5a5f66), cool indigo stone (#3a4060); blurple (#5865f2) rim/bounce light. Single warm directional light from the upper-left, soft shadows falling lower-right, gentle ambient occlusion. Rounded soft geometry, chunky readable shapes, matte materials. NOT photorealistic, NO thick black outlines, NO neon, NO bright saturated red unless a crisis is requested, NO text, NOT Minecraft (say "voxel/blocky/cubic").
Subject: a lush cozy voxel forest — chunky cubic tree trunks (#6b4a2b) with rounded blocky leafy canopies, soft ferns and mossy cubic boulders, a small clearing, warm sunlight filtered through the foliage in dappled shafts.
Asset type / use: painterly cozy game illustration, wide atmospheric ZONE BACKGROUND meant to sit BEHIND the HUD (slightly muted, indigo-tinted).
View / framing: wide environment; dense foliage toward the EDGES/top, CENTER kept calmer and clearer as a safe area for a 3D cube and zone selector.
Key details: cubic trees, soft moss, floating spores/pollen motes, warm golden light filtering through leaves, cozy woodland mood; greens kept gently desaturated toward the indigo+amber palette.
Palette: muted forest greens, deep indigo shadows, amber-gold sunbeams, timber brown trunks, blurple ambient ; no neon, no bright reds (sauf crise)
Lighting / mood: warm amber filtered sunlight from upper-left, cool blurple ambient in shade, peaceful and cozy.
Background: atmospheric scene, slightly desaturated and indigo-tinted for HUD readability; keep the CENTER calm (safe area for 3D cube + zone selector)
Format: 1536x1024 16:9, quality high
Constraints: blocky voxel cubic, NOT Minecraft, no text, no thick outlines
```
**Post-traitement** : désaturer les verts vers la charte + teinte indigo + vignettage ; safe area centrale.

---

### Zone Désert — `art/zones/zone-desert.png`
**Usage** : fond de la zone désertique.
**Format** : 1536x1024 16:9 scène  ·  **Quality** : high
**Prompt** (copier-coller) :
```
STYLE ANCHOR — Epicube Gestion "cozy voxel workshop":
cozy voxel game art, blocky cubic shapes, soft low-poly 3D render with gentle bevels and soft ambient occlusion, hand-crafted indie tycoon aesthetic. Warm cozy-industrial palette: deep indigo base (#0a0d3a, #1e2353), miner's-lantern amber-gold key light (#f0c040), with timber brown (#6b4a2b), copper (#c8772e), iron grey (#5a5f66), cool indigo stone (#3a4060); blurple (#5865f2) rim/bounce light. Single warm directional light from the upper-left, soft shadows falling lower-right, gentle ambient occlusion. Rounded soft geometry, chunky readable shapes, matte materials. NOT photorealistic, NO thick black outlines, NO neon, NO bright saturated red unless a crisis is requested, NO text, NOT Minecraft (say "voxel/blocky/cubic").
Subject: a warm cozy voxel desert — rolling cubic sand dunes in terracotta and amber, chunky blocky cacti, a few terracotta-and-copper rock outcrops and a small ruin, a low warm sun near the horizon, a faint shimmering mirage in the distance.
Asset type / use: painterly cozy game illustration, wide atmospheric ZONE BACKGROUND meant to sit BEHIND the HUD (slightly muted, indigo-tinted).
View / framing: wide environment; dunes and props toward the EDGES, CENTER kept calmer and clearer as a safe area for a 3D cube and zone selector.
Key details: cubic dunes, blocky cacti, terracotta (#c8772e-ish) and sandy ambers, heat-shimmer mirage, drifting sand wisps, cozy warm stillness; sky kept indigo-leaning toward dusk.
Palette: terracotta, sandy amber-gold, deep indigo dusk sky, copper rock, iron grey, blurple ambient ; no neon, no bright reds (sauf crise)
Lighting / mood: low warm amber sun from upper-left, long soft shadows lower-right, cool blurple ambient, warm and serene.
Background: atmospheric scene, slightly desaturated and indigo-tinted for HUD readability; keep the CENTER calm (safe area for 3D cube + zone selector)
Format: 1536x1024 16:9, quality high
Constraints: blocky voxel cubic, NOT Minecraft, no text, no thick outlines
```
**Post-traitement** : maintenir le ciel vers l'indigo (crépuscule) + teinte indigo + vignettage ; safe area centrale.

---

### Zone Océan — `art/zones/zone-ocean.png`
**Usage** : fond de la zone côtière/océanique.
**Format** : 1536x1024 16:9 scène  ·  **Quality** : high
**Prompt** (copier-coller) :
```
STYLE ANCHOR — Epicube Gestion "cozy voxel workshop":
cozy voxel game art, blocky cubic shapes, soft low-poly 3D render with gentle bevels and soft ambient occlusion, hand-crafted indie tycoon aesthetic. Warm cozy-industrial palette: deep indigo base (#0a0d3a, #1e2353), miner's-lantern amber-gold key light (#f0c040), with timber brown (#6b4a2b), copper (#c8772e), iron grey (#5a5f66), cool indigo stone (#3a4060); blurple (#5865f2) rim/bounce light. Single warm directional light from the upper-left, soft shadows falling lower-right, gentle ambient occlusion. Rounded soft geometry, chunky readable shapes, matte materials. NOT photorealistic, NO thick black outlines, NO neon, NO bright saturated red unless a crisis is requested, NO text, NOT Minecraft (say "voxel/blocky/cubic").
Subject: a cozy voxel coast and ocean — deep blue cubic waves with blocky foam crests and soft sea spray, a small timber jetty or rocky shore, a buoy or two, gentle mist/haze on the water, warm amber light glinting on the wave tops.
Asset type / use: painterly cozy game illustration, wide atmospheric ZONE BACKGROUND meant to sit BEHIND the HUD (slightly muted, indigo-tinted).
View / framing: wide seascape; waves and shore props toward the EDGES, CENTER kept calmer and clearer as a safe area for a 3D cube and zone selector.
Key details: cubic waves, blocky foam, sea spray motes, a timber jetty (#6b4a2b), warm amber sun-glints on a deep warmed-blue sea, cozy maritime calm.
Palette: deep warmed ocean blue, indigo depths, amber-gold glints, timber brown, iron grey, blurple ambient ; no neon, no bright reds (sauf crise)
Lighting / mood: warm amber light from upper-left catching the wave tops, cool blurple ambient in the troughs, calm and breezy.
Background: atmospheric scene, slightly desaturated and indigo-tinted for HUD readability; keep the CENTER calm (safe area for 3D cube + zone selector)
Format: 1536x1024 16:9, quality high
Constraints: blocky voxel cubic, NOT Minecraft, no text, no thick outlines
```
**Post-traitement** : réchauffer le bleu vers la charte + teinte indigo + vignettage ; safe area centrale.

---

### Zone Montagne — `art/zones/zone-montagne.png`
**Usage** : fond de la zone montagneuse / haute altitude.
**Format** : 1536x1024 16:9 scène  ·  **Quality** : high
**Prompt** (copier-coller) :
```
STYLE ANCHOR — Epicube Gestion "cozy voxel workshop":
cozy voxel game art, blocky cubic shapes, soft low-poly 3D render with gentle bevels and soft ambient occlusion, hand-crafted indie tycoon aesthetic. Warm cozy-industrial palette: deep indigo base (#0a0d3a, #1e2353), miner's-lantern amber-gold key light (#f0c040), with timber brown (#6b4a2b), copper (#c8772e), iron grey (#5a5f66), cool indigo stone (#3a4060); blurple (#5865f2) rim/bounce light. Single warm directional light from the upper-left, soft shadows falling lower-right, gentle ambient occlusion. Rounded soft geometry, chunky readable shapes, matte materials. NOT photorealistic, NO thick black outlines, NO neon, NO bright saturated red unless a crisis is requested, NO text, NOT Minecraft (say "voxel/blocky/cubic").
Subject: a cozy voxel snowy mountain — chunky snow-capped cubic peaks, slabs of pale blue ice, a small cave mouth revealing clusters of blocky amethyst geodes glowing soft purple, drifting high-altitude mist, a few timber climbing supports.
Asset type / use: painterly cozy game illustration, wide atmospheric ZONE BACKGROUND meant to sit BEHIND the HUD (slightly muted, indigo-tinted).
View / framing: wide alpine vista; peaks and ice toward the EDGES/top, CENTER kept calmer and clearer as a safe area for a 3D cube and zone selector.
Key details: cubic snow, pale ice (#3a4060-leaning), blocky amethyst geodes with soft inner glow, cold thin mist warmed by a touch of amber, crisp and serene; cold tones rebalanced with amber-gold key light so it stays cozy not bleak.
Palette: pale ice blue, deep indigo, snowy white, soft amethyst purple, amber-gold warm light, iron grey, blurple ambient ; no neon, no bright reds (sauf crise)
Lighting / mood: warm amber key light from upper-left warming the cold scene, cool blurple ambient in shadows, crisp, lofty, serene.
Background: atmospheric scene, slightly desaturated and indigo-tinted for HUD readability; keep the CENTER calm (safe area for 3D cube + zone selector)
Format: 1536x1024 16:9, quality high
Constraints: blocky voxel cubic, NOT Minecraft, no text, no thick outlines
```
**Post-traitement** : garder l'équilibre froid réchauffé d'ambre + teinte indigo + vignettage ; safe area centrale.

---

### Zone Nether — `art/zones/zone-nether.png`
**Usage** : fond de la zone infernale (le seul fond où le rouge est autorisé, comme couleur d'ambiance).
**Format** : 1536x1024 16:9 scène  ·  **Quality** : high
**Prompt** (copier-coller) :
```
STYLE ANCHOR — Epicube Gestion "cozy voxel workshop":
cozy voxel game art, blocky cubic shapes, soft low-poly 3D render with gentle bevels and soft ambient occlusion, hand-crafted indie tycoon aesthetic. Warm cozy-industrial palette: deep indigo base (#0a0d3a, #1e2353), miner's-lantern amber-gold key light (#f0c040), with timber brown (#6b4a2b), copper (#c8772e), iron grey (#5a5f66), cool indigo stone (#3a4060); blurple (#5865f2) rim/bounce light. Single warm directional light from the upper-left, soft shadows falling lower-right, gentle ambient occlusion. Rounded soft geometry, chunky readable shapes, matte materials. NOT photorealistic, NO thick black outlines, NO neon, NO bright saturated red unless a crisis is requested, NO text, NOT Minecraft (say "voxel/blocky/cubic").
Subject: a stylized voxel nether cavern — dark cubic basalt formations, slow glowing pools and rivers of lava casting a warm red-orange glow, rising embers, a dim red haze, blocky obsidian columns; oppressive and otherworldly but stylized and readable, NOT gory.
Asset type / use: painterly cozy game illustration, wide atmospheric ZONE BACKGROUND meant to sit BEHIND the HUD (slightly muted, indigo-tinted). (Red is ALLOWED here as zone ambiance.)
View / framing: wide cavern; basalt and lava toward the EDGES/bottom, CENTER kept calmer and clearer as a safe area for a 3D cube and zone selector.
Key details: cubic basalt (#5a5f66 dark), glowing lava (amber-into-red glow), drifting embers, dark red haze, obsidian pillars; keep it stylized and atmospheric rather than harsh — reds are deep and smoky, not bright neon.
Palette: dark basalt grey, deep indigo, smoky red-orange lava glow, amber-gold embers, obsidian, blurple ambient ; red ALLOWED here (ambiance), no neon
Lighting / mood: warm lava glow as a low secondary light plus the amber key from upper-left, cool blurple rim for contrast, ominous but stylized and cozy-readable.
Background: atmospheric scene, slightly desaturated and indigo-tinted for HUD readability; keep the CENTER calm (safe area for 3D cube + zone selector)
Format: 1536x1024 16:9, quality high
Constraints: blocky voxel cubic, NOT Minecraft, no text, no thick outlines, red kept deep and smoky (no bright neon red)
```
**Post-traitement** : doser le rouge (profond/fumé, pas néon) + teinte indigo modérée + vignettage ; safe area centrale dégagée (le cube doit rester lisible malgré la lueur rouge).

---

### Zone End — `art/zones/zone-end.png`
**Usage** : fond de la zone du « vide » cosmique (zone de fin/élite).
**Format** : 1536x1024 16:9 scène  ·  **Quality** : high
**Prompt** (copier-coller) :
```
STYLE ANCHOR — Epicube Gestion "cozy voxel workshop":
cozy voxel game art, blocky cubic shapes, soft low-poly 3D render with gentle bevels and soft ambient occlusion, hand-crafted indie tycoon aesthetic. Warm cozy-industrial palette: deep indigo base (#0a0d3a, #1e2353), miner's-lantern amber-gold key light (#f0c040), with timber brown (#6b4a2b), copper (#c8772e), iron grey (#5a5f66), cool indigo stone (#3a4060); blurple (#5865f2) rim/bounce light. Single warm directional light from the upper-left, soft shadows falling lower-right, gentle ambient occlusion. Rounded soft geometry, chunky readable shapes, matte materials. NOT photorealistic, NO thick black outlines, NO neon, NO bright saturated red unless a crisis is requested, NO text, NOT Minecraft (say "voxel/blocky/cubic").
Subject: an ethereal voxel cosmic void — pale floating cubic islands of light stone drifting in a starry violet-indigo void, tall dark blocky obsidian pillars, soft purple and blurple aurora wisps, scattered amber star-points, a strange weightless calm.
Asset type / use: painterly cozy game illustration, wide atmospheric ZONE BACKGROUND meant to sit BEHIND the HUD (slightly muted, indigo-tinted).
View / framing: wide void scene; floating islands and pillars toward the EDGES, CENTER kept calmer and clearer as a safe area for a 3D cube and zone selector.
Key details: pale floating cubic islands, obsidian pillars, violet-indigo starfield, soft blurple aurora, occasional warm amber glints, eerie but serene and beautiful.
Palette: violet-indigo void, pale island stone, deep indigo, blurple aurora, sparse amber-gold stars, iron grey ; no neon, no bright reds (sauf crise)
Lighting / mood: soft amber key from upper-left on the islands, strong blurple/violet ambient and rim, weightless, ethereal, otherworldly calm.
Background: atmospheric scene, slightly desaturated and indigo-tinted for HUD readability; keep the CENTER calm (safe area for 3D cube + zone selector)
Format: 1536x1024 16:9, quality high
Constraints: blocky voxel cubic, NOT Minecraft, no text, no thick outlines
```
**Post-traitement** : teinte indigo/violet + vignettage léger (le fond est déjà sombre) ; safe area centrale dégagée.

---

> **Cohérence des 8 zones** : même ancre, **même lumière chaude haut-gauche**, même angle, même safe area centrale. Seules l'ambiance et la palette locale varient. Vérifier en crossfade que les 8 fonds « tiennent » ensemble (luminosité et désaturation comparables une fois sous le HUD). La Plaine peut rester légèrement plus claire (zone d'accueil) mais doit rester dans la même famille.
