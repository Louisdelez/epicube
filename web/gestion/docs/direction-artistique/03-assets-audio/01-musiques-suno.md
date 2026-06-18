# 01 — Musiques (Suno)

> Toute l'OST partage la **PERSONA Suno « Radio de la Mine »** (collée verbatim dans chaque champ Style) et le **motif signature 4 notes en Do majeur** (`Do–Mi–Sol–Do`, cf. charte sonore §4). On ne fait varier que le **mood / l'intensité / le layering** — jamais la palette ni la tonalité de famille.
>
> Persona réutilisée verbatim partout :
>
> ```
> SUNO PERSONA — "Radio de la Mine":
> cozy-industrial indie game soundtrack, instrumental, no vocals. Warm acoustic core: parlor acoustic guitar, soft marimba and glockenspiel, light banjo/mandolin folk touch, pizzicato upright bass, felt piano pads; plus SUBTLE industrial color low in the mix: gentle rhythmic metallic clanks, soft anvil taps, warm mechanical hum. Key of C major (A minor for underground/crisis). Polished clean mix, broadcast quality, non-intrusive supporting-role background music.
> ```
>
> **Cibles mix** (charte §7) : musique −18 à −16 LUFS · true peak ≤ −1 dBFS · OGG Vorbis prioritaire (+ MP3 fallback iOS, jamais boucler du MP3). Toutes les boucles : couper au zéro-crossing en DAW, marquer `loopStart`/`loopEnd`.

---

## A. THÈME PRINCIPAL — 4 couches d'intensité (layering vertical)

> **Un seul et même thème mélodique** décliné en 4 paliers d'énergie selon la prospérité de l'entreprise (école Factorio : empilage de stems, pas changement de morceau). Les 4 morceaux **partagent le motif signature 4 notes en Do majeur (`Do–Mi–Sol–Do`)** énoncé au lead et caché en filigrane dans les nappes. Le moteur cross-fade d'un palier au suivant ; on ne monte l'intensité que par les **couches**, pas par des pics émotionnels.
>
> Stems empilés (charte §3) : (1) pad/drone → (2) basse + pulsation → (3) percussions acoustiques → (4) lead brillant. `main-calm` = stems 1-2 ; `main-theme` = 1-3 + lead doux ; `main-busy` = 1-4 pleins ; `main-crisis` = bascule modale en La mineur.

### Main Calm — `audio/music/main-calm.ogg`
**Usage** : mine débutante / premières minutes de jeu / mode ambient-focus en fond d'onglet.  ·  **Durée cible** : 2 min 30 (boucle)  ·  **BPM** : 80
**Prompt Suno** :
- **Title** : Epicube Gestion — Calm Shift
- **Instrumental** : ON
- **Style** : cozy-industrial indie game soundtrack, instrumental, no vocals. Warm acoustic core: parlor acoustic guitar, soft marimba and glockenspiel, light banjo/mandolin folk touch, pizzicato upright bass, felt piano pads; plus SUBTLE industrial color low in the mix: gentle rhythmic metallic clanks, soft anvil taps, warm mechanical hum. Key of C major (A minor for underground/crisis). Polished clean mix, broadcast quality, non-intrusive supporting-role background music. — sparse minimal arrangement, mostly felt piano pads and airy nappes with a single soft parlor guitar stating a gentle 4-note motif (C-E-G-C), very quiet pizzicato upright bass, almost no percussion, tender and patient, low energy, exactly 80 BPM, seamless loop, no intro, no outro, no dramatic ending.
- **Lyrics** : [Instrumental]
- **Exclude styles** : vocals, singing, humming, choir, lyrics, dramatic ending, sudden tempo changes, build, climax, drop, crescendo
**Post-traitement** : trim boucle en DAW au zéro-crossing · marquer loopStart/loopEnd · export OGG (q5) + MP3 fallback.

### Main Theme — `audio/music/main-theme.ogg`
**Usage** : croisière / état nominal de l'entreprise (le morceau « par défaut »).  ·  **Durée cible** : 3 min 30 (boucle)  ·  **BPM** : 88
**Prompt Suno** :
- **Title** : Epicube Gestion — Main Theme
- **Instrumental** : ON
- **Style** : cozy-industrial indie game soundtrack, instrumental, no vocals. Warm acoustic core: parlor acoustic guitar, soft marimba and glockenspiel, light banjo/mandolin folk touch, pizzicato upright bass, felt piano pads; plus SUBTLE industrial color low in the mix: gentle rhythmic metallic clanks, soft anvil taps, warm mechanical hum. Key of C major (A minor for underground/crisis). Polished clean mix, broadcast quality, non-intrusive supporting-role background music. — full but relaxed arrangement, the complete signature theme (4-note motif C-E-G-C on glockenspiel and parlor guitar), light banjo/mandolin folk picking, pizzicato upright bass walking gently, soft marimba counter-melody, warm and optimistic mid energy, open chords with add9/maj7 color, exactly 88 BPM, seamless loop, no intro, no outro, no dramatic ending.
- **Lyrics** : [Instrumental]
- **Exclude styles** : vocals, singing, humming, choir, lyrics, dramatic ending, sudden tempo changes, build, climax, drop, crescendo
**Post-traitement** : trim boucle en DAW au zéro-crossing · marquer loopStart/loopEnd · export OGG (q5) + MP3 fallback.

### Main Busy — `audio/music/main-busy.ogg`
**Usage** : empire florissant / forte production / pic d'activité.  ·  **Durée cible** : 3 min 30 (boucle)  ·  **BPM** : 92
**Prompt Suno** :
- **Title** : Epicube Gestion — Busy Empire
- **Instrumental** : ON
- **Style** : cozy-industrial indie game soundtrack, instrumental, no vocals. Warm acoustic core: parlor acoustic guitar, soft marimba and glockenspiel, light banjo/mandolin folk touch, pizzicato upright bass, felt piano pads; plus SUBTLE industrial color low in the mix: gentle rhythmic metallic clanks, soft anvil taps, warm mechanical hum. Key of C major (A minor for underground/crisis). Polished clean mix, broadcast quality, non-intrusive supporting-role background music. — same signature theme (4-note motif C-E-G-C) but fuller and more driving, added warm acoustic hand percussion and brushed shakers, the subtle industrial clanks and soft anvil taps now form a steady rhythmic groove, busier banjo/mandolin folk strumming, bright glockenspiel lead, lively but still cozy and non-fatiguing, energetic mid-high energy, exactly 92 BPM, seamless loop, no intro, no outro, no dramatic ending.
- **Lyrics** : [Instrumental]
- **Exclude styles** : vocals, singing, humming, choir, lyrics, dramatic ending, sudden tempo changes, build, climax, drop, crescendo
**Post-traitement** : trim boucle en DAW au zéro-crossing · marquer loopStart/loopEnd · export OGG (q5) + MP3 fallback.

### Main Crisis — `audio/music/main-crisis.ogg`
**Usage** : crise / grève / dette / découvert prolongé (avant la faillite, qui a son propre stinger).  ·  **Durée cible** : 3 min (boucle)  ·  **BPM** : 96 (ressenti oppressant via les couches, pas un vrai tempo rapide)
**Prompt Suno** :
- **Title** : Epicube Gestion — Crisis (A minor)
- **Instrumental** : ON
- **Style** : cozy-industrial indie game soundtrack, instrumental, no vocals. Warm acoustic core: parlor acoustic guitar, soft marimba and glockenspiel, light banjo/mandolin folk touch, pizzicato upright bass, felt piano pads; plus SUBTLE industrial color low in the mix: gentle rhythmic metallic clanks, soft anvil taps, warm mechanical hum. Key of C major (A minor for underground/crisis). Polished clean mix, broadcast quality, non-intrusive supporting-role background music. — SHIFTED to A minor (aeolian), tense but never horror: the same 4-note signature motif now in minor and inverted, tense muted strings con sul ponticello, a quiet anxious clock ticking (tick-tock), darker mechanical hum and lower metallic clanks, sparse felt piano, restrained and resigned worried mood, still cozy and human not scary, oppressive feel but steady, exactly 96 BPM, seamless loop, no intro, no outro, no dramatic ending.
- **Lyrics** : [Instrumental]
- **Exclude styles** : vocals, singing, humming, choir, lyrics, dramatic ending, sudden tempo changes, build, climax, drop, crescendo, horror, scary, aggressive
**Post-traitement** : trim boucle en DAW au zéro-crossing · marquer loopStart/loopEnd · export OGG (q5) + MP3 fallback.

---

## B. AMBIANCES par zone

> Boucles d'ambiance **sous la musique** (charte §7 : **≤ −30 LUFS**), peu mélodiques : surtout **drones + field recordings + textures**. Approche ambient/drone, pratiquement aucune ligne mélodique (un seul accord tenu / nappe colorée + sons de la zone). Les drones les plus simples peuvent aussi être **synthétisés** en WebAudio (charte §8 : « réserver la synthèse aux drones d'ambiance ») ; les prompts ci-dessous servent pour la génération Suno quand on veut une texture plus riche.
>
> Toutes accordées sur la **tonalité de famille** (Do majeur surface / La mineur souterrain) pour ne jamais jurer avec la musique. Boucles 2-4 min, seamless, aucun événement saillant.

### Amb Mine — `audio/music/amb-mine.ogg`
**Usage** : zone mine / souterrain, sous toute musique.  ·  **Durée cible** : 3 min (boucle)  ·  **BPM** : sans pulsation (drone)
**Couleur sonore** (charte §2) : **caverne** — réverbération profonde, **gouttes d'eau** espacées, lointain craquement de roche, écho de pioche très lointain.
**Prompt Suno** :
- **Title** : Amb — Deep Mine
- **Instrumental** : ON
- **Style** : cozy-industrial indie game soundtrack, instrumental, no vocals. Warm acoustic core: parlor acoustic guitar, soft marimba and glockenspiel, light banjo/mandolin folk touch, pizzicato upright bass, felt piano pads; plus SUBTLE industrial color low in the mix: gentle rhythmic metallic clanks, soft anvil taps, warm mechanical hum. Key of C major (A minor for underground/crisis). Polished clean mix, broadcast quality, non-intrusive supporting-role background music. — pure ambient drone bed, almost no melody, deep cave reverb, low A-minor sustained pad, sparse echoing water drips, very distant rock creaks and a faint far-off pickaxe echo, dark but cozy underground texture, extremely quiet and atmospheric background, no rhythm, seamless loop, no intro, no outro, no dramatic ending.
- **Lyrics** : [Instrumental]
- **Exclude styles** : vocals, singing, humming, choir, lyrics, melody, dramatic ending, sudden tempo changes
**Post-traitement** : trim boucle en DAW · mixer ≤ −30 LUFS · OGG + MP3.

### Amb Forêt — `audio/music/amb-foret.ogg`
**Usage** : zone forêt.  ·  **Durée cible** : 3 min (boucle)  ·  **BPM** : sans pulsation
**Couleur sonore** : **oiseaux** (chants doux variés), bruissement de feuilles, vent léger dans les arbres, lointain ruisseau.
**Prompt Suno** :
- **Title** : Amb — Forest
- **Instrumental** : ON
- **Style** : cozy-industrial indie game soundtrack, instrumental, no vocals. Warm acoustic core: parlor acoustic guitar, soft marimba and glockenspiel, light banjo/mandolin folk touch, pizzicato upright bass, felt piano pads; plus SUBTLE industrial color low in the mix: gentle rhythmic metallic clanks, soft anvil taps, warm mechanical hum. Key of C major (A minor for underground/crisis). Polished clean mix, broadcast quality, non-intrusive supporting-role background music. — gentle ambient drone in C major, soft sustained warm pad, layered birdsong, light rustling leaves and breeze through trees, a faint distant stream, fresh and peaceful daytime forest texture, no melody no rhythm, very quiet background, seamless loop, no intro, no outro, no dramatic ending.
- **Lyrics** : [Instrumental]
- **Exclude styles** : vocals, singing, humming, choir, lyrics, melody, dramatic ending, sudden tempo changes
**Post-traitement** : trim boucle en DAW · ≤ −30 LUFS · OGG + MP3.

### Amb Désert — `audio/music/amb-desert.ogg`
**Usage** : zone désert.  ·  **Durée cible** : 3 min (boucle)  ·  **BPM** : sans pulsation
**Couleur sonore** : **vent sec** continu, fins grains de sable balayés, chaleur, très rare cliquetis lointain (métal chaud).
**Prompt Suno** :
- **Title** : Amb — Desert
- **Instrumental** : ON
- **Style** : cozy-industrial indie game soundtrack, instrumental, no vocals. Warm acoustic core: parlor acoustic guitar, soft marimba and glockenspiel, light banjo/mandolin folk touch, pizzicato upright bass, felt piano pads; plus SUBTLE industrial color low in the mix: gentle rhythmic metallic clanks, soft anvil taps, warm mechanical hum. Key of C major (A minor for underground/crisis). Polished clean mix, broadcast quality, non-intrusive supporting-role background music. — arid ambient drone, dry continuous desert wind, fine sand grains blowing, shimmering heat-haze pad in C major, very occasional faint distant metallic tick, wide empty warm texture, no melody no rhythm, very quiet background, seamless loop, no intro, no outro, no dramatic ending.
- **Lyrics** : [Instrumental]
- **Exclude styles** : vocals, singing, humming, choir, lyrics, melody, dramatic ending, sudden tempo changes
**Post-traitement** : trim boucle en DAW · ≤ −30 LUFS · OGG + MP3.

### Amb Océan — `audio/music/amb-ocean.ogg`
**Usage** : zone océan (zone contemplative).  ·  **Durée cible** : 3 min 30 (boucle)  ·  **BPM** : sans pulsation (tempo ressenti lent, ~70 si nappe)
**Couleur sonore** : **vagues** régulières qui roulent, ressac doux, eau, lointaines mouettes, légère houle.
**Prompt Suno** :
- **Title** : Amb — Ocean
- **Instrumental** : ON
- **Style** : cozy-industrial indie game soundtrack, instrumental, no vocals. Warm acoustic core: parlor acoustic guitar, soft marimba and glockenspiel, light banjo/mandolin folk touch, pizzicato upright bass, felt piano pads; plus SUBTLE industrial color low in the mix: gentle rhythmic metallic clanks, soft anvil taps, warm mechanical hum. Key of C major (A minor for underground/crisis). Polished clean mix, broadcast quality, non-intrusive supporting-role background music. — calm contemplative ambient, slow rolling ocean waves and soft surf, gentle water lapping, far distant gulls, slow warm sustained pad in C major drifting underneath, very slow and meditative, no defined rhythm, very quiet background, seamless loop, no intro, no outro, no dramatic ending.
- **Lyrics** : [Instrumental]
- **Exclude styles** : vocals, singing, humming, choir, lyrics, melody, dramatic ending, sudden tempo changes
**Post-traitement** : trim boucle en DAW · ≤ −30 LUFS · OGG + MP3.

### Amb Montagne — `audio/music/amb-montagne.ogg`
**Usage** : zone montagne.  ·  **Durée cible** : 3 min (boucle)  ·  **BPM** : sans pulsation
**Couleur sonore** : **vent d'altitude** large et froid, air raréfié, lointain écho de roche, rare tintement de glace/cloche très lointaine.
**Prompt Suno** :
- **Title** : Amb — Mountain
- **Instrumental** : ON
- **Style** : cozy-industrial indie game soundtrack, instrumental, no vocals. Warm acoustic core: parlor acoustic guitar, soft marimba and glockenspiel, light banjo/mandolin folk touch, pizzicato upright bass, felt piano pads; plus SUBTLE industrial color low in the mix: gentle rhythmic metallic clanks, soft anvil taps, warm mechanical hum. Key of C major (A minor for underground/crisis). Polished clean mix, broadcast quality, non-intrusive supporting-role background music. — airy high-altitude ambient drone, wide cold mountain wind, thin air, faint distant rock echo, a very occasional far tiny bell or ice chime, spacious lonely but serene texture, open C major sustained pad, no melody no rhythm, very quiet background, seamless loop, no intro, no outro, no dramatic ending.
- **Lyrics** : [Instrumental]
- **Exclude styles** : vocals, singing, humming, choir, lyrics, melody, dramatic ending, sudden tempo changes
**Post-traitement** : trim boucle en DAW · ≤ −30 LUFS · OGG + MP3.

### Amb Nether — `audio/music/amb-nether.ogg`
**Usage** : zone Nether (sombre mais pas hostile — mode éolien/dorien).  ·  **Durée cible** : 3 min (boucle)  ·  **BPM** : sans pulsation
**Couleur sonore** : **lave** qui bouillonne et crépite, bourdon de chaleur grave, souffle de braise, lointaines bulles de magma, légère tension.
**Prompt Suno** :
- **Title** : Amb — Nether
- **Instrumental** : ON
- **Style** : cozy-industrial indie game soundtrack, instrumental, no vocals. Warm acoustic core: parlor acoustic guitar, soft marimba and glockenspiel, light banjo/mandolin folk touch, pizzicato upright bass, felt piano pads; plus SUBTLE industrial color low in the mix: gentle rhythmic metallic clanks, soft anvil taps, warm mechanical hum. Key of C major (A minor for underground/crisis). Polished clean mix, broadcast quality, non-intrusive supporting-role background music. — dark ambient drone in A minor aeolian, bubbling crackling lava, deep warm heat hum, ember hiss, far magma bubbles, gloomy but not hostile underworld texture, slow low forge bourdon, no melody no rhythm, very quiet background, seamless loop, no intro, no outro, no dramatic ending.
- **Lyrics** : [Instrumental]
- **Exclude styles** : vocals, singing, humming, choir, lyrics, melody, dramatic ending, sudden tempo changes, horror, scary
**Post-traitement** : trim boucle en DAW · ≤ −30 LUFS · OGG + MP3.

### Amb End — `audio/music/amb-end.ogg`
**Usage** : zone End (éthérée, irréelle).  ·  **Durée cible** : 3 min 30 (boucle)  ·  **BPM** : sans pulsation
**Couleur sonore** : **éthéré** — nappe flottante hors du temps, légers harmoniques cristallins, vide spatial, réverbération infinie, étrange mais serein.
**Prompt Suno** :
- **Title** : Amb — The End
- **Instrumental** : ON
- **Style** : cozy-industrial indie game soundtrack, instrumental, no vocals. Warm acoustic core: parlor acoustic guitar, soft marimba and glockenspiel, light banjo/mandolin folk touch, pizzicato upright bass, felt piano pads; plus SUBTLE industrial color low in the mix: gentle rhythmic metallic clanks, soft anvil taps, warm mechanical hum. Key of C major (A minor for underground/crisis). Polished clean mix, broadcast quality, non-intrusive supporting-role background music. — ethereal weightless ambient, floating timeless pad, faint crystalline glockenspiel harmonics drifting, vast empty space, infinite shimmering reverb, otherworldly but calm and serene, suspended C major / lydian color, no rhythm, very quiet background, seamless loop, no intro, no outro, no dramatic ending.
- **Lyrics** : [Instrumental]
- **Exclude styles** : vocals, singing, humming, choir, lyrics, dramatic ending, sudden tempo changes
**Post-traitement** : trim boucle en DAW · ≤ −30 LUFS · OGG + MP3.

### Amb Factory — `audio/music/amb-factory.ogg`
**Usage** : onglets usine / fabrication (pulsation mécanique douce).  ·  **Durée cible** : 2 min 30 (boucle)  ·  **BPM** : 88 (pulsation mécanique calée sur le tempo OST)
**Couleur sonore** : **pulsation mécanique douce** — convoyeurs réguliers, tampons rythmiques feutrés, bourdon chaud d'atelier, soft anvil taps espacés ; la seule ambiance avec un léger pouls.
**Prompt Suno** :
- **Title** : Amb — Factory Floor
- **Instrumental** : ON
- **Style** : cozy-industrial indie game soundtrack, instrumental, no vocals. Warm acoustic core: parlor acoustic guitar, soft marimba and glockenspiel, light banjo/mandolin folk touch, pizzicato upright bass, felt piano pads; plus SUBTLE industrial color low in the mix: gentle rhythmic metallic clanks, soft anvil taps, warm mechanical hum. Key of C major (A minor for underground/crisis). Polished clean mix, broadcast quality, non-intrusive supporting-role background music. — soft mechanical ambient groove, gentle steady conveyor-belt pulse, muffled rhythmic stamping, warm workshop hum, spaced soft anvil taps, cozy productive factory texture, no real melody just a calm mechanical heartbeat in C major, exactly 88 BPM, seamless loop, no intro, no outro, no dramatic ending.
- **Lyrics** : [Instrumental]
- **Exclude styles** : vocals, singing, humming, choir, lyrics, dramatic ending, sudden tempo changes, harsh, aggressive
**Post-traitement** : trim boucle en DAW au zéro-crossing · ≤ −30 LUFS · OGG + MP3.

### Amb Farm — `audio/music/amb-farm.ogg`
**Usage** : onglet ferme / élevage (pastoral).  ·  **Durée cible** : 3 min (boucle)  ·  **BPM** : sans pulsation
**Couleur sonore** : **pastoral** — brise dans les champs, légers animaux de ferme lointains (poules/vache discrètes), insectes diurnes, calme rural ensoleillé.
**Prompt Suno** :
- **Title** : Amb — Farmstead
- **Instrumental** : ON
- **Style** : cozy-industrial indie game soundtrack, instrumental, no vocals. Warm acoustic core: parlor acoustic guitar, soft marimba and glockenspiel, light banjo/mandolin folk touch, pizzicato upright bass, felt piano pads; plus SUBTLE industrial color low in the mix: gentle rhythmic metallic clanks, soft anvil taps, warm mechanical hum. Key of C major (A minor for underground/crisis). Polished clean mix, broadcast quality, non-intrusive supporting-role background music. — pastoral ambient bed, gentle breeze over fields, faint distant farm animals (a quiet hen, a far cow), soft daytime insects, sunny rural calm, warm sustained pad in C major, no melody no rhythm, very quiet background, seamless loop, no intro, no outro, no dramatic ending.
- **Lyrics** : [Instrumental]
- **Exclude styles** : vocals, singing, humming, choir, lyrics, melody, dramatic ending, sudden tempo changes
**Post-traitement** : trim boucle en DAW · ≤ −30 LUFS · OGG + MP3.

### Amb Office — `audio/music/amb-office.ogg`
**Usage** : onglet bureau / gestion ("la radio de la mine" feutrée en fond).  ·  **Durée cible** : 2 min 30 (boucle)  ·  **BPM** : 84
**Couleur sonore** : **radio feutrée** — petit jazz léger lo-fi sortant d'un vieux poste, comme entendu à travers une cloison, grain de radio chaud, très en retrait ; l'unique ambiance où un peu de mélodie est permise (réservée au « bureau/radio », charte §3).
**Prompt Suno** :
- **Title** : Amb — Office Radio
- **Instrumental** : ON
- **Style** : cozy-industrial indie game soundtrack, instrumental, no vocals. Warm acoustic core: parlor acoustic guitar, soft marimba and glockenspiel, light banjo/mandolin folk touch, pizzicato upright bass, felt piano pads; plus SUBTLE industrial color low in the mix: gentle rhythmic metallic clanks, soft anvil taps, warm mechanical hum. Key of C major (A minor for underground/crisis). Polished clean mix, broadcast quality, non-intrusive supporting-role background music. — muffled lo-fi office radio playing soft light jazz from an old set, heard through a wall, warm vintage radio grain, brushed soft drums very low, mellow felt piano and pizzicato bass, very relaxed and distant, gentle and non-intrusive, exactly 84 BPM, seamless loop, no intro, no outro, no dramatic ending.
- **Lyrics** : [Instrumental]
- **Exclude styles** : vocals, singing, humming, choir, lyrics, dramatic ending, sudden tempo changes
**Post-traitement** : trim boucle en DAW au zéro-crossing · ≤ −30 LUFS · filtre passe-bas léger pour l'effet « à travers la cloison » · OGG + MP3.

---

### Amb City — `audio/music/amb-city.ogg`
**Usage** : onglet Ville (le village/la métropole voxel qui prospère en fond).  ·  **Durée cible** : 2 min 30 (boucle)  ·  **BPM** : 86
**Couleur sonore** : **bourg animé chaleureux** — brouhaha urbain doux et lointain, cloches de marché, marteaux de bâtisseurs au loin, charrettes, une note de fierté civique ; un peu plus mélodique que les ambiances naturelles (proche du registre « bureau »), mais discret.
**Prompt Suno** :
- **Title** : Amb — Town Square
- **Instrumental** : ON
- **Style** : cozy-industrial indie game soundtrack, instrumental, no vocals. Warm acoustic core: parlor acoustic guitar, soft marimba and glockenspiel, light banjo/mandolin folk touch, pizzicato upright bass, felt piano pads; plus SUBTLE industrial color low in the mix: gentle rhythmic metallic clanks, soft anvil taps, warm mechanical hum. Key of C major (A minor for underground/crisis). Polished clean mix, broadcast quality, non-intrusive supporting-role background music. — warm bustling small-town ambience, distant gentle crowd murmur, faraway market bells, soft hammering of builders, light strolling acoustic guitar and marimba, proud and welcoming, exactly 86 BPM, seamless loop, no intro, no outro, no dramatic ending.
- **Lyrics** : [Instrumental]
- **Exclude styles** : vocals, singing, humming, choir, lyrics, dramatic ending, sudden tempo changes
**Post-traitement** : trim boucle en DAW au zéro-crossing · ≤ −30 LUFS · OGG + MP3.

---

### Amb Market — `audio/music/amb-market.ogg`
**Usage** : onglet Sac / vente et écrans liés au marché (prix dynamiques, concurrence).  ·  **Durée cible** : 2 min 30 (boucle)  ·  **BPM** : 90
**Couleur sonore** : **comptoir de négoce affairé** — tintement de pièces, balances, coffres qu'on ouvre, tampons, une légère tension marchande joyeuse (vendre/acheter) ; couleur « ka-ching » diffuse en fond, sans devenir un jingle.
**Prompt Suno** :
- **Title** : Amb — Trading Post
- **Instrumental** : ON
- **Style** : cozy-industrial indie game soundtrack, instrumental, no vocals. Warm acoustic core: parlor acoustic guitar, soft marimba and glockenspiel, light banjo/mandolin folk touch, pizzicato upright bass, felt piano pads; plus SUBTLE industrial color low in the mix: gentle rhythmic metallic clanks, soft anvil taps, warm mechanical hum. Key of C major (A minor for underground/crisis). Polished clean mix, broadcast quality, non-intrusive supporting-role background music. — busy cozy trading-counter ambience, soft jingle of coins and weighing scales, chests and stamps, light playful walking bass and plucky marimba, cheerful mercantile energy yet relaxed, exactly 90 BPM, seamless loop, no intro, no outro, no dramatic ending.
- **Lyrics** : [Instrumental]
- **Exclude styles** : vocals, singing, humming, choir, lyrics, dramatic ending, sudden tempo changes
**Post-traitement** : trim boucle en DAW au zéro-crossing · ≤ −30 LUFS · OGG + MP3.

---

### Amb Logistics — `audio/music/amb-logistics.ogg`
**Usage** : onglet Logistique (flotte camion/bateau/avion/fusée, expéditions, pont MC).  ·  **Durée cible** : 2 min 30 (boucle)  ·  **BPM** : 92
**Couleur sonore** : **quai d'expédition en mouvement** — moteurs diesel doux au ralenti, caisses qu'on charge, cornes lointaines, cliquetis de chaînes, sensation de voyage et de départ ; pulsation régulière façon convoi.
**Prompt Suno** :
- **Title** : Amb — Loading Dock
- **Instrumental** : ON
- **Style** : cozy-industrial indie game soundtrack, instrumental, no vocals. Warm acoustic core: parlor acoustic guitar, soft marimba and glockenspiel, light banjo/mandolin folk touch, pizzicato upright bass, felt piano pads; plus SUBTLE industrial color low in the mix: gentle rhythmic metallic clanks, soft anvil taps, warm mechanical hum. Key of C major (A minor for underground/crisis). Polished clean mix, broadcast quality, non-intrusive supporting-role background music. — moving shipping-dock ambience, soft idling engines, crates being loaded, distant horns, gentle chain rattles, a steady rolling convoy pulse, sense of travel and departure, warm and forward-moving, exactly 92 BPM, seamless loop, no intro, no outro, no dramatic ending.
- **Lyrics** : [Instrumental]
- **Exclude styles** : vocals, singing, humming, choir, lyrics, dramatic ending, sudden tempo changes
**Post-traitement** : trim boucle en DAW au zéro-crossing · ≤ −30 LUFS · OGG + MP3.

---

### Amb Lab — `audio/music/amb-lab.ogg`
**Usage** : onglet R&D (laboratoires, arbre technologique, points de recherche).  ·  **Durée cible** : 2 min 30 (boucle)  ·  **BPM** : 82
**Couleur sonore** : **laboratoire feutré et curieux** — bourdonnement électrique doux, bulles de fioles, légers bips, glockenspiel/kalimba contemplatifs, une touche de mystère optimiste (la découverte) ; lueur sonore proche du « blurple » froid de l'UI R&D.
**Prompt Suno** :
- **Title** : Amb — Workshop Lab
- **Instrumental** : ON
- **Style** : cozy-industrial indie game soundtrack, instrumental, no vocals. Warm acoustic core: parlor acoustic guitar, soft marimba and glockenspiel, light banjo/mandolin folk touch, pizzicato upright bass, felt piano pads; plus SUBTLE industrial color low in the mix: gentle rhythmic metallic clanks, soft anvil taps, warm mechanical hum. Key of C major (A minor for underground/crisis). Polished clean mix, broadcast quality, non-intrusive supporting-role background music. — hushed curious laboratory ambience, soft electric hum, bubbling flasks, faint friendly beeps, contemplative glockenspiel and kalimba motifs, a hint of optimistic mystery of discovery, very calm and focused, exactly 82 BPM, seamless loop, no intro, no outro, no dramatic ending.
- **Lyrics** : [Instrumental]
- **Exclude styles** : vocals, singing, humming, choir, lyrics, dramatic ending, sudden tempo changes
**Post-traitement** : trim boucle en DAW au zéro-crossing · ≤ −30 LUFS · OGG + MP3.

---

## Récap des assets musique

| Asset | Type | BPM | Durée cible |
|---|---|---|---|
| `main-calm` | thème — couche 1 | 80 | 2:30 |
| `main-theme` | thème — couche 2 | 88 | 3:30 |
| `main-busy` | thème — couche 3 | 92 | 3:30 |
| `main-crisis` | thème — couche 4 (La min) | 96 | 3:00 |
| `amb-mine` | ambiance | — | 3:00 |
| `amb-foret` | ambiance | — | 3:00 |
| `amb-desert` | ambiance | — | 3:00 |
| `amb-ocean` | ambiance | — | 3:30 |
| `amb-montagne` | ambiance | — | 3:00 |
| `amb-nether` | ambiance | — | 3:00 |
| `amb-end` | ambiance | — | 3:30 |
| `amb-factory` | ambiance | 88 | 2:30 |
| `amb-farm` | ambiance | — | 3:00 |
| `amb-office` | ambiance | 84 | 2:30 |
| `amb-city` | ambiance | 86 | 2:30 |
| `amb-market` | ambiance | 90 | 2:30 |
| `amb-logistics` | ambiance | 92 | 2:30 |
| `amb-lab` | ambiance | 82 | 2:30 |

**Total : 14 morceaux** (4 couches de thème + 10 ambiances).
</content>
</invoke>
