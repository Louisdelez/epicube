# 01 — Plan d'intégration technique

> Comment **brancher** les assets (images + audio) dans l'app **sans refondre** le code existant.
> Front : Vite/React (`app/`), servi en statique → assets dans `app/public/art/…` et `app/public/audio/…`.
> Déjà en place : code-split de `BlockScene` (Three.js), toggles `mt_mute`/`mt_reduce`/`mt_big`, `juice.js` (audio synthétisé), overlays coach/report-card/cheer, bandeaux `.banner`/`.crisisbar`.
> Conventions de nommage/chemins : voir `00-fondamentaux/04-style-anchors-et-conventions.md` §C.

---

## Partie A — IMAGES

### A.0 Principes transverses

- **Où** : tout sous `app/public/art/<catégorie>/`. Servi tel quel (`/art/...` à la racine du site). **Pas d'import** Vite nécessaire pour `public/` → pas de hash, URL stable.
- **Format** : exporter **WebP** (poids) **+ PNG** en fallback. Servir le WebP, garder le PNG comme secours `<picture>` ou simple fallback `onError`.
- **Lazy-loading** : `loading="lazy"` + `decoding="async"` sur toutes les `<img>` hors above-the-fold. Les fonds en CSS (`background-image`) ne se chargent que si l'élément est rendu → naturellement « lazy » par onglet/zone.
- **`<img>` vs `background-image`** :
  - **`background-image`** pour les **ambiances** qui passent **derrière** du contenu (fond de jeu flouté, fonds de zone, en-tête de panneau) → permet `cover`, dégradés superposés, crossfade par opacité.
  - **`<img>`** pour les **objets détourés** (vignettes d'entités, mascotte, icônes d'events) → transparence + fallback `onError` simple.
- **Fallback systématique** : aucun asset n'est bloquant. Si le fichier manque, on retombe sur l'icône Lucide / le dégradé CSS actuels. L'app reste 100 % jouable sans un seul asset (comme le cube 3D aujourd'hui).

```jsx
// app/src/game/art.js — petit helper central
export const ART = "/art";
// <Img> : <img> avec fallback transparent + lazy par défaut
export function Img({ src, alt = "", fallback = null, className, style, eager = false }) {
  const [err, setErr] = useState(false);
  if (err) return fallback;
  return <img src={src} alt={alt} className={className} style={style}
    loading={eager ? "eager" : "lazy"} decoding="async" onError={() => setErr(true)} />;
}
```

### A.1 Fond de jeu flouté (`app-bg-blur`)

Un visuel d'atmosphère **derrière tout le HUD**, très flouté/assombri pour ne pas gêner la lecture. C'est le même fichier que le **fond de zone courante** (réutilisé), ou un fond de marque dédié (`art/screens/login-hero` recyclé).

```css
/* index.css — couche de fond globale, sous .shell */
.app-bg-blur {
  position: fixed; inset: 0; z-index: -1;
  background-size: cover; background-position: center;
  filter: blur(28px) brightness(.45) saturate(.9);
  transform: scale(1.08); /* masque le halo de flou sur les bords */
  transition: background-image .6s ease;
}
```

```jsx
// dans Game(), tout en haut du JSX rendu :
<div className="app-bg-blur" style={{ backgroundImage: `url(${ART}/zones/zone-${zone}.webp)` }} />
```

> **Ancre code** : variable d'état **`zone`** (ligne ~219 de `App.jsx`, `const [zone, setZone] = useState(...)`). Le fond suit toujours la zone.

### A.2 Fonds de zone (crossfade au changement de zone)

7 zones : `mine, foret, desert, ocean, montagne, nether, end` → `art/zones/zone-<zone>.webp`.
La zone est pilotée par le `<select className="zoneselect">` dans `.zonebar` (≈ ligne 546) qui appelle `changeZone(z)` → l'API renvoie le nouveau `zone` via `applyState`.

Crossfade propre = **deux couches** empilées, on échange l'opacité. Implémentation simple : la couche `.stage` reçoit le fond de zone, et la transition CSS sur `background-image` ne crossfade pas nativement → on utilise un double-buffer.

```jsx
// ZoneBg.jsx : crossfade entre l'ancienne et la nouvelle zone
function ZoneBg({ zone }) {
  const [layers, setLayers] = useState([{ zone, key: 0 }]);
  const seq = useRef(0);
  useEffect(() => {
    seq.current++;
    setLayers((l) => [...l.slice(-1), { zone, key: seq.current }]); // garde l'ancienne + ajoute la nouvelle
    const t = setTimeout(() => setLayers([{ zone, key: seq.current }]), 650); // purge après le fondu
    return () => clearTimeout(t);
  }, [zone]);
  return <div className="zonebg">
    {layers.map((L) => <div key={L.key} className="zonebg-layer"
      style={{ backgroundImage: `url(${ART}/zones/zone-${L.zone}.webp)` }} />)}
  </div>;
}
```

```css
.zonebg { position: absolute; inset: 0; overflow: hidden; border-radius: inherit; }
.zonebg-layer { position: absolute; inset: 0; background-size: cover; background-position: center;
  animation: zonefade .6s ease forwards; }
@keyframes zonefade { from { opacity: 0; } to { opacity: 1; } }
```

> **Ancre code** : insérer `<ZoneBg zone={zone} />` comme premier enfant de `<section className="stage">` (≈ ligne 543), derrière `.zonebar` / `.canvas-wrap` (qui ont déjà un fond translucide).

### A.3 Bannières d'onglets (en-tête du panneau droit)

14 onglets → une bannière chacun : `art/banners/tab-<key>.webp`. Map directe sur la clé d'onglet (déjà : `dash, mine, mach, up, gest, fact, manu, rd, contr, ville, conc, ferme, logi, inv`).

```jsx
const TAB_BANNER = (k) => `${ART}/banners/tab-${k}.webp`;
// en haut du panneau, juste sous <nav className="tabs">, dans <aside className="dock"> :
<div className="tab-banner" style={{ backgroundImage: `url(${TAB_BANNER(tab)})` }}>
  <span className="tab-banner-title"><Ico n={TAB_ICON[tab]} s={16} /> {(TABS.find(([k]) => k === tab) || [])[1]}</span>
</div>
```

```css
.tab-banner { height: 84px; border-radius: var(--r-md); margin-bottom: 12px;
  background-size: cover; background-position: center; display: flex; align-items: flex-end;
  /* la safe-area texte est en bas-gauche (cf. conventions §C) */
  box-shadow: inset 0 -40px 40px -20px #0009; }
.tab-banner-title { font-family: var(--display); padding: 8px 12px; color: #fff; }
```

> **Ancre code** : `state` **`tab`** (≈ ligne 160) + constante `TABS`/`TAB_ICON` (≈ lignes 28–33). Insérer juste après le `<nav className="tabs">…</nav>` (≈ ligne 570).

### A.4 Vignettes d'entités — `<EntityArt>`

~40 vignettes détourées (machines, usines, assembleurs, entrepôts, logements, commodités, véhicules, labo, pioches). Un composant unique mappe un **id de catégorie** + **id d'entité** → `/art/entities/<cat>-<id>.webp`, avec **fallback sur l'icône Lucide actuelle**.

```jsx
// EntityArt.jsx
import { Ico } from "./icons.jsx";
const ENT_PATH = (cat, id) => `${ART}/entities/${cat}-${id}.webp`;
export function EntityArt({ cat, id, s = 48, icon = "robot" }) {
  const [err, setErr] = useState(false);
  if (err) return <span className="ent-fallback"><Ico n={icon} s={s * 0.6} /></span>;
  return <img className="ent-art" width={s} height={s} loading="lazy" decoding="async"
    src={ENT_PATH(cat, id)} alt="" onError={() => setErr(true)} />;
}
```

Mapping catégorie ↔ préfixe fichier (cf. conventions §C `art/entities/`) :

| Liste de données | `cat` | fichier | icône fallback |
|---|---|---|---|
| `MACHINES` (foreuses) | `machine` | `machine-hand…machine-laser` | `robot` |
| `REFINERIES` | `factory` | `factory-furnace…factory-factory` | `refinery` |
| `ASSEMBLERS` | `assembler` | `assembler-workbench…` | `hammer` |
| `WAREHOUSES` | `warehouse` | `warehouse-crate…warehouse-hub` | `warehouse` |
| `HOUSING` | `housing` | `housing-tent…housing-tower` | `worker` |
| `AMENITIES` | `amenity` | `amenity-canteen…amenity-clinic` | `install` |
| `VEHICLES` | `vehicle` | `vehicle-truck…vehicle-rocket` | `truck` |
| `LAB` | `lab` | `lab-lab` | `research` |
| `PICKAXES` | `pickaxe` | `pickaxe-wood…pickaxe-netherite` | `pick` |

Usage type dans une `.row` d'achat (ex. onglet `mach`, ≈ ligne 676+) — ajouter à gauche du `<div><b>{m.name}</b>…` :

```jsx
<div className="row">
  <EntityArt cat="machine" id={m.id} icon="robot" />
  <div><b>{m.name}</b> …</div>
  <BuyBtns … />
</div>
```

> **Ancre code** : chaque bloc `tab === "mach" | "fact" | "manu" | "gest" | "logi" | "rd" | "mine"` qui `.map()` sur une liste de `gameData.js`. La transition est purement additive (on insère une `<EntityArt>` devant le `<div>` texte existant).

### A.5 Mascotte (le contremaître) — overlays + topbar

6 poses : `art/mascot/foreman-{neutral,happy,strike,debt,proud,party}.png`. Branchements :

| Endroit (App.jsx) | Pose | Déclencheur |
|---|---|---|
| **Coach overlay** (`.coach-card`, ≈ l.522) | `neutral` | onboarding `coach` |
| **Report card** (`.report-card`, ≈ l.482) | `happy`/`proud` | retour offline `offlineBlocks>0` |
| **Cheer** (`.cheer`, ≈ l.536) | `party` | `celebrate()` → mappe `cheer.icon` |
| **Topbar avatar** (`.profile-btn`, ≈ l.445) | `neutral` (mini) | toujours |
| **Dette critique** (`.finbox` debtStage, ≈ l.573) | `debt` | `debtStage>=2` |
| **Grève** (`.finbox` onStrike, ≈ l.581) | `strike` | `onStrike` |
| **Victory / Bankruptcy** (écrans dédiés, cf. A.6) | `proud` / `debt` | fin de partie |

```jsx
function Mascot({ pose = "neutral", s = 96 }) {
  const [err, setErr] = useState(false);
  if (err) return null; // overlay reste lisible sans mascotte
  return <img className="mascot" width={s} height={s} loading="eager" decoding="async"
    src={`${ART}/mascot/foreman-${pose}.png`} alt="" onError={() => setErr(true)} />;
}
// dans .coach-card :  <Mascot pose="neutral" />  juste avant le titre.
// dans .cheer, mapper l'icône cheer → pose :
const CHEER_POSE = { party: "party", pick: "happy", city: "proud", research: "proud", new: "happy", package: "happy" };
// <Mascot pose={CHEER_POSE[cheer.icon] || "happy"} s={56} />
```

### A.6 Écrans login / loading / offline-report / victory / bankruptcy

`art/screens/{login-hero, loading-splash, offline-report, victory, bankruptcy}` (+ la mascotte par-dessus).

- **login-hero** : fond du composant `Auth` (≈ l.100). `background-image` sur `.center` quand `!state`.
  ```jsx
  // App() : passer un flag, ou directement dans Auth :
  <div className="center auth-bg" style={{ backgroundImage: `url(${ART}/screens/login-hero.webp)` }}>
  ```
- **loading-splash** : remplace le `Chargement…` nu (`booting`, ≈ l.95) par un splash.
  ```jsx
  if (booting) return <div className="center splash" style={{ backgroundImage: `url(${ART}/screens/loading-splash.webp)` }}>
    <div className="brand big">EPICUBE GESTION</div></div>;
  ```
- **offline-report** : fond de la `.report-card` (A.5).
- **victory / bankruptcy** : nouveaux overlays plein écran déclenchés par un futur état de fin (à câbler sur `debtStage`/objectif). Réutiliser le pattern `.coach-overlay` + `Mascot pose="proud|debt"`.

### A.7 Icônes d'events illustrées (remplacer `EmojiIco`)

Aujourd'hui les events serveur arrivent avec un **emoji** (`e.emoji`) rendu par `<EmojiIco e={…} />` (bandeau `.banner` ≈ l.494, `.crisisbar` ≈ l.501/507, journal ≈ l.654). On garde **l'emoji comme fallback** et on tente une illustration `art/events/event-<slug>.webp`.

Le serveur n'envoie pas de slug stable → mapper l'emoji (ou, mieux, demander au serveur d'ajouter `e.kind`). Mapping minimal emoji→fichier :

```jsx
// EventIco.jsx — illustration si dispo, sinon l'emoji existant
const EVENT_ART = { "💎": "vein", "📉": "crash", "🏦": "grant", "⛑️": "accident",
  "✊": "strike", "🔥": "fire", "⚡": "power", "🌋": "eruption", "🎁": "bonus",
  "📦": "demand", "🚚": "logistics", "🌧️": "storm" };
export function EventIco({ e, s = 22 }) {
  const slug = EVENT_ART[e];
  const [err, setErr] = useState(false);
  if (!slug || err) return <EmojiIco e={e} s={s} />;
  return <img width={s} height={s} loading="lazy" decoding="async"
    src={`${ART}/events/event-${slug}.webp`} alt="" onError={() => setErr(true)} />;
}
```

> **Ancre code** : remplacer les `<EmojiIco e={…}/>` des events (PAS ceux des timed `.crisisbar` si on veut, mais idéalement tous) par `<EventIco e={…}/>`. Idéal : ajouter `kind` côté serveur pour un mapping 1:1 fiable, puis `event-<kind>.webp`.

### A.8 Récap — points d'ancrage images

| Asset | Catégorie fichier | State / élément déclencheur | Emplacement App.jsx |
|---|---|---|---|
| Fond flouté global | `zones/zone-<zone>` | `zone` | `.app-bg-blur` (racine `Game`) |
| Fond de zone | `zones/zone-<zone>` | `zone` (select `changeZone`) | `<section.stage>` ≈ 543 |
| Bannière onglet | `banners/tab-<tab>` | `tab` | sous `<nav.tabs>` ≈ 570 |
| Vignette entité | `entities/<cat>-<id>` | `.map()` listes gameData | tous onglets d'achat |
| Mascotte | `mascot/foreman-<pose>` | `coach`, `cheer`, `offline`, `debtStage`, `onStrike` | overlays ≈ 480–540 |
| Login / Loading | `screens/login-hero`, `loading-splash` | `!state`, `booting` | `App()` ≈ 95–98 |
| Victory / Bankruptcy | `screens/victory`, `bankruptcy` | état de fin (à câbler) | nouvel overlay |
| Icône event | `events/event-<slug>` | `e.emoji`/`e.kind` | `.banner`/`.crisisbar`/journal |

---

## Partie B — AUDIO

> Stratégie : **on n'arrache pas `juice.js`**. On l'**étend** en un petit moteur WebAudio à bus + samples, en **gardant les synthés actuels en fallback** tant qu'un sample n'est pas généré. Toggles `mt_mute`/`mt_reduce` respectés (déjà lus dans `juice.js`).

### B.1 Architecture — bus GainNode

Charte sonore §7 : `Master → {music, sfx, amb, ui}`. On instancie un graphe au premier geste.

```js
// audioEngine.js — étend juice.js (réutilise resumeAudio())
let ctx, buses = {}, master;
export function initBuses() {
  if (master) return;
  ctx = getCtx();                       // le même AudioContext que juice.js (exporté)
  master = ctx.createGain();
  master.connect(ctx.destination);
  for (const b of ["music", "sfx", "amb", "ui"]) {
    const g = ctx.createGain();
    g.connect(master);
    buses[b] = g;
  }
  applyVolumes();                       // depuis localStorage (sliders, cf. B.6)
}
export const bus = (name) => buses[name] || master;
```

### B.2 Chargement & décodage des OGG

```js
const cache = new Map(); // url -> AudioBuffer (décodé une seule fois)
export async function loadSample(url) {
  if (cache.has(url)) return cache.get(url);
  const p = fetch(url).then((r) => r.arrayBuffer()).then((a) => ctx.decodeAudioData(a));
  cache.set(url, p);            // on cache la promesse (dédup des appels concurrents)
  return p;
}
// Préchargement ciblé : SFX critiques au boot, musique de la zone courante, ambiance courante.
export function preload(urls) { urls.forEach(loadSample); }
```

Format : **OGG** prioritaire + **MP3** fallback (charte §7 : ne jamais boucler du MP3, mais OK pour SFX one-shot sur Safari). Détecter le support :

```js
const a = document.createElement("audio");
const EXT = a.canPlayType("audio/ogg; codecs=vorbis") ? "ogg" : "mp3";
const audioUrl = (type, name) => `/audio/${type}/${name}.${EXT}`;
```

### B.3 Boucle seamless (musique & ambiance)

`AudioBufferSourceNode` + `loop=true` + `loopStart`/`loopEnd` (issus du trim DAW, cf. pipeline). **Jamais** se fier au fichier pour la boucle.

```js
function startLoop(busName, buffer, { loopStart = 0, loopEnd = 0, gain = 1, fade = 0.4 } = {}) {
  const src = ctx.createBufferSource();
  src.buffer = buffer; src.loop = true;
  if (loopEnd) { src.loopStart = loopStart; src.loopEnd = loopEnd; }
  const g = ctx.createGain();
  g.gain.setValueAtTime(0, ctx.currentTime);
  g.gain.linearRampToValueAtTime(gain, ctx.currentTime + fade); // fade-in
  src.connect(g); g.connect(bus(busName));
  src.start();
  return { src, g };
}
function stopLoop(node, fade = 0.4) {
  if (!node) return;
  const t = ctx.currentTime;
  node.g.gain.cancelScheduledValues(t);
  node.g.gain.setValueAtTime(node.g.gain.value, t);
  node.g.gain.linearRampToValueAtTime(0, t + fade);
  node.src.stop(t + fade + 0.05);
}
```

### B.4 Crossfade musique (état) & ambiance (zone)

4 musiques selon l'état du jeu : `music/main-{calm,theme,busy,crisis}` → on choisit selon une **intensité** dérivée du state. Ambiance selon la zone : `music/amb-<zone>` (+ `amb-factory/farm/office` selon l'onglet actif).

```js
let curMusic = null, curMusicName = null, curAmb = null, curAmbName = null;
export async function setMusic(name) {                 // name ∈ main-calm|main-theme|main-busy|main-crisis
  if (name === curMusicName) return;
  const buf = await loadSample(audioUrl("music", name));
  const next = startLoop("music", buf, { loopStart: LOOPS[name]?.s || 0, loopEnd: LOOPS[name]?.e || 0, gain: 0.9, fade: 1.2 });
  stopLoop(curMusic, 1.2);                              // crossfade 1.2 s
  curMusic = next; curMusicName = name;
}
export async function setAmbience(name) {              // amb-mine, amb-foret, …
  if (name === curAmbName) return;
  const buf = await loadSample(audioUrl("music", name));
  const next = startLoop("amb", buf, { loopStart: LOOPS[name]?.s || 0, loopEnd: LOOPS[name]?.e || 0, gain: 0.5, fade: 0.8 });
  stopLoop(curAmb, 0.8); curAmb = next; curAmbName = name;
}
// Sélecteur d'intensité musicale, appelé depuis React quand le state change :
export function musicForState({ debtStage, onStrike, blockRate }) {
  if (debtStage >= 2 || onStrike) return "main-crisis";
  if (blockRate > 200) return "main-busy";
  if (blockRate > 0)  return "main-theme";
  return "main-calm";
}
```

> **Ancre code (React)** : un `useEffect` dans `Game()` qui appelle `setMusic(musicForState({ debtStage, onStrike, blockRate }))` à chaque changement de ces deps, et `setAmbience('amb-' + zone)` sur `[zone]`. La table `LOOPS` (loopStart/loopEnd par fichier) vient du pipeline DAW.

### B.5 Ducking sur alertes

Toute alerte critique baisse `music`+`amb` de −6 à −12 dB le temps du stinger (charte §7).

```js
export function duck(depthDb = -9, holdMs = 1400, releaseMs = 600) {
  const lin = Math.pow(10, depthDb / 20);
  [bus("music"), bus("amb")].forEach((g) => {
    const t = ctx.currentTime;
    g.gain.cancelScheduledValues(t);
    g.gain.setValueAtTime(g.gain.value, t);
    g.gain.linearRampToValueAtTime(g.gain.value * lin, t + 0.08);
    g.gain.setValueAtTime(g.gain.value * lin, t + holdMs / 1000);
    g.gain.linearRampToValueAtTime(VOL.musicBase, t + holdMs / 1000 + releaseMs / 1000);
  });
}
// Appelé par playAlert(): jingle event-bad / alert-strike / alert-debt + duck().
```

### B.6 SFX — round-robin + pitch random + ka-ching scalable

Anti-fatigue du clic (charte §5) : 4–8 variations, `detune` ±1–3 demi-tons, volume ±2–3 dB, voice-limiting.

```js
const rr = {}; // état round-robin par clé
function playSfx(name, { variants = 1, pitch = 0, gainJitter = 0, busName = "sfx", gain = 1 } = {}) {
  if (muted()) return;
  const i = ((rr[name] = (rr[name] ?? -1) + 1)) % variants;
  const file = variants > 1 ? `${name}-${i + 1}` : name; // tap-stone-1…tap-stone-4
  loadSample(audioUrl("sfx", file)).then((buf) => {
    const src = ctx.createBufferSource(); src.buffer = buf;
    if (pitch) src.detune.value = (Math.random() * 2 - 1) * pitch * 100; // ± pitch demi-tons
    const g = ctx.createGain();
    g.gain.value = gain * (1 + (Math.random() * 2 - 1) * gainJitter);
    src.connect(g); g.connect(bus(busName)); src.start();
  }).catch(() => synthFallback(name));   // ← FALLBACK synthé si l'OGG manque
}
// Câblage des helpers existants (mêmes noms exportés → aucun changement d'appel dans App.jsx) :
export function playTap()  { samplesReady("tap-stone") ? playSfx("tap-stone", { variants: 4, pitch: 2, gainJitter: .15, busName: "sfx" }) : blip(180, .05, "triangle", .06); }
export function playBreak(t=0){ samplesReady("break") ? playSfx("break", { variants: 6, pitch: 3, gainJitter: .2 }) : /* synthé actuel */ break_synth(t); }
export function playCoin() { samplesReady("kaching") ? playSfx("kaching", { variants: 3, busName: "ui" }) : coin_synth(); }
export function playWin()  { samplesReady("levelup") ? playSfx("levelup", { busName: "ui", gain: 1 }) : win_synth(); }
```

> **« ka-ching » scalable** : pour une grosse vente, on peut empiler 2–3 voix `kaching` espacées de ~40 ms et monter légèrement le `gain` (pic à impact en 200–500 Hz, charte §5). Optionnel : `kaching-big` dédié pour les jalons.

### B.7 Sliders Master / Musique / SFX (panneau profil)

3 sliders à ajouter **à côté des toggles existants** (`mt_mute`/`mt_reduce`/`mt_big`) dans le `.profile-menu` (≈ l.455–458). Persistés en `localStorage` (`mt_vol_master`, `mt_vol_music`, `mt_vol_sfx`).

```js
// audioEngine.js
export const VOL = { masterBase: 1, musicBase: 0.9, sfxBase: 1 };
export function applyVolumes() {
  const get = (k, d) => { const v = localStorage.getItem(k); return v == null ? d : Number(v); };
  const m = get("mt_vol_master", .8), mu = get("mt_vol_music", .7), sx = get("mt_vol_sfx", 1);
  if (!master) return;
  master.gain.value = m;
  bus("music").gain.value = mu; bus("amb").gain.value = mu * 0.55; // ambiance sous la musique
  bus("sfx").gain.value = sx;   bus("ui").gain.value = sx;
  VOL.musicBase = mu;
}
```

```jsx
// dans .profile-menu, sous les <label className="optrow"> existants :
<div className="profile-title"><Ico n="sound" s={15} /> Volume</div>
{[["mt_vol_master", "Général"], ["mt_vol_music", "Musique"], ["mt_vol_sfx", "Effets"]].map(([k, label]) => (
  <label className="optrow" key={k}>{label}
    <input type="range" min="0" max="1" step="0.05"
      defaultValue={localStorage.getItem(k) ?? (k === "mt_vol_sfx" ? 1 : k === "mt_vol_master" ? .8 : .7)}
      onChange={(e) => { localStorage.setItem(k, e.target.value); applyVolumes(); }} />
  </label>
))}
```

### B.8 Page Visibility (pause / atténuation au blur)

Charte §8 : pause/atténue la musique au blur d'onglet, fade 300–500 ms au retour.

```js
document.addEventListener("visibilitychange", () => {
  if (!master) return;
  const t = ctx.currentTime, hidden = document.hidden;
  master.gain.cancelScheduledValues(t);
  master.gain.setValueAtTime(master.gain.value, t);
  master.gain.linearRampToValueAtTime(hidden ? 0.0001 : Number(localStorage.getItem("mt_vol_master") ?? .8), t + 0.4);
  // option « focus » : couper le lead (bus music plus bas) plutôt que tout muter.
});
```

`resume()` au 1er clic est **déjà géré** (`resumeAudio()` appelé dans `down()` ≈ l.371). On y branche `initBuses()` + premier `setMusic`/`setAmbience`.

### B.9 Stratégie de transition (fallback synthé)

1. **Phase 0 (actuelle)** : 100 % synthés `juice.js`.
2. **Phase 1** : on introduit `audioEngine.js` (bus + sliders + Page Visibility) **sans** changer le rendu sonore : les `playTap/playBreak/...` gardent leur synthé.
3. **Phase 2** : dès qu'un sample OGG est livré (ex. `kaching`), `samplesReady("kaching")` passe à `true` (présence vérifiée via un manifeste `art/audio-manifest.json` ou un simple `HEAD`/try-load) → le helper bascule sur le sample, synthé en secours `catch`.
4. **Phase 3** : musiques/ambiances ajoutées via `setMusic`/`setAmbience` (aucun équivalent synthé — simplement silencieux tant qu'absentes).

> **Aucune régression possible** : un sample manquant ⇒ `catch` ⇒ synthé. `mt_mute` court-circuite tout en amont (déjà le cas).

### B.10 Récap — points d'ancrage audio

| Son | Fichier | Bus | Déclencheur (App.jsx) |
|---|---|---|---|
| Tap bloc | `sfx/tap-stone-1..4` | sfx | `down()` ≈ 371 |
| Break (par rareté) | `sfx/break-1..6` (+ `tap-ore`) | sfx | boucle RAF, break ≈ 350 |
| Vente / ka-ching | `sfx/kaching` | ui | `sell`/`sellAll`/`fulfillContract` ≈ 420 |
| Victoire / level-up | `sfx/levelup` + `jingle/win` | ui | `celebrate()` ≈ 139 |
| Musique (intensité) | `music/main-{calm,theme,busy,crisis}` | music | `useEffect` sur `debtStage/onStrike/blockRate` |
| Ambiance (zone) | `music/amb-<zone>` | amb | `useEffect` sur `zone` |
| Ambiance (onglet) | `music/amb-{factory,farm,office}` | amb | `useEffect` sur `tab` |
| Jingle event ± | `jingle/event-good`/`event-bad` | ui | `eventMsg` ≈ 492 (+ `duck()`) |
| Alerte grève/dette | `sfx/alert-strike`/`alert-debt` | ui | `onStrike`/`debtStage` (+ `duck()`) |
| Nouveau jour | `jingle/newday` | ui | bascule de jour (poll `/state`) |
| Faillite | `jingle/bankruptcy` | ui | écran bankruptcy |
| UI panel/hover/buy/error | `sfx/{panel-open,hover,buy,error,unlock,notify}` | ui | `setTab`, boutons d'achat, erreurs API |
