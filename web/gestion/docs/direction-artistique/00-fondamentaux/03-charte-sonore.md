# 03 — Charte sonore « La Radio de la Mine »

> La grammaire audio commune à toute la musique, aux ambiances, aux jingles et aux SFX. Détail des références : `01-references/02-sound-design-musique.md`.

---

## 1. Identité

**Concept : « La Radio de la Mine » — cozy-industriel, chaleureux, artisanal, optimiste.**
Croisement entre la **chaleur acoustique de Stardew / Two Point Hospital** et la **texture industrielle discrète et anti-fatigue de Factorio**, teinté de **folk minier** nostalgique, avec une pointe **chiptune** (ADN voxel).

### Contrainte fondatrice : la durée d'écoute non-contrôlée
Le jeu tourne **des heures, souvent en fond d'onglet**. Tout l'audio est organisé autour d'un principe : **être présent sans jamais fatiguer**. Conséquences directes :
- Pas de grands pics émotionnels en boucle (école Factorio).
- Boucles **longues** (2–4 min) + variations pour étendre la perception.
- **Pause/atténuation au blur d'onglet** (Page Visibility).
- Tout est **bridable** (sliders + `mt_mute` existant).

---

## 2. Palette d'instruments (cœur de l'identité)

| Rôle | Instruments |
|---|---|
| **Mélodie / chaleur** | Guitare acoustique parlor, ukulélé, mandoline, banjo léger (folk minier) |
| **Couleur « pioche / atelier »** | Glockenspiel, marimba douce, kalimba, petites cloches |
| **Texture industrielle** | Pulsation mécanique douce, « tap » de métal rythmique, bourdon de forge léger, pad granuleux |
| **Socle** | Contrebasse pizzicato / basse acoustique souple, piano feutré (pads), nappes airy |
| **Signature optionnelle** | Un instrument custom identitaire : **rail de minerai frappé / lampe de mineur / chariot** échantillonné en percussion (cf. les tuyaux PVC de Two Point) |

---

## 3. Paramètres musicaux

| Paramètre | Valeur |
|---|---|
| **Tonalité maîtresse** | **Do majeur** (et relative **La mineur** pour souterrains/crises). Tous les SFX mélodiques s'accordent dessus. |
| **Modes** | Majeur = surface/prospérité ; **dorien/éolien** = mine profonde, Nether (sombre mais pas hostile) |
| **BPM** | **80–95** en croisière ; ~70 pour zones contemplatives (océan, nuit) ; crise = monter l'intensité par les **couches**, pas le tempo |
| **Harmonie** | Accords ouverts + extensions douces (add9, maj7), modulations lentes, arpèges méditatifs ; jazz léger réservé au « bureau / radio » |
| **Durée des boucles** | **2–4 min** minimum (boucles courtes = torture après 30 min) + variantes interchangeables |
| **Couches verticales (stems)** | **3 à 4** : (1) pad/drone, (2) basse + pulsation, (3) percussions acoustiques, (4) lead brillant. Empilées selon la prospérité de l'entreprise. |

---

## 4. Le motif signature

Un **logo sonore de 4 notes** en Do majeur (p. ex. **Do–Mi–Sol–Do**, ou une cellule plus folk), décliné partout :
- intro, level-up, jingles,
- **caché en filigrane** dans la musique de fond (méthode Factorio = unité),
- **version descendante** = échec / faillite.

---

## 5. Sound design UI — principes

> Le poste **le plus critique** : un clic (casser un bloc) sera joué **des milliers de fois**.

1. **Feedback immédiat et bref** : micro-interactions **80–300 ms** ; stingers de récompense **0,5–2 s** (max 3 s).
2. **Hiérarchie par fréquence** : 200–500 Hz = confirmations à impact (gros encaissement) ; 1–5 kHz = actions standard (clic) ; 8 kHz+ = alertes haute priorité (crise).
3. **Consonance = succès, dissonance = échec** (montée G→A→B→C vs motif descendant doux).
4. **Anti-fatigue sur le clic** (vital) :
   - **Round-robin** : 4–8 variations, jamais deux fois la même de suite.
   - **Pitch random** ±1 à ±3 demi-tons à chaque déclenchement.
   - **Volume random** ±2–3 dB.
   - **Voice limiting** : throttle si N clics en X ms (évite la bouillie).
   - **Variation par matériau** (pierre/terre/minerai/obsidienne) → la répétition devient *information*.

Table complète action→son : `03-assets-audio/03-sfx-ui.md`.

---

## 6. Jingles & stingers

Règle d'or : **ascendant = positif, descendant = négatif**. Tous dérivent du **motif signature** (§4).

| Événement | Forme | Durée |
|---|---|---|
| Récompense / victoire | Montée consonante, accord majeur résolu | 1–2 s |
| Jalon (millionième bloc…) | Petite fanfare étoffée | 2–3 s |
| Nouveau jour (cycle idle) | Jingle « lever du jour » doux | 1,5–2,5 s |
| Event positif (filon, boom) | Stinger pétillant (glock/cloches) | 1–1,5 s |
| Event négatif (krach, accident) | Stinger descendant, doux mais net | 1–1,5 s |
| **Faillite** | Le seul moment dramatique : phrase plus longue, mineur, résignée (jamais cruelle) | 3–5 s |

---

## 7. Mix / loudness / web

| Élément | Cible |
|---|---|
| Musique | **−18 à −16 LUFS** |
| SFX UI | Légèrement sous la musique, pics nets |
| Ambiances | **≤ −30 LUFS** (sous tout) |
| True peak | **≤ −1 dBFS** partout |

- **Bus** : `Master → {Musique, SFX, Ambiance, UI}` (GainNode par bus). **Ducking** : toute alerte critique baisse musique+ambiance de −6 à −12 dB.
- **Formats** : **OGG Vorbis** prioritaire (boucle seamless garantie) + **fallback MP3/AAC** pour Safari/iOS. **Ne JAMAIS boucler du MP3** (gap d'en-tête = clic).
- **Boucles sans clic** : couper au zéro-crossing, ou `loopStart`/`loopEnd` WebAudio plutôt que se fier au fichier.
- **Poids** : SFX mono 44,1 kHz OGG q4–q5 (quelques Ko) ; musique OGG stéréo ~96–128 kbps. Mutualiser via **sprites audio** (1 fichier + offsets).

---

## 8. Spécificités WebAudio / idle

- **WebAudio API** (pas `<audio>`) : pas de gap de boucle, contrôle fin du gain et du pitch (`detune`/`playbackRate` pour la randomisation).
- **Autoplay** : le contexte démarre **suspendu** → `audioContext.resume()` au 1er geste (déjà géré par `resumeAudio` dans `juice.js`).
- **Page Visibility** : **pause/atténue la musique au blur d'onglet**, fade 300–500 ms au retour.
- **Samples + WebAudio pour les variations** > synthèse temps réel (qualité/CPU). Réserver la synthèse aux drones d'ambiance.
- **Mode « ambient/focus »** : retirer les leads, ne garder que les pads quand le jeu tourne en fond.

> **Existant** (`app/src/game/juice.js`) : sons **synthétisés** WebAudio (playTap/playBreak/playCoin/playWin), respecte `mt_mute`/`mt_reduce`. La charte audio **remplace progressivement** ces synthés par des samples Suno/SFX (voir `04-integration/01-plan-technique.md`), mais le squelette WebAudio et les toggles sont **déjà en place**.
