// Art layer — wires generated WebP assets into the UI, with graceful fallback to Lucide icons / CSS.
// All assets live under app/public/art/<cat>/ and are served at /art/... (stable URLs, no bundler hash).
import { useState, useEffect, useRef } from "react";
import { Ico, EmojiIco } from "./icons.jsx";

export const ART = "/art";

// ---------- generic <img> with transparent fallback + lazy ----------
export function Img({ src, alt = "", fallback = null, className, style, eager = false }) {
  const [err, setErr] = useState(false);
  if (err || !src) return fallback;
  return <img src={src} alt={alt} className={className} style={style}
    loading={eager ? "eager" : "lazy"} decoding="async" onError={() => setErr(true)} />;
}

// ---------- zone background with crossfade ----------
export function ZoneBg({ zone }) {
  const [layers, setLayers] = useState([{ zone, key: 0 }]);
  const seq = useRef(0);
  useEffect(() => {
    seq.current++;
    const key = seq.current;
    setLayers((l) => [...l.slice(-1), { zone, key }]);
    const t = setTimeout(() => setLayers([{ zone, key }]), 700);
    return () => clearTimeout(t);
  }, [zone]);
  return <div className="zonebg">
    {layers.map((L) => <div key={L.key} className="zonebg-layer"
      style={{ backgroundImage: `url(${ART}/zones/zone-${L.zone}.webp)` }} />)}
  </div>;
}

// ---------- entity vignettes ----------
// cat → public sub-folder
const ENT_DIR = {
  machine: "entities", factory: "entities", assembler: "entities", warehouse: "entities",
  housing: "entities", amenity: "entities", vehicle: "entities", pickaxe: "entities",
  lab: "entities", tech: "entities", crop: "farm", ranch: "farm", mobfarm: "farm",
};
// gameData id → asset slug (only where they differ)
const ENT_MAP = {
  factory: { factory: "industrial" },
  assembler: { assembler: "chain" },
  warehouse: { crate: "crates", depot: "shed" },
  vehicle: { camion_p: "truck", camion_g: "truck", bateau_p: "ship", bateau_g: "ship",
    avion_p: "plane", avion_g: "plane", fusee_p: "rocket", fusee_g: "rocket" },
  crop: { wheat_field: "wheat", carrot_field: "carrot", potato_field: "potato", beet_field: "beetroot",
    cane_farm: "sugarcane", pumpkin_field: "pumpkin", cocoa_farm: "cocoa", wart_farm: "netherwart" },
  ranch: { henhouse: "chicken", piggery: "pig", sheepfold: "sheep", cowshed: "cow", hutch: "rabbit", apiary: "bee" },
  mobfarm: { zombie_farm: "zombie", skeleton_farm: "skeleton", creeper_farm: "creeper",
    blaze_farm: "blaze", enderman_farm: "enderman", shulker_farm: "shulker",
    spider_farm: "spider", slime_farm: "slime", magma_farm: "magma", guardian_farm: "guardian",
    phantom_farm: "phantom", drowned_farm: "drowned", ghast_farm: "ghast", wither_farm: "wither" },
};
export function EntityArt({ cat, id, s = 46, icon = "robot", className = "" }) {
  const [err, setErr] = useState(false);
  const slug = (ENT_MAP[cat] && ENT_MAP[cat][id]) || id;
  const dir = ENT_DIR[cat] || "entities";
  if (err) return <span className={`ent-art ent-fallback ${className}`} style={{ width: s, height: s }}><Ico n={icon} s={s * 0.55} /></span>;
  return <img className={`ent-art ${className}`} width={s} height={s} loading="lazy" decoding="async"
    src={`${ART}/${dir}/${cat}-${slug}.webp`} alt="" onError={() => setErr(true)} />;
}

// ---------- entity CARD (visual-first grid) ----------
// Big art on top, name, one short stat, then the buy control(s) as children.
export function EntityCard({ cat, id, icon = "robot", name, owned = 0, stat, children, accent }) {
  return (
    <div className={"ecard" + (owned > 0 ? " owned" : "")}>
      <div className="ecard-art-wrap">
        <EntityArt cat={cat} id={id} icon={icon} s={200} className="ecard-art" />
        {owned > 0 && <span className="ecard-lv">×{owned}</span>}
      </div>
      <div className="ecard-body">
        <div className="ecard-name">{name}</div>
        {stat != null && <div className="ecard-stat" style={accent ? { color: accent } : undefined}>{stat}</div>}
        <div className="ecard-buy">{children}</div>
      </div>
    </div>
  );
}

// ---------- mascot (the foreman) ----------
export function Mascot({ pose = "neutral", s = 96, className = "" }) {
  const [err, setErr] = useState(false);
  if (err) return null; // overlays stay readable without it
  return <img className={`mascot ${className}`} width={s} height={s} loading="eager" decoding="async"
    src={`${ART}/mascot/foreman-${pose}.webp`} alt="" onError={() => setErr(true)} />;
}
export const CHEER_POSE = { party: "party", pick: "happy", city: "proud", research: "proud", new: "happy", package: "happy" };

// ---------- event icons (illustration if available, else the server emoji) ----------
const EVENT_ART = {
  "💎": "vein", "📈": "boom", "🏦": "grant", "📋": "contract", "🔧": "breakdown", "🛠️": "breakdown",
  "🚑": "accident", "🦹": "theft", "⚡": "blackout", "📉": "crash", "🏛️": "fine", "🏛": "fine",
};
export function EventIco({ e, s = 22 }) {
  const slug = EVENT_ART[e];
  const [err, setErr] = useState(false);
  if (!slug || err) return <EmojiIco e={e} s={s} />;
  return <img className="event-art" width={s} height={s} loading="lazy" decoding="async"
    src={`${ART}/events/event-${slug}.webp`} alt="" onError={() => setErr(true)} />;
}

// ---------- helpers ----------
export const tabBanner = (k) => `${ART}/banners/tab-${k}.webp`;
export const screenBg = (name) => `${ART}/screens/${name}.webp`;
