// Game feel / juice helpers — synthesized audio (no assets), particle bursts, screen shake, haptics.
// Respects a mute flag + a "reduce motion" flag (localStorage), for accessibility & low-end devices.

let ctx = null;
let sfxOut = null; // optional external destination (audioEngine's sfx bus) so volume sliders affect synth SFX
const muted = () => localStorage.getItem("mt_mute") === "1";
const reduced = () => localStorage.getItem("mt_reduce") === "1";

export function resumeAudio() {
  try {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === "suspended") ctx.resume();
  } catch { /* no audio */ }
}

// Shared with audioEngine.js — same AudioContext, and a route for synth SFX through the mixer.
export function getCtx() { resumeAudio(); return ctx; }
export function setSfxOut(node) { sfxOut = node; }
// audioEngine registers a hook to play real samples; returns true if it handled the sound (→ skip synth).
let sampleHook = null;
export function setSampleHook(fn) { sampleHook = fn; }

// Short synthesized "blip" — freq drives pitch, type the timbre.
function blip(freq, dur = 0.07, type = "square", gain = 0.12) {
  if (muted()) return;
  resumeAudio();
  if (!ctx) return;
  const t = ctx.currentTime;
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t);
  o.frequency.exponentialRampToValueAtTime(Math.max(40, freq * 0.6), t + dur);
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(sfxOut || ctx.destination);
  o.start(t); o.stop(t + dur);
}

// A tap on the block: a short dull "thock". (sample if available, else synth)
export function playTap() { if (sampleHook && sampleHook("tap")) return; blip(180 + Math.random() * 30, 0.05, "triangle", 0.06); }

// Breaking a block: pitch + richness scale with rarity (0=common … 4=legendary).
export function playBreak(tierIdx = 0) {
  if (sampleHook && sampleHook("break", tierIdx)) return;
  const base = [150, 200, 260, 340, 460][Math.min(4, tierIdx)] || 150;
  blip(base, 0.10, "square", 0.13);
  if (tierIdx >= 2) blip(base * 1.5, 0.12, "triangle", 0.10); // a sparkle for rare+
}

// Coin/sale chime.
export function playCoin() { if (sampleHook && sampleHook("coin")) return; blip(660, 0.06, "square", 0.08); blip(880, 0.06, "square", 0.06); }

// Victory fanfare — short ascending arpeggio (U8).
export function playWin() {
  if (sampleHook && sampleHook("win")) return;
  if (muted()) return;
  [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => blip(f, 0.13, "square", 0.11), i * 80));
}

// Confetti rain across the viewport (U8 celebrations).
export function confetti(n = 26) {
  if (reduced()) return;
  const colors = ["#e0a93d", "#5fa84e", "#3d7be0", "#b14de0", "#ff6b6b", "#46d39a"];
  for (let i = 0; i < n; i++) {
    const p = document.createElement("span");
    p.className = "confetti";
    p.style.left = (Math.random() * window.innerWidth) + "px";
    p.style.background = colors[i % colors.length];
    p.style.setProperty("--cx", ((Math.random() - 0.5) * 140) + "px");
    p.style.setProperty("--dur", (0.9 + Math.random() * 0.7) + "s");
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 1700);
  }
}

// Particle burst inside `container` at (x,y) — `n` colored shards flung outward with gravity.
export function burst(container, x, y, color = "#fff", n = 10) {
  if (!container || reduced()) return;
  for (let i = 0; i < n; i++) {
    const p = document.createElement("span");
    p.className = "particle";
    const ang = Math.random() * Math.PI * 2;
    const spd = 30 + Math.random() * 70;
    p.style.setProperty("--dx", Math.cos(ang) * spd + "px");
    p.style.setProperty("--dy", (Math.sin(ang) * spd - 40) + "px"); // bias upward
    p.style.left = x + "px"; p.style.top = y + "px";
    p.style.background = color;
    p.style.width = p.style.height = (3 + Math.random() * 4).toFixed(0) + "px";
    container.appendChild(p);
    setTimeout(() => p.remove(), 650);
  }
}

// Brief screen shake on an element.
export function shake(el, intensity = 6) {
  if (!el || reduced()) return;
  el.style.setProperty("--shake", intensity + "px");
  el.classList.remove("shaking"); void el.offsetWidth; // restart animation
  el.classList.add("shaking");
  setTimeout(() => el.classList.remove("shaking"), 220);
}

export function vibrate(ms) {
  if (reduced()) return;
  try { if (navigator.vibrate) navigator.vibrate(ms); } catch { /* unsupported */ }
}
