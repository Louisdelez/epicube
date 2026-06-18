# 02 — Jingles & stingers (Suno)

> Tous les jingles **dérivent du motif signature 4 notes en Do majeur** (`Do–Mi–Sol–Do`, charte §4) et suivent la règle d'or (§6) : **ascendant = positif, descendant = négatif**. Ce sont des phrases **courtes à fin nette** (pas de boucle, pas de fade) : on demande à Suno `short, clean button ending, hard stop, no fade`.
>
> Persona réutilisée verbatim dans chaque champ Style :
>
> ```
> SUNO PERSONA — "Radio de la Mine":
> cozy-industrial indie game soundtrack, instrumental, no vocals. Warm acoustic core: parlor acoustic guitar, soft marimba and glockenspiel, light banjo/mandolin folk touch, pizzicato upright bass, felt piano pads; plus SUBTLE industrial color low in the mix: gentle rhythmic metallic clanks, soft anvil taps, warm mechanical hum. Key of C major (A minor for underground/crisis). Polished clean mix, broadcast quality, non-intrusive supporting-role background music.
> ```
>
> **Workflow Suno pour les jingles** : Suno produit des morceaux longs ; on génère une phrase courte, puis on **extrait/trim le geste de 1 à 5 s** en DAW, on coupe net au zéro-crossing, on normalise à ≤ −1 dBFS, on exporte OGG + MP3. Plusieurs prises permettent de retenir la plus propre. Ces stingers sont aussi de bons candidats à la **synthèse WebAudio** (cf. `juice.js` qui fait déjà `playWin` en arpège C-E-G-C) — la version Suno apporte la chaleur acoustique, la version synth sert de fallback léger.

---

### Win — `audio/jingle/win.ogg`
**Usage** : récompense / petite victoire (objectif atteint, palier de récompense).  ·  **Durée cible** : 1–2 s  ·  **Forme** : montée consonante, accord majeur résolu (ascendant = positif)
**Prompt Suno** :
- **Title** : Jingle — Win
- **Instrumental** : ON
- **Style** : cozy-industrial indie game soundtrack, instrumental, no vocals. Warm acoustic core: parlor acoustic guitar, soft marimba and glockenspiel, light banjo/mandolin folk touch, pizzicato upright bass, felt piano pads; plus SUBTLE industrial color low in the mix: gentle rhythmic metallic clanks, soft anvil taps, warm mechanical hum. Key of C major (A minor for underground/crisis). Polished clean mix, broadcast quality, non-intrusive supporting-role background music. — a very short bright reward jingle, the 4-note signature motif rising C-E-G-C on glockenspiel and marimba, resolving on a warm major chord, happy and satisfying, single gesture under 2 seconds, short, clean button ending, hard stop, no fade.
- **Lyrics** : [Instrumental]
- **Exclude styles** : vocals, singing, humming, choir, lyrics, long intro, fade out, reverb tail
**Post-traitement** : trim à ~1,5 s en DAW · fin nette au zéro-crossing · normaliser ≤ −1 dBFS · OGG + MP3.

### Milestone — `audio/jingle/milestone.ogg`
**Usage** : jalon majeur (millionième bloc, déblocage de zone, gros palier).  ·  **Durée cible** : 2–3 s  ·  **Forme** : petite fanfare étoffée (ascendant, plus riche que `win`)
**Prompt Suno** :
- **Title** : Jingle — Milestone
- **Instrumental** : ON
- **Style** : cozy-industrial indie game soundtrack, instrumental, no vocals. Warm acoustic core: parlor acoustic guitar, soft marimba and glockenspiel, light banjo/mandolin folk touch, pizzicato upright bass, felt piano pads; plus SUBTLE industrial color low in the mix: gentle rhythmic metallic clanks, soft anvil taps, warm mechanical hum. Key of C major (A minor for underground/crisis). Polished clean mix, broadcast quality, non-intrusive supporting-role background music. — a short celebratory fanfare, fuller arrangement of the signature 4-note motif (C-E-G-C) with glockenspiel, marimba, light banjo strum and a warm anvil-tap accent, triumphant but cozy, building quickly over 2-3 seconds, short, clean button ending, hard stop, no fade.
- **Lyrics** : [Instrumental]
- **Exclude styles** : vocals, singing, humming, choir, lyrics, long intro, fade out, reverb tail
**Post-traitement** : trim à ~2,5 s · fin nette au zéro-crossing · ≤ −1 dBFS · OGG + MP3.

### Newday — `audio/jingle/newday.ogg`
**Usage** : nouveau jour du cycle idle (passage de journée, rapport quotidien).  ·  **Durée cible** : 1,5–2,5 s  ·  **Forme** : « lever du jour » doux (ascendant tendre, pas une fanfare)
**Prompt Suno** :
- **Title** : Jingle — New Day
- **Instrumental** : ON
- **Style** : cozy-industrial indie game soundtrack, instrumental, no vocals. Warm acoustic core: parlor acoustic guitar, soft marimba and glockenspiel, light banjo/mandolin folk touch, pizzicato upright bass, felt piano pads; plus SUBTLE industrial color low in the mix: gentle rhythmic metallic clanks, soft anvil taps, warm mechanical hum. Key of C major (A minor for underground/crisis). Polished clean mix, broadcast quality, non-intrusive supporting-role background music. — a gentle short "sunrise" jingle, soft warm parlor guitar arpeggio and felt piano gently rising through the signature motif, calm hopeful morning feel, tender not triumphant, about 2 seconds, short, clean button ending, hard stop, no fade.
- **Lyrics** : [Instrumental]
- **Exclude styles** : vocals, singing, humming, choir, lyrics, long intro, fade out, reverb tail
**Post-traitement** : trim à ~2 s · fin nette · ≤ −1 dBFS · OGG + MP3.

### Event Good — `audio/jingle/event-good.ogg`
**Usage** : event positif (filon découvert, boom, subvention).  ·  **Durée cible** : 1–1,5 s  ·  **Forme** : stinger pétillant glock/cloches (ascendant, vif)
**Prompt Suno** :
- **Title** : Stinger — Good Event
- **Instrumental** : ON
- **Style** : cozy-industrial indie game soundtrack, instrumental, no vocals. Warm acoustic core: parlor acoustic guitar, soft marimba and glockenspiel, light banjo/mandolin folk touch, pizzicato upright bass, felt piano pads; plus SUBTLE industrial color low in the mix: gentle rhythmic metallic clanks, soft anvil taps, warm mechanical hum. Key of C major (A minor for underground/crisis). Polished clean mix, broadcast quality, non-intrusive supporting-role background music. — a tiny sparkly positive stinger, bright glockenspiel and small bells flicking up the signature motif, twinkly and delightful, very short about 1 second, short, clean button ending, hard stop, no fade.
- **Lyrics** : [Instrumental]
- **Exclude styles** : vocals, singing, humming, choir, lyrics, long intro, fade out, reverb tail
**Post-traitement** : trim à ~1,2 s · fin nette · ≤ −1 dBFS · OGG + MP3.

### Event Bad — `audio/jingle/event-bad.ogg`
**Usage** : event négatif (petit krach, accident mineur, panne).  ·  **Durée cible** : 1–1,5 s  ·  **Forme** : stinger descendant doux mais net (descendant = négatif, jamais agressif)
**Prompt Suno** :
- **Title** : Stinger — Bad Event
- **Instrumental** : ON
- **Style** : cozy-industrial indie game soundtrack, instrumental, no vocals. Warm acoustic core: parlor acoustic guitar, soft marimba and glockenspiel, light banjo/mandolin folk touch, pizzicato upright bass, felt piano pads; plus SUBTLE industrial color low in the mix: gentle rhythmic metallic clanks, soft anvil taps, warm mechanical hum. Key of C major (A minor for underground/crisis). Polished clean mix, broadcast quality, non-intrusive supporting-role background music. — a short gentle negative stinger, the signature motif inverted and descending on marimba and felt piano, soft minor color, a single muted anvil tap, mildly disappointing but soft and never harsh or scary, very short about 1 second, short, clean button ending, hard stop, no fade.
- **Lyrics** : [Instrumental]
- **Exclude styles** : vocals, singing, humming, choir, lyrics, long intro, fade out, reverb tail, harsh, aggressive, scary
**Post-traitement** : trim à ~1,2 s · fin nette · ≤ −1 dBFS · OGG + MP3.

### Bankruptcy — `audio/jingle/bankruptcy.ogg`
**Usage** : faillite — **le seul vrai moment dramatique** du jeu (game over économique).  ·  **Durée cible** : 3–5 s  ·  **Forme** : phrase plus longue en **La mineur**, résignée, descendante (jamais cruelle ni punitive)
**Prompt Suno** :
- **Title** : Stinger — Bankruptcy
- **Instrumental** : ON
- **Style** : cozy-industrial indie game soundtrack, instrumental, no vocals. Warm acoustic core: parlor acoustic guitar, soft marimba and glockenspiel, light banjo/mandolin folk touch, pizzicato upright bass, felt piano pads; plus SUBTLE industrial color low in the mix: gentle rhythmic metallic clanks, soft anvil taps, warm mechanical hum. Key of C major (A minor for underground/crisis). Polished clean mix, broadcast quality, non-intrusive supporting-role background music. — a longer wistful resigned phrase in A minor, the signature 4-note motif slowed and descending on felt piano and soft parlor guitar, a single low pizzicato bass note, melancholic but warm and human, bittersweet not cruel, gently fading to a soft final chord over 3-5 seconds, clean controlled ending.
- **Lyrics** : [Instrumental]
- **Exclude styles** : vocals, singing, humming, choir, lyrics, horror, scary, harsh, aggressive, sudden tempo changes
**Post-traitement** : trim à ~4 s · résolution sur l'accord final de La mineur · ≤ −1 dBFS · OGG + MP3. (Seul jingle où une courte queue de réverbération est tolérée pour la respiration émotionnelle.)

---

## Récap des jingles

| Asset | Sens | Forme | Durée |
|---|---|---|---|
| `win` | + (ascendant) | montée consonante, accord majeur résolu | 1–2 s |
| `milestone` | + (ascendant) | petite fanfare étoffée | 2–3 s |
| `newday` | + (ascendant doux) | « lever du jour » tendre | 1,5–2,5 s |
| `event-good` | + (ascendant vif) | stinger pétillant glock/cloches | 1–1,5 s |
| `event-bad` | − (descendant) | stinger descendant doux mais net | 1–1,5 s |
| `bankruptcy` | − (descendant) | phrase longue La mineur résignée | 3–5 s |

**Total : 6 jingles/stingers.**
</content>
