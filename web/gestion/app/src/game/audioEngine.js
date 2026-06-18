// Audio engine — extends juice.js with a bus mixer + looped music/ambience samples.
// Music & ambience are real samples (Suno MP3, decoded to PCM → seamless loop via WebAudio).
// SFX stay synthesized in juice.js but are routed through the "sfx" bus so volume sliders apply.
// Everything degrades gracefully: missing sample → silent (music) or synth fallback (sfx). mt_mute kills all.
import { getCtx, setSfxOut, setSampleHook } from "./juice.js";

let ctx = null, master = null;
const buses = {};
const muted = () => localStorage.getItem("mt_mute") === "1";

export const VOL = { music: 0.7, sfx: 1, master: 0.8 };
function readVol(k, d) { const v = localStorage.getItem(k); return v == null ? d : Number(v); }

export function initAudio() {
  if (master) return true;
  ctx = getCtx();
  if (!ctx) return false;
  master = ctx.createGain();
  master.connect(ctx.destination);
  for (const b of ["music", "amb", "sfx", "ui"]) {
    const g = ctx.createGain();
    g.connect(master);
    buses[b] = g;
  }
  setSfxOut(buses.sfx);          // route synth SFX (juice.js) through the mixer
  applyVolumes();
  bindVisibility();
  // Route juice.js' tap/break/coin/win through real samples (synth stays as fallback if a sample 404s).
  setSampleHook((kind) => {
    if (muted()) return true;    // suppress the synth too
    switch (kind) {
      case "tap": playSfx("tap-stone", { pitch: 2, gainJitter: .15, gain: .7 }); return true;
      case "break": playSfx("break", { pitch: 2, gainJitter: .2, gain: .85 }); return true;
      case "coin": playSfx("kaching", { busName: "ui", gain: .8 }); return true;
      case "win": playJingle("win"); return true;
      default: return false;
    }
  });
  // Preload the constant-use SFX so the first tap is instant.
  ["tap-stone-1", "tap-stone-2", "tap-stone-3", "tap-stone-4", "break-1", "break-2", "break-3", "kaching"]
    .forEach((n) => loadSample(sfxUrl(n)));
  loadSample(jingleUrl("win"));
  return true;
}
const bus = (n) => buses[n] || master;

export function applyVolumes() {
  if (!master) return;
  VOL.master = readVol("mt_vol_master", 0.8);
  VOL.music = readVol("mt_vol_music", 0.7);
  VOL.sfx = readVol("mt_vol_sfx", 1);
  const t = ctx.currentTime;
  master.gain.setValueAtTime(document.hidden ? 0.0001 : VOL.master, t);
  bus("music").gain.setValueAtTime(VOL.music, t);
  bus("amb").gain.setValueAtTime(VOL.music * 0.5, t);   // ambience sits under the music
  bus("sfx").gain.setValueAtTime(VOL.sfx, t);
  bus("ui").gain.setValueAtTime(VOL.sfx, t);
}

// ---- sample loading (decode once, cache the promise) ----
const cache = new Map();
function loadSample(url) {
  if (cache.has(url)) return cache.get(url);
  const p = fetch(url).then((r) => { if (!r.ok) throw new Error(url); return r.arrayBuffer(); })
    .then((a) => ctx.decodeAudioData(a));
  p.catch(() => cache.delete(url));   // allow retry if it failed
  cache.set(url, p);
  return p;
}
const musicUrl = (name) => `/audio/music/${name}.mp3`;

// ---- looped layers (music + ambience) ----
function startLoop(busName, buffer, gain, fade) {
  const src = ctx.createBufferSource();
  src.buffer = buffer; src.loop = true;
  const g = ctx.createGain();
  const t = ctx.currentTime;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(gain, t + fade);
  src.connect(g); g.connect(bus(busName));
  try { src.start(); } catch { /* already started */ }
  return { src, g, gain };
}
function stopLoop(node, fade) {
  if (!node) return;
  const t = ctx.currentTime;
  try {
    node.g.gain.cancelScheduledValues(t);
    node.g.gain.setValueAtTime(node.g.gain.value, t);
    node.g.gain.linearRampToValueAtTime(0.0001, t + fade);
    node.src.stop(t + fade + 0.05);
  } catch { /* ignore */ }
}

let curMusic = null, curMusicName = null;
let curAmb = null, curAmbName = null;

export function setMusic(name) {
  if (!master || muted() || name === curMusicName) return;
  curMusicName = name;
  loadSample(musicUrl(name)).then((buf) => {
    if (curMusicName !== name) return;              // changed again while loading
    const next = startLoop("music", buf, 0.9, 1.2);
    stopLoop(curMusic, 1.2);
    curMusic = next;
  }).catch(() => { if (curMusicName === name) curMusicName = null; });
}

export function setAmbience(name) {
  if (!master || muted() || name === curAmbName) return;
  curAmbName = name;
  loadSample(musicUrl(name)).then((buf) => {
    if (curAmbName !== name) return;
    const next = startLoop("amb", buf, 0.85, 0.9);
    stopLoop(curAmb, 0.9);
    curAmb = next;
  }).catch(() => { if (curAmbName === name) curAmbName = null; });
}

export function stopAll(fade = 0.6) {
  stopLoop(curMusic, fade); stopLoop(curAmb, fade);
  curMusic = curAmb = curMusicName = curAmbName = null;
}

// Pick music intensity from game state (charte §B.4).
export function musicForState({ debtStage = 0, onStrike = false, blockRate = 0 } = {}) {
  if (debtStage >= 2 || onStrike) return "main-crisis";
  if (blockRate > 200) return "main-busy";
  if (blockRate > 0) return "main-theme";
  return "main-calm";
}

// Ducking: dip music + ambience briefly (for alerts).
export function duck(depthDb = -9, holdMs = 1200, releaseMs = 600) {
  if (!master) return;
  const lin = Math.pow(10, depthDb / 20);
  [["music", VOL.music], ["amb", VOL.music * 0.5]].forEach(([b, base]) => {
    const g = bus(b).gain, t = ctx.currentTime;
    g.cancelScheduledValues(t);
    g.setValueAtTime(g.value, t);
    g.linearRampToValueAtTime(base * lin, t + 0.08);
    g.setValueAtTime(base * lin, t + holdMs / 1000);
    g.linearRampToValueAtTime(base, t + holdMs / 1000 + releaseMs / 1000);
  });
}

// ---- SFX & jingles (CC0 samples, round-robin + pitch jitter) ----
const sfxUrl = (n) => `/audio/sfx/${n}.ogg`;
const jingleUrl = (n) => `/audio/jingle/${n}.ogg`;
const SFX_VARIANTS = { "tap-stone": 4, "break": 5 };
const rr = {};
function playBuffer(url, { busName = "sfx", pitch = 0, gainJitter = 0, gain = 1 } = {}) {
  loadSample(url).then((buf) => {
    const src = ctx.createBufferSource(); src.buffer = buf;
    if (pitch) src.detune.value = (Math.random() * 2 - 1) * pitch * 100;
    const g = ctx.createGain();
    g.gain.value = gain * (1 + (Math.random() * 2 - 1) * gainJitter);
    src.connect(g); g.connect(bus(busName)); try { src.start(); } catch { /* ignore */ }
  }).catch(() => { /* missing sample → silent (synth covers the core ones) */ });
}
export function playSfx(name, opts = {}) {
  if (!master || muted()) return;
  const variants = SFX_VARIANTS[name] || 1;
  const i = (rr[name] = (rr[name] ?? -1) + 1) % variants;
  playBuffer(sfxUrl(variants > 1 ? `${name}-${i + 1}` : name), opts);
}
export function playJingle(name, { duckMusic = false } = {}) {
  if (!master || muted()) return;
  if (duckMusic) duck(-8, 1200, 700);
  playBuffer(jingleUrl(name), { busName: "ui", gain: 0.9 });
}

// Page Visibility: fade master to silence when tab is hidden, restore on focus.
let visBound = false;
function bindVisibility() {
  if (visBound) return; visBound = true;
  document.addEventListener("visibilitychange", () => {
    if (!master) return;
    const t = ctx.currentTime;
    master.gain.cancelScheduledValues(t);
    master.gain.setValueAtTime(master.gain.value, t);
    master.gain.linearRampToValueAtTime(document.hidden ? 0.0001 : VOL.master, t + 0.4);
  });
}
