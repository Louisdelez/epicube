# 04 — Ancres de style & conventions ★

> **LE fichier le plus important.** L'**ancre de style** image et la **persona** Suno se collent **devant chaque prompt** — c'est ce qui garantit la cohérence d'un set de 100+ assets. Plus les conventions de nommage de fichiers pour l'intégration.

---

## A. ANCRE DE STYLE IMAGE (à coller en tête de CHAQUE prompt image)

> Copier-coller **verbatim**. Le modèle n'a pas de mémoire inter-génération : il faut la répéter à chaque fois.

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
```

### Pourquoi ces choix
- **Indigo + ambre** = la signature chaud/froid de la marque (voir `02-charte-visuelle.md`).
- **Voxel/blocky/cubic, jamais "Minecraft"** = cohérence avec l'univers + évite le refus/déformation copyright.
- **Lumière unique haut-gauche** = le liant de cohérence n°1 d'un set d'illustrations.
- **No text** = DALL·E gère mal le texte ; on l'ajoute en CSS dans l'app.

### Déclinaisons de medium (choisir UNE par catégorie)
Le corps du prompt précise le medium **dans** le cadre de l'ancre :
- **Vignettes d'entités** (machines, fermes, véhicules, bâtiments) → `isometric 3/4 top-down view, single building/object centered`.
- **Mascotte / personnages** → `soft low-poly 3D character render, front-facing or 3/4`.
- **Fonds & écrans** (login, loading, zones) → `painterly cozy game illustration, wide atmospheric scene`.
- **Icônes d'events / badges** → `small clean icon, single centered symbol`.

---

## B. PERSONA SUNO (à coller en tête de chaque prompt musique)

> Pour lier toute l'OST (« même groupe, même studio »). Reprendre cette base de style dans chaque morceau, ne faire varier que le mood/intensité.

```
SUNO PERSONA — "Radio de la Mine":
cozy-industrial indie game soundtrack, instrumental, no vocals. Warm acoustic core: parlor acoustic
guitar, soft marimba and glockenspiel, light banjo/mandolin folk touch, pizzicato upright bass,
felt piano pads; plus SUBTLE industrial color low in the mix: gentle rhythmic metallic clanks,
soft anvil taps, warm mechanical hum. Key of C major (A minor for underground/crisis). Polished
clean mix, broadcast quality, non-intrusive supporting-role background music.
```

### Règles Suno transverses
- Toggle **Instrumental ON** + écrire `instrumental, no vocals` + champ lyrics = `[Instrumental]` (ou vide).
- **Exclude styles** systématique : `vocals, singing, humming, choir, lyrics`.
- **Boucles** : `seamless loop, no intro, no outro, no dramatic ending` + bannir « build/climax/drop/crescendo ». **Jingles** au contraire : `clean button ending (hard stop, no fade)`.
- **BPM exact** (« exactly 90 BPM »), pas de fourchette.
- Cohérence d'OST : **même palette d'instruments + même tonalité de famille + même ligne de production** sur tous les morceaux.

---

## C. CONVENTIONS DE NOMMAGE & CHEMINS

> Pour que l'intégration soit mécanique. Tous les assets vont sous `app/public/` (servis en statique).

### Images → `app/public/art/<catégorie>/<nom>.png` (puis `.webp` optimisé)
```
art/brand/         logo, wordmark, favicon
art/mascot/        foreman-neutral, foreman-happy, foreman-strike, foreman-debt, foreman-proud, foreman-party
art/screens/       login-hero, loading-splash, offline-report, victory, bankruptcy
art/zones/         zone-mine, zone-foret, zone-desert, zone-ocean, zone-montagne, zone-nether, zone-end
art/banners/       tab-dash, tab-mine, tab-mach, tab-up, tab-gest, tab-fact, tab-manu, tab-rd,
                   tab-contr, tab-ville, tab-conc, tab-ferme, tab-logi, tab-inv
art/entities/      machine-*, factory-*, assembler-*, warehouse-*, housing-*, amenity-*, vehicle-*, lab-*, pickaxe-*
art/farm/          crop-*, ranch-*, mobfarm-*
art/city/          city-lvl1..city-lvl5
art/competitors/   rival-1 … rival-4 (écussons)
art/events/        event-vein, event-crash, event-grant, event-accident, event-strike, …
```

### Audio → `app/public/audio/<type>/<nom>.ogg` (+ `.mp3` fallback)
```
audio/music/   main-theme, main-calm, main-busy, main-crisis,
               amb-mine, amb-foret, amb-desert, amb-ocean, amb-montagne, amb-nether, amb-end,
               amb-factory, amb-farm, amb-office
audio/jingle/  win, milestone, newday, event-good, event-bad, bankruptcy
audio/sfx/     tap-stone, tap-ore, break, kaching, buy, levelup, unlock, error, alert-strike,
               alert-debt, alert-storage, notify, panel-open, panel-close, hover
```

### Règles de fichiers
- **Images** : générer en `1024×1024` (carré) ou `1536×1024` (16:9) ; **détourer** les vignettes/mascotte en transparence (post-traitement) ; exporter **PNG** puis **WebP** (poids). Versionner : `machine-laser_v1.png`, `machine-laser_v2.png`.
- **Audio** : générer Suno → WAV → **trim de boucle en DAW** → exporter **OGG** (+ MP3). Boucles : marquer `loopStart`/`loopEnd`.
- **Safe area texte** : les bannières/écrans laissent une zone vide (négative) pour le texte ajouté en CSS — jamais de texte dans l'image.

---

## D. RAPPEL — les 5 commandements de production

1. **Toujours coller l'ANCRE** (image) ou la **PERSONA** (audio) en tête.
2. **Jamais « Minecraft »** → voxel/blocky/cubic. **Jamais de texte dans l'image** → CSS.
3. **Un style par catégorie** (iso pour entités, painterly pour fonds, low-poly pour mascotte).
4. **Image-ancre réutilisée en entrée** pour mascotte/bâtiments récurrents (`same character, new pose, do not redesign`).
5. **Transparence & boucles = post-traitement** (détourage / trim DAW). Itérer **une variable à la fois**, versionner.
