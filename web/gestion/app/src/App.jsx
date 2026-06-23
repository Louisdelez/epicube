import { useEffect, useRef, useState } from "react";
import { BLOCKS, PICKAXES, TIERS, MACHINES, MACHINE_UPKEEP, UPGRADES, machineCost, upgradeCost,
  HOUSING, AMENITIES, costOf, workerHireCost, REFINERIES, refineRate, RECIPE, ALL_ITEMS,
  VEHICLES, FUEL_PRICE, vehicleById, itemName, WAREHOUSES, SHIP_DESTS, destName,
  CROP_FARMS, RANCHES, MOB_FARMS, spawnPercent,
  PRODUCTS, MANUFACTURE, ASSEMBLERS,
  LAB, TECHS, TECH_BRANCHES, techUnlockable } from "./game/gameData.js";
import { breakSeconds } from "./game/mining.js";
import { loadTexturePack } from "./game/textures.js";
import { Ico, EmojiIco } from "./game/icons.jsx";
import { resumeAudio, playTap, playBreak, playCoin, playWin, confetti, burst, shake, vibrate } from "./game/juice.js";
import { ART, ZoneBg, EntityArt, EntityCard, Mascot, EventIco, CHEER_POSE, tabBanner, screenBg } from "./game/art.jsx";
import { initAudio, applyVolumes, setMusic, setAmbience, musicForState, duck, playSfx, playJingle } from "./game/audioEngine.js";
import { t, applyLang, initLang, getLang, LANGS, LANG_LABEL } from "./game/i18n.js";

// Abbreviated large numbers (K/M/B/T…): exact with separators under 100K, compact above.
const fmt = (n) => {
  let a = Math.floor(Math.abs(Number(n) || 0));
  const sgn = (Number(n) || 0) < 0 ? "-" : "";
  if (a < 100000) return sgn + a.toLocaleString("fr-FR");
  const u = ["", "K", "M", "B", "T", "Qa", "Qi", "Sx", "Sp", "Oc", "No", "Dc"];
  const i = Math.floor(Math.log10(a) / 3);
  if (i >= u.length) return sgn + a.toExponential(2);
  const v = a / Math.pow(1000, i);
  return sgn + (v >= 100 ? v.toFixed(0) : v >= 10 ? v.toFixed(1) : v.toFixed(2)) + u[i];
};
const TIER_IDX = { common: 0, uncommon: 1, rare: 2, epic: 3, legendary: 4 };
// Rarity also encoded by a symbol (not just colour) — accessibility for colour-blind players (U11).
const TIER_SYMBOL = { common: "·", uncommon: "▪", rare: "◆", epic: "★", legendary: "✦" };
// Tabs revealed progressively (U7) — keys only; labels resolved at render via t('tabs.'+key).
const TAB_KEYS = ["dash", "mine", "mach", "up", "gest", "fact", "manu", "rd", "contr",
  "ville", "conc", "ferme", "logi", "inv", "herit"];
const tabLabel = (k) => t("tabs." + k);
const TAB_ICON = { dash: "dash", mine: "pick", mach: "robot", up: "up", gest: "worker", fact: "refinery",
  manu: "hammer", rd: "research", contr: "contract", ville: "city", conc: "mobs", ferme: "crops",
  logi: "truck", inv: "package", herit: "gem" };
// C11: human-readable unlock condition shown on locked (greyed) tabs instead of hiding them.
const TABS_WITH_REQ = new Set(["gest", "fact", "manu", "ferme", "logi", "rd", "contr", "ville", "conc", "herit"]);
const tabReq = (k) => (TABS_WITH_REQ.has(k) ? t("tabReq." + k) : t("tabReq.later"));
const ownedSum = (o) => Object.values(o || {}).reduce((a, b) => a + (b || 0), 0);
const pctLabel = (p) => (p >= 10 ? p.toFixed(0) : p >= 1 ? p.toFixed(1) : p.toFixed(2)) + "%";
const fmtDur = (ms) => { const s = Math.max(0, ms / 1000); const d = Math.floor(s / 86400), h = Math.floor((s % 86400) / 3600), m = Math.floor((s % 3600) / 60); return d > 0 ? d + "j " + h + "h" : h + "h " + m + "m"; };
const fmtTransit = (sec) => { const h = sec / 3600; return h >= 24 ? (h % 24 === 0 ? h / 24 + " j" : (h / 24).toFixed(1) + " j") : h + " h"; };
const timedDesc = (e) => {
  if (e.priceMult && e.priceMult !== 1) return t("crisis.priceMod", (e.priceMult < 1 ? "−" : "+") + Math.round(Math.abs(e.priceMult - 1) * 100));
  if (e.prodMult && e.prodMult !== 1) return t("crisis.prodMod", (e.prodMult < 1 ? "−" : "+") + Math.round(Math.abs(e.prodMult - 1) * 100));
  return "";
};
const timedGood = (t) => (t.priceMult > 1 || t.prodMult > 1); // boon (green) vs crisis (red)
const CLICK_BURST = 0.12;
const blockById = (id) => ALL_ITEMS.find((b) => b.id === id) || BLOCKS[0];

// Tiny SVG treasury sparkline (history is newest-first: {d, coins, bill, rev, ev}).
function Sparkline({ data, w = 280, h = 50 }) {
  if (!data || data.length < 2) return <div className="muted" style={{ fontSize: 12, padding: "6px 0" }}><Ico n="up" s={15} /> {t("spark.hint")}</div>;
  const pts = data.slice().reverse(); // oldest → newest
  const vals = pts.map((p) => p.coins);
  const min = Math.min(...vals, 0), max = Math.max(...vals, 0), span = max - min || 1;
  const x = (i) => (i / (pts.length - 1)) * (w - 4) + 2;
  const y = (v) => h - 4 - ((v - min) / span) * (h - 8);
  const d = pts.map((p, i) => (i ? "L" : "M") + x(i).toFixed(1) + " " + y(p.coins).toFixed(1)).join(" ");
  const last = pts[pts.length - 1].coins;
  return (
    <svg className="spark" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
      {min < 0 && <line x1="2" x2={w - 2} y1={y(0).toFixed(1)} y2={y(0).toFixed(1)} stroke="#ffffff33" strokeDasharray="3 3" />}
      <path d={d} fill="none" stroke={last < 0 ? "#ff6b6b" : "#46d39a"} strokeWidth="2" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

// U10: bulk-buy buttons (×1 with price, ×10, Max). Cost is geometric: base × growth^owned.
const bulkCostC = (base, growth, owned, n) => { let c = 0; for (let k = 0; k < n; k++) c += Math.ceil(base * Math.pow(growth, owned + k)); return c; };
const maxAffordable = (base, growth, owned, coins) => { let n = 0, c = 0; while (n < 1000) { const nx = Math.ceil(base * Math.pow(growth, owned + n)); if (c + nx > coins) break; c += nx; n++; } return n; };
function BuyBtns({ base, growth, owned, coins, onBuy }) {
  const c1 = bulkCostC(base, growth, owned, 1);
  const c10 = bulkCostC(base, growth, owned, 10);
  const mx = maxAffordable(base, growth, owned, coins);
  return (
    <div className="buybtns">
      <button className="btn-green" disabled={coins < c1} onClick={() => onBuy(1)}>{fmt(c1)} <Ico n="coins" s={14} /></button>
      <button className="btn-green sm" disabled={coins < c10} onClick={() => onBuy(10)}>×10</button>
      <button className="btn-green sm" disabled={mx < 1} onClick={() => onBuy(mx)}>Max{mx > 1 ? " (" + mx + ")" : ""}</button>
    </div>
  );
}

async function api(path, body) {
  const res = await fetch("/api" + path, {
    method: body ? "POST" : "GET",
    headers: body ? { "content-type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined,
    credentials: "include",
  });
  const data = await res.json().catch(() => ({}));
  return { ok: res.ok, status: res.status, data };
}

// Minecraft bridge: the in-game clickable link lands on /link/<token>. We bind the MC account to
// whichever web account is (or gets) logged in, then clean the URL.
const LINK_TOKEN = (typeof window !== "undefined" && (window.location.pathname.match(/^\/link\/([a-f0-9]+)/) || [])[1]) || null;

export default function App() {
  const [state, setState] = useState(null);
  const [booting, setBooting] = useState(true);
  const linkTok = useRef(LINK_TOKEN);
  const [linkResult, setLinkResult] = useState(null);
  useEffect(() => { api("/state").then((r) => { if (r.ok) setState(r.data); setBooting(false); }); }, []);
  // Once a session exists (boot or after auth), confirm the pending Minecraft link.
  useEffect(() => {
    if (!state || !linkTok.current) return;
    const t = linkTok.current; linkTok.current = null;
    api("/cargo/link-confirm", { token: t }).then((r) => {
      setLinkResult(r.ok ? { ok: true, mcName: r.data.mcName } : { ok: false, error: r.data?.error });
      try { window.history.replaceState({}, "", "/"); } catch { /* noop */ }
    });
  }, [state]);
  // Resolve language from localStorage/navigator before the first render (server lang is applied in Game).
  initLang();
  if (booting) return (
    <div className="center splash" style={{ backgroundImage: `url(${screenBg("loading-splash")})` }}>
      <div className="splash-inner"><div className="brand big"><Ico n="pick" s={16} /> {t("brand.name")} <span>{t("brand.sub")}</span></div>
      <div className="muted">{t("brand.loading")}</div></div>
    </div>);
  const linkBanner = linkResult && (
    <div className="coach-overlay" onClick={() => setLinkResult(null)}>
      <div className="report-card daily-card" onClick={(e) => e.stopPropagation()}>
        <Mascot pose={linkResult.ok ? "party" : "neutral"} s={84} className="card-mascot" />
        <div className="brand big" style={{ fontSize: 20 }}><Ico n={linkResult.ok ? "ok" : "warn"} s={18} c={linkResult.ok ? "#46d39a" : "#ffb86b"} /> {linkResult.ok ? t("link.okTitle") : t("link.failTitle")}</div>
        <p className="muted" style={{ margin: "6px 0 14px" }}>
          {linkResult.ok
            ? <>{t("link.okBody0")} <b>{linkResult.mcName || ""}</b> {t("link.okBody1")} <b>{t("link.okBody2")}</b> {t("link.okBody3")}</>
            : <>{t("link.failBody0")} <b>{t("link.failBody1")}</b> {t("link.failBody2")} <code>/cargo</code>{t("link.failBody3")}</>}
        </p>
        <button className="btn-primary" style={{ width: "100%" }} onClick={() => setLinkResult(null)}>{t("common.gotIt")}</button>
      </div>
    </div>);
  if (!state) return <><Auth onAuth={setState} linkPending={!!linkTok.current} />{linkBanner}</>;
  return <>{linkBanner}<Game initial={state} /></>;
}

function Auth({ onAuth, linkPending }) {
  const [mode, setMode] = useState("login");
  const [u, setU] = useState(""); const [p, setP] = useState(""); const [err, setErr] = useState("");
  async function submit(e) {
    e.preventDefault(); setErr("");
    const r = await api(mode === "login" ? "/login" : "/register", { username: u, password: p });
    if (r.ok) onAuth(r.data);
    else setErr({ taken: t("auth.errTaken"), bad_credentials: t("auth.errBadCreds"), invalid: t("auth.errInvalid") }[r.data.error] || t("auth.errGeneric"));
  }
  return (
    <div className="center auth-bg" style={{ backgroundImage: `url(${screenBg("login-hero")})` }}>
      <form className="auth" onSubmit={submit}>
        <div className="brand big"><Ico n="pick" s={14} /> {t("brand.name")} <span>{t("brand.sub")}</span></div>
        {linkPending && <div className="link-hint"><Ico n="ok" s={14} c="#46d39a" /> {t("link.hint").split("{0}")[0]}<b>{t("link.minecraft")}</b>{t("link.hint").split("{0}")[1]}</div>}
        <div className="tabs">
          <button type="button" className={mode === "login" ? "on" : ""} onClick={() => setMode("login")}>{t("auth.login")}</button>
          <button type="button" className={mode === "register" ? "on" : ""} onClick={() => setMode("register")}>{t("auth.register")}</button>
        </div>
        <input placeholder={t("auth.userPlaceholder")} value={u} onChange={(e) => setU(e.target.value)} autoCapitalize="none" />
        <input placeholder={t("auth.passPlaceholder")} type="password" value={p} onChange={(e) => setP(e.target.value)} />
        {err && <div className="err">{err}</div>}
        <button className="btn-primary" type="submit">{mode === "login" ? t("auth.signIn") : t("auth.play")}</button>
      </form>
    </div>
  );
}

function Game({ initial }) {
  // i18n: apply the server-stored language (mutates game data in place) ONCE before the first render.
  // Guarded so later re-renders (e.g. after a manual language switch) don't reset it to the boot value.
  const langInit = useRef(false);
  if (!langInit.current) { langInit.current = true; initLang(initial.profile?.lang); }
  const [uiLang, setUiLang] = useState(getLang()); // bumping this re-renders after a language switch
  const canvasRef = useRef(null), sceneRef = useRef(null), barRef = useRef(null), wrapRef = useRef(null);
  const coinsRef = useRef(null), dispCoins = useRef(Number(initial.coins) || 0), stageRef = useRef(null);
  const floaterSeq = useRef(0);
  const [coach, setCoach] = useState(() => !localStorage.getItem("mt_seen"));
  const [optMute, setOptMute] = useState(localStorage.getItem("mt_mute") === "1");
  const [optReduce, setOptReduce] = useState(localStorage.getItem("mt_reduce") === "1");
  const [optBig, setOptBig] = useState(localStorage.getItem("mt_big") === "1");
  const [audioReady, setAudioReady] = useState(false); // becomes true on first user gesture (initAudio)
  const setOpt = (key, val, setter) => { localStorage.setItem(key, val ? "1" : "0"); setter(val); };
  const [cheer, setCheer] = useState(null);            // U8 milestone celebration {text, emoji}
  const cheerTimer = useRef(null);
  const prevCityLevel = useRef(initial.city?.level || 1);
  const prevUnlocks = useRef(new Set());
  function celebrate(text, icon = "party") {
    setCheer({ text, icon }); playWin(); confetti(28); vibrate([20, 40, 20]);
    clearTimeout(cheerTimer.current); cheerTimer.current = setTimeout(() => setCheer(null), 2300);
  }
  const [floaters, setFloaters] = useState([]);
  // Spawn a short-lived floating number (damage on tap, coins on break) over the tap zone.
  function addFloater(x, y, text, cls, color) {
    const id = floaterSeq.current++;
    setFloaters((fs) => [...fs, { id, x, y, text, cls, color }]);
    setTimeout(() => setFloaters((fs) => fs.filter((f) => f.id !== id)), 850);
  }
  const rt = useRef({ held: false, progress: 0, servedAt: Date.now(), breaking: false, info: null, block: null, pickIndex: 0, eff: 0 });
  const sync = useRef({ coins: initial.coins, at: Date.now(), rate: initial.ratePerSec || 0 });

  const [machines, setMachines] = useState(initial.machines || {});
  const [eff, setEff] = useState(initial.efficiency || 0);
  const [fortune, setFortune] = useState(initial.fortune || 0);
  const [pickIndex, setPickIndex] = useState(initial.pickIndex || 0);
  const [blockId, setBlockId] = useState(initial.block);
  const [inventory, setInventory] = useState(initial.inventory || {});
  const [packCount, setPackCount] = useState(0);
  const [tab, setTab] = useState("dash");
  const [offline, setOffline] = useState(initial.billed ? -initial.billed : 0);
  const [offlineBlocks, setOfflineBlocks] = useState(initial.offlineBlocks || 0);
  const [, setHeartbeat] = useState(0);
  const [workers, setWorkers] = useState(initial.workers || 0);
  const [housing, setHousing] = useState(initial.housing || {});
  const [amenities, setAmenities] = useState(initial.amenities || {});
  const [capacity, setCapacity] = useState(initial.capacity || 0);
  const [qolVal, setQolVal] = useState(initial.qol ?? 1);
  const [wageLevel, setWageLevel] = useState(initial.wageLevel ?? 1);
  const wageMin = initial.wageMin ?? 0.6, wageMax = initial.wageMax ?? 2.0;
  const [refineries, setRefineries] = useState(initial.refineries || {});
  const [refRate, setRefRate] = useState(initial.refineRate || 0);
  const [assemblers, setAssemblers] = useState(initial.assemblers || {});
  const [assRate, setAssRate] = useState(initial.assembleRate || 0);
  const [craftTarget, setCraftTarget] = useState(initial.craftTarget || "");
  const [bottleneck, setBottleneck] = useState(initial.bottleneck || null);
  const [labs, setLabs] = useState(initial.labs || 0);
  const [labCostVal, setLabCostVal] = useState(initial.labCost || 0);
  const [researchPoints, setResearchPoints] = useState(initial.researchPoints || 0);
  const [researchRate, setResearchRate] = useState(initial.researchRate || 0);
  const [unlocks, setUnlocks] = useState(initial.unlocks || []);
  const [techMods, setTechMods] = useState(initial.techMods || { prod: 1, price: 1, upkeep: 1, research: 1 });
  const [fin, setFin] = useState(initial.finances || null);
  const [prices, setPrices] = useState(initial.prices || {});
  const [blockRate, setBlockRate] = useState(initial.blockRate || 0);
  const [warehouses, setWarehouses] = useState(initial.warehouses || {});
  const [storage, setStorage] = useState(initial.storage || { used: 0, cap: 4000 });
  const [stockValue, setStockValue] = useState(initial.stockValue || 0);
  const [dailyCharges, setDailyCharges] = useState(initial.dailyCharges || 0);
  const [onStrike, setOnStrike] = useState(initial.onStrike || false);
  const [loan, setLoan] = useState(initial.loan || 0);
  const [creditLimit, setCreditLimit] = useState(initial.creditLimit || 0);
  const [debtStage, setDebtStage] = useState(initial.debtStage || 0);
  const [loanTiers, setLoanTiers] = useState(initial.loanTiers || []);
  const [events, setEvents] = useState(initial.events || []);
  const [eventMsg, setEventMsg] = useState(null);
  const [history, setHistory] = useState(initial.history || []);
  const [dayRev, setDayRev] = useState(initial.dayRev || 0);
  const [timedActive, setTimedActive] = useState(initial.timedActive || []);
  const [timedUpcoming, setTimedUpcoming] = useState(initial.timedUpcoming || []);
  const nextBill = useRef(Date.now() + (initial.nextBillIn || 0));
  const [vehicles, setVehicles] = useState(initial.vehicles || {});
  const [fuel, setFuel] = useState(initial.fuel || 0);
  const [busy, setBusy] = useState(initial.busy || {});
  const [shipments, setShipments] = useState(initial.shipments || []);
  const [deliveries, setDeliveries] = useState(initial.deliveries || []);
  const [shipGood, setShipGood] = useState("");
  const [shipVeh, setShipVeh] = useState(VEHICLES[0].id);
  const [shipDest, setShipDest] = useState(SHIP_DESTS[0].id);
  const [cargo, setCargo] = useState(initial.cargo || { linked: false, name: null });
  const [linkCode, setLinkCode] = useState(null);
  const [profileOpen, setProfileOpen] = useState(false);
  const username = initial.username || "Joueur";
  const [fields, setFields] = useState(initial.fields || {});
  const [ranches, setRanches] = useState(initial.ranches || {});
  const [mobFarms, setMobFarms] = useState(initial.mobFarms || {});
  const [cropRate, setCropRate] = useState(initial.cropRate || 0);
  const [appetite, setAppetite] = useState(initial.appetite || 0);
  const [feedCov, setFeedCov] = useState(initial.feedCov ?? 1);
  const [zone, setZone] = useState(initial.zone || "mine");
  const [zones, setZones] = useState(initial.zones || []);
  // Adaptive audio: ambience follows the zone, music intensity follows the game state (once audio is unlocked).
  useEffect(() => { if (audioReady) setAmbience("amb-" + zone); }, [zone, audioReady]);
  useEffect(() => { if (audioReady) setMusic(musicForState({ debtStage, onStrike, blockRate })); }, [debtStage, onStrike, blockRate, audioReady]);
  const [contracts, setContracts] = useState(initial.contracts || []);
  const [city, setCity] = useState(initial.city || null);
  const [competitors, setCompetitors] = useState(initial.competitors || []);
  const [stats, setStats] = useState(initial.stats || {});
  const [achievements, setAchievements] = useState(initial.achievements || []);
  const [achieveMult, setAchieveMult] = useState(initial.achieveMult || 1);
  const prevAch = useRef(new Set((initial.achievements || []).filter((a) => a.done).map((a) => a.id)));
  const [quests, setQuests] = useState(initial.quests || []);
  const [loginStreak, setLoginStreak] = useState(initial.loginStreak || 0);
  const [dailyPopup, setDailyPopup] = useState(initial.dailyReward || null);
  const [leaderboard, setLeaderboard] = useState(null); // A5: {total, boards[]}, lazily fetched
  const [goldenVein, setGoldenVein] = useState(initial.goldenVein || null); // A6: {id, until} or null
  const goldenRef = useRef(initial.goldenVein || null);
  const [heritage, setHeritage] = useState(initial.heritage || null); // B: prestige meta-layer
  const [ascend, setAscend] = useState(null); // B7: ascension result screen
  const [pendingPath, setPendingPath] = useState(null); // B8: voie selected before confirming prestige
  const [automations, setAutomations] = useState(initial.automations || []); // C10
  const [profile, setProfile] = useState(initial.profile || null); // C12: name/emblem/theme/mode
  const [campaignCost, setCampaignCost] = useState(initial.campaignCost || 0);
  // Alerts, event jingles, and victory/bankruptcy screens (transitions detected via refs).
  const prevDebt = useRef(debtStage), prevStrike = useRef(onStrike), prevCityEnd = useRef(city?.level || 0);
  const [endScreen, setEndScreen] = useState(null);
  useEffect(() => {
    if (debtStage >= 3 && prevDebt.current < 3) { playJingle("bankruptcy", { duckMusic: true }); setEndScreen({ type: "bankrupt" }); }
    else if (audioReady && debtStage > prevDebt.current && debtStage >= 1) { playSfx("alert-debt"); duck(); }
    prevDebt.current = debtStage;
  }, [debtStage, audioReady]);
  useEffect(() => {
    if (audioReady && onStrike && !prevStrike.current) { playSfx("alert-strike"); duck(); }
    prevStrike.current = onStrike;
  }, [onStrike, audioReady]);
  useEffect(() => {
    const lvl = city?.level || 0;
    if (lvl > prevCityEnd.current && lvl >= 5 && lvl % 5 === 0) { playJingle("milestone", { duckMusic: true }); confetti(70); setEndScreen({ type: "victory", level: lvl }); }
    prevCityEnd.current = lvl;
  }, [city]);
  useEffect(() => { if (audioReady && eventMsg) playJingle(eventMsg.coins >= 0 ? "event-good" : "event-bad", { duckMusic: true }); }, [eventMsg, audioReady]);

  // U7: which tabs are revealed, based on progression (monotonic — once unlocked, stays).
  function computeUnlocked() {
    const nMach = ownedSum(machines), nRef = ownedSum(refineries), nAss = ownedSum(assemblers), nInv = Object.keys(inventory || {}).length;
    return {
      dash: true, mine: true, mach: true, up: true, inv: true,
      gest: workers > 0 || nMach >= 1,
      fact: nMach >= 2 || nRef > 0,
      manu: nRef > 0 || nAss > 0,
      ferme: workers > 0 || nMach >= 2,
      logi: nRef > 0 || nInv > 3,
      rd: labs > 0 || nAss > 0 || nRef >= 2,
      contr: nMach >= 2 || nRef > 0,
      ville: nMach >= 2 || nRef > 0,
      conc: nMach >= 3 || nRef > 0,
      herit: !!heritage && (heritage.gain >= 1 || heritage.heritage > 0 || heritage.prestigeCount > 0),
    };
  }
  // Persistent "next goal" — the single most relevant thing to aim for (anti-paralysis on 14 tabs).
  function nextGoal() {
    const nMach = ownedSum(machines), nRef = ownedSum(refineries);
    const g = (label, icon, tab, cur, tgt) => ({ label, icon, tab, cur: Math.max(0, cur), tgt: Math.max(1, tgt) });
    if (nMach < 1) return g(t("goal.firstMachine"), "robot", "mach", coins, MACHINES[0].baseCost);
    if (nMach < 2) return g(t("goal.secondMachine"), "robot", "mach", coins, Math.ceil(MACHINES[0].baseCost * Math.pow(MACHINES[0].growth, nMach)));
    if (nRef < 1) return g(t("goal.firstFactory"), "refinery", "fact", coins, REFINERIES[0].baseCost);
    if (pickIndex < PICKAXES.length - 1) { const nx = PICKAXES[pickIndex + 1]; return g(t("goal.betterPick", nx.name || nx.id), "pick", "mine", coins, nx.cost); }
    if (labs < 1) return g(t("goal.firstLab"), "research", "rd", coins, labCostVal || LAB.baseCost);
    const lvl = city?.level || 0;
    if (lvl < 5) return g(t("goal.growCity"), "city", "ville", lvl, 5);
    if (unlocks.length < TECHS.length) return g(t("goal.allTechs"), "research", "rd", unlocks.length, TECHS.length);
    return g(t("goal.growEmpire"), "up", "mach", blockRate, Math.max(100, Math.pow(10, Math.ceil(Math.log10(blockRate + 1)))));
  }
  // U12: little celebration if we returned to meaningful offline gains.
  useEffect(() => {
    if ((initial.offlineBlocks || 0) > 0) setTimeout(() => { confetti(20); playWin(); }, 400);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  // A6: auto-dismiss the golden vein exactly when it expires (between 10s polls).
  useEffect(() => {
    if (!goldenVein) return;
    const ms = goldenVein.until - Date.now();
    if (ms <= 0) { setGoldenVein(null); goldenRef.current = null; return; }
    const t = setTimeout(() => { setGoldenVein(null); goldenRef.current = null; }, ms);
    return () => clearTimeout(t);
  }, [goldenVein]);
  // A5: refresh the leaderboard whenever the Bilan tab is open (and once on mount).
  useEffect(() => {
    if (tab !== "dash") return;
    let alive = true;
    api("/leaderboard").then((r) => { if (alive && r.ok) setLeaderboard(r.data); });
    return () => { alive = false; };
  }, [tab]);
  // U8: celebrate when a new tab unlocks.
  useEffect(() => {
    const u = computeUnlocked();
    const keys = Object.keys(u).filter((k) => u[k]);
    if (prevUnlocks.current.size > 0) {
      const fresh = keys.find((k) => !prevUnlocks.current.has(k));
      if (fresh) { celebrate(t("msg.tabUnlocked", tabLabel(fresh)), "new"); }
    }
    prevUnlocks.current = new Set(keys);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [machines, refineries, assemblers, workers, labs, inventory]);

  const block = blockById(blockId);
  const pick = PICKAXES[pickIndex] || PICKAXES[0];
  const info = breakSeconds(block, pick, eff);
  const liveCoins = () => sync.current.coins + sync.current.rate * (Date.now() - sync.current.at) / 1000; // can be negative = dette

  function applyState(s) {
    sync.current = { coins: s.coins, at: Date.now(), rate: s.ratePerSec || 0 };
    setMachines(s.machines || {}); setEff(s.efficiency || 0); setFortune(s.fortune || 0);
    setPickIndex(s.pickIndex); setInventory(s.inventory); setBlockId(s.block);
    setWorkers(s.workers || 0); setHousing(s.housing || {}); setAmenities(s.amenities || {});
    setCapacity(s.capacity || 0); setQolVal(s.qol ?? 1);
    if (s.wageLevel != null) setWageLevel(s.wageLevel);
    setRefineries(s.refineries || {}); setRefRate(s.refineRate || 0);
    setAssemblers(s.assemblers || {}); setAssRate(s.assembleRate || 0);
    if (s.craftTarget !== undefined) setCraftTarget(s.craftTarget || ""); setBottleneck(s.bottleneck || null);
    setLabs(s.labs || 0); if (s.labCost) setLabCostVal(s.labCost); setResearchPoints(s.researchPoints || 0);
    setResearchRate(s.researchRate || 0); if (s.unlocks) setUnlocks(s.unlocks); if (s.techMods) setTechMods(s.techMods);
    if (s.finances) setFin(s.finances); setPrices(s.prices || {}); setBlockRate(s.blockRate || 0);
    setWarehouses(s.warehouses || {}); if (s.storage) setStorage(s.storage); setStockValue(s.stockValue || 0);
    setDailyCharges(s.dailyCharges || 0); setOnStrike(!!s.onStrike);
    setLoan(s.loan || 0); if (s.creditLimit) setCreditLimit(s.creditLimit); if (s.loanTiers) setLoanTiers(s.loanTiers); setEvents(s.events || []);
    setDebtStage(s.debtStage || 0);
    if (s.history) setHistory(s.history); setDayRev(s.dayRev || 0);
    setTimedActive(s.timedActive || []); setTimedUpcoming(s.timedUpcoming || []);
    if (s.newEvents && s.newEvents.length) setEventMsg(s.newEvents[s.newEvents.length - 1]);
    if (s.nextBillIn != null) nextBill.current = Date.now() + s.nextBillIn;
    if (s.billed > 0) setOffline(-s.billed);
    setVehicles(s.vehicles || {}); setFuel(s.fuel || 0); setBusy(s.busy || {});
    setShipments(s.shipments || []); setDeliveries(s.deliveries || []);
    if (s.cargo) setCargo(s.cargo);
    setFields(s.fields || {}); setRanches(s.ranches || {}); setMobFarms(s.mobFarms || {});
    setCropRate(s.cropRate || 0); setAppetite(s.appetite || 0); setFeedCov(s.feedCov ?? 1);
    if (s.zone) setZone(s.zone); if (s.zones) setZones(s.zones);
    if (s.contracts) setContracts(s.contracts);
    if (s.city) {
      if (s.city.level > prevCityLevel.current) celebrate(t("msg.cityLevel", s.city.level), "city");
      prevCityLevel.current = s.city.level; setCity(s.city);
    }
    if (s.competitors) setCompetitors(s.competitors); if (s.campaignCost) setCampaignCost(s.campaignCost);
    if (s.stats) setStats(s.stats);
    if (s.achievements) {
      const newly = s.achievements.filter((a) => a.done && !prevAch.current.has(a.id));
      if (prevAch.current.size > 0 && newly.length) { celebrate(t("msg.achievement", newly[0].name), "party"); confetti(40); }
      prevAch.current = new Set(s.achievements.filter((a) => a.done).map((a) => a.id));
      setAchievements(s.achievements);
    }
    if (s.achieveMult) setAchieveMult(s.achieveMult);
    if (s.quests) setQuests(s.quests);
    if (s.loginStreak !== undefined) setLoginStreak(s.loginStreak);
    if (s.dailyReward) { setDailyPopup(s.dailyReward); confetti(40); playWin(); }
    // A6: golden vein — appear sound on rising edge, then track it.
    if (s.goldenVein && !goldenRef.current) { playJingle("event-good"); vibrate([30, 30, 30]); }
    goldenRef.current = s.goldenVein || null;
    setGoldenVein(s.goldenVein || null);
    if (s.heritage) setHeritage(s.heritage);
    if (s.prestigeResult) { setAscend(s.prestigeResult); setPendingPath(null); confetti(90); playJingle("milestone", { duckMusic: true }); }
    if (s.automations) setAutomations(s.automations);
    if (s.profile) setProfile(s.profile);
    if (s.offlineGain) setOffline(s.offlineGain);
    if (s.offlineBlocks) setOfflineBlocks(s.offlineBlocks);
    const b = blockById(s.block);
    rt.current.block = b; rt.current.pickIndex = s.pickIndex; rt.current.eff = s.efficiency || 0;
    rt.current.fortune = s.fortune || 0;
    rt.current.info = breakSeconds(b, PICKAXES[s.pickIndex], s.efficiency || 0);
    rt.current.progress = 0; rt.current.servedAt = Date.now(); rt.current.breaking = false;
    sceneRef.current?.setBlock(b);
  }

  useEffect(() => {
    // The 3D block is optional eye-candy loaded lazily (U13: keeps Three.js out of the initial bundle).
    // If WebGL is unavailable or the chunk fails, the whole game keeps working.
    let scene = null, disposed = false;
    const b0 = blockById(initial.block);
    rt.current.block = b0; rt.current.pickIndex = initial.pickIndex; rt.current.eff = initial.efficiency || 0;
    rt.current.fortune = initial.fortune || 0;
    rt.current.info = breakSeconds(b0, PICKAXES[initial.pickIndex], initial.efficiency || 0);
    rt.current.servedAt = Date.now();
    import("./game/BlockScene.js").then(({ BlockScene }) => {
      if (disposed) return;
      try { scene = new BlockScene(canvasRef.current); sceneRef.current = scene; scene.setBlock(rt.current.block); }
      catch (e) { console.warn("Cube 3D désactivé (WebGL indisponible)", e); }
    }).catch((e) => console.warn("Cube 3D non chargé", e));

    let raf, last;
    const loop = (t) => {
      const dt = last ? (t - last) / 1000 : 0; last = t;
      const r = rt.current;
      if (r.held) r.progress += dt;
      const frac = r.info ? Math.min(1, r.progress / r.info.seconds) : 0;
      if (barRef.current) barRef.current.style.width = (frac * 100).toFixed(1) + "%";
      // U5: roll the coins counter smoothly toward the live value (no React re-render).
      if (coinsRef.current) {
        const target = sync.current.coins + sync.current.rate * (Date.now() - sync.current.at) / 1000;
        const d = dispCoins.current;
        dispCoins.current = Math.abs(target - d) < 1 ? target : d + (target - d) * Math.min(1, dt * 12);
        coinsRef.current.textContent = fmt(dispCoins.current);
      }
      const minMs = Math.max(200, (r.info?.seconds || 0.2) * 0.2 * 1000);
      if (frac >= 1 && !r.breaking && Date.now() - r.servedAt >= minMs) {
        r.breaking = true;
        const tIdx = TIER_IDX[r.block.tier] || 0;
        const color = TIERS[r.block.tier]?.color || "#fff";
        // Break drops the block into the bag (Fortune adds extra drops) — no coins here.
        const qty = r.info.canHarvest ? 1 + (r.fortune || 0) : 0;
        const rc = wrapRef.current?.getBoundingClientRect();
        const px = r.lastX || (rc ? rc.width / 2 : 0), py = r.lastY || (rc ? rc.height * 0.5 : 0);
        if (qty > 0 && rc) addFloater(px, py - 10, "+" + qty, "fl-drop", color);
        // U3 juice: particle burst + sound + (rare) shake + haptics, scaled by rarity.
        if (qty > 0) {
          burst(wrapRef.current, px, py, color, 8 + tIdx * 3);
          playBreak(tIdx);
          vibrate(tIdx >= 2 ? 25 : 10);
          if (tIdx >= 3) shake(stageRef.current, 5 + tIdx * 2);
        }
        // U2: empty the bar instantly so holding keeps it moving during the ~100ms round-trip;
        // optimistically bump the inventory so the Sac feels live (server reconciles via applyState).
        r.progress = 0;
        if (qty > 0) setInventory((inv) => ({ ...inv, [r.block.id]: (inv[r.block.id] || 0) + qty }));
        api("/break", {}).then((res) => { if (res.ok) applyState(res.data); else r.breaking = false; });
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const hb = setInterval(() => setHeartbeat((x) => x + 1), 250);
    const poll = setInterval(async () => { const res = await api("/state"); if (res.ok) applyState(res.data); }, 10000);
    return () => { disposed = true; cancelAnimationFrame(raf); clearInterval(hb); clearInterval(poll); scene?.dispose(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function down(e) {
    const r = rt.current;
    resumeAudio(); if (!audioReady && initAudio()) setAudioReady(true); playTap(); vibrate(6);
    const total = r.info ? r.info.seconds : info.seconds;
    const before = r.progress;
    r.held = true;
    r.progress += CLICK_BURST;
    // Damage = share of the block this tap chips off (block HP normalised to 100).
    const dealt = Math.min(CLICK_BURST, Math.max(0, total - before));
    const dmg = Math.max(1, Math.round((dealt / total) * 100));
    if (wrapRef.current && e) {
      const rc = wrapRef.current.getBoundingClientRect();
      const x = e.clientX - rc.left, y = e.clientY - rc.top;
      r.lastX = x; r.lastY = y;
      addFloater(x, y, "-" + dmg, "fl-dmg");
    }
  }
  function up() { rt.current.held = false; }
  async function buyPick(i) { const r = await api("/shop/pickaxe", { index: i }); if (r.ok) { celebrate(t("msg.newPickaxe"), "pick"); applyState(r.data); } }
  async function buyMachine(id, n = 1) { const r = await api("/buy/machine", { id, n }); if (r.ok) applyState(r.data); }
  async function buyUpgrade(type) { const r = await api("/buy/upgrade", { type }); if (r.ok) applyState(r.data); }
  async function hire() { const r = await api("/hire", {}); if (r.ok) applyState(r.data); }
  async function setWage(level) { const r = await api("/wage", { level }); if (r.ok) applyState(r.data); }
  async function buyHousing(id, n = 1) { const r = await api("/buy/housing", { id, n }); if (r.ok) applyState(r.data); }
  async function buyWarehouse(id, n = 1) { const r = await api("/buy/warehouse", { id, n }); if (r.ok) applyState(r.data); }
  async function borrow(amount) { const r = await api("/loan/borrow", { amount }); if (r.ok) applyState(r.data); }
  async function repay() { const r = await api("/loan/repay", {}); if (r.ok) applyState(r.data); }
  async function buyAmenity(id, n = 1) { const r = await api("/buy/amenity", { id, n }); if (r.ok) applyState(r.data); }
  async function buyRefinery(id, n = 1) { const r = await api("/buy/refinery", { id, n }); if (r.ok) applyState(r.data); }
  async function buyAssembler(id, n = 1) { const r = await api("/buy/assembler", { id, n }); if (r.ok) applyState(r.data); }
  async function setCraft(target) { const r = await api("/craft", { target }); if (r.ok) applyState(r.data); }
  async function buyLab() { const r = await api("/buy/lab", {}); if (r.ok) applyState(r.data); }
  async function acceptContract(id) { const r = await api("/contract/accept", { id }); if (r.ok) applyState(r.data); }
  async function fulfillContract(id) { const r = await api("/contract/fulfill", { id }); if (r.ok) { celebrate(t("msg.contractDone"), "package"); playCoin(); applyState(r.data); } }
  async function declineContract(id) { const r = await api("/contract/decline", { id }); if (r.ok) applyState(r.data); }
  async function supplyCity(good) { const r = await api("/city/supply", { good }); if (r.ok) applyState(r.data); }
  async function compete(good) { const r = await api("/compete", { good }); if (r.ok) applyState(r.data); }
  async function research(id) { const r = await api("/research", { id }); if (r.ok) { celebrate(t("msg.techDone"), "research"); applyState(r.data); } }
  async function buyVehicle(id, n = 1) { const r = await api("/buy/vehicle", { id, n }); if (r.ok) applyState(r.data); }
  async function buyFuel(qty) { const r = await api("/buy/fuel", { qty }); if (r.ok) applyState(r.data); }
  async function ship() {
    if (!shipGood) return;
    const r = await api("/ship", { vehicle: shipVeh, good: shipGood, dest: shipDest });
    if (r.ok) applyState(r.data);
  }
  async function changeZone(z) { const r = await api("/zone", { zone: z }); if (r.ok) applyState(r.data); }
  async function buyField(id, n = 1) { const r = await api("/buy/field", { id, n }); if (r.ok) applyState(r.data); }
  async function buyRanch(id, n = 1) { const r = await api("/buy/ranch", { id, n }); if (r.ok) applyState(r.data); }
  async function buyMobFarm(id, n = 1) { const r = await api("/buy/mobfarm", { id, n }); if (r.ok) applyState(r.data); }
  async function genCode() { const r = await api("/cargo/code", {}); if (r.ok) setLinkCode(r.data.code); }
  async function unlink() { const r = await api("/cargo/unlink", {}); if (r.ok) { applyState(r.data); setLinkCode(null); } }
  async function sell(id) { const r = await api("/sell", { id }); if (r.ok) { playCoin(); applyState(r.data); } }
  async function sellAll() { const r = await api("/sell-all", {}); if (r.ok) { playCoin(); applyState(r.data); } }
  async function collectGolden() {
    const v = goldenRef.current; if (!v) return;
    setGoldenVein(null); goldenRef.current = null; // optimistic: hide immediately
    const r = await api("/golden/collect", { id: v.id });
    if (r.ok) {
      applyState(r.data);
      const g = r.data.goldenReward;
      if (g) { playJingle("milestone", { duckMusic: true }); confetti(g.fusion ? 80 : 50);
        celebrate(g.fusion ? t("msg.goldenFusion", g.secs) : t("msg.goldenRich", g.secs), "party"); }
    }
  }
  async function buyHeritage(id) {
    const r = await api("/heritage/buy", { id });
    if (r.ok) { playSfx("unlock", { gain: .7 }); applyState(r.data); }
  }
  async function doPrestige() {
    if (!pendingPath) return;
    const r = await api("/prestige", { path: pendingPath });
    if (r.ok) applyState(r.data); // ascension screen + confetti fire from applyState(prestigeResult)
    else if (r.data?.message) celebrate(r.data.message, "warn");
  }
  async function buyAutomation(id) { const r = await api("/automation/buy", { id }); if (r.ok) { playSfx("unlock", { gain: .7 }); applyState(r.data); } }
  async function toggleAutomation(id) { const r = await api("/automation/toggle", { id }); if (r.ok) { playSfx("panel-open", { gain: .5 }); applyState(r.data); } }
  async function customize(patch) { const r = await api("/profile/customize", patch); if (r.ok) applyState(r.data); }
  function changeLang(l) { applyLang(l); setUiLang(l); customize({ lang: l }); } // mutate data, re-render, persist server-side
  async function logout() { await api("/logout", {}); location.reload(); }
  async function importPack(e) {
    const file = e.target.files?.[0]; if (!file) return;
    try {
      const pack = await loadTexturePack(file);
      rt.current.pack = pack; sceneRef.current?.setPack(pack); sceneRef.current?.setBlock(rt.current.block, pack);
      setPackCount(pack.count);
    } catch (err) { alert(t("msg.importFail", err.message)); }
  }

  const coins = liveCoins();
  const rate = sync.current.rate;
  const tier = TIERS[block.tier];

  return (
    <div className={"shell" + (optBig ? " big" : "") + (optReduce ? " reduce" : "") + (profile?.theme ? " theme-" + profile.theme : "")}>
      <div className="app-bg-blur" style={{ backgroundImage: `url(${ART}/zones/zone-${zone}.webp)` }} />
      <header className="topbar">
        <div className="brand"><Ico n="pick" s={14} /> {t("brand.name")} <span>{t("brand.sub")}</span></div>
        {profile?.companyName && <div className="company-chip" title={t("profile.company")}><Ico n={profile.emblem || "pick"} s={14} c="var(--link)" /> <b>{profile.companyName}</b></div>}
        <div className="right">
          <div className="coins" style={coins < 0 ? { background: "#b3263a" } : undefined}>
            {coins < 0 ? <Ico n="debt" s={17} c="#ffd0d0" /> : <Ico n="coins" s={17} />} <span ref={coinsRef} className="coinval" />
            {blockRate > 0 && <span className="rate" style={{ color: coins < 0 ? "#ffd0d0" : "var(--link)" }}><Ico n="pick" s={13} c="currentColor" /> +{blockRate.toFixed(0)}/s</span>}
          </div>
          <button className="profile-btn" onClick={() => setProfileOpen(true)} title={t("profile.title")}>
            {(username[0] || "?").toUpperCase()}
          </button>
        </div>
      </header>

      {profileOpen && (
        <div className="profile-overlay" onClick={() => setProfileOpen(false)}>
          <div className="profile-menu" onClick={(e) => e.stopPropagation()}>
            <div className="profile-head"><span className="profile-av">{(username[0] || "?").toUpperCase()}</span> {username}</div>

            {profile && <>
              <div className="profile-title"><Ico n="gem" s={15} /> {t("profile.customization")}</div>
              <input className="custom-name" type="text" maxLength={28} defaultValue={profile.companyName}
                placeholder={t("profile.companyPlaceholder")} onBlur={(e) => { if (e.target.value.trim() && e.target.value.trim() !== profile.companyName) customize({ companyName: e.target.value }); }} />
              <div className="custom-row">{profile.emblems.map((em) => (
                <button key={em} className={"emblem-btn" + (profile.emblem === em ? " sel" : "")} title={t("profile.emblem")} onClick={() => customize({ emblem: em })}><Ico n={em} s={18} /></button>
              ))}</div>
              <div className="custom-row">{profile.themes.map((th) => (
                <button key={th} className={"theme-btn theme-" + th + (profile.theme === th ? " sel" : "")} title={th} onClick={() => customize({ theme: th })} />
              ))}</div>
              <div className="profile-title"><Ico n="settings" s={15} /> {t("profile.gameMode")}</div>
              <div className="modebtns">{profile.modes.map((m) => (
                <button key={m.id} className={"modecard" + (profile.mode === m.id ? " sel" : "")} onClick={() => customize({ mode: m.id })}>
                  <Ico n={m.icon} s={16} /><b>{m.name}</b><span className="muted">{m.desc}</span>
                </button>
              ))}</div>
            </>}

            <div className="profile-title"><Ico n="a11y" s={16} /> {t("profile.a11y")}</div>
            <label className="optrow"><input type="checkbox" checked={optMute} onChange={(e) => setOpt("mt_mute", e.target.checked, setOptMute)} /> <Ico n="mute" s={15} /> {t("profile.mute")}</label>
            <label className="optrow"><input type="checkbox" checked={optReduce} onChange={(e) => setOpt("mt_reduce", e.target.checked, setOptReduce)} /> <Ico n="film" s={15} /> {t("profile.reduce")}</label>
            <label className="optrow"><input type="checkbox" checked={optBig} onChange={(e) => setOpt("mt_big", e.target.checked, setOptBig)} /> <Ico n="bigtext" s={15} /> {t("profile.bigButtons")}</label>
            <div className="profile-title"><Ico n="gem" s={15} /> {t("profile.language")}</div>
            <div className="custom-row">{LANGS.map((lng) => (
              <button key={lng} className={"modecard" + (uiLang === lng ? " sel" : "")} style={{ flex: "1 1 auto" }} onClick={() => changeLang(lng)}>
                <b>{LANG_LABEL[lng]}</b>
              </button>
            ))}</div>
            <div className="profile-title"><Ico n="power" s={15} /> {t("profile.volume")}</div>
            {[["mt_vol_master", t("profile.volMaster"), 0.8], ["mt_vol_music", t("profile.volMusic"), 0.7], ["mt_vol_sfx", t("profile.volSfx"), 1]].map(([k, label, def]) => (
              <label className="optrow vol" key={k}><span style={{ minWidth: 70 }}>{label}</span>
                <input type="range" min="0" max="1" step="0.05" defaultValue={localStorage.getItem(k) ?? def}
                  onChange={(e) => { localStorage.setItem(k, e.target.value); applyVolumes(); }} />
              </label>
            ))}
            <div className="profile-title"><Ico n="settings" s={15} /> {t("profile.bridge")}</div>
            <p className="muted">{t("profile.bridgeIntro0")} <b>{t("profile.bridgeIntro1")}</b> {t("profile.bridgeIntro2")} <b>{t("profile.bridgeIntro3")}</b> {t("profile.bridgeIntro4")} <code>/cargo claim</code>{t("profile.bridgeIntro5")}</p>
            {cargo.linked ? <>
              <div className="row owned">
                <div><b><Ico n="ok" s={15} /> {t("profile.linked")}</b><br /><span className="muted">{t("profile.mcAccount", cargo.name || "?")}</span></div>
                <button className="btn-green" onClick={unlink}>{t("profile.unlink")}</button>
              </div>
              <p className="muted">{t("profile.inGameClaim0")} <code>/cargo claim</code> {t("profile.inGameClaim1")}</p>
            </> : <>
              <p className="muted">{t("profile.genIntro0")} <code>/cargo link &lt;code&gt;</code>.</p>
              <button className="btn-primary" onClick={genCode}>{t("profile.genCode")}</button>
              {linkCode && <div className="row" style={{ justifyContent: "center" }}>
                <code style={{ fontSize: 28, letterSpacing: 4, fontFamily: "var(--display)" }}>{linkCode}</code>
              </div>}
              {linkCode && <p className="muted">{t("profile.inGameLink")} <code>/cargo link {linkCode}</code></p>}
            </>}
            <button className="logout-full" onClick={logout}><Ico n="logout" s={15} /> {t("profile.logout")}</button>
          </div>
        </div>
      )}

      {(offlineBlocks > 0 || offline !== 0) && (
        <div className="coach-overlay" onClick={() => { setOffline(0); setOfflineBlocks(0); }}>
          <div className="report-card" onClick={(e) => e.stopPropagation()} style={{ backgroundImage: `linear-gradient(rgba(20,24,60,.86),rgba(20,24,60,.94)), url(${screenBg("offline-report")})` }}>
            <Mascot pose="happy" s={72} className="card-mascot" />
            <div className="brand big" style={{ fontSize: 22 }}><Ico n="pick" s={14} /> {t("offline.title")}</div>
            <p className="muted" style={{ margin: "6px 0 12px" }}>{t("offline.intro")}</p>
            {offlineBlocks > 0 && <div className="report-line pop"><span><Ico n="package" s={15} /> {t("offline.blocks")}</span><b style={{ color: "var(--green)" }}>+{fmt(offlineBlocks)}</b></div>}
            {offline < 0 && <div className="report-line pop" style={{ animationDelay: ".1s" }}><span><Ico n="charges" s={14} /> {t("offline.bills")}</span><b className="neg">−{fmt(-offline)} <Ico n="coins" s={14} /></b></div>}
            <button className="btn-primary" style={{ width: "100%", marginTop: 12 }} onClick={() => { setOffline(0); setOfflineBlocks(0); }}>{t("common.recover")} <Ico n="pick" s={14} /></button>
          </div>
        </div>
      )}

      {eventMsg && (
        <div className="banner" onClick={() => setEventMsg(null)} style={{ background: eventMsg.coins >= 0 ? "#1f7a4d" : "#7a2230" }}>
          <EventIco e={eventMsg.emoji} /> <b>{t("event.label")}</b> {eventMsg.msg} — <b>{eventMsg.coins >= 0 ? "+" : "−"}{fmt(Math.abs(eventMsg.coins))} <Ico n="coins" s={14} /></b>. <span className="muted">{t("event.closeHint")}</span>
        </div>
      )}

      {(timedActive.length > 0 || timedUpcoming.length > 0) && (
        <div className="crisisbar">
          {timedActive.map((ev, i) => (
            <span key={"a" + i} className={"crisis " + (timedGood(ev) ? "boon" : "bad")}>
              <EventIco e={ev.emoji} /> <b>{ev.label}</b> · {timedDesc(ev)} · {t("crisis.endIn", fmtDur(ev.until - Date.now()))}
            </span>
          ))}
          {timedUpcoming.map((ev, i) => (
            <span key={"u" + i} className="crisis soon">
              <Ico n="timer" s={14} /> <EventIco e={ev.emoji} /> {ev.label} {t("crisis.planned")} <b>{fmtDur(ev.start - Date.now())}</b> ({timedDesc(ev)})
            </span>
          ))}
        </div>
      )}

      {storage.cap > 0 && storage.used >= storage.cap && (
        <div className="banner" style={{ background: "#7a2230" }}>
          <Ico n="package" s={15} /> <b>{t("storage.full")}</b> — {t("storage.fullLost")}
          <button className="btn-green" style={{ marginLeft: 10, padding: "4px 12px" }} onClick={() => { setTab("inv"); sellAll(); }}><Ico n="coins" s={14} /> {t("storage.sellAll")}</button>
        </div>
      )}

      {coach && (
        <div className="coach-overlay" onClick={() => { setCoach(false); localStorage.setItem("mt_seen", "1"); }}>
          <div className="coach-card" onClick={(e) => e.stopPropagation()}>
            <Mascot pose="neutral" s={84} className="card-mascot" />
            <div className="brand big" style={{ fontSize: 22 }}><Ico n="wave" s={18} /> {t("coach.welcome")}</div>
            <ol style={{ margin: "10px 0", paddingLeft: 20, lineHeight: 1.8 }}>
              <li><b>{t("coach.s1a")}</b> {t("coach.s1b")} <Ico n="pick" s={14} /></li>
              <li>{t("coach.s2a")} <b>{t("coach.s2b")}</b> {t("coach.s2c")} <b>{t("coach.s2d")}</b> {t("coach.s2e")} <Ico n="coins" s={14} /></li>
              <li>{t("coach.s3a")} <b>{t("coach.s3b")}</b>{t("coach.s3c")}</li>
              <li>{t("coach.s4a")} <b>{t("coach.s4b")}</b> {t("coach.s4c")}</li>
            </ol>
            <button className="btn-primary" onClick={() => { setCoach(false); localStorage.setItem("mt_seen", "1"); }}>{t("coach.go")} <Ico n="pick" s={14} /></button>
          </div>
        </div>
      )}

      {cheer && (
        <div className="cheer">
          <Mascot pose={CHEER_POSE[cheer.icon] || "party"} s={64} className="cheer-mascot" />
          <span className="cheer-emoji"><Ico n={cheer.icon} s={30} c="#fff" /></span>
          <b>{cheer.text}</b>
        </div>
      )}

      {endScreen && (
        <div className={"coach-overlay endscreen " + endScreen.type} onClick={() => setEndScreen(null)}>
          <div className="end-card" onClick={(e) => e.stopPropagation()}>
            <div className="end-hero" style={{ backgroundImage: `url(${screenBg(endScreen.type === "victory" ? "victory" : "bankruptcy")})` }}>
              <Mascot pose={endScreen.type === "victory" ? "proud" : "debt"} s={132} className="end-mascot" />
            </div>
            <div className="end-body">
              <div className="end-kicker">{endScreen.type === "victory" ? <><Ico n="party" s={15} /> {t("end.victoryKicker")}</> : <><Ico n="warn" s={15} /> {t("end.critKicker")}</>}</div>
              <div className="end-title">{endScreen.type === "victory" ? t("end.victoryTitle", endScreen.level) : t("end.bankruptTitle")}</div>
              <p className="end-sub">
                {endScreen.type === "victory" ? t("end.victorySub") : t("end.bankruptSub")}
              </p>
              <button className="btn-primary end-btn" onClick={() => setEndScreen(null)}>
                {endScreen.type === "victory" ? <><Ico n="up" s={16} /> {t("end.continue")}</> : <><Ico n="ok" s={16} /> {t("end.understood")}</>}
              </button>
            </div>
          </div>
        </div>
      )}

      {dailyPopup && (
        <div className="coach-overlay" onClick={() => setDailyPopup(null)}>
          <div className="report-card daily-card" onClick={(e) => e.stopPropagation()}>
            <Mascot pose="party" s={84} className="card-mascot" />
            <div className="brand big" style={{ fontSize: 22 }}><Ico n="gift" s={18} c="#f0c040" /> {t("daily.title")}</div>
            <div className="daily-streak">{t("daily.streak", dailyPopup.streak)}</div>
            <p className="muted" style={{ margin: "6px 0 14px" }}>{t("daily.bonus0")} <b style={{ color: "#f0c040" }}>{t("daily.bonus1", Math.round(dailyPopup.boost * 100))}</b> {t("daily.bonus2")}</p>
            <button className="btn-primary" style={{ width: "100%" }} onClick={() => setDailyPopup(null)}>{t("daily.claim")} <Ico n="coins" s={14} /></button>
          </div>
        </div>
      )}

      {ascend && (
        <div className="coach-overlay endscreen ascend" onClick={() => setAscend(null)}>
          <div className="end-card" onClick={(e) => e.stopPropagation()}>
            <Mascot pose="party" s={120} className="end-mascot" />
            <div className="end-kicker"><Ico n="gem" s={15} c="#7fdcff" /> {t("ascend.kicker", ascend.count)}</div>
            <div className="end-title" style={{ color: "#7fdcff" }}>{t("ascend.title")}</div>
            <p className="end-sub">{t("ascend.sub0")} <b style={{ color: "#7fdcff" }}>{t("ascend.sub1", fmt(ascend.gain))}</b> {t("ascend.sub2")} <b>{ascend.pathName}</b>. {t("ascend.sub3")}</p>
            <button className="btn-primary end-btn" onClick={() => setAscend(null)}><Ico n="up" s={16} /> {t("ascend.newLife")}</button>
          </div>
        </div>
      )}

      {goldenVein && (
        <button className="golden-vein" onClick={collectGolden} title={t("golden.hint")}>
          <span className="gv-glow" />
          <EventIco e="💎" s={68} />
          <span className="gv-label">{t("golden.title")}</span>
        </button>
      )}

      <div className="body">
        <section className="stage" ref={stageRef}>
          <ZoneBg zone={zone} />
          <div className="zonebar">
            <span className="zonelabel"><Ico n="pick" s={14} /> {t("zone.label")}</span>
            <select className="zoneselect" value={zone} onChange={(e) => changeZone(e.target.value)}>
              {zones.map((z) => <option key={z.id} value={z.id}>{z.name}</option>)}
            </select>
          </div>
          <div className="block-head">
            <span className="badge" style={{ background: tier.color }}>{TIER_SYMBOL[block.tier] || ""} {tier.label} · {pctLabel(spawnPercent(block, zone))}</span>
            <h2>{block.name}</h2>
            <span className="muted">{t("block.seconds", info.seconds.toFixed(2), block.hardness)}{!info.canHarvest && <span className="neg"> · <Ico n="warn" s={12} /> {t("block.weakPick")}</span>}</span>
          </div>
          <div className="canvas-wrap" ref={wrapRef} onPointerDown={down} onPointerUp={up} onPointerLeave={up} onPointerCancel={up}>
            <canvas ref={canvasRef} />
            <div className="floaters">
              {floaters.map((f) => <span key={f.id} className={"floater " + f.cls} style={{ left: f.x, top: f.y, color: f.color }}>{f.text}</span>)}
            </div>
            <div className="tap-hint">{t("tapHint")}</div>
          </div>
          <div className="progress"><div ref={barRef} className="progress-fill" /></div>
        </section>

        <aside className="dock">
          {(() => { const g = nextGoal(); if (!g) return null; const pct = Math.min(100, 100 * g.cur / g.tgt); return (
            <button className="nextgoal" onClick={() => g.tab && setTab(g.tab)} title={t("goal.goTo")}>
              <Ico n={g.icon} s={17} c="#f0c040" />
              <span className="ng-body">
                <span className="ng-label"><b>{t("goal.next")}</b> · {g.label}</span>
                <span className="ng-track"><span className="ng-fill" style={{ width: pct + "%" }} /></span>
              </span>
              <span className="ng-pct">{Math.floor(pct)}%</span>
            </button>
          ); })()}
          <nav className="tabs">
            {(() => { const u = computeUnlocked(); return TAB_KEYS.map((k) => {
              const locked = !u[k];
              const label = tabLabel(k);
              return (
                <button key={k} className={(tab === k ? "on" : "") + (locked ? " locked" : "")}
                  title={locked ? t("tabLock.tooltip", tabReq(k)) : label}
                  onClick={() => { if (locked) { celebrate(t("tabLock.toast", label, tabReq(k)), "lock"); playSfx("error", { gain: .5 }); return; } setTab(k); playSfx("panel-open", { gain: .6 }); }}>
                  <Ico n={locked ? "lock" : TAB_ICON[k]} s={14} /> {label}
                </button>
              );
            }); })()}
          </nav>

          <div className="tab-banner" style={{ backgroundImage: `url(${tabBanner(tab)})` }}>
            <span className="tab-banner-title"><Ico n={TAB_ICON[tab]} s={16} /> {tabLabel(tab)}</span>
          </div>

          {tab === "dash" && <div className="list">
            {debtStage >= 1 && <div className="finbox" style={{ background: debtStage >= 3 ? "#7a2230" : debtStage >= 2 ? "#5a3a14" : "#3a3a1a" }}>
              <b>{debtStage >= 3 ? <><Ico n="debt" /> {t("dash.seizureSoon")}</> : debtStage >= 2 ? <><Ico n="frozen" /> {t("dash.buysFrozen")}</> : <><Ico n="warn" /> {t("dash.highDebt")}</>}</b>
              <div className="muted">{debtStage >= 3
                ? t("dash.seizureMsg")
                : debtStage >= 2
                ? t("dash.frozenMsg")
                : t("dash.watchDebtMsg")}</div>
            </div>}
            {onStrike && <div className="finbox" style={{ background: "#7a2230" }}>
              <b><Ico n="strike" s={15} /> {t("dash.strikeTitle")}</b>
              <div className="muted">{t("dash.strikeMsg", Math.round(qolVal * 100), Math.round(0.35 * 100))}</div>
              <button className="btn-primary" style={{ marginTop: 6 }} onClick={() => setTab("gest")}>{t("dash.strikeSolve")}</button>
            </div>}
            <div className="dashgrid">
              <div className="dashcard">
                <div className="dashlabel">{coins < 0 ? <><Ico n="debt" s={15} /> {t("dash.debt")}</> : <><Ico n="coins" s={14} /> {t("dash.treasury")}</>}</div>
                <div className="dashbig" style={{ color: coins < 0 ? "#ff8a8a" : undefined }}>{fmt(coins)}</div>
                {coins < 0 && <div className="neg" style={{ fontSize: 12 }}><Ico n="warn" s={14} /> {t("dash.debtInterest")}</div>}
                <div className="muted">{t("dash.charges")} <span className="neg">−{fmt(dailyCharges)} <Ico n="coins" s={14} />{t("dash.perDay")}</span></div>
                <div className="muted">{t("dash.nextBill")} <b>{fmtDur(nextBill.current - Date.now())}</b></div>
                <div className="muted">{t("dash.stockValue")} <b style={{ color: "var(--green)" }}>{fmt(stockValue)} <Ico n="coins" s={14} /></b></div>
              </div>
              <div className="dashcard">
                <div className="dashlabel"><Ico n="pick" s={14} /> {t("dash.production")}</div>
                <div className="dashbig" style={{ color: "var(--link)" }}>{blockRate.toFixed(0)}<span style={{ fontSize: 14 }}>{t("dash.blocksPerSec")}</span></div>
                <div className="muted">{t("dash.zone")} {(zones.find((z) => z.id === zone) || {}).name || zone}</div>
              </div>
            </div>

            <div className="dashcard">
              <div className="dashlabel"><Ico n="package" s={15} /> {t("dash.storage")} {storage.used >= storage.cap && <span className="neg">{t("dash.storageFull")}</span>}</div>
              <div className="muted">{fmt(storage.used)} / {fmt(storage.cap)} ({Math.round(100 * storage.used / Math.max(1, storage.cap))}%)</div>
              <div className="qolbar"><div className="qolfill" style={{ width: Math.min(100, 100 * storage.used / Math.max(1, storage.cap)) + "%", background: storage.used / Math.max(1, storage.cap) > 0.9 ? "#ff5c5c" : "linear-gradient(90deg,var(--magenta),var(--green))" }} /></div>
            </div>

            <div className="dashcard">
              <div className="dashlabel"><Ico n="up" s={15} /> {t("dash.incomeStmt")}</div>
              <Sparkline data={history} />
              <div className="finrow"><span className="muted"><Ico n="sales" s={15} /> {t("dash.salesToday")}</span><b className="pos">+{fmt(dayRev)} <Ico n="coins" s={14} /></b></div>
              <div className="finrow"><span className="muted"><Ico n="charges" s={14} /> {t("dash.chargesPerDay")}</span><b className="neg">−{fmt(dailyCharges)} <Ico n="coins" s={14} /></b></div>
              {history[0] && <div className="finrow" style={{ borderTop: "1px solid #ffffff14", marginTop: 4, paddingTop: 6 }}>
                <span className="muted">{t("dash.yesterday")} <b className="pos">{fmt(history[0].rev)}</b> · {t("dash.yField")} <b className="neg">{fmt(history[0].bill)}</b>{history[0].ev ? <> · {t("dash.yEvents")} <b className={history[0].ev >= 0 ? "pos" : "neg"}>{history[0].ev >= 0 ? "+" : "−"}{fmt(Math.abs(history[0].ev))}</b></> : null}</span>
              </div>}
            </div>

            <div className="dashgrid">
              <div className="dashcard"><div className="dashlabel"><Ico n="worker" s={15} /> {t("dash.staff")}</div><div className="dashbig">{workers}<span style={{ fontSize: 14 }}> / {capacity}</span></div><div className="muted">{t("dash.morale")} {Math.round(qolVal * 100)}% · {t("dash.wage", wageLevel.toFixed(1))}</div></div>
              <div className="dashcard"><div className="dashlabel"><Ico n="install" s={15} /> {t("dash.installations")}</div>
                <div className="muted"><Ico n="robot" s={15} /> {Object.values(machines).reduce((a, b) => a + b, 0)} {t("dash.machines")}</div>
                <div className="muted"><Ico n="refinery" s={15} /> {Object.values(refineries).reduce((a, b) => a + b, 0)} {t("dash.factories")}</div>
                <div className="muted"><Ico n="truck" s={15} /> {Object.values(vehicles).reduce((a, b) => a + b, 0)} {t("dash.vehicles")}</div>
              </div>
            </div>

            {quests.length > 0 && <>
              <p className="muted" style={{ marginTop: 6 }}><Ico n="contract" s={15} /> {t("dash.questsTitle")} {quests.every((q) => q.done) ? <span className="pos">{t("dash.questsAllDone")}</span> : <span className="muted">{t("dash.questsHint")}</span>}</p>
              <div className="questlist">
                {quests.map((q) => (
                  <div key={q.id} className={"questrow" + (q.done ? " done" : "")}>
                    <Ico n={q.done ? "ok" : q.icon} s={16} c={q.done ? "#46d39a" : "#9aa0d4"} />
                    <div className="q-body"><span className="q-label">{q.label}</span>
                      <span className="q-track"><span className="q-fill" style={{ width: Math.min(100, 100 * q.cur / q.tgt) + "%" }} /></span></div>
                    <span className="q-num">{fmt(q.cur)}/{fmt(q.tgt)}</span>
                  </div>
                ))}
              </div>
            </>}

            <p className="muted" style={{ marginTop: 6 }}><Ico n="target" s={15} /> {t("dash.career")}</p>
            <div className="statgrid">
              <div className="statcard"><Ico n="pick" s={20} c="#7fb0ff" /><div className="statbig">{fmt(stats.blocks || 0)}</div><div className="statlbl">{t("dash.statBlocks")}</div></div>
              <div className="statcard"><Ico n="coins" s={20} /><div className="statbig">{fmt(stats.earned || 0)}</div><div className="statlbl">{t("dash.statEarned")}</div></div>
              <div className="statcard"><Ico n="package" s={20} c="#9fd4ff" /><div className="statbig">{fmt(stats.sold || 0)}</div><div className="statlbl">{t("dash.statSold")}</div></div>
              <div className="statcard"><Ico n="timer" s={20} c="#cdd84e" /><div className="statbig">{stats.days || 1}</div><div className="statlbl">{(stats.days || 1) > 1 ? t("dash.statDays") : t("dash.statDay")} {t("dash.statDayActivity")}</div></div>
            </div>

            <p className="muted" style={{ marginTop: 6 }}><Ico n="party" s={15} /> {t("dash.achTitle")} <b style={{ color: "#f0c040" }}>{t("dash.achBonus", Math.round((achieveMult - 1) * 100))}</b> <span className="muted">({achievements.filter((a) => a.done).length}/{achievements.length})</span></p>
            <div className="achgrid">
              {achievements.map((a) => (
                <div key={a.id} className={"achbadge" + (a.done ? " done" : "")} title={a.desc}>
                  <Ico n={a.done ? "ok" : "lock"} s={15} c={a.done ? "#f0c040" : "#6b7099"} />
                  <span className="ach-name">{a.name}</span>
                  <span className="ach-bonus">+{Math.round(a.bonus * 100)}%</span>
                </div>
              ))}
            </div>

            {leaderboard && leaderboard.boards && <>
              <p className="muted" style={{ marginTop: 6 }}><Ico n="city" s={15} /> {t("dash.lbTitle")} <span className="muted">· {leaderboard.total} {leaderboard.total > 1 ? t("dash.lbCompanies") : t("dash.lbCompany")} {t("dash.lbInPlay")}</span></p>
              <div className="lbgrid">
                {leaderboard.boards.map((b) => {
                  const inTop = b.top.some((r) => r.me);
                  return (
                    <div key={b.key} className="lbcard">
                      <div className="lb-head"><Ico n={b.icon} s={15} /> {b.label}</div>
                      <div className="lblist">
                        {b.top.map((r) => (
                          <div key={r.pos} className={"lbrow" + (r.me ? " me" : "")}>
                            <span className="lb-pos">{r.pos}</span>
                            <span className="lb-name">{r.name}</span>
                            <span className="lb-val">{fmt(r.value)}</span>
                          </div>
                        ))}
                        {!inTop && <div className="lbrow me sep">
                          <span className="lb-pos">{b.meRank}</span>
                          <span className="lb-name">{b.meName} <span className="muted">({t("common.you")})</span></span>
                          <span className="lb-val">{fmt(b.meValue)}</span>
                        </div>}
                      </div>
                    </div>
                  );
                })}
              </div>
            </>}

            <p className="muted" style={{ marginTop: 6 }}><Ico n="warehouse" s={15} /> {t("dash.warehousesTitle")}</p>
            <div className="cardgrid">{WAREHOUSES.map((w) => {
              const owned = warehouses[w.id] || 0;
              return <EntityCard key={w.id} cat="warehouse" id={w.id} icon="warehouse" name={w.name} owned={owned}
                stat={<><Ico n="package" s={13} /> +{fmt(w.cap)}</>}>
                <BuyBtns base={w.baseCost} growth={w.growth} owned={owned} coins={coins} onBuy={(n) => buyWarehouse(w.id, n)} />
              </EntityCard>;
            })}</div>
            <p className="muted">{t("dash.warehousesHint0")} <b>{t("dash.warehousesHint1")}</b>{t("dash.warehousesHint2")} <b>{t("dash.warehousesHint3")}</b> {t("dash.warehousesHint4")} <b>{t("dash.warehousesHint5")}</b>{t("dash.warehousesHint6")}</p>

            <p className="muted" style={{ marginTop: 6 }}><Ico n="debt" s={15} /> {t("dash.bankTitle")}</p>
            <div className="finbox">
              <div className="finrow"><span>{t("dash.activeLoan")}</span><b className={loan > 0 ? "neg" : ""}>{fmt(loan)} <Ico n="coins" s={14} /></b></div>
              <div className="finrow"><span className="muted">{t("dash.creditLimit")}</span><span className="muted">{fmt(creditLimit)} <Ico n="coins" s={14} /></span></div>
              {loan > 0 && <button className="btn-primary" style={{ marginTop: 6 }} onClick={repay}>{t("dash.repay", fmt(Math.min(loan, Math.max(0, coins))))} <Ico n="coins" s={14} /></button>}
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 6 }}>
                {loanTiers.map((a) => (
                  <button key={a} className="btn-green" style={{ flex: "1 1 auto" }}
                    disabled={loan + a > creditLimit} onClick={() => borrow(a)}>{t("dash.borrow", fmt(a))} <Ico n="coins" s={14} /></button>
                ))}
              </div>
            </div>

            {events.length > 0 && <>
              <p className="muted" style={{ marginTop: 6 }}><Ico n="journal" s={15} /> {t("dash.eventLog")}</p>
              {events.slice(0, 8).map((e, i) => (
                <div key={i} className="row" style={{ padding: "8px 12px" }}>
                  <div><EventIco e={e.emoji} s={18} /> {e.msg}</div>
                  <span className={e.coins >= 0 ? "pos" : "neg"} style={{ fontWeight: 700 }}>{e.coins >= 0 ? "+" : "−"}{fmt(Math.abs(e.coins))} <Ico n="coins" s={14} /></span>
                </div>
              ))}
            </>}
          </div>}

          {tab === "mine" && <div className="list"><div className="cardgrid">
            {PICKAXES.map((pk, i) => (
              <EntityCard key={pk.id} cat="pickaxe" id={pk.id} icon="pick" name={pk.name || pk.id}
                stat={<><Ico n="up" s={13} /> ×{pk.mult} · {t("mine.harvest", pk.harvest)}</>}>
                {i === pickIndex ? <span className="tag"><Ico n="ok" s={13} /> {t("common.equipped")}</span>
                  : i < pickIndex ? <span className="tag">{t("common.owned")}</span>
                  : <button className="btn-green" disabled={coins < pk.cost} onClick={() => buyPick(i)}>{fmt(pk.cost)} <Ico n="coins" s={14} /></button>}
              </EntityCard>
            ))}
          </div></div>}

          {tab === "mach" && (() => {
            const totMach = MACHINES.reduce((s, m) => s + (machines[m.id] || 0) * m.rate, 0);
            const ratio = storage.cap > 0 ? storage.used / storage.cap : 0;
            const full = ratio >= 1, warn = ratio >= 0.9;
            return <div className="list">
              <div className="finbox" style={{ background: full ? "#5a1d28" : warn ? "#4a3a14" : "#1c5a3c" }}>
                <div className="finrow">
                  <span><span className="statedot" style={{ background: full ? "#ff5c5c" : warn ? "#ffb86b" : "#46d39a" }} />{full ? <><Ico n="warn" s={14} /> {t("mach.storageFull")}</> : warn ? t("mach.storageNearFull") : t("mach.active")}</span>
                  <b style={{ color: "var(--link)" }}>{blockRate.toFixed(0)}{t("dash.blocksPerSec")}</b>
                </div>
                {(full || warn) && <button className="btn-green" style={{ marginTop: 6 }} onClick={() => { setTab("inv"); sellAll(); }}><Ico n="coins" s={14} /> {t("mach.freeStorage")}</button>}
              </div>
              <div className="cardgrid">
              {MACHINES.map((m) => {
                const owned = machines[m.id] || 0;
                return <EntityCard key={m.id} cat="machine" id={m.id} icon="robot" name={m.name} owned={owned}
                  stat={<><Ico n="pick" s={13} c="var(--link)" /> <b>+{m.rate}/s</b></>}>
                  <BuyBtns base={m.baseCost} growth={m.growth} owned={owned} coins={coins} onBuy={(n) => buyMachine(m.id, n)} />
                </EntityCard>;
              })}
              </div>
            </div>;
          })()}

          {tab === "up" && <div className="list">
            {Object.entries(UPGRADES).map(([type, u]) => {
              const level = type === "efficiency" ? eff : fortune;
              const maxed = level >= u.max; const cost = upgradeCost(type, level);
              return <div key={type} className="row">
                <div><b>{u.label}</b> <span className="tag">{t("up.level", level, u.max)}</span><br /><span className="muted">{u.desc}</span></div>
                {maxed ? <span className="tag">{t("common.max")}</span>
                  : <button className="btn-green" disabled={coins < cost} onClick={() => buyUpgrade(type)}>{fmt(cost)} <Ico n="coins" s={14} /></button>}
              </div>;
            })}
          </div>}

          {tab === "gest" && <div className="list">
            {fin && <div className="finbox">
              <div className="finrow"><span><Ico n="pick" s={14} /> {t("gest.production")}</span><b style={{ color: "var(--link)" }}>+{fin.blocks.toFixed(0)}{t("dash.blocksPerSec")}</b></div>
              <div className="finrow"><span className="muted" style={{ fontSize: 12 }}>{t("gest.prodNote")}</span></div>
              <div className="finrow"><span className="muted"><Ico n="power" s={15} /> {t("gest.electricity")}</span><span className="neg">−{fmt(fin.upkeep)} <Ico n="coins" s={14} />{t("dash.perDay")}</span></div>
              <div className="finrow"><span className="muted"><Ico n="wage" s={15} /> {t("gest.wages")}</span><span className="neg">−{fmt(fin.wages)} <Ico n="coins" s={14} />{t("dash.perDay")}</span></div>
              <div className="finrow"><span className="muted"><Ico n="refinery" s={15} /> {t("gest.fuel")}</span><span className="neg">−{fmt(fin.fuel)} <Ico n="coins" s={14} />{t("dash.perDay")}</span></div>
              <div className="finrow fintotal"><span><Ico n="charges" s={14} /> {t("gest.dailyBill")}</span><b className="neg">−{fmt(fin.costs)} <Ico n="coins" s={14} />{t("dash.perDay")}</b></div>
              <div className="muted" style={{ marginTop: 4 }}>{t("gest.billNote")}{onStrike && <span className="neg"> <Ico n="strike" s={15} /> {t("gest.strikeOngoing")}</span>}</div>
            </div>}

            {automations.length > 0 && <>
              <p className="muted" style={{ marginTop: 6 }}><Ico n="robot" s={15} /> {t("gest.automation")} <span className="muted">{t("gest.automationHint")}</span></p>
              <div className="autolist">
                {automations.map((a) => (
                  <div key={a.id} className={"autorow" + (a.owned ? " owned" : "")}>
                    <Ico n={a.icon} s={18} c={a.owned && a.on ? "var(--link)" : undefined} />
                    <div className="auto-body"><div className="auto-name">{a.name}</div><div className="auto-desc">{a.desc}</div></div>
                    {a.owned
                      ? <button className={"toggle" + (a.on ? " on" : "")} onClick={() => toggleAutomation(a.id)} title={a.on ? t("gest.autoOn") : t("gest.autoOff")}><span className="toggle-knob" /></button>
                      : <button className="btn-green sm" disabled={coins < a.cost} onClick={() => buyAutomation(a.id)}>{fmt(a.cost)} <Ico n="coins" s={13} /></button>}
                  </div>
                ))}
              </div>
            </>}

            <div className="row">
              <div><b><Ico n="worker" s={15} /> {t("gest.staff")}</b><br /><span className="muted">{t("gest.staffNote", workers, capacity)}</span></div>
              <button className="btn-green" disabled={workers >= capacity || coins < workerHireCost(workers)} onClick={hire}>
                {t("gest.hire", fmt(workerHireCost(workers)))} <Ico n="coins" s={14} />
              </button>
            </div>
            <div className="qolbox">
              <div className="muted"><Ico n="morale" s={15} /> {t("gest.morale", Math.round(qolVal * 100))} {qolVal < 0.35 && workers > 0 ? <span style={{ color: "#ff8a8a" }}><Ico n="strike" s={15} /> {t("gest.strikeSoon")}</span> : qolVal < 1 && workers > 0 ? <span style={{ color: "#ffb86b" }}>{t("gest.underProd")}</span> : null}</div>
              <div className="qolbar"><div className="qolfill" style={{ width: (qolVal * 100) + "%", background: qolVal < 0.35 ? "#ff5c5c" : undefined }} /></div>
            </div>
            <div className="qolbox">
              <div className="muted"><Ico n="wage" s={15} /> {t("gest.wageLevel")} <b>×{wageLevel.toFixed(1)}</b> {wageLevel > 1.01 ? <span className="pos">{t("gest.wageUp")}</span> : wageLevel < 0.99 ? <span className="neg">{t("gest.wageDown")}</span> : <span>{t("gest.wageNormal")}</span>}</div>
              <input type="range" className="wageslider" min={wageMin} max={wageMax} step="0.1" value={wageLevel}
                onChange={(e) => setWage(parseFloat(e.target.value))} disabled={workers <= 0} />
              <div className="muted" style={{ fontSize: 12 }}>{t("gest.wageNote")}</div>
            </div>

            <p className="muted" style={{ marginTop: 6 }}><Ico n="home" s={15} /> {t("gest.housing")}</p>
            <div className="cardgrid">{HOUSING.map((h) => {
              const owned = housing[h.id] || 0;
              return <EntityCard key={h.id} cat="housing" id={h.id} icon="worker" name={h.name} owned={owned}
                stat={<><Ico n="worker" s={13} /> {t("gest.places", h.cap)}</>}>
                <BuyBtns base={h.baseCost} growth={h.growth} owned={owned} coins={coins} onBuy={(n) => buyHousing(h.id, n)} />
              </EntityCard>;
            })}</div>

            <p className="muted" style={{ marginTop: 6 }}><Ico n="comfort" s={15} /> {t("gest.comfort")}</p>
            <div className="cardgrid">{AMENITIES.map((a) => {
              const owned = amenities[a.id] || 0;
              return <EntityCard key={a.id} cat="amenity" id={a.id} icon="comfort" name={a.name} owned={owned}
                stat={<><Ico n="comfort" s={13} /> {t("gest.covers", a.cov)}</>}>
                <BuyBtns base={a.baseCost} growth={a.growth} owned={owned} coins={coins} onBuy={(n) => buyAmenity(a.id, n)} />
              </EntityCard>;
            })}</div>
          </div>}

          {tab === "fact" && <div className="list">
            <p className="muted"><Ico n="refinery" s={14} /> {t("fact.intro")}</p>
            {refRate > 0 && (() => { const refinable = Object.keys(inventory || {}).some((id) => RECIPE[id]); return (
              <div className="finbox" style={{ background: refinable ? "#1c5a3c" : "#4a3a14" }}>
                <div className="finrow"><span><span className="statedot" style={{ background: refinable ? "#46d39a" : "#ffb86b" }} />{refinable ? <><Ico n="refinery" s={15} /> {t("fact.active")}</> : t("fact.idle")}</span><b>{refRate.toFixed(1)}/s</b></div>
              </div>); })()}
            <div className="cardgrid">{REFINERIES.map((rf) => {
              const owned = refineries[rf.id] || 0;
              return <EntityCard key={rf.id} cat="factory" id={rf.id} icon="refinery" name={rf.name} owned={owned}
                stat={<><Ico n="refinery" s={13} /> +{rf.rate}/s</>}>
                <BuyBtns base={rf.baseCost} growth={rf.growth} owned={owned} coins={coins} onBuy={(n) => buyRefinery(rf.id, n)} />
              </EntityCard>;
            })}</div>
          </div>}

          {tab === "manu" && <div className="list">
            <p className="muted"><Ico n="hammer" s={14} /> {t("manu.intro")}</p>

            <p className="muted" style={{ marginTop: 4 }}><Ico n="target" s={15} /> {t("manu.target")}</p>
            <select className="lselect" style={{ width: "100%" }} value={craftTarget} onChange={(e) => setCraft(e.target.value)}>
              <option value="">{t("manu.targetNone")}</option>
              {PRODUCTS.filter((p) => MANUFACTURE[p.id]).map((p) => <option key={p.id} value={p.id}>{t("manu.targetOpt", p.name, p.value)}</option>)}
            </select>

            {craftTarget && MANUFACTURE[craftTarget] && (() => {
              const r = MANUFACTURE[craftTarget];
              const out = PRODUCTS.find((p) => p.id === craftTarget);
              if (!out) return null;
              return <div className="finbox">
                <div className="finrow"><span><span className="statedot" style={{ background: bottleneck ? "#ff5c5c" : assRate > 0 ? "#46d39a" : "#ffb86b" }} />{bottleneck ? t("manu.blocked") : assRate > 0 ? <><Ico n="ok" s={15} /> {t("manu.producing")}</> : t("manu.noChain")}</span><b>{t("manu.perSec", assRate.toFixed(1))}</b></div>
                <div className="finrow"><span className="muted">{t("manu.recipe")}</span><b>{Object.entries(r.needs).map(([id, n]) => `${n}× ${itemName(id)}`).join(" + ")} → {r.yield}× {out.name}</b></div>
                <div className="finrow"><span className="muted">{t("manu.valueProduced")}</span><span className="pos">{r.yield} × {out.value} = {fmt(r.yield * out.value)} <Ico n="coins" s={14} /></span></div>
                {bottleneck && <div className="finrow"><span className="neg"><Ico n="warn" s={14} /> {t("manu.bottleneck")}</span><span className="neg">{t("manu.bottleneckMsg", itemName(bottleneck))}</span></div>}
              </div>;
            })()}

            <p className="muted" style={{ marginTop: 6 }}><Ico n="wrench" s={14} /> {t("manu.chains")}</p>
            <div className="cardgrid">{ASSEMBLERS.map((a) => {
              const owned = assemblers[a.id] || 0;
              return <EntityCard key={a.id} cat="assembler" id={a.id} icon="hammer" name={a.name} owned={owned}
                stat={<><Ico n="hammer" s={13} /> +{a.rate}/s</>}>
                <BuyBtns base={a.baseCost} growth={a.growth} owned={owned} coins={coins} onBuy={(n) => buyAssembler(a.id, n)} />
              </EntityCard>;
            })}</div>
          </div>}

          {tab === "rd" && (() => {
            const liveRP = researchPoints + researchRate * (Date.now() - sync.current.at) / 1000;
            return <div className="list">
              <p className="muted"><Ico n="research" s={14} /> {t("rd.intro")}</p>
              <div className="dashgrid">
                <div className="dashcard"><div className="dashlabel"><Ico n="research" s={15} /> {t("rd.research")}</div><div className="dashbig">{fmt(liveRP)}</div><div className="muted">+{researchRate.toFixed(2)}/s · {labs} {t("rd.labs")}</div></div>
                <div className="dashcard"><div className="dashlabel"><Ico n="power" s={15} /> {t("rd.activeBonus")}</div>
                  <div className="muted">{t("rd.prod", techMods.prod.toFixed(2))}</div>
                  <div className="muted">{t("rd.sellPrice", techMods.price.toFixed(2))}</div>
                  <div className="muted">{t("rd.charges", techMods.upkeep.toFixed(2))}</div>
                </div>
              </div>
              <div className="row">
                <div><b>{LAB.name}</b> {labs > 0 && <span className="tag">×{labs}</span>}<br /><span className="muted">{t("rd.labRate", LAB.rate)}</span></div>
                <button className="btn-green" disabled={coins < labCostVal} onClick={buyLab}>{fmt(labCostVal)} <Ico n="coins" s={14} /></button>
              </div>
              {TECH_BRANCHES.map((branch) => <div key={branch}>
                <p className="muted" style={{ marginTop: 6 }}><Ico n="research" s={15} /> {branch}</p>
                {TECHS.filter((tk) => tk.branch === branch).map((tk) => {
                  const owned = unlocks.includes(tk.id);
                  const can = techUnlockable(tk.id, unlocks);
                  return <div key={tk.id} className={"row " + (owned ? "owned" : "")}>
                    <div><b>{tk.name}</b> {owned && <span className="tag"><Ico n="ok" s={13} /></span>}<br /><span className="muted">{tk.desc}{!owned && !can && tk.req.length > 0 ? <> · <Ico n="lock" s={13} /> {t("rd.requires", tk.req.join(", "))}</> : ""}</span></div>
                    {owned ? <span className="tag">{t("common.acquired")}</span>
                      : <button className="btn-green" disabled={!can || liveRP < tk.cost} onClick={() => research(tk.id)}>{tk.cost} <Ico n="research" s={15} /></button>}
                  </div>;
                })}
              </div>)}
            </div>;
          })()}

          {tab === "contr" && <div className="list">
            <p className="muted"><Ico n="contract" s={14} /> {t("contr.intro")}</p>
            {contracts.filter((c) => c.status === "active").length > 0 && <p className="muted"><Ico n="contract" s={15} /> {t("contr.active")}</p>}
            {contracts.filter((c) => c.status === "active").map((c) => {
              const enough = c.have >= c.qty;
              return <div key={c.id} className="finbox">
                <div className="finrow"><span><b>{itemName(c.good)}</b> ×{fmt(c.qty)}</span><b className="pos">{fmt(c.reward)} <Ico n="coins" s={14} /></b></div>
                <div className="finrow"><span className="muted">{t("contr.inStock", fmt(c.have), fmt(c.qty))}</span><span className="muted"><Ico n="timer" s={14} /> {fmtDur(c.deadline - Date.now())}</span></div>
                <div className="qolbar"><div className="qolfill" style={{ width: Math.min(100, 100 * c.have / Math.max(1, c.qty)) + "%" }} /></div>
                <button className="btn-primary" style={{ marginTop: 6 }} disabled={!enough} onClick={() => fulfillContract(c.id)}>
                  {enough ? <><Ico n="ok" s={15} /> {t("contr.deliver")}</> : t("contr.notEnough")} <span className="muted">{t("contr.penaltyIf", fmt(c.penalty))}</span>
                </button>
              </div>;
            })}
            <p className="muted" style={{ marginTop: 6 }}><Ico n="new" s={14} /> {t("contr.offers")}</p>
            {contracts.filter((c) => c.status === "offered").map((c) => (
              <div key={c.id} className="row">
                <div><b>{itemName(c.good)}</b> ×{fmt(c.qty)}<br /><span className="muted">{t("contr.offerLine0")} <b className="pos">{fmt(c.reward)} <Ico n="coins" s={14} /></b> {t("contr.offerLine1", fmt(c.penalty))}</span></div>
                <div className="invend">
                  <button className="btn-green" onClick={() => acceptContract(c.id)}>{t("contr.accept")}</button>
                  <button className="tag" style={{ cursor: "pointer" }} onClick={() => declineContract(c.id)}><Ico n="close" s={13} /></button>
                </div>
              </div>
            ))}
            {contracts.length === 0 && <p className="muted">{t("contr.none")}</p>}
          </div>}

          {tab === "ville" && city && <div className="list">
            <p className="muted"><Ico n="city" s={14} /> {t("ville.intro", Math.round(city.buyFactor * 100))}</p>
            <div className="dashcard">
              <div className="dashlabel"><Ico n="city" s={15} /> {t("ville.level", city.level)}</div>
              <div className="muted">{t("ville.xp", fmt(city.xp), fmt(city.xpToNext))}</div>
              <div className="qolbar"><div className="qolfill" style={{ width: Math.min(100, 100 * city.xp / Math.max(1, city.xpToNext)) + "%" }} /></div>
              <div className="muted" style={{ marginTop: 4 }}>{t("ville.sellBonus")} <b className="pos">×{city.sellMult.toFixed(2)}</b> · {t("ville.rewardBonus")} <b className="pos">×{city.rewardMult.toFixed(2)}</b></div>
            </div>
            <p className="muted" style={{ marginTop: 6 }}><Ico n="inbox" s={15} /> {t("ville.demands")}</p>
            {city.demands.map((d) => (
              <div key={d.good} className="row">
                <div className="invitem">
                  <img className="icon" src={`/icons/${d.good}.png`} alt="" loading="lazy" onError={(e) => { e.currentTarget.style.visibility = "hidden"; }} />
                  <span><b>{itemName(d.good)}</b> <span className="muted">({t("ville.unit", d.value, fmt(d.have))})</span></span>
                </div>
                <button className="btn-green" disabled={d.have <= 0} onClick={() => supplyCity(d.good)}>{t("ville.supply", fmt(Math.floor(d.have * d.value * city.buyFactor)))} <Ico n="coins" s={14} /></button>
              </div>
            ))}
          </div>}

          {tab === "conc" && <div className="list">
            <p className="muted"><Ico n="mobs" s={14} /> {t("conc.intro")}</p>
            {competitors.map((c, i) => (
              <div key={i} className="finbox">
                <div className="finrow"><span><b>{c.name}</b></span><span className="muted">{t("conc.target")} <b>{itemName(c.good)}</b></span></div>
                <div className="finrow"><span className="muted">{t("conc.marketShare", Math.round(c.share * 100))}</span><span className="neg">{t("conc.priceMult", itemName(c.good), c.priceMult.toFixed(2))}</span></div>
                <div className="qolbar"><div className="qolfill" style={{ width: (c.share * 100) + "%", background: "#ff7a7a" }} /></div>
                <button className="btn-green" style={{ marginTop: 6 }} disabled={coins < campaignCost} onClick={() => compete(c.good)}><Ico n="megaphone" s={15} /> {t("conc.campaign", fmt(campaignCost))}</button>
              </div>
            ))}
            {competitors.length === 0 && <p className="muted">{t("conc.none")}</p>}
          </div>}

          {tab === "ferme" && <div className="list">
            <p className="muted"><Ico n="crops" s={14} /> {t("ferme.intro")}</p>

            <p className="muted" style={{ marginTop: 4 }}><Ico n="crops" s={15} /> {t("ferme.fields")} <b>{t("ferme.cropsPerSec", cropRate.toFixed(1))}</b></p>
            <div className="cardgrid">{CROP_FARMS.map((f) => {
              const owned = fields[f.id] || 0;
              return <EntityCard key={f.id} cat="crop" id={f.id} icon="crops" name={f.name} owned={owned}
                stat={<><Ico n="crops" s={13} /> +{f.rate}/s</>}>
                <BuyBtns base={f.baseCost} growth={f.growth} owned={owned} coins={coins} onBuy={(n) => buyField(f.id, n)} />
              </EntityCard>;
            })}</div>

            <div className="qolbox" style={{ marginTop: 6 }}>
              <div className="muted"><Ico n="comfort" s={15} /> {t("ferme.feed", Math.round(feedCov * 100))} {appetite > 0 && <span className="muted">{t("ferme.feedRatio", cropRate.toFixed(1), appetite.toFixed(1))}</span>}
                {feedCov < 1 && appetite > 0 && <span style={{ color: "#ff8a8a" }}> {t("ferme.underfed")}</span>}</div>
              <div className="qolbar"><div className="qolfill" style={{ width: (feedCov * 100) + "%" }} /></div>
            </div>
            <p className="muted"><Ico n="beef" s={15} /> {t("ferme.ranches")}</p>
            <div className="cardgrid">{RANCHES.map((r) => {
              const owned = ranches[r.id] || 0;
              return <EntityCard key={r.id} cat="ranch" id={r.id} icon="beef" name={r.name} owned={owned}
                stat={<><Ico n="beef" s={13} /> {t("ferme.eatsPerSec", r.feed)}</>}>
                <BuyBtns base={r.baseCost} growth={r.growth} owned={owned} coins={coins} onBuy={(n) => buyRanch(r.id, n)} />
              </EntityCard>;
            })}</div>

            <p className="muted" style={{ marginTop: 6 }}><Ico n="mobs" s={15} /> {t("ferme.mobFarms")}</p>
            <div className="cardgrid">{MOB_FARMS.map((m) => {
              const owned = mobFarms[m.id] || 0;
              return <EntityCard key={m.id} cat="mobfarm" id={m.id} icon="mobs" name={m.name} owned={owned}
                stat={<><Ico n="gem" s={13} /> {t("ferme.drops")}</>}>
                <BuyBtns base={m.baseCost} growth={m.growth} owned={owned} coins={coins} onBuy={(n) => buyMobFarm(m.id, n)} />
              </EntityCard>;
            })}</div>
          </div>}

          {tab === "logi" && <div className="list">
            <p className="muted">{t("logi.intro")}</p>

            <div className="row">
              <div><b><Ico n="fuel" s={15} /> {t("logi.fuel")}</b><br /><span className="muted">{t("logi.fuelStock", fmt(fuel), FUEL_PRICE)}</span></div>
              <div className="invend">
                <button className="btn-green" disabled={coins < FUEL_PRICE * 10} onClick={() => buyFuel(10)}>+10</button>
                <button className="btn-green" disabled={coins < FUEL_PRICE * 100} onClick={() => buyFuel(100)}>+100</button>
              </div>
            </div>

            <p className="muted" style={{ marginTop: 6 }}><Ico n="truck" s={15} /> {t("logi.fleet")}</p>
            <div className="cardgrid">{VEHICLES.map((v) => {
              const owned = vehicles[v.id] || 0; const used = busy[v.id] || 0;
              const cost = costOf(v.baseCost, v.growth, owned);
              return <EntityCard key={v.id} cat="vehicle" id={v.id} icon="truck" name={v.name}
                owned={owned} stat={<><Ico n="package" s={13} /> {t("logi.capUnit", fmt(v.cap))} · <Ico n="timer" s={12} /> {fmtTransit(v.transitSec)}</>}>
                <span className="tag">{v.mode}</span>
                {owned > 0 && <span className="tag">{t("logi.freeCount", owned - used, owned)}</span>}
                <button className="btn-green" disabled={coins < cost} onClick={() => buyVehicle(v.id)}>{fmt(cost)} <Ico n="coins" s={14} /></button>
              </EntityCard>;
            })}</div>

            <p className="muted" style={{ marginTop: 6 }}><Ico n="package" s={15} /> {t("logi.newShip")}</p>
            <div className="row" style={{ flexWrap: "wrap", gap: 8 }}>
              <select className="lselect" value={shipVeh} onChange={(e) => setShipVeh(e.target.value)}>
                {VEHICLES.filter((v) => (vehicles[v.id] || 0) > 0).map((v) =>
                  <option key={v.id} value={v.id}>{t("logi.vehOpt", v.name, v.cap)}</option>)}
              </select>
              <select className="lselect" value={shipGood} onChange={(e) => setShipGood(e.target.value)}>
                <option value="">{t("logi.goodOpt")}</option>
                {Object.entries(inventory).filter(([, n]) => n > 0).map(([id, n]) =>
                  <option key={id} value={id}>{t("logi.invOpt", itemName(id), n)}</option>)}
              </select>
              <select className="lselect" value={shipDest} onChange={(e) => setShipDest(e.target.value)}>
                {SHIP_DESTS.map((d) => <option key={d.id} value={d.id}>→ {d.name}</option>)}
              </select>
              <button className="btn-primary" style={{ padding: "10px 16px" }}
                disabled={!shipGood || (vehicles[shipVeh] || 0) - (busy[shipVeh] || 0) <= 0 || fuel < (vehicleById(shipVeh)?.fuel || 0)}
                onClick={ship}>{t("logi.shipBtn")}</button>
            </div>

            {shipments.length > 0 && <>
              <p className="muted" style={{ marginTop: 6 }}><Ico n="route" s={15} /> {t("logi.inTransit")}</p>
              {shipments.map((s) => {
                const rem = Math.max(0, Math.ceil((s.arriveAt - Date.now()) / 1000));
                return <div key={s.id} className="row">
                  <div><b>{vehicleById(s.vehicle)?.name}</b>{s.dest && <span className="tag" style={{ marginLeft: 6 }}>→ {destName(s.dest)}</span>}<br /><span className="muted">{itemName(s.good)} ×{s.qty}</span></div>
                  <span className="tag">{rem > 0 ? rem + "s" : <><Ico n="ok" s={15} /> {t("logi.arrived")}</>}</span>
                </div>;
              })}
            </>}

            {deliveries.length > 0 && <>
              <p className="muted" style={{ marginTop: 6 }}><Ico n="warehouse" s={15} /> {t("logi.pendingDeliveries")}</p>
              {deliveries.map((d) => <div key={d.good} className="row">
                <div><b>{itemName(d.good)}</b></div><span className="tag">×{d.qty}</span>
              </div>)}
            </>}
          </div>}

          {tab === "inv" && <div className="list">
            {Object.keys(inventory).length === 0 && <p className="muted">{t("inv.empty")}</p>}
            {Object.keys(inventory).length > 0 &&
              <button className="btn-primary" onClick={sellAll}><Ico n="coins" s={15} /> {t("common.sellAll")}</button>}
            <div className="cardgrid">{Object.entries(inventory).sort((a, b) => b[1] - a[1]).map(([id, n]) => {
              const it = blockById(id);
              const low = prices[id] !== undefined && prices[id] < 0.97;
              return <div key={id} className="ecard item">
                <div className="ecard-art-wrap">
                  <img className="ecard-icon" src={`/icons/${id}.png`} alt="" loading="lazy"
                    onError={(e) => { e.currentTarget.style.visibility = "hidden"; }} />
                  <span className="ecard-lv">×{n}</span>
                </div>
                <div className="ecard-body">
                  <div className="ecard-name">{TIER_SYMBOL[it.tier] && <span style={{ color: TIERS[it.tier]?.color }}>{TIER_SYMBOL[it.tier]} </span>}{it.name}</div>
                  <div className="ecard-stat">{t("inv.perUnit", it.value)}{low && <span className="neg"> · {Math.round(prices[id] * 100)}%</span>}</div>
                  <button className="btn-green" onClick={() => sell(id)}>{fmt(n * it.value * (prices[id] ?? 1))} <Ico n="coins" s={14} /></button>
                </div>
              </div>;
            })}</div>
          </div>}

          {tab === "herit" && heritage && <div className="list">
            <div className="herit-hero">
              <div className="herit-coin"><Ico n="gem" s={24} c="#7fdcff" /> <b>{fmt(heritage.heritage)}</b> <span className="muted">{t("herit.available")}</span></div>
              <div className="muted">{heritage.prestigeCount} {heritage.prestigeCount > 1 ? t("herit.ascensions") : t("herit.ascension")}{heritage.path && <> · {t("herit.currentPath")} <b style={{ color: "#7fdcff" }}>{(heritage.paths.find((p) => p.id === heritage.path) || {}).name}</b></>}</div>
            </div>

            <p className="muted"><Ico n="up" s={15} /> {t("herit.ascendTitle")}</p>
            <div className="finbox">
              <div className="finrow"><span>{t("herit.gainNow")}</span><b className={heritage.gain >= 1 ? "pos" : ""}>+{fmt(heritage.gain)} <Ico n="gem" s={13} c="#7fdcff" /></b></div>
              <div className="finrow"><span className="muted">{t("herit.fortuneEarned")}</span><span className="muted">{fmt(stats.earned || 0)} <Ico n="coins" s={13} /></span></div>
            </div>
            {heritage.gain < 1
              ? <p className="muted">{t("herit.needMore")}</p>
              : <>
                <p className="muted">{t("herit.choosePath")}</p>
                <div className="pathgrid">
                  {heritage.paths.map((pa) => (
                    <button key={pa.id} className={"pathcard" + (pendingPath === pa.id ? " sel" : "")} onClick={() => setPendingPath(pa.id)}>
                      <Ico n={pa.icon} s={22} /><div className="path-name">{pa.name}</div><div className="path-desc">{pa.desc}</div>
                    </button>
                  ))}
                </div>
                <button className="btn-primary" disabled={!pendingPath} onClick={doPrestige}>
                  <Ico n="up" s={16} /> {t("herit.seatBtn", fmt(heritage.gain))} <Ico n="gem" s={13} c="#7fdcff" />
                </button>
                <p className="muted" style={{ fontSize: 12 }}>{t("herit.keepNote")}</p>
              </>}

            <p className="muted" style={{ marginTop: 6 }}><Ico n="gem" s={15} c="#7fdcff" /> {t("herit.permaBonus")} <span className="muted">· {t("herit.permaProd", heritage.mods.prod.toFixed(2))} · {t("herit.permaPrice", heritage.mods.price.toFixed(2))}{heritage.mods.upkeep < 1 ? ` · ${t("herit.permaUpkeep", heritage.mods.upkeep.toFixed(2))}` : ""}</span></p>
            <div className="heritgrid">
              {heritage.nodes.map((nd) => (
                <div key={nd.id} className={"herit-node" + (nd.owned ? " owned" : "") + (nd.locked ? " locked" : "")}>
                  <Ico n={nd.owned ? "ok" : nd.icon} s={16} c={nd.owned ? "#7fdcff" : nd.locked ? "#6b7099" : undefined} />
                  <div className="hn-body"><div className="hn-name">{nd.name}</div><div className="hn-desc">{nd.desc}</div></div>
                  {nd.owned ? <span className="hn-owned">{t("common.acquired")}</span>
                    : nd.locked ? <span className="hn-lock"><Ico n="lock" s={11} /> {t("herit.reqHeritage", nd.req)}</span>
                      : <button className="btn-green sm" disabled={!nd.affordable} onClick={() => buyHeritage(nd.id)}>{nd.cost} <Ico n="gem" s={12} c="#7fdcff" /></button>}
                </div>
              ))}
            </div>
          </div>}

        </aside>
      </div>
    </div>
  );
}
