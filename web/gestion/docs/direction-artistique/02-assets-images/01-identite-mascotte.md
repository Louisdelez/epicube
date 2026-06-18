# 01 — Identité de marque & mascotte « le Contremaître »

> Le **Contremaître** est le visage de Epicube Gestion : un guide d'onboarding qui présente les mécaniques aux premiers tours, **réagit aux états de jeu** (grève, dette, level-up, contrat honoré) via un simple changement d'expression dans un coin, et sert d'**avatar de marque** (login, splash, écrans spéciaux).
>
> **Règle de comportement** : il ne doit **JAMAIS** être intrusif type Navi/Clippy — pas de pop-up qui bloque, pas de réplique non sollicitée à répétition. Il apparaît au bon moment, dit l'essentiel, s'efface. Il est **opt-out complet** via le réglage `mt_reduce` (mode sobre : la mascotte est masquée, on garde le texte).
>
> Toutes les images partagent l'**ancre de style** (collée verbatim en tête de chaque prompt) + la **même lumière haut-gauche** + les **mêmes proportions**. Les expressions **réutilisent l'image-ancre en entrée** : on ne redessine jamais le personnage, on ne change que la pose/le visage.

---

### Contremaître — modèle de base / image-ancre — `art/mascot/foreman-base.png`
**Usage** : référence maîtresse du personnage. **Ne s'affiche pas telle quelle** : sert d'image d'entrée réutilisée pour générer TOUTES les autres poses/expressions afin de garrantir la cohérence (même tête, même salopette, même pioche).
**Format** : 1024x1024 transparent (post)  ·  **Quality** : high
**Prompt** (copier-coller) :
```
STYLE ANCHOR — Epicube Gestion "cozy voxel workshop":
cozy voxel game art, blocky cubic shapes, soft low-poly 3D render with gentle bevels and soft ambient occlusion, hand-crafted indie tycoon aesthetic. Warm cozy-industrial palette: deep indigo base (#0a0d3a, #1e2353), miner's-lantern amber-gold key light (#f0c040), with timber brown (#6b4a2b), copper (#c8772e), iron grey (#5a5f66), cool indigo stone (#3a4060); blurple (#5865f2) rim/bounce light. Single warm directional light from the upper-left, soft shadows falling lower-right, gentle ambient occlusion. Rounded soft geometry, chunky readable shapes, matte materials. NOT photorealistic, NO thick black outlines, NO neon, NO bright saturated red unless a crisis is requested, NO text, NOT Minecraft (say "voxel/blocky/cubic").
Subject: friendly cubic mine foreman mascot — a chunky rounded little miner with a big square head, warm welcoming smile, rosy cheeks, small dot eyes; wearing a hard hat with a tiny glowing amber lantern-lamp on the front, copper-buttoned brown work overalls over a simple shirt, sturdy boots; holding a small stubby pickaxe with a copper head resting on his shoulder.
Asset type / use: soft low-poly 3D character render, master reference / model sheet anchor for all future poses.
View / framing: front-facing, full body, standing relaxed and centered, feet visible, generous empty margin all around.
Key details: rounded blocky proportions (big head, short stocky body), copper buttons (#c8772e) on timber-brown overalls (#6b4a2b), iron-grey hard hat (#5a5f66) with amber lamp glow (#f0c040), matte materials, gentle bevels, soft ambient occlusion in the creases.
Palette: deep indigo, amber-gold, timber brown, copper, iron grey, blurple rim light ; no neon, no bright reds (sauf crise)
Lighting / mood: single warm amber key light from upper-left, cool blurple rim light on the right edge, soft shadow lower-right, friendly and approachable.
Background: transparent (mock only), centered, generous margin
Format: 1024x1024 transparent, quality high
Constraints: blocky voxel cubic, NOT Minecraft, no text, no thick outlines
```
**Post-traitement** : détourage propre en transparence, recadrage centré. **C'est l'image-ancre** : la conserver en source et la réinjecter en entrée de chaque prompt d'expression ci-dessous avec la consigne « same mascot, new expression, do not redesign ».

---

### Contremaître — expression NEUTRE — `art/mascot/foreman-neutral.png`
**Usage** : état par défaut / accueil onboarding, coin du panneau, bulles de tutoriel.
**Format** : 1024x1024 transparent (post)  ·  **Quality** : high
**Prompt** (copier-coller) :
```
STYLE ANCHOR — Epicube Gestion "cozy voxel workshop":
cozy voxel game art, blocky cubic shapes, soft low-poly 3D render with gentle bevels and soft ambient occlusion, hand-crafted indie tycoon aesthetic. Warm cozy-industrial palette: deep indigo base (#0a0d3a, #1e2353), miner's-lantern amber-gold key light (#f0c040), with timber brown (#6b4a2b), copper (#c8772e), iron grey (#5a5f66), cool indigo stone (#3a4060); blurple (#5865f2) rim/bounce light. Single warm directional light from the upper-left, soft shadows falling lower-right, gentle ambient occlusion. Rounded soft geometry, chunky readable shapes, matte materials. NOT photorealistic, NO thick black outlines, NO neon, NO bright saturated red unless a crisis is requested, NO text, NOT Minecraft (say "voxel/blocky/cubic").
Subject: the SAME cubic mine foreman mascot from the provided reference image — same mascot, new expression, do not redesign. Calm, friendly, neutral face with a soft small smile, looking forward attentively, one hand resting at his side, pickaxe on his shoulder.
Asset type / use: soft low-poly 3D character render, bust / upper-body portrait expression sheet.
View / framing: bust portrait (head, shoulders and chest), front-facing, centered, generous margin.
Key details: keep identical hard hat with amber lamp, copper buttons, timber-brown overalls; relaxed welcoming default pose.
Palette: deep indigo, amber-gold, timber brown, copper, iron grey, blurple rim light ; no neon, no bright reds (sauf crise)
Lighting / mood: single warm amber key light upper-left, cool blurple rim on the right, soft lower-right shadow, calm and reassuring.
Background: transparent (mock only), centered, generous margin
Format: 1024x1024 transparent, quality high
Constraints: blocky voxel cubic, NOT Minecraft, no text, no thick outlines
```
**Post-traitement** : détourage transparence. **Réutiliser l'image-ancre `foreman-base.png` en entrée.** Même cadrage de buste pour toutes les expressions (cohérence d'alignement à l'écran).

---

### Contremaître — expression HEUREUSE — `art/mascot/foreman-happy.png`
**Usage** : félicitations, action réussie, achat validé, retour positif léger.
**Format** : 1024x1024 transparent (post)  ·  **Quality** : high
**Prompt** (copier-coller) :
```
STYLE ANCHOR — Epicube Gestion "cozy voxel workshop":
cozy voxel game art, blocky cubic shapes, soft low-poly 3D render with gentle bevels and soft ambient occlusion, hand-crafted indie tycoon aesthetic. Warm cozy-industrial palette: deep indigo base (#0a0d3a, #1e2353), miner's-lantern amber-gold key light (#f0c040), with timber brown (#6b4a2b), copper (#c8772e), iron grey (#5a5f66), cool indigo stone (#3a4060); blurple (#5865f2) rim/bounce light. Single warm directional light from the upper-left, soft shadows falling lower-right, gentle ambient occlusion. Rounded soft geometry, chunky readable shapes, matte materials. NOT photorealistic, NO thick black outlines, NO neon, NO bright saturated red unless a crisis is requested, NO text, NOT Minecraft (say "voxel/blocky/cubic").
Subject: the SAME cubic mine foreman mascot from the provided reference image — same mascot, new expression, do not redesign. Big warm happy smile, eyes squinting cheerfully, rosy cheeks, slight upbeat tilt of the head, a tiny amber sparkle near his lamp.
Asset type / use: soft low-poly 3D character render, bust / upper-body portrait expression sheet.
View / framing: bust portrait (head, shoulders and chest), front-facing, centered, generous margin.
Key details: keep identical hard hat with amber lamp, copper buttons, timber-brown overalls; joyful but cozy, not over-excited.
Palette: deep indigo, amber-gold, timber brown, copper, iron grey, blurple rim light ; no neon, no bright reds (sauf crise)
Lighting / mood: single warm amber key light upper-left, cool blurple rim on the right, soft lower-right shadow, cheerful and warm.
Background: transparent (mock only), centered, generous margin
Format: 1024x1024 transparent, quality high
Constraints: blocky voxel cubic, NOT Minecraft, no text, no thick outlines
```
**Post-traitement** : détourage transparence. **Réutiliser `foreman-base.png` en entrée**, même cadrage de buste.

---

### Contremaître — expression GRÈVE / ALARMÉ — `art/mascot/foreman-strike.png`
**Usage** : événement « grève » des ouvriers, mécontentement, production bloquée.
**Format** : 1024x1024 transparent (post)  ·  **Quality** : high
**Prompt** (copier-coller) :
```
STYLE ANCHOR — Epicube Gestion "cozy voxel workshop":
cozy voxel game art, blocky cubic shapes, soft low-poly 3D render with gentle bevels and soft ambient occlusion, hand-crafted indie tycoon aesthetic. Warm cozy-industrial palette: deep indigo base (#0a0d3a, #1e2353), miner's-lantern amber-gold key light (#f0c040), with timber brown (#6b4a2b), copper (#c8772e), iron grey (#5a5f66), cool indigo stone (#3a4060); blurple (#5865f2) rim/bounce light. Single warm directional light from the upper-left, soft shadows falling lower-right, gentle ambient occlusion. Rounded soft geometry, chunky readable shapes, matte materials. NOT photorealistic, NO thick black outlines, NO neon, NO bright saturated red unless a crisis is requested, NO text, NOT Minecraft (say "voxel/blocky/cubic").
Subject: the SAME cubic mine foreman mascot from the provided reference image — same mascot, new expression, do not redesign. Alarmed and annoyed expression, frowning slightly with raised eyebrows, arms crossed firmly over his chest, lips pressed, a small puff of frustration; pickaxe set aside.
Asset type / use: soft low-poly 3D character render, bust / upper-body portrait expression sheet.
View / framing: bust portrait (head, shoulders, crossed arms visible), front-facing, centered, generous margin.
Key details: keep identical hard hat with amber lamp, copper buttons, timber-brown overalls; tense but still cozy and stylized, NOT angry-violent.
Palette: deep indigo, amber-gold, timber brown, copper, iron grey, blurple rim light ; no neon, no bright reds (sauf crise)
Lighting / mood: single warm amber key light upper-left, cool blurple rim on the right, soft lower-right shadow, tense and disgruntled but gentle.
Background: transparent (mock only), centered, generous margin
Format: 1024x1024 transparent, quality high
Constraints: blocky voxel cubic, NOT Minecraft, no text, no thick outlines
```
**Post-traitement** : détourage transparence. **Réutiliser `foreman-base.png` en entrée**, même cadrage de buste.

---

### Contremaître — expression DETTE / INQUIET — `art/mascot/foreman-debt.png`
**Usage** : dette qui monte, faillite approchante (avertissement), trésorerie dans le rouge.
**Format** : 1024x1024 transparent (post)  ·  **Quality** : high
**Prompt** (copier-coller) :
```
STYLE ANCHOR — Epicube Gestion "cozy voxel workshop":
cozy voxel game art, blocky cubic shapes, soft low-poly 3D render with gentle bevels and soft ambient occlusion, hand-crafted indie tycoon aesthetic. Warm cozy-industrial palette: deep indigo base (#0a0d3a, #1e2353), miner's-lantern amber-gold key light (#f0c040), with timber brown (#6b4a2b), copper (#c8772e), iron grey (#5a5f66), cool indigo stone (#3a4060); blurple (#5865f2) rim/bounce light. Single warm directional light from the upper-left, soft shadows falling lower-right, gentle ambient occlusion. Rounded soft geometry, chunky readable shapes, matte materials. NOT photorealistic, NO thick black outlines, NO neon, NO bright saturated red unless a crisis is requested, NO text, NOT Minecraft (say "voxel/blocky/cubic").
Subject: the SAME cubic mine foreman mascot from the provided reference image — same mascot, new expression, do not redesign. Worried, anxious face with a nervous little smile, one tiny cartoon sweat-drop on his temple, one hand rubbing the back of his neck, slightly hunched shoulders.
Asset type / use: soft low-poly 3D character render, bust / upper-body portrait expression sheet.
View / framing: bust portrait (head, shoulders, one hand near neck), front-facing, centered, generous margin.
Key details: keep identical hard hat with amber lamp, copper buttons, timber-brown overalls; gently worried, sympathetic, not panicked.
Palette: deep indigo, amber-gold, timber brown, copper, iron grey, blurple rim light ; no neon, no bright reds (sauf crise)
Lighting / mood: single warm amber key light upper-left, cool blurple rim on the right, soft lower-right shadow, slightly dimmer, uneasy but cozy.
Background: transparent (mock only), centered, generous margin
Format: 1024x1024 transparent, quality high
Constraints: blocky voxel cubic, NOT Minecraft, no text, no thick outlines
```
**Post-traitement** : détourage transparence. **Réutiliser `foreman-base.png` en entrée**, même cadrage de buste.

---

### Contremaître — expression FIER — `art/mascot/foreman-proud.png`
**Usage** : level-up de la Ville, nouvelle pioche débloquée, palier de progression.
**Format** : 1024x1024 transparent (post)  ·  **Quality** : high
**Prompt** (copier-coller) :
```
STYLE ANCHOR — Epicube Gestion "cozy voxel workshop":
cozy voxel game art, blocky cubic shapes, soft low-poly 3D render with gentle bevels and soft ambient occlusion, hand-crafted indie tycoon aesthetic. Warm cozy-industrial palette: deep indigo base (#0a0d3a, #1e2353), miner's-lantern amber-gold key light (#f0c040), with timber brown (#6b4a2b), copper (#c8772e), iron grey (#5a5f66), cool indigo stone (#3a4060); blurple (#5865f2) rim/bounce light. Single warm directional light from the upper-left, soft shadows falling lower-right, gentle ambient occlusion. Rounded soft geometry, chunky readable shapes, matte materials. NOT photorealistic, NO thick black outlines, NO neon, NO bright saturated red unless a crisis is requested, NO text, NOT Minecraft (say "voxel/blocky/cubic").
Subject: the SAME cubic mine foreman mascot from the provided reference image — same mascot, new expression, do not redesign. Proud confident grin, chest puffed up, giving a clear thumbs-up with one hand, chin slightly raised, satisfied look.
Asset type / use: soft low-poly 3D character render, bust / upper-body portrait expression sheet.
View / framing: bust portrait (head, shoulders, thumbs-up hand visible), front-facing, centered, generous margin.
Key details: keep identical hard hat with amber lamp, copper buttons, timber-brown overalls; proud and encouraging, warm.
Palette: deep indigo, amber-gold, timber brown, copper, iron grey, blurple rim light ; no neon, no bright reds (sauf crise)
Lighting / mood: single warm amber key light upper-left, cool blurple rim on the right, soft lower-right shadow, triumphant and warm.
Background: transparent (mock only), centered, generous margin
Format: 1024x1024 transparent, quality high
Constraints: blocky voxel cubic, NOT Minecraft, no text, no thick outlines
```
**Post-traitement** : détourage transparence. **Réutiliser `foreman-base.png` en entrée**, même cadrage de buste.

---

### Contremaître — expression FÊTE — `art/mascot/foreman-party.png`
**Usage** : contrat honoré, jalon majeur, événement positif célébré.
**Format** : 1024x1024 transparent (post)  ·  **Quality** : high
**Prompt** (copier-coller) :
```
STYLE ANCHOR — Epicube Gestion "cozy voxel workshop":
cozy voxel game art, blocky cubic shapes, soft low-poly 3D render with gentle bevels and soft ambient occlusion, hand-crafted indie tycoon aesthetic. Warm cozy-industrial palette: deep indigo base (#0a0d3a, #1e2353), miner's-lantern amber-gold key light (#f0c040), with timber brown (#6b4a2b), copper (#c8772e), iron grey (#5a5f66), cool indigo stone (#3a4060); blurple (#5865f2) rim/bounce light. Single warm directional light from the upper-left, soft shadows falling lower-right, gentle ambient occlusion. Rounded soft geometry, chunky readable shapes, matte materials. NOT photorealistic, NO thick black outlines, NO neon, NO bright saturated red unless a crisis is requested, NO text, NOT Minecraft (say "voxel/blocky/cubic").
Subject: the SAME cubic mine foreman mascot from the provided reference image — same mascot, new expression, do not redesign. Joyful celebration, both arms raised up, mouth open in a happy cheer, eyes bright; small cubic confetti in amber-gold, blurple and green falling around him.
Asset type / use: soft low-poly 3D character render, bust / upper-body portrait expression sheet.
View / framing: bust portrait (head, shoulders, both raised arms visible), front-facing, centered, generous margin for confetti.
Key details: keep identical hard hat with amber lamp, copper buttons, timber-brown overalls; festive, warm, confetti are small soft cubes (#f0c040, #5865f2, #35ed7e).
Palette: deep indigo, amber-gold, timber brown, copper, iron grey, blurple rim light, soft green confetti ; no neon, no bright reds (sauf crise)
Lighting / mood: single warm amber key light upper-left, cool blurple rim on the right, soft lower-right shadow, festive and triumphant.
Background: transparent (mock only), centered, generous margin
Format: 1024x1024 transparent, quality high
Constraints: blocky voxel cubic, NOT Minecraft, no text, no thick outlines
```
**Post-traitement** : détourage transparence (attention à garder les confettis détachés du personnage ou les détourer ensemble). **Réutiliser `foreman-base.png` en entrée**, même cadrage de buste.

---

### Logo / icône d'app — `art/brand/logo.png`
**Usage** : icône d'application, en-tête de marque, écran de chargement, partages.
**Format** : 1024x1024 transparent (post)  ·  **Quality** : high
**Prompt** (copier-coller) :
```
STYLE ANCHOR — Epicube Gestion "cozy voxel workshop":
cozy voxel game art, blocky cubic shapes, soft low-poly 3D render with gentle bevels and soft ambient occlusion, hand-crafted indie tycoon aesthetic. Warm cozy-industrial palette: deep indigo base (#0a0d3a, #1e2353), miner's-lantern amber-gold key light (#f0c040), with timber brown (#6b4a2b), copper (#c8772e), iron grey (#5a5f66), cool indigo stone (#3a4060); blurple (#5865f2) rim/bounce light. Single warm directional light from the upper-left, soft shadows falling lower-right, gentle ambient occlusion. Rounded soft geometry, chunky readable shapes, matte materials. NOT photorealistic, NO thick black outlines, NO neon, NO bright saturated red unless a crisis is requested, NO text, NOT Minecraft (say "voxel/blocky/cubic").
Subject: a clean square app emblem — a glowing amber-gold cubic ore block (#f0c040) as the centerpiece, with a crossed pickaxe and a miner's lantern arranged in front of it; chunky, bold, simple silhouette.
Asset type / use: small clean app icon / logo emblem, single centered symbol, must read clearly at small sizes.
View / framing: front-facing slightly 3/4, single centered symbol inside an implied rounded-square composition, generous margin.
Key details: amber ore block glowing softly, copper-headed pickaxe (#c8772e), iron lantern (#5a5f66) with a warm amber flame; bold readable shapes, minimal internal detail.
Palette: deep indigo, amber-gold key, copper, iron grey, blurple rim ; no neon, no bright reds (sauf crise)
Lighting / mood: warm amber glow from the central block, blurple rim, soft lower-right shadow, iconic and friendly.
Background: transparent (mock only), centered, generous margin
Format: 1024x1024 transparent, quality high
Constraints: blocky voxel cubic, NOT Minecraft, no text, no thick outlines, simple enough to scale down
```
**Post-traitement** : détourage transparence. Tester la lisibilité à petite taille (64–128 px) ; simplifier une 2e itération si le pictogramme se brouille.

---

### Wordmark — `art/brand/wordmark.png`
**Usage** : bandeau de marque horizontal (login, en-tête). Le texte « EPICUBE GESTION » est **ajouté en CSS** ; l'image ne contient QUE le visuel (mascotte + pictogramme) et réserve l'espace du texte.
**Format** : 1536x1024 16:9 (post : recadrage horizontal) transparent  ·  **Quality** : high
**Prompt** (copier-coller) :
```
STYLE ANCHOR — Epicube Gestion "cozy voxel workshop":
cozy voxel game art, blocky cubic shapes, soft low-poly 3D render with gentle bevels and soft ambient occlusion, hand-crafted indie tycoon aesthetic. Warm cozy-industrial palette: deep indigo base (#0a0d3a, #1e2353), miner's-lantern amber-gold key light (#f0c040), with timber brown (#6b4a2b), copper (#c8772e), iron grey (#5a5f66), cool indigo stone (#3a4060); blurple (#5865f2) rim/bounce light. Single warm directional light from the upper-left, soft shadows falling lower-right, gentle ambient occlusion. Rounded soft geometry, chunky readable shapes, matte materials. NOT photorealistic, NO thick black outlines, NO neon, NO bright saturated red unless a crisis is requested, NO text, NOT Minecraft (say "voxel/blocky/cubic").
Subject: a horizontal brand lockup — the cubic foreman mascot (same mascot, do not redesign) standing on the LEFT next to the amber cubic-ore-block-and-crossed-pickaxe emblem, both grouped tightly on the left third; the RIGHT two-thirds is intentionally EMPTY negative space reserved for a title that will be added later.
Asset type / use: brand lockup / wordmark plate, visual elements only, text added in CSS afterwards.
View / framing: wide horizontal composition, mascot + emblem locked on the left, large clean empty area on the right, vertically centered.
Key details: keep the mascot's hard hat amber lamp, copper buttons, timber overalls; emblem with glowing amber ore block; absolutely no lettering anywhere.
Palette: deep indigo, amber-gold, copper, iron grey, blurple rim ; no neon, no bright reds (sauf crise)
Lighting / mood: warm amber key upper-left, blurple rim, soft lower-right shadow, polished and inviting.
Background: transparent (mock only), left-grouped, large empty right area
Format: 1536x1024 16:9, quality high
Constraints: blocky voxel cubic, NOT Minecraft, NO text at all (text comes from CSS), no thick outlines
```
**Post-traitement** : détourage transparence ; recadrer en bandeau ; **vérifier en CSS** que « EPICUBE GESTION » tient dans la zone vide de droite (safe area). Réutiliser `foreman-base.png` pour la mascotte et `logo.png` pour l'emblème en cohérence.

---

### Favicon — `art/brand/favicon.png`
**Usage** : favicon navigateur / petite icône système. Version ultra-simplifiée du logo, lisible à **32 px**.
**Format** : 1024x1024 transparent (post → export 32/64/128 px)  ·  **Quality** : medium
**Prompt** (copier-coller) :
```
STYLE ANCHOR — Epicube Gestion "cozy voxel workshop":
cozy voxel game art, blocky cubic shapes, soft low-poly 3D render with gentle bevels and soft ambient occlusion, hand-crafted indie tycoon aesthetic. Warm cozy-industrial palette: deep indigo base (#0a0d3a, #1e2353), miner's-lantern amber-gold key light (#f0c040), with timber brown (#6b4a2b), copper (#c8772e), iron grey (#5a5f66), cool indigo stone (#3a4060); blurple (#5865f2) rim/bounce light. Single warm directional light from the upper-left, soft shadows falling lower-right, gentle ambient occlusion. Rounded soft geometry, chunky readable shapes, matte materials. NOT photorealistic, NO thick black outlines, NO neon, NO bright saturated red unless a crisis is requested, NO text, NOT Minecraft (say "voxel/blocky/cubic").
Subject: an ultra-simplified favicon version of the brand emblem — a single glowing amber-gold cubic ore block (#f0c040) with one small copper pickaxe diagonally across it; maximum simplicity, bold silhouette, no fine detail.
Asset type / use: tiny favicon icon, single centered symbol, must stay readable at 32 px.
View / framing: front-facing, single bold symbol centered, large margin, minimal internal detail.
Key details: one amber cube, one copper pickaxe, soft bevel, that's it — instantly recognizable as a small icon.
Palette: amber-gold, copper, deep indigo behind, blurple rim ; no neon, no bright reds (sauf crise)
Lighting / mood: warm amber glow, soft shadow, simple and iconic.
Background: transparent (mock only), centered, large margin
Format: 1024x1024 transparent, quality medium
Constraints: blocky voxel cubic, NOT Minecraft, no text, no thick outlines, extremely simple for tiny sizes
```
**Post-traitement** : détourage transparence ; réduire à 128/64/32 px et **vérifier la lisibilité réelle à 32 px** (re-simplifier si le pictogramme se brouille). Dériver de `logo.png` pour la cohérence.

---

## Ordre de génération (important)

1. **`foreman-base.png` d'abord** — c'est l'image-ancre du personnage. La valider (proportions, casque/lampe, salopette, pioche) AVANT tout le reste.
2. **Les 6 expressions ensuite**, chacune en **réutilisant `foreman-base.png` en entrée** + la consigne « same mascot, new expression, do not redesign », même cadrage de buste, même lumière. On ne change qu'**une variable** (le visage/la pose) à la fois.
3. **`logo.png`**, puis **`wordmark.png`** (réutilise mascotte + logo) et **`favicon.png`** (dérive du logo) — la chaîne logo → wordmark → favicon garde l'emblème identique d'un fichier à l'autre.
