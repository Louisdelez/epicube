# 02 — Pipeline de production des assets

> De l'idée au fichier intégrable, **catégorie par catégorie**. Génération assistée (GPT-image / Suno), post-traitement (détourage / trim de boucle), optimisation (WebP / OGG), nommage selon `00-fondamentaux/04-style-anchors-et-conventions.md` §C.
> Les **prompts** sont écrits ailleurs (`02-assets-images/01..08`, `03-assets-audio/…`). Ce fichier décrit le **workflow** autour.

---

## 1. Ordre de production recommandé (et POURQUOI)

> On produit dans l'ordre qui **maximise la cohérence** et le **retour visuel le plus tôt**.

| # | Lot | Pourquoi en premier / ici |
|---|---|---|
| 1 | **Mascotte « contremaître » (image-ancre)** | C'est **l'ancre humaine** réutilisée partout (overlays, écrans, topbar). On la valide AVANT tout : elle sert de **référence d'entrée** (img-to-img) pour garantir le même personnage et fige la palette/lumière du set entier. |
| 2 | **UI / icônes d'events** | Petits, rapides, à fort impact ressenti. Valident le style « icône centrée » et les couleurs sur des assets bon marché. |
| 3 | **Fonds & bannières** | Posent l'**atmosphère** (zones, bannières d'onglets). Gros gain visuel ; cadrent la safe-area texte. La mascotte (étape 1) peut y figurer en cohérence. |
| 4 | **Vignettes d'entités** | Le plus gros volume (~40+). On les fait après avoir figé la lumière iso 3/4 sur les lots précédents → consistance garantie sur la masse. |
| 5 | **Audio — thème principal** | `main-theme` définit la **persona Suno** (instruments, tonalité, mix). Toute l'OST en découle. À valider avant les déclinaisons. |
| 6 | **Audio — ambiances de zone** | Dérivées du thème, plus discrètes (−30 LUFS). Une par zone + lieux. |
| 7 | **Audio — SFX & jingles** | En dernier : nombreux, courts, dérivent du **motif signature** (4 notes) fixé par le thème. Le clic (round-robin) est le plus critique → soigné, mais produit quand le reste est calé. |

**Priorités P1/P2/P3** (reprises dans la checklist `03-checklist.md`) :
- **P1** (jouable & marquant) : mascotte (poses clés), `login-hero`, 7 fonds de zone, `main-theme`, SFX `tap`/`break`/`kaching`.
- **P2** : bannières d'onglets, vignettes des entités de base, ambiances, jingles, écran offline/victory/bankruptcy.
- **P3** : vignettes tardives (haut de tech), events illustrés, ambiances de lieux secondaires, variations.

---

## 2. Workflow IMAGE

### 2.1 Étapes

1. **Générer (GPT-image / DALL·E)** : coller **l'ANCRE DE STYLE** (`04-style-anchors §A`) **en tête**, puis le corps du prompt (`02-assets-images/0x`). Pour les entités/mascotte récurrentes, **fournir l'image-ancre en entrée** (img-to-img) + `same character/style, new pose, do not redesign`. Générer 3–4 variantes.
2. **Choisir** : retenir la variante la mieux **alignée lumière (haut-gauche) + palette indigo/ambre**, lecture des formes claire. Rejeter neon / contours noirs épais / texte parasite.
3. **Détourer la transparence** (vignettes, mascotte, icônes) : `remove.bg` (rapide) → reprise dans **GIMP/Photoshop** pour nettoyer le contour, supprimer halo/ombre indésirable, garder une ombre portée douce **intégrée** seulement si voulue. Fonds & écrans : **pas de détourage** (image pleine).
4. **Recadrer / normaliser** : tailles cohérentes par catégorie (vignettes carrées centrées, bannières 16:9 avec safe-area texte en bas-gauche). Travailler en **PNG** maître (sans perte).
5. **Exporter PNG (maître) puis WebP (livré)** : viser le **poids cible** par catégorie (cf. §4). WebP qualité 80–85 pour les fonds, lossless/90 pour les petites icônes nettes.
6. **Nommer** selon conventions §C : `art/<cat>/<nom>.png` + `.webp`. Pas de texte dans l'image.
7. **Versionner** : `machine-laser_v1.png` → itérer **UNE variable à la fois** (`_v2`), garder l'ancien.

### 2.2 Cibles de poids (indicatif)

| Catégorie | Dimension source | WebP livré (cible) |
|---|---|---|
| Fonds zones / écrans (16:9) | 1536×1024 | **≤ 180 Ko** |
| Bannières onglets | 1024×384 (recadré) | ≤ 70 Ko |
| Mascotte (poses) | 1024×1024 détouré | ≤ 90 Ko |
| Vignettes entités | 512×512 détouré | ≤ 30 Ko |
| Icônes events | 256×256 détouré | ≤ 15 Ko |

---

## 3. Workflow AUDIO

### 3.1 Étapes

1. **Générer (Suno)** : coller la **PERSONA SUNO** (`04-style-anchors §B`) en tête, **Instrumental ON**, `instrumental, no vocals`, lyrics = `[Instrumental]`, **Exclude** `vocals, singing, humming, choir, lyrics`. **BPM exact**. Boucles : `seamless loop, no intro, no outro, no dramatic ending`. Jingles : `clean button ending (hard stop, no fade)`.
2. **Exporter WAV** (qualité maître).
3. **Trim de boucle en DAW** (Audacity / Reaper) :
   - couper **intro/outro**,
   - trouver un **point de boucle musical** (fin de phrase → début de phrase),
   - couper **au zéro-crossing** des deux bords (évite le clic),
   - noter **`loopStart` / `loopEnd`** (en secondes) → à reporter dans la table `LOOPS` du moteur (`01-plan-technique §B.3/B.4`).
4. **Normaliser loudness** : **Musique −16 LUFS**, **Ambiance −30 LUFS**, **True peak ≤ −1 dBFS** partout (charte §7). Outil : plugin LUFS (Youlean) ou `ffmpeg loudnorm`.
5. **Exporter OGG Vorbis** (boucle seamless garantie) **+ MP3** fallback (one-shots SFX surtout ; **ne jamais boucler du MP3**).
6. **Nommer** : `audio/<type>/<nom>.ogg` (+ `.mp3`). SFX à variations : `tap-stone-1.ogg … tap-stone-4.ogg`.

### 3.2 Cibles

| Type | Loudness | Format / débit |
|---|---|---|
| Musique (boucle 2–4 min) | −16 LUFS | OGG stéréo ~96–128 kbps |
| Ambiance | −30 LUFS | OGG stéréo ~96 kbps |
| Jingle (1–5 s) | ≈ musique | OGG stéréo |
| SFX UI (mono) | sous la musique, pics nets | OGG mono q4–q5 (quelques Ko) |

---

## 4. Outils gratuits & commandes types

- **Image** : GPT-image/DALL·E (génération), **remove.bg** (détourage 1-clic), **GIMP** (retouche/recadrage/export), **Squoosh** (WebP visuel).
- **Audio** : **Suno** (génération), **Audacity** / **Reaper** (trim boucle, zéro-crossing), **Youlean Loudness Meter** (LUFS).
- **Conversions/optim** : **ffmpeg** (images WebP + audio OGG + loudnorm).

### Commandes ffmpeg

```bash
# PNG → WebP (fond/écran, qualité 82)
ffmpeg -i zone-mine.png -c:v libwebp -q:v 82 zone-mine.webp

# PNG détouré (alpha) → WebP en préservant la transparence, vignette
ffmpeg -i machine-laser.png -c:v libwebp -q:v 90 -lossless 0 machine-laser.webp

# Redimensionner + WebP en une passe (bannière 1024 de large)
ffmpeg -i tab-mine_src.png -vf "scale=1024:-1" -c:v libwebp -q:v 80 tab-mine.webp

# WAV → OGG Vorbis musique (q5 ≈ ~160 kbps, stéréo)
ffmpeg -i main-theme.wav -c:a libvorbis -q:a 5 main-theme.ogg

# WAV → OGG SFX mono léger (q4)
ffmpeg -i break.wav -ac 1 -c:a libvorbis -q:a 4 break.ogg

# Fallback MP3 (one-shots SFX uniquement — pas de boucle)
ffmpeg -i kaching.wav -c:a libmp3lame -q:a 4 kaching.mp3

# Normalisation loudness musique (-16 LUFS, TP -1)
ffmpeg -i main-theme.wav -af loudnorm=I=-16:TP=-1:LRA=11 -c:a libvorbis -q:a 5 main-theme.ogg

# Normalisation ambiance (-30 LUFS)
ffmpeg -i amb-mine.wav -af loudnorm=I=-30:TP=-1 -c:a libvorbis -q:a 4 amb-mine.ogg
```

---

## 5. Règle de cohérence (les commandements appliqués)

1. **Toujours coller l'ANCRE de style (image) / la PERSONA (audio)** en tête de CHAQUE génération — le modèle n'a aucune mémoire inter-génération.
2. **Image-ancre réutilisée en entrée** (img-to-img) pour la **mascotte** et les **bâtiments/entités récurrents** : `same character / same style, new pose, do not redesign`. C'est le liant n°1 sur un set de 100+ assets.
3. **Lumière unique haut-gauche, palette indigo/ambre** : critère de tri à chaque sélection.
4. **Itérer une variable à la fois** (pose OU couleur OU cadrage), **versionner** `_v1/_v2`, ne jamais écraser.
5. **Transparence & boucles = post-traitement**, jamais « espéré » du générateur : détourage propre + trim DAW au zéro-crossing + `loopStart/loopEnd` reportés dans le code.
6. **Pas de texte dans l'image** (CSS), **jamais « Minecraft »** (voxel/blocky/cubic).
