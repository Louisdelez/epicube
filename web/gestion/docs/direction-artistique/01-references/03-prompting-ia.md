# 03 — Référence : Prompting IA (GPT-image / DALL·E & Suno)

> Méthodologie de génération (le « comment » des prompts). Les prompts définitifs des assets sont dans `02-assets-images/` et `03-assets-audio/` ; ce fichier explique la technique.

---

## PARTIE A — IMAGES (GPT-image OpenAI / DALL·E, 2025-2026)

### A.0 — Paramètres du modèle
- **size** : portrait `1024x1536`, paysage `1536x1024`, carré `1024x1024`, jusqu'à 2K. Arêtes multiples de 16, ratio ≤ 3:1.
- **quality** : `low` (itération), `medium` (équilibre), `high` (texte fin + détail → icônes denses, écrans).
- **background** : `opaque` par défaut ; la **vraie transparence se fait en post** (détourage) même si on écrit « transparent ». Sujet centré + marges = découpe facile.
- **n** : variantes par appel.

### A.1 — Structure d'un bon prompt
Ordre constant : `style/medium → sujet → détails clés → composition/cadrage → palette → éclairage → ambiance → contraintes/format`. Inclure l'**usage prévu** (« game icon », « UI panel »). 5-7 descripteurs, 30-80 mots, langage naturel, contraintes critiques tôt. Préciser point de vue, placement, matériaux concrets.

### A.2 — Cohérence d'une série : le « Style Anchor »
Rédiger **un paragraphe d'ancre** et le **coller en tête de CHAQUE prompt** (pas de mémoire inter-session). L'ancre décrit style/medium, palette, éclairage, *forbidden looks*, mood. → C'est exactement notre `00-fondamentaux/04-style-anchors-et-conventions.md`.

Contrôle couleur : hex OU noms ; **contraintes négatives** indispensables (« no neon, no bright reds »). Cohérence inter-images : générer une **image-ancre** puis la **réutiliser en entrée** (« same character/building, new scene, do not redesign ») ; répéter la liste de préservation ; itérer **une variable à la fois**.

### A.3 — Spécificités assets de jeu
- **Fond transparent** : « clean white background / transparent (mock only), subject centered, generous margin » → **détourer en post**.
- **Vignette iso** : « isometric 3/4 top-down view, single building centered » — même angle sur toute la série.
- **Tuile seamless** : « seamless tile, 512×512, edges wrap perfectly » + vérifier les bords à la main.
- **Sprite sheet** : « character model sheet showing idle/walk/mine poses » (+ nettoyage pixel-editor).
- **Icônes en lot** : « 3×3 grid of 9 icons » (nombres impairs en carré = plus fiable), même poids visuel, lister les 9 sujets.
- **Bannière/écran** : 16:9, **safe area** texte explicite (« leave the left third empty for UI text overlay ») — texte ajouté en CSS, pas dans l'image.

| Asset | Ratio | Fond | Contrainte clé |
|---|---|---|---|
| Icône | 1:1 | transparent (post) | poids visuel constant |
| Vignette bâtiment | 1:1 | transparent (post) | angle iso identique |
| Tuile terrain | 1:1 | as-is | seamless + check bords |
| Bannière/écran | 16:9 | scène | safe area texte, quality high |
| Mascotte/portrait | 1:1 ou 2:3 | transparent/scène | image-ancre réutilisée |

### A.4 — Pièges
- **Texte dans l'image** : à éviter (DALL·E gère mal). Préférer CSS. Si indispensable : entre guillemets, MAJUSCULES, < 5 mots, quality high.
- **Copyright Minecraft** : **ne jamais écrire « Minecraft »** → « voxel/blocky/cubic ». Pas de « creeper/Steve », marques, logos.
- **Cohérence perso/bâtiment** : image-ancre en entrée + « same X, do not redesign ».
- **Itération** : base propre → petits changements ciblés → versionner les fichiers.
- **Séquencement** : mascotte/persos d'abord (fixe le ton) → UI/icônes (lisibles en petit) → fonds/bannières en dernier (doivent reculer).

### A.5 — Template image
```
[STYLE ANCHOR — collé verbatim]
Subject: <quoi, 1 phrase précise>
Asset type / use: <game icon | isometric building tile | banner | mascot portrait | seamless tile | sprite sheet>
View / framing: <isometric 3/4 | front-facing | wide scene>, centered, <safe area si besoin>
Key details: <matériaux, props>
Palette: <hex/noms de l'ancre> ; no neon, no bright reds
Lighting / mood: <warm soft directional light, cozy…>
Detail level: <clean minimal | richly detailed>
Background: <transparent (mock only), generous margin | atmospheric scene>
Format: <1024x1024 | 1536x1024 16:9>, quality <high si texte/détail>
Constraints: blocky voxel cubic, NOT Minecraft, no text, no thick outlines
```

---

## PARTIE B — MUSIQUE (Suno v4.5 / v5+, 2025-2026)

### B.1 — Structure d'un prompt
1. **« Style of music »** : genre(s) + instruments + mood + **BPM exact** + tonalité + production (champ déterminant).
2. **Title** : court, indice de série.
3. **Lyrics + balises** `[Intro][Verse][Drop][Instrumental][Outro]` : pour de l'instrumental, lyrics **vide** ou `[Instrumental]`.
4. **Mode instrumental** : toggle ON + « instrumental, no vocals » dans le style.
5. **Exclude styles** : « vocals, lyrics, singing, sudden tempo changes, dramatic ending ».

### B.2 — Fond loopable instrumental
Template : `[genre] background music, instrumental, no vocals, consistent energy, no intro, no outro, seamless loop, exactly [N] BPM, steady rhythm, no dramatic changes, non-intrusive, supporting role`.
- **BPM exact** > fourchette (exploration 70-90, casual/idle 85-120, action/crise 140-170).
- **Loopable** : bannir « building/climax/drop/crescendo » ; jingle = « button ending » (fin nette).
- **Réalité du loop** : trimmer en DAW pour le point exact → WAV → OGG 128-192 kbps.
- **Variations cohérentes** : garder thème mélodique + palette d'instruments, ne faire varier que rythme/énergie (calme → moyen → intense).

### B.3 — Vocabulaire de style (cosy-industriel/minier)
- Genres : lo-fi, ambient, cinematic, orchestral léger, folk acoustique, chiptune, industrial, « cozy idle-game soundtrack ».
- Cosy : soft marimba, gentle piano, warm acoustic guitar, glockenspiel, brushed drums, mellow, hopeful.
- Industriel : clanking metallic percussion, anvil hits, rhythmic machine clanks, mechanical hum, cave reverb (doser : « subtle »).
- Tension : intense drums, dramatic strings, ominous low synths, urgent.
- Victoire : triumphant fanfare, bright brass, celebratory, short and punchy.
- Production : polished, clean mix, broadcast quality.

### B.4 — Bonnes pratiques
- **Voix parasites** : toggle Instrumental ON + « instrumental, no vocals » tôt + lyrics `[Instrumental]` + exclude « vocals, singing, humming, choir ».
- **Cohérence OST** : palette d'instruments partagée + moods cohérents + même production + même tonalité de famille ; réutiliser une **Persona** (v4.5+).
- Longueur via **Extend** ; **stems** séparés (WAV) pour mixer dynamiquement ; pas de noms d'artistes.

### B.5 — Template Suno
```
TITLE: <nom court>
INSTRUMENTAL: ON
STYLE: Genre · Mood · Instruments · Tempo (exactly N BPM) · Key · Use (background, seamless loop, no intro/outro) · Production (polished) · Negative inline (no vocals, no dramatic ending)
LYRICS: [Instrumental]
EXCLUDE STYLES: vocals, singing, humming, choir, lyrics, abrupt ending
```

---

## Récap (à appliquer en écrivant la bible)
1. Verrouiller **UNE ancre image** + **UNE persona Suno** (`04-style-anchors`) réutilisées partout.
2. **Un style par catégorie** (flat UI / iso bâtiments / painterly fonds).
3. **Image-ancre en entrée** pour mascotte/bâtiments ; **Persona Suno** pour l'OST.
4. **Jamais « Minecraft »** → voxel/blocky/cubic ; **jamais de texte** → CSS.
5. **Transparence & boucle = post** (détourage / trim DAW) ; prévoir marges (image) et absence d'intro/outro (audio).
6. **Itérer une variable à la fois**, versionner.

---

### Sources
OpenAI — GPT Image Prompting Guide · SeaGames — GPT Image 2 for Game Assets · HookGenius — Suno for Game Developers / Instrumental Prompts / Gaming Music Prompts · Musci.io — Suno Prompts Guide.
