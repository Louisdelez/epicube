# 02 — Écrans spéciaux

> Les grandes illustrations « plein cadre » de Epicube Gestion : connexion, chargement, rapport hors-ligne, victoire, faillite. Toutes en **illustration painterly cozy game illustration**, scènes d'ambiance, **16:9 sauf mention**, avec une **safe area** réservée au texte/formulaire (ajouté en CSS) — **jamais de texte dans l'image**.
>
> Toutes partagent l'**ancre de style** (collée verbatim), la **même lumière chaude haut-gauche**, et la **même palette indigo + ambre**. Seule la **faillite** introduit du rouge sobre (`#ff6b6b`), car c'est le seul moment dramatique autorisé.

---

### Hero de connexion — `art/screens/login-hero.png`
**Usage** : grande illustration de l'écran de login (le panneau de connexion se pose dessus, en CSS). **Sert aussi de source au fond de jeu flouté** (voir dérivé plus bas).
**Format** : 1536x1024 16:9 scène  ·  **Quality** : high
**Prompt** (copier-coller) :
```
STYLE ANCHOR — Epicube Gestion "cozy voxel workshop":
cozy voxel game art, blocky cubic shapes, soft low-poly 3D render with gentle bevels and soft ambient occlusion, hand-crafted indie tycoon aesthetic. Warm cozy-industrial palette: deep indigo base (#0a0d3a, #1e2353), miner's-lantern amber-gold key light (#f0c040), with timber brown (#6b4a2b), copper (#c8772e), iron grey (#5a5f66), cool indigo stone (#3a4060); blurple (#5865f2) rim/bounce light. Single warm directional light from the upper-left, soft shadows falling lower-right, gentle ambient occlusion. Rounded soft geometry, chunky readable shapes, matte materials. NOT photorealistic, NO thick black outlines, NO neon, NO bright saturated red unless a crisis is requested, NO text, NOT Minecraft (say "voxel/blocky/cubic").
Subject: a large cozy isometric diorama of a voxel mine seen from outside AND in cutaway cross-section — timber-shored tunnels and galleries (#6b4a2b beams), glowing amber ore veins (#f0c040) running through cool indigo stone (#3a4060), small filled mine carts on rails, hanging lanterns casting warm pools of light; the cubic foreman mascot stands in the foreground (lower-right) gesturing toward the mine.
Asset type / use: painterly cozy game illustration, wide atmospheric login background scene.
View / framing: isometric 3/4 diorama, the rich mine detail concentrated in the right and top portions; the LEFT THIRD (or the BOTTOM third) kept calmer / darker as negative space for a login panel.
Key details: layered depth, soft vignette in the corners, dust motes in the lantern light, copper pipes, warm cozy underground atmosphere.
Palette: deep indigo base, amber-gold lantern glow, timber brown, copper, iron grey, cool indigo stone, blurple bounce ; no neon, no bright reds (sauf crise)
Lighting / mood: warm amber lanterns as key light from upper-left, cool blurple ambient bounce in the shadows, inviting and magical.
Background: atmospheric scene; keep a calm negative area on the LEFT (or BOTTOM) for the login panel (safe area)
Format: 1536x1024 16:9, quality high
Constraints: blocky voxel cubic, NOT Minecraft, no text, no thick outlines
```
**Post-traitement** : garder la **safe area** gauche/bas propre (le panneau de login vient en CSS). **Image-ancre de l'univers** : la conserver précieusement.

#### Dérivé — fond de jeu flouté — `art/screens/app-bg-blur.png`
**Usage** : arrière-plan général de l'app pendant le jeu (derrière le HUD). **N'est PAS une nouvelle génération** : c'est `login-hero.png` retraité.
**Post-traitement (uniquement)** : prendre `login-hero.png` → **flou gaussien fort** → **désaturation** → **teinte indigo** (#0a0d3a) → ramener à **~10 % d'opacité** au-dessus du fond indigo de l'app (vignettage + dégradé radial déjà en place). Aucun prompt à générer.

---

### Splash de chargement — `art/screens/loading-splash.png`
**Usage** : écran de chargement initial. Logo + mascotte centrés ; le bas reçoit une « astuce de gestion » + une barre de progression, **en CSS**.
**Format** : 1536x1024 16:9 scène  ·  **Quality** : high
**Prompt** (copier-coller) :
```
STYLE ANCHOR — Epicube Gestion "cozy voxel workshop":
cozy voxel game art, blocky cubic shapes, soft low-poly 3D render with gentle bevels and soft ambient occlusion, hand-crafted indie tycoon aesthetic. Warm cozy-industrial palette: deep indigo base (#0a0d3a, #1e2353), miner's-lantern amber-gold key light (#f0c040), with timber brown (#6b4a2b), copper (#c8772e), iron grey (#5a5f66), cool indigo stone (#3a4060); blurple (#5865f2) rim/bounce light. Single warm directional light from the upper-left, soft shadows falling lower-right, gentle ambient occlusion. Rounded soft geometry, chunky readable shapes, matte materials. NOT photorealistic, NO thick black outlines, NO neon, NO bright saturated red unless a crisis is requested, NO text, NOT Minecraft (say "voxel/blocky/cubic").
Subject: a simple, calm loading screen — the cubic foreman mascot standing next to the glowing amber cubic-ore-block-and-pickaxe brand emblem, both centered in the upper-middle; a clean uncluttered cozy scene, a few floating cubic ore bits and soft lantern glow around them.
Asset type / use: painterly cozy game illustration, centered splash composition.
View / framing: mascot + emblem centered in the UPPER-CENTER; the BOTTOM THIRD kept clean and calm as negative space for a tip line and a progress bar (safe area).
Key details: minimal background clutter, soft amber glow halo behind the emblem, gentle floating dust motes, cozy and patient mood.
Palette: deep indigo base, amber-gold glow, copper, iron grey, blurple bounce ; no neon, no bright reds (sauf crise)
Lighting / mood: warm amber key light upper-left, cool blurple ambient, soft and welcoming, restful.
Background: atmospheric but simple; keep the BOTTOM third clean for tip + progress bar (safe area)
Format: 1536x1024 16:9, quality high
Constraints: blocky voxel cubic, NOT Minecraft, no text, no thick outlines
```
**Post-traitement** : safe area basse stricte (astuce + barre). Réutiliser `foreman-base.png` + `logo.png`.

---

### Rapport hors-ligne — `art/screens/offline-report.png`
**Usage** : modale « pendant ton absence » au retour du joueur. Les chiffres (gains, minerai extrait) sont posés dessus **en CSS** dans un cadre réservé.
**Format** : 1024x1024 (carré, modale)  ·  **Quality** : high
**Prompt** (copier-coller) :
```
STYLE ANCHOR — Epicube Gestion "cozy voxel workshop":
cozy voxel game art, blocky cubic shapes, soft low-poly 3D render with gentle bevels and soft ambient occlusion, hand-crafted indie tycoon aesthetic. Warm cozy-industrial palette: deep indigo base (#0a0d3a, #1e2353), miner's-lantern amber-gold key light (#f0c040), with timber brown (#6b4a2b), copper (#c8772e), iron grey (#5a5f66), cool indigo stone (#3a4060); blurple (#5865f2) rim/bounce light. Single warm directional light from the upper-left, soft shadows falling lower-right, gentle ambient occlusion. Rounded soft geometry, chunky readable shapes, matte materials. NOT photorealistic, NO thick black outlines, NO neon, NO bright saturated red unless a crisis is requested, NO text, NOT Minecraft (say "voxel/blocky/cubic").
Subject: a cozy nighttime "while you were away" scene — the cubic foreman mascot handing over a small clipboard/report, standing in a mine that clearly kept working overnight: mine carts now full of glowing amber ore, lit lanterns, a small stack of crates, a faint moon or starry indigo sky above the entrance.
Asset type / use: painterly cozy game illustration, square modal illustration.
View / framing: mascot in the LOWER portion holding the report, the night mine scene behind/above; keep a clean panel-shaped area in the MIDDLE/UPPER region for the numbers (safe area).
Key details: full carts (#f0c040 ore), warm lantern pools against cool indigo night, sleepy cozy nocturnal mood, a tiny owl or moon for charm.
Palette: deep indigo night base, amber-gold lanterns, copper, iron grey, blurple moonlight bounce ; no neon, no bright reds (sauf crise)
Lighting / mood: warm amber lantern key from upper-left, cool blurple moonlight ambient, calm restful night, rewarding.
Background: atmospheric night scene; keep a clean rectangular area for stats (safe area)
Format: 1024x1024 square, quality high
Constraints: blocky voxel cubic, NOT Minecraft, no text, no thick outlines
```
**Post-traitement** : réserver le cadre central/haut pour les chiffres. Réutiliser `foreman-base.png`. (Variante 16:9 possible si la modale est large.)

---

### Victoire / jalon majeur — `art/screens/victory.png`
**Usage** : écran de victoire ou de jalon majeur (palier de Ville maximal, gros contrat). Triomphal et chaleureux.
**Format** : 1536x1024 16:9 scène  ·  **Quality** : high
**Prompt** (copier-coller) :
```
STYLE ANCHOR — Epicube Gestion "cozy voxel workshop":
cozy voxel game art, blocky cubic shapes, soft low-poly 3D render with gentle bevels and soft ambient occlusion, hand-crafted indie tycoon aesthetic. Warm cozy-industrial palette: deep indigo base (#0a0d3a, #1e2353), miner's-lantern amber-gold key light (#f0c040), with timber brown (#6b4a2b), copper (#c8772e), iron grey (#5a5f66), cool indigo stone (#3a4060); blurple (#5865f2) rim/bounce light. Single warm directional light from the upper-left, soft shadows falling lower-right, gentle ambient occlusion. Rounded soft geometry, chunky readable shapes, matte materials. NOT photorealistic, NO thick black outlines, NO neon, NO bright saturated red unless a crisis is requested, NO text, NOT Minecraft (say "voxel/blocky/cubic").
Subject: a triumphant victory scene — the cubic foreman mascot standing proudly (arms up or thumbs-up) in the foreground, a rain of amber-gold cubic coins and soft cubic confetti (amber, blurple, green #35ed7e) falling around him, a prosperous brightly-lit voxel mine and small town glowing in the background with full carts and busy lanterns.
Asset type / use: painterly cozy game illustration, wide celebratory hero scene.
View / framing: mascot prominent in the lower-center foreground, prosperous mine/town behind, confetti and coins filling the upper space; keep a calmer band at TOP or BOTTOM for a celebratory message (safe area).
Key details: cascading amber coins (#f0c040), cubic confetti, beams of warm light, flags/bunting on the town, joyful abundance, everything glowing and warm.
Palette: deep indigo base, abundant amber-gold, copper, iron grey, blurple and green confetti ; no neon, no bright reds (sauf crise)
Lighting / mood: strong warm amber key from upper-left, blurple rim, soft shadows, jubilant, triumphant, cozy.
Background: atmospheric triumphant scene; keep a calm band for the headline (safe area)
Format: 1536x1024 16:9, quality high
Constraints: blocky voxel cubic, NOT Minecraft, no text, no thick outlines
```
**Post-traitement** : safe area pour le titre. Réutiliser `foreman-base.png` (cohérent avec `foreman-proud`/`foreman-party`).

---

### Faillite — `art/screens/bankruptcy.png`
**Usage** : écran de faillite / game-over économique. **LE seul moment dramatique** de tout le jeu : palette froide, mélancolique mais jamais cruel (reste cozy).
**Format** : 1536x1024 16:9 scène  ·  **Quality** : high
**Prompt** (copier-coller) :
```
STYLE ANCHOR — Epicube Gestion "cozy voxel workshop":
cozy voxel game art, blocky cubic shapes, soft low-poly 3D render with gentle bevels and soft ambient occlusion, hand-crafted indie tycoon aesthetic. Warm cozy-industrial palette: deep indigo base (#0a0d3a, #1e2353), miner's-lantern amber-gold key light (#f0c040), with timber brown (#6b4a2b), copper (#c8772e), iron grey (#5a5f66), cool indigo stone (#3a4060); blurple (#5865f2) rim/bounce light. Single warm directional light from the upper-left, soft shadows falling lower-right, gentle ambient occlusion. Rounded soft geometry, chunky readable shapes, matte materials. NOT photorealistic, NO thick black outlines, NO neon, NO bright saturated red unless a crisis is requested, NO text, NOT Minecraft (say "voxel/blocky/cubic").
Subject: a melancholic bankruptcy scene — a cold, desaturated, abandoned voxel mine: lanterns gone dark, empty rusting mine carts, boarded-up shoring, the amber ore veins now dull and grey; the cubic foreman mascot stands small and worried in the foreground (sweat-drop, slumped shoulders), light rain falling. A few sober muted red accents (#ff6b6b) only — a tilted "closed" wooden sign shape, a small red warning lantern — kept minimal.
Asset type / use: painterly cozy game illustration, wide somber scene (THIS IS THE ONLY crisis screen).
View / framing: worried mascot in the lower-center foreground, the dim abandoned mine behind; keep a calm area at TOP or LEFT for the message (safe area).
Key details: COLD desaturated palette, dimmed cool indigo and grey tones, faint drizzle, puddles with soft blurple reflections, dead lanterns, ONLY a couple of muted red (#ff6b6b) accents, no harsh saturated red, mood is sad-but-gentle, never cruel, still cozy.
Palette: cold desaturated indigo and grey, dull timber, iron grey, faint blurple, SPARSE muted red #ff6b6b accents (allowed here, crisis)
Lighting / mood: weak cool overcast light, faint amber on a single dying lantern, soft rain, melancholic, somber but tender.
Background: atmospheric somber scene; keep a calm area for the message (safe area)
Format: 1536x1024 16:9, quality high
Constraints: blocky voxel cubic, NOT Minecraft, no text, no thick outlines, red used ONLY sparingly as crisis accent
```
**Post-traitement** : safe area pour le message. Réutiliser `foreman-base.png` / cohérent avec `foreman-debt`. Vérifier que le rouge reste **ponctuel et désaturé** (sinon le détonner casse le ton cozy).
