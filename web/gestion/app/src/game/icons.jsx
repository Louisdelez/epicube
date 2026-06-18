// Centralised SVG icons (lucide) replacing emojis across the UI.
// <Ico n="coins" /> for static UI, <EmojiIco e="🏦" /> for dynamic server-provided event glyphs.
import {
  Coins, Pickaxe, Package, AlertTriangle, Landmark, CheckCircle2, FlaskConical, Flame,
  HandCoins, Hand, Sparkles, Truck, TrendingUp, TrendingDown, Briefcase, HardHat, Warehouse,
  Building2, Utensils, Fuel, Zap, Hourglass, Bot, Route, Smile, Wrench, Type, Lock, VolumeX,
  Megaphone, ScrollText, ClipboardList, LayoutDashboard, Banknote, House, Target, Film,
  PartyPopper, Wheat, Snowflake, X, Settings, Swords, Accessibility, LogOut, Beef, Gem, Gift,
  Ambulance, VenetianMask, Hammer, Boxes, Factory, BadgePlus, Ban,
} from "lucide-react";

// Semantic name → [component, default colour]. Colour null = inherit current text colour.
const MAP = {
  coins: [Coins, "#f0c040"], debt: [Landmark, null], pick: [Pickaxe, null], mine: [Pickaxe, null],
  package: [Package, null], box: [Boxes, null], warn: [AlertTriangle, "#ffb86b"], danger: [AlertTriangle, "#ff6b6b"],
  ok: [CheckCircle2, "#46d39a"], research: [FlaskConical, null], lab: [FlaskConical, null], factory: [Factory, null],
  refinery: [Flame, "#ff8a5c"], fire: [Flame, "#ff8a5c"], charges: [Banknote, "#ff8a8a"], sales: [Banknote, "#46d39a"],
  strike: [Ban, "#ff6b6b"], new: [BadgePlus, "#46d39a"], truck: [Truck, null], up: [TrendingUp, "#46d39a"],
  down: [TrendingDown, "#ff6b6b"], wage: [Briefcase, null], worker: [HardHat, null], warehouse: [Warehouse, null],
  city: [Building2, null], comfort: [Utensils, null], fuel: [Fuel, null], power: [Zap, "#f0c040"],
  timer: [Hourglass, null], robot: [Bot, null], route: [Route, null], morale: [Smile, null], wrench: [Wrench, null],
  bigtext: [Type, null], lock: [Lock, null], mute: [VolumeX, null], inbox: [HandCoins, null], megaphone: [Megaphone, null],
  journal: [ScrollText, null], contract: [ClipboardList, null], dash: [LayoutDashboard, null], home: [House, null],
  target: [Target, null], film: [Film, null], party: [PartyPopper, "#f0c040"], crops: [Wheat, "#cdd84e"],
  frozen: [Snowflake, "#9fd4ff"], close: [X, null], settings: [Settings, null], mobs: [Swords, null],
  a11y: [Accessibility, null], logout: [LogOut, null], beef: [Beef, null], gem: [Gem, "#5fd0e0"], gift: [Gift, null],
  hammer: [Hammer, null], wave: [Hand, "#f0c040"], install: [Factory, null],
};

export function Ico({ n, s = 16, c, style, strokeWidth = 2.2 }) {
  const e = MAP[n];
  if (!e) return null;
  const [C, defc] = e;
  return <C size={s} color={c || defc || "currentColor"} strokeWidth={strokeWidth}
    style={{ verticalAlign: "-0.18em", flexShrink: 0, ...style }} />;
}

// Dynamic event glyphs sent by the server (events log, crisis bar, banners).
const EMOJI = {
  "🏦": [Landmark, null], "📦": [Package, null], "⛏": [Pickaxe, null], "⛏️": [Pickaxe, null],
  "🎁": [Gift, null], "🔧": [Wrench, null], "🚑": [Ambulance, "#ff8a8a"], "🦹": [VenetianMask, null],
  "⚡": [Zap, "#f0c040"], "📉": [TrendingDown, "#ff6b6b"], "📈": [TrendingUp, "#46d39a"],
  "📋": [ClipboardList, null], "🏛️": [Landmark, null], "🏛": [Landmark, null], "🛠️": [Wrench, null],
  "🛠": [Wrench, null], "💎": [Gem, "#5fd0e0"], "🏙️": [Building2, null], "🏙": [Building2, null],
};
export function EmojiIco({ e, s = 16, style }) {
  const m = EMOJI[e];
  if (!m) return <span style={style}>{e}</span>;
  const [C, c] = m;
  return <C size={s} color={c || "currentColor"} strokeWidth={2.2} style={{ verticalAlign: "-0.18em", ...style }} />;
}
