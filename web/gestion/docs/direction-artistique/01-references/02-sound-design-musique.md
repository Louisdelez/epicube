# 02 — Référence : Sound design & musique

> Synthèse de recherche (le « pourquoi » de la charte sonore). Références : Factorio, Two Point Hospital, Anno 1800, Frostpunk, Stardew, Cities, RimWorld, Tropico, idle games, RuneScape.

---

## 0. Le problème central : un jeu qu'on laisse tourner des heures
Le joueur laisse l'onglet ouvert, parfois en fond. Toute la philosophie audio doit viser : **être présent sans jamais fatiguer**. Deux références-modèles : Factorio (ambient neutre anti-fatigue) et Two Point Hospital (muzak catchy mais discret). Epicube Gestion emprunte aux deux.

---

## 1. Musique de fond / adaptative

### Deux écoles
- **Ambient neutre anti-fatigue (Factorio).** Renoncement délibéré à la musique réactive ; visée « équilibre entre neutre et expressif », rejet des grands pics émotionnels qui fatiguent sur longues sessions. Musique « de paysage ». Motif récurrent tissé partout pour l'unité (~5 h, motif Factorio caché).
- **Muzak catchy mais non-distrayant (Two Point Hospital).** Consigne « elevator/Muzak » rendue « un peu plus excitante ». Influences Kazumi Totaka & David Wise (« mémorable, pas agaçant »). Jazz léger (dominantes secondaires, accords de 13e/diminués), instruments **réels**. Idée structurante : le **concept « radio »** (Two Point Radio) — la musique est une station diffusée → justifie variété, jingles, pubs. **Cadre très pertinent pour un bureau de gestion minière → « Radio de la Mine ».**

### Adaptatif : vertical + horizontal
- **Layering vertical (stems)** : une pièce en couches (pad/basse/rythme/lead) ; on allume/éteint selon l'état. **LE système recommandé pour un idle** : 3-4 couches empilées selon la prospérité (mine calme → 1-2 couches ; empire florissant → toutes).
- **Re-séquençage horizontal** : segments pré-composés interchangeables → casse la répétition d'une boucle longue.

**État → musique** : calme/prospère = couches complètes, majeur, chaleureux ; **crise** = layer de tension. Frostpunk : cordes en *sul ponticello* (scintillant, instable, glacé), « ticking clock » + violons descendants = destin inéluctable.

### Spatial (Anno 1800)
Système qui adapte les sons au zoom caméra et à la position (cloches lointaines, usines bruyantes). **L'ambiance suit le focus visuel** → crossfade par zone quand on change de mine.

### Idle games
Souvent minimalistes (nappes chill effacées). La boucle de récompense génère sa propre satisfaction ; l'audio **ponctue** (SFX) plus qu'il ne dramatise (musique). Risque : boucle trop courte = torture après 30 min.

### Recommandations chiffrées
Style cozy-industriel ; **BPM 70-100** (croisière 80-95) ; **tonalités majeures** dominantes (mineur/modes pour souterrains/crises) ; harmonie riche douce (maj7, add9, jazz léger « radio ») ; **boucles 2-4 min** + variantes horizontales ; **3-4 stems** verticaux ; anti-lassitude = motif signature + variation + silences + intensité corrélée à l'état + rotation « radio ».

---

## 2. Ambiances / drones par contexte
Chaque biome/lieu = une nappe bouclée seamless, **sous** la musique, qui crossfade au changement de zone.

| Contexte | Couleur sonore |
|---|---|
| Mine | Drone grave + réverb caverne, gouttes, échos de pioche, courant d'air |
| Forêt | Oiseaux, feuillage, vent doux, ruisseau |
| Désert | Vent sec, silence vaste, rares grains de sable |
| Océan | Vagues, mouettes, cordage, bois qui craque |
| Montagne | Vent d'altitude, écho ample, rapaces, froideur (réverb longue) |
| Nether | Drone de lave, souffles de feu, distorsion grave, oppressant |
| End | Réverb éthérée/cosmique, drones inharmoniques, cloches inversées |
| Usine | Pulsation mécanique régulière (presque musicale), vapeur, convoyeurs, métal |
| Ferme | Animaux doux, brise, grillons, pastoral |
| Bureau | Tic-tac léger, papiers, brouhaha feutré → « radio de la mine » |
| Ville | Brouhaha urbain, cloches, marché (Anno) |

Mix : ambiances **≤ −30 LUFS**, montées seulement si signifiantes. Crossfade 1-2 s.

---

## 3. Sound design UI / feedback (le plus critique pour un clicker)

**Principes** : feedback immédiat 100-300 ms (stingers 0,5-2 s) ; **hiérarchie par fréquence** (200-500 Hz impact / 1-5 kHz standard / 8 kHz+ alertes) ; **familles de sons** (couleur de marque + micro-variations) ; **consonance = succès, dissonance = erreur**.

**Anti-fatigue du clic (vital)** : round-robin 4-8 variations ; pitch random ±1-3 demi-tons ; volume random ±2-3 dB ; voice limiting (throttle) ; **variation par matériau** (la répétition devient information).

| Événement | Caractéristique | Durée |
|---|---|---|
| Casser bloc | Court, mat, tactile, round-robin + pitch, timbre/matériau | 80-150 ms |
| Achat/upgrade | Confirmation chaleureuse, montée consonante | 200-400 ms |
| Vente « ka-ching » | Pièces + accord brillant, **scalable** selon montant | 300-800 ms |
| Level-up | Run ascendant G→A→B→C, reverb léger, lumineux | 1-1,5 s |
| Déblocage | Stinger « révélation » plus orchestré | 1,5-2,5 s |
| Échec/erreur | Motif descendant, doux (cozy, pas punitif) | 150-300 ms |
| Alerte/crise | Aigu 8 kHz+, **déclenche ducking**, distinct par type | 300-600 ms |
| Notification | Cloche/glock douce, non-intrusive | 150-300 ms |
| Ouvrir/fermer panneau | Whoosh + accent / version inversée | 150-250 ms |
| Hover | Micro-tick subtil, optionnel | 50-100 ms |

**Accessibilité/mix** : sliders séparés Master/Musique/SFX/Ambiance/UI ; ducking −6 à −12 dB sur alerte ; peaks ≤ −1 dBFS.

---

## 4. Jingles & stingers
Stinger 0,5-2 s ; jingle = phrase mélodique d'event (modèle RuneScape, courts/iconiques). **Ascendant = positif, descendant = négatif.** Tous dérivent du **motif signature** (3-5 notes) décliné selon l'humeur (logique Factorio + Two Point radio).

---

## 5. Cohérence & mix / mastering web
**Identité** : une famille d'instruments fixe (musique + jingles) ; une tonalité de référence (Do maj / La min) pour les SFX mélodiques ; un motif signature (logo sonore) ; le **silence** comme outil de contraste.

**Loudness** : musique −18/−16 LUFS ; ambiances ≤ −30 LUFS ; true peak ≤ −1 dBFS. Bus Master → {Musique, SFX, Ambiance, UI} + ducking.

**Web** : **OGG Vorbis** (boucle seamless) + fallback MP3/AAC iOS. **Jamais boucler du MP3** (gap d'en-tête = clic). Couper au zéro-crossing ou loopStart/loopEnd WebAudio. Poids : SFX mono OGG q4-q5 (Ko) ; musique OGG ~96-128 kbps ; sprites audio pour mutualiser.

---

## 6. Spécificités WebAudio / idle
WebAudio (pas `<audio>`) ; boucles seamless via `loop`+`loopStart`/`loopEnd` ; **Page Visibility** = pause/atténue au blur (fade 300-500 ms au retour) ; autoplay = `resume()` au 1er clic ; samples + WebAudio pour variations > synthèse ; mode « ambient/focus » (pads seuls) quand le jeu tourne en fond.

---

## 7. Palette sonore signature — « La Radio de la Mine »
Cozy-industriel chaleureux. Instruments : guitare parlor/ukulélé/mandoline/banjo, glockenspiel/marimba/kalimba, contrebasse pizzicato, piano feutré, + percussion métallique douce + instrument custom (rail/lampe de mineur). Do majeur (La mineur souterrain/crise). BPM 80-95. Motif signature 4 notes décliné partout. **« Ka-ching » signature** scalable = le son le plus aimé du joueur. Règles d'or : chaleureux avant tout · discret/anti-fatigue (Factorio) · cohérent (1 famille, 1 tonalité, 1 motif) · tactile/gratifiant (clic + ka-ching round-robin) · optionnel/respectueux (sliders, mute, pause au blur).

---

### Sources
A Sound Effect / Dynamedion — Anno 1800 · Cedar Studios — Two Point Hospital soundtrack · Factorio FFF#406 · Laced Records — Piotr Musiał Frostpunk 2 · Stardew Valley OST · Orchestral Tools — Cozy game music · SFX Engine — Game UI sounds · The Game Audio Co. / Game Developer — Adaptive music · MDN / web.dev / Kev's Site — WebAudio & looping · RuneScape Wiki — Jingles · Wikipedia — LUFS · Audiokinetic — Mastering with Wwise.
