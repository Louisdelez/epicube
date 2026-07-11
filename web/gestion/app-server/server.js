import Fastify from "fastify";
import cookie from "@fastify/cookie";
import fstatic from "@fastify/static";
import pg from "pg";
import { scryptSync, randomBytes, timingSafeEqual } from "node:crypto";
import { fileURLToPath } from "node:url";
import path from "node:path";
import fs from "node:fs";
import { BLOCKS, PICKAXES, blockById, pickRandomBlock, breakSeconds,
  MACHINES, machineById, machineCost, UPGRADES, upgradeCost, coinMult, machineRate, OFFLINE_CAP_MS,
  HOUSING, housingById, AMENITIES, amenityById, costOf, workerHireCost,
  WAREHOUSES, warehouseById, storageCapacity,
  LAB, labCost, labRate, TECHS, techById, techUnlockable, techBonuses,
  housingCapacity, amenityCoverage, qol, productionRate, onStrike, STRIKE_QOL,
  morale, clampWage, WAGE_MIN, WAGE_MAX,
  LOAN_INTEREST, LOANS, creditLimit,
  finances, marketSell, decaySat, priceFactor,
  rollTimedEvent, pruneTimed, activeTimed, upcomingTimed, timedPriceMult, timedProdMult,
  CONTRACT_GOODS, genContractTerms, CONTRACT_OFFER_TTL_MS, CONTRACT_DEADLINE_MS,
  CITY_BUY_FACTOR, cityXpToNext, cityDemands, citySellMult, cityRewardMult,
  genCompetitors, evolveCompetitors, compPriceMult,
  RECIPE, REFINERIES, refineryById, refineRate,
  PRODUCTS, MANUFACTURE, ASSEMBLERS, assemblerById, assembleRate,
  VEHICLES, vehicleById, FUEL_PRICE,
  CROP_FARMS, RANCHES, MOB_FARMS, farmFacilityById,
  cropRateTotal, appetiteTotal, feedCoverage, feedMult,
  ZONES, validZone, DEFAULT_ZONE, ACHIEVEMENTS,
  HERITAGE_UPGRADES, HERITAGE_PATHS, heritageMods, heritagePotential,
  AUTOMATIONS, automationById, GAME_MODES, gameModeById, EMBLEMS, THEMES } from "./data.js";

// --- i18n: localize player-facing server messages (events, crises, errors) ---------------
// Messages carry a stable `key` (+ optional `args`) so the rendered `.msg`/`.label` can be
// re-localized for the player's language at response-build time. The displayed FR string is kept
// for backward compatibility with rows persisted before this feature.
const LANGS = ["fr", "en", "de", "es", "it"];
const playerLang = (p) => (LANGS.includes(p?.lang) ? p.lang : "fr");
const SRV = {
  // Random daily setbacks (rollEvent)
  ev_breakdown: { fr: "Panne d'une machine — réparation", en: "Machine breakdown — repair", de: "Maschinenausfall — Reparatur", es: "Avería de máquina — reparación", it: "Guasto a una macchina — riparazione" },
  ev_inspection: { fr: "Contrôle de sécurité — amende", en: "Safety inspection — fine", de: "Sicherheitskontrolle — Bußgeld", es: "Inspección de seguridad — multa", it: "Controllo di sicurezza — multa" },
  ev_accident: { fr: "Accident de travail — indemnités", en: "Workplace accident — compensation", de: "Arbeitsunfall — Entschädigung", es: "Accidente laboral — indemnización", it: "Infortunio sul lavoro — indennità" },
  ev_burglary: { fr: "Cambriolage du coffre", en: "Vault burglary", de: "Tresor-Einbruch", es: "Robo de la caja fuerte", it: "Furto in cassaforte" },
  ev_power: { fr: "Coupure de courant — pertes", en: "Power cut — losses", de: "Stromausfall — Verluste", es: "Corte de electricidad — pérdidas", it: "Blackout — perdite" },
  ev_collapse: { fr: "Effondrement d'une galerie — pertes", en: "Gallery collapse — losses", de: "Stolleneinsturz — Verluste", es: "Derrumbe de una galería — pérdidas", it: "Crollo di una galleria — perdite" },
  // Bank / contracts
  ev_seizure: { fr: "Saisie d'actifs par la banque", en: "Asset seizure by the bank", de: "Vermögenspfändung durch die Bank", es: "Embargo de activos por el banco", it: "Pignoramento dei beni da parte della banca" },
  ev_contract_missed: { fr: "Contrat manqué ({0} ×{1})", en: "Contract missed ({0} ×{1})", de: "Auftrag verfehlt ({0} ×{1})", es: "Contrato fallido ({0} ×{1})", it: "Contratto mancato ({0} ×{1})" },
  // Timed crises/booms (keyed by event type)
  t_crash: { fr: "Krach du marché", en: "Market crash", de: "Markt-Crash", es: "Crac del mercado", it: "Crollo del mercato" },
  t_boom: { fr: "Flambée des cours", en: "Price surge", de: "Kurssprung", es: "Subida de precios", it: "Impennata dei prezzi" },
  t_breakdown: { fr: "Avarie d'équipement", en: "Equipment failure", de: "Geräteausfall", es: "Avería de equipo", it: "Guasto all'attrezzatura" },
  t_bonanza: { fr: "Filon exceptionnel", en: "Exceptional vein", de: "Außergewöhnliche Ader", es: "Filón excepcional", it: "Filone eccezionale" },
  t_daily: { fr: "Prime de fidélité — jour {0}", en: "Loyalty bonus — day {0}", de: "Treuebonus — Tag {0}", es: "Bono de fidelidad — día {0}", it: "Bonus fedeltà — giorno {0}" },
  t_quest: { fr: "Quêtes du jour accomplies", en: "Daily quests completed", de: "Tagesaufgaben erledigt", es: "Misiones del día completadas", it: "Missioni del giorno completate" },
  t_golden_fusion: { fr: "Filon en fusion — production ×7 !", en: "Vein in fusion — production ×7!", de: "Ader in Fusion — Produktion ×7!", es: "¡Filón en fusión — producción ×7!", it: "Filone in fusione — produzione ×7!" },
  t_golden_rich: { fr: "Filon riche — production ×3", en: "Rich vein — production ×3", de: "Reiche Ader — Produktion ×3", es: "Filón rico — producción ×3", it: "Filone ricco — produzione ×3" },
  // Error / special messages returned in responses
  err_frozen: { fr: "Achats gelés : dette trop élevée. Vends, emprunte ou rembourse.", en: "Purchases frozen: debt too high. Sell, borrow or repay.", de: "Käufe gesperrt: Schulden zu hoch. Verkaufe, leihe oder zahle zurück.", es: "Compras congeladas: deuda demasiado alta. Vende, pide prestado o reembolsa.", it: "Acquisti congelati: debito troppo alto. Vendi, prendi in prestito o rimborsa." },
  err_not_enough: { fr: "Pas encore assez de fortune gagnée pour un héritage.", en: "Not enough fortune earned yet for a heritage.", de: "Noch nicht genug Vermögen für ein Erbe verdient.", es: "Aún no hay suficiente fortuna ganada para una herencia.", it: "Non hai ancora guadagnato abbastanza fortuna per un'eredità." },
  err_no_path: { fr: "Choisis une voie d'héritage.", en: "Choose a heritage path.", de: "Wähle einen Erbe-Weg.", es: "Elige una vía de herencia.", it: "Scegli una via di eredità." },
  // Leaderboard board labels
  lb_wealth: { fr: "Richesse", en: "Wealth", de: "Reichtum", es: "Riqueza", it: "Ricchezza" },
  lb_tonnage: { fr: "Tonnage extrait", en: "Tonnage mined", de: "Gefördertes Tonnage", es: "Tonelaje extraído", it: "Tonnellaggio estratto" },
  lb_earned: { fr: "Fortune gagnée", en: "Fortune earned", de: "Verdientes Vermögen", es: "Fortuna ganada", it: "Fortuna guadagnata" },
  // Daily quest labels
  q_mine: { fr: "Miner 300 blocs aujourd'hui", en: "Mine 300 blocks today", de: "Heute 300 Blöcke abbauen", es: "Minar 300 bloques hoy", it: "Estrai 300 blocchi oggi" },
  q_earn: { fr: "Gagner 5 000 pièces aujourd'hui", en: "Earn 5,000 coins today", de: "Heute 5.000 Münzen verdienen", es: "Ganar 5.000 monedas hoy", it: "Guadagna 5.000 monete oggi" },
  q_sell: { fr: "Vendre 150 biens aujourd'hui", en: "Sell 150 goods today", de: "Heute 150 Güter verkaufen", es: "Vender 150 bienes hoy", it: "Vendi 150 beni oggi" },
};
function srv(key, lang, args = []) {
  const e = SRV[key]; if (!e) return key;
  let s = e[LANGS.includes(lang) ? lang : "fr"] || e.fr || key;
  if (args.length) s = s.replace(/\{(\d+)\}/g, (_, i) => (args[i] != null ? args[i] : ""));
  return s;
}
// Map a timed-event `type` (from data.js rollTimedEvent) to its SRV translation key.
const TIMED_KEY = { crash: "t_crash", boom: "t_boom", breakdown: "t_breakdown", bonanza: "t_bonanza",
  daily: "t_daily", quest: "t_quest", golden: null /* uses explicit .key */ };
// Re-localize an event-log entry's `.msg` from its stable `.key` (+ `.args`); falls back to the stored msg.
function locEvent(e, lang) {
  if (!e || !e.key || !SRV[e.key]) return e;
  let args = e.args || [];
  // ev_contract_missed stores the item id (goodId) → translate its name to the viewer's language.
  if (e.key === "ev_contract_missed" && e.goodId != null) args = [goodName(e.goodId, lang), args[1]];
  if (/\{\d+\}/.test(SRV[e.key].fr) && !(args && args.length)) return e; // templated but no args → keep stored msg
  return { ...e, msg: srv(e.key, lang, args) };
}
// Re-localize a timed event's `.label` from its `.key` or `.type`; falls back to the stored label.
function locTimed(e, lang) {
  if (!e) return e;
  const key = e.key || TIMED_KEY[e.type];
  if (!key || !SRV[key]) return e;
  // Templated labels (e.g. t_daily) need their args; pre-migration rows lack them — keep the stored label.
  if (/\{\d+\}/.test(SRV[key].fr) && !(e.args && e.args.length)) return e;
  return { ...e, label: srv(key, lang, e.args || []) };
}

// Translations for server-side DATA shown to the player: achievements + heritage upgrades/paths
// (names & descriptions). Keyed by stable id; fr is the source. Localized per player.lang.
const GDTR = {
  // --- Achievements ---
  mine1k:    { name: { fr: "Mineur", en: "Miner", de: "Bergmann", es: "Minero", it: "Minatore" }, desc: { fr: "Miner 1 000 blocs", en: "Mine 1,000 blocks", de: "1.000 Blöcke abbauen", es: "Mina 1000 bloques", it: "Mina 1.000 blocchi" } },
  mine10k:   { name: { fr: "Mineur confirmé", en: "Seasoned Miner", de: "Erfahrener Bergmann", es: "Minero experto", it: "Minatore esperto" }, desc: { fr: "Miner 10 000 blocs", en: "Mine 10,000 blocks", de: "10.000 Blöcke abbauen", es: "Mina 10 000 bloques", it: "Mina 10.000 blocchi" } },
  mine100k:  { name: { fr: "Foreur", en: "Driller", de: "Bohrer", es: "Perforador", it: "Trivellatore" }, desc: { fr: "Miner 100 000 blocs", en: "Mine 100,000 blocks", de: "100.000 Blöcke abbauen", es: "Mina 100 000 bloques", it: "Mina 100.000 blocchi" } },
  mine1m:    { name: { fr: "Maître mineur", en: "Master Miner", de: "Meisterbergmann", es: "Maestro minero", it: "Maestro minatore" }, desc: { fr: "Miner 1 million de blocs", en: "Mine 1 million blocks", de: "1 Million Blöcke abbauen", es: "Mina 1 millón de bloques", it: "Mina 1 milione di blocchi" } },
  earn1k:    { name: { fr: "Premier salaire", en: "First Paycheck", de: "Erster Lohn", es: "Primer sueldo", it: "Primo stipendio" }, desc: { fr: "Gagner 1 000 pièces au total", en: "Earn 1,000 coins total", de: "Insgesamt 1.000 Münzen verdienen", es: "Gana 1000 monedas en total", it: "Guadagna 1.000 monete in totale" } },
  earn100k:  { name: { fr: "Entrepreneur", en: "Entrepreneur", de: "Unternehmer", es: "Empresario", it: "Imprenditore" }, desc: { fr: "Gagner 100 000 pièces au total", en: "Earn 100,000 coins total", de: "Insgesamt 100.000 Münzen verdienen", es: "Gana 100 000 monedas en total", it: "Guadagna 100.000 monete in totale" } },
  earn1m:    { name: { fr: "Magnat", en: "Magnate", de: "Magnat", es: "Magnate", it: "Magnate" }, desc: { fr: "Gagner 1 million au total", en: "Earn 1 million total", de: "Insgesamt 1 Million verdienen", es: "Gana 1 millón en total", it: "Guadagna 1 milione in totale" } },
  earn100m:  { name: { fr: "Empire minier", en: "Mining Empire", de: "Minenimperium", es: "Imperio minero", it: "Impero minerario" }, desc: { fr: "Gagner 100 millions au total", en: "Earn 100 million total", de: "Insgesamt 100 Millionen verdienen", es: "Gana 100 millones en total", it: "Guadagna 100 milioni in totale" } },
  mach1:     { name: { fr: "Automatisation", en: "Automation", de: "Automatisierung", es: "Automatización", it: "Automazione" }, desc: { fr: "Acheter ta 1ère machine", en: "Buy your 1st machine", de: "Kaufe deine 1. Maschine", es: "Compra tu 1.ª máquina", it: "Compra la tua 1ª macchina" } },
  mach10:    { name: { fr: "Flotte de foreuses", en: "Drill Fleet", de: "Bohrerflotte", es: "Flota de perforadoras", it: "Flotta di trivelle" }, desc: { fr: "Posséder 10 machines", en: "Own 10 machines", de: "Besitze 10 Maschinen", es: "Ten 10 máquinas", it: "Possiedi 10 macchine" } },
  refine1:   { name: { fr: "Industriel", en: "Industrialist", de: "Industrieller", es: "Industrial", it: "Industriale" }, desc: { fr: "Construire ta 1ère usine", en: "Build your 1st factory", de: "Baue deine 1. Fabrik", es: "Construye tu 1.ª fábrica", it: "Costruisci la tua 1ª fabbrica" } },
  picknether:{ name: { fr: "Pioche ultime", en: "Ultimate Pickaxe", de: "Ultimative Spitzhacke", es: "Pico definitivo", it: "Piccone definitivo" }, desc: { fr: "Obtenir la pioche en netherite", en: "Get the netherite pickaxe", de: "Erhalte die Netherit-Spitzhacke", es: "Consigue el pico de netherita", it: "Ottieni il piccone di netherite" } },
  city5:     { name: { fr: "Bienfaiteur", en: "Benefactor", de: "Wohltäter", es: "Benefactor", it: "Benefattore" }, desc: { fr: "Faire monter la Ville au niveau 5", en: "Raise the City to level 5", de: "Bringe die Stadt auf Stufe 5", es: "Sube la Ciudad al nivel 5", it: "Porta la Città al livello 5" } },
  city10:    { name: { fr: "Métropole", en: "Metropolis", de: "Metropole", es: "Metrópolis", it: "Metropoli" }, desc: { fr: "Ville niveau 10", en: "City level 10", de: "Stadt Stufe 10", es: "Ciudad nivel 10", it: "Città livello 10" } },
  alltech:   { name: { fr: "Génie", en: "Genius", de: "Genie", es: "Genio", it: "Genio" }, desc: { fr: "Débloquer toutes les technologies", en: "Unlock all technologies", de: "Alle Technologien freischalten", es: "Desbloquea todas las tecnologías", it: "Sblocca tutte le tecnologie" } },
  // --- Heritage upgrades ---
  tools:      { name: { fr: "Outils ancestraux", en: "Ancestral Tools", de: "Uralte Werkzeuge", es: "Herramientas ancestrales", it: "Strumenti ancestrali" }, desc: { fr: "+50% production", en: "+50% production", de: "+50% Produktion", es: "+50% de producción", it: "+50% di produzione" } },
  market:     { name: { fr: "Comptoir familial", en: "Family Trading Post", de: "Familienkontor", es: "Casa comercial familiar", it: "Emporio di famiglia" }, desc: { fr: "+40% prix de vente", en: "+40% selling price", de: "+40% Verkaufspreis", es: "+40% de precio de venta", it: "+40% prezzo di vendita" } },
  logi:       { name: { fr: "Logistique héritée", en: "Inherited Logistics", de: "Geerbte Logistik", es: "Logística heredada", it: "Logistica ereditata" }, desc: { fr: "−25% charges", en: "−25% upkeep", de: "−25% Unterhalt", es: "−25% de gastos", it: "−25% spese" } },
  cadence:    { name: { fr: "Cadence héritée", en: "Inherited Cadence", de: "Geerbte Taktung", es: "Cadencia heredada", it: "Cadenza ereditata" }, desc: { fr: "+60% production", en: "+60% production", de: "+60% Produktion", es: "+60% de producción", it: "+60% di produzione" } },
  labo:       { name: { fr: "Savoir transmis", en: "Passed-Down Knowledge", de: "Überliefertes Wissen", es: "Saber transmitido", it: "Sapere tramandato" }, desc: { fr: "×2 vitesse de recherche", en: "×2 research speed", de: "×2 Forschungstempo", es: "×2 velocidad de investigación", it: "×2 velocità di ricerca" } },
  empire:     { name: { fr: "Empire familial", en: "Family Empire", de: "Familienimperium", es: "Imperio familiar", it: "Impero di famiglia" }, desc: { fr: "×2 production", en: "×2 production", de: "×2 Produktion", es: "×2 producción", it: "×2 produzione" } },
  dynastie:   { name: { fr: "Dynastie marchande", en: "Merchant Dynasty", de: "Händlerdynastie", es: "Dinastía mercante", it: "Dinastia mercantile" }, desc: { fr: "×2 prix de vente", en: "×2 selling price", de: "×2 Verkaufspreis", es: "×2 precio de venta", it: "×2 prezzo di vendita" } },
  singularite:{ name: { fr: "Singularité", en: "Singularity", de: "Singularität", es: "Singularidad", it: "Singolarità" }, desc: { fr: "×3 production", en: "×3 production", de: "×3 Produktion", es: "×3 producción", it: "×3 produzione" } },
  // --- Heritage paths ---
  industrie: { name: { fr: "Industrie", en: "Industry", de: "Industrie", es: "Industria", it: "Industria" }, desc: { fr: "×2 production — mine et usine à plein régime", en: "×2 production — mine and factory at full throttle", de: "×2 Produktion — Mine und Fabrik auf Hochtouren", es: "×2 producción — mina y fábrica a pleno rendimiento", it: "×2 produzione — miniera e fabbrica a pieno regime" } },
  negoce:    { name: { fr: "Négoce", en: "Trade", de: "Handel", es: "Comercio", it: "Commercio" }, desc: { fr: "×2 prix de vente — le marché t'appartient", en: "×2 selling price — the market is yours", de: "×2 Verkaufspreis — der Markt gehört dir", es: "×2 precio de venta — el mercado es tuyo", it: "×2 prezzo di vendita — il mercato è tuo" } },
  tech:      { name: { fr: "Tech", en: "Tech", de: "Tech", es: "Tecnología", it: "Tech" }, desc: { fr: "+30% production & ×3 recherche — la science d'abord", en: "+30% production & ×3 research — science first", de: "+30% Produktion & ×3 Forschung — Wissenschaft zuerst", es: "+30% producción y ×3 investigación — la ciencia primero", it: "+30% produzione e ×3 ricerca — prima la scienza" } },
  agro:      { name: { fr: "Agro", en: "Agro", de: "Agro", es: "Agro", it: "Agro" }, desc: { fr: "+50% production & −40% charges — exploitation sobre", en: "+50% production & −40% upkeep — lean operation", de: "+50% Produktion & −40% Unterhalt — schlanker Betrieb", es: "+50% producción y −40% gastos — explotación sobria", it: "+50% produzione e −40% spese — gestione sobria" } },
};
function gd(id, field, lang, fb) {
  const e = GDTR[id]; if (!e || !e[field]) return fb;
  return e[field][LANGS.includes(lang) ? lang : "fr"] || e[field].fr || fb;
}

// Item/block display-name translations (shared with the client). Loaded from JSON copied next to
// server.js at deploy time; French is the data.js source (fallback when no translation/file).
const _i18nDir = path.dirname(fileURLToPath(import.meta.url));
let ITEM_TR = {};
try {
  const b = JSON.parse(fs.readFileSync(path.join(_i18nDir, "i18n_blocks.json"), "utf8"));
  const d = JSON.parse(fs.readFileSync(path.join(_i18nDir, "i18n_data.json"), "utf8"));
  ITEM_TR = { ...(b.blocks || {}), ...(d.items || {}) }; // id -> { en, de, es, it }
} catch { /* JSON absent → French fallback */ }
function goodName(id, lang) {
  const e = ITEM_TR[id];
  const tr = e && lang && lang !== "fr" ? e[lang] : null;
  return tr || blockById(id)?.name || id;
}

const PORT = Number(process.env.PORT || 8100);
const FRONTEND_DIR = process.env.FRONTEND_DIR || "/opt/minetycoon/dist";
const PUBLIC_BASE = (process.env.PUBLIC_BASE || "https://gestion.epicube.ch").replace(/\/$/, ""); // for the in-game clickable link
const CARGO_KEY = process.env.CARGO_KEY || ""; // shared secret for the Minecraft bridge mod
const CARGO_WORLDS = new Set(["genesis", "nova"]); // valid shipment destinations (Cosmos Epicube worlds)
// Aegis guild mod mini-API (same host). The SITE proxies guild-management actions here, authed by AEGIS_KEY.
const AEGIS_API_BASE = (process.env.AEGIS_API_BASE || "http://127.0.0.1:8200").replace(/\/$/, "");
const AEGIS_KEY = process.env.AEGIS_KEY || "";
const CODE_TTL_MS = 10 * 60 * 1000;
const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
pool.on("error", (e) => console.error("pg pool error:", e.message)); // don't let an idle-client error crash the process

async function initDb() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS players (
      id SERIAL PRIMARY KEY,
      username TEXT UNIQUE NOT NULL,
      pass_hash TEXT NOT NULL, pass_salt TEXT NOT NULL,
      coins BIGINT NOT NULL DEFAULT 0,
      pick_index INT NOT NULL DEFAULT 0,
      current_block TEXT,
      block_served_at BIGINT,
      created_at TIMESTAMPTZ DEFAULT now()
    );
    CREATE TABLE IF NOT EXISTS inventory (
      player_id INT REFERENCES players(id), block_id TEXT, qty BIGINT NOT NULL DEFAULT 0,
      PRIMARY KEY (player_id, block_id)
    );
    CREATE TABLE IF NOT EXISTS sessions (
      token TEXT PRIMARY KEY, player_id INT REFERENCES players(id), created_at TIMESTAMPTZ DEFAULT now()
    );
    ALTER TABLE players ADD COLUMN IF NOT EXISTS machines JSONB NOT NULL DEFAULT '{}'::jsonb;
    ALTER TABLE players ADD COLUMN IF NOT EXISTS efficiency INT NOT NULL DEFAULT 0;
    ALTER TABLE players ADD COLUMN IF NOT EXISTS fortune INT NOT NULL DEFAULT 0;
    ALTER TABLE players ADD COLUMN IF NOT EXISTS last_accrual BIGINT;
    ALTER TABLE players ADD COLUMN IF NOT EXISTS workers INT NOT NULL DEFAULT 0;
    ALTER TABLE players ADD COLUMN IF NOT EXISTS housing JSONB NOT NULL DEFAULT '{}'::jsonb;
    ALTER TABLE players ADD COLUMN IF NOT EXISTS amenities JSONB NOT NULL DEFAULT '{}'::jsonb;
    ALTER TABLE players ADD COLUMN IF NOT EXISTS refineries JSONB NOT NULL DEFAULT '{}'::jsonb;
    ALTER TABLE players ADD COLUMN IF NOT EXISTS last_refine BIGINT;
    ALTER TABLE players ADD COLUMN IF NOT EXISTS vehicles JSONB NOT NULL DEFAULT '{}'::jsonb;
    ALTER TABLE players ADD COLUMN IF NOT EXISTS fuel BIGINT NOT NULL DEFAULT 0;
    CREATE TABLE IF NOT EXISTS shipments (
      id SERIAL PRIMARY KEY, player_id INT REFERENCES players(id),
      vehicle TEXT, good_id TEXT, qty BIGINT, depart_at BIGINT, arrive_at BIGINT,
      status TEXT NOT NULL DEFAULT 'transit'
    );
    CREATE INDEX IF NOT EXISTS idx_shipments_player ON shipments(player_id, status);
    CREATE TABLE IF NOT EXISTS deliveries (
      id SERIAL PRIMARY KEY, player_id INT REFERENCES players(id),
      good_id TEXT, qty BIGINT, ready_at BIGINT, status TEXT NOT NULL DEFAULT 'pending'
    );
    CREATE INDEX IF NOT EXISTS idx_deliveries_player ON deliveries(player_id, status);
    -- Cosmos Epicube P1: a convoy targets a world. NULL = legacy/any (claimable from any linked Depot).
    ALTER TABLE shipments ADD COLUMN IF NOT EXISTS dest TEXT;
    ALTER TABLE deliveries ADD COLUMN IF NOT EXISTS dest TEXT;
    CREATE TABLE IF NOT EXISTS contracts (
      id SERIAL PRIMARY KEY, player_id INT REFERENCES players(id),
      good_id TEXT, qty BIGINT, reward BIGINT, penalty BIGINT,
      status TEXT NOT NULL DEFAULT 'offered', offer_exp BIGINT, deadline BIGINT, created_at BIGINT
    );
    CREATE INDEX IF NOT EXISTS idx_contracts_player ON contracts(player_id, status);
    ALTER TABLE players ADD COLUMN IF NOT EXISTS mc_uuid TEXT;
    ALTER TABLE players ADD COLUMN IF NOT EXISTS mc_name TEXT;
    ALTER TABLE players ADD COLUMN IF NOT EXISTS cargo_code TEXT;
    ALTER TABLE players ADD COLUMN IF NOT EXISTS cargo_code_exp BIGINT;
    CREATE TABLE IF NOT EXISTS cargo_links (
      token TEXT PRIMARY KEY, mc_uuid TEXT NOT NULL, mc_name TEXT, exp BIGINT NOT NULL
    );
    -- Cosmos Epicube "fret montant": idempotency ledger for /api/cargo/deposit (MC depot → web Sac).
    -- One row per deposit operation; the unique idem_key makes mod retries safe (never double-credit).
    CREATE TABLE IF NOT EXISTS cargo_deposits (
      idem_key TEXT PRIMARY KEY, player_id INT REFERENCES players(id),
      payload JSONB, created_at TIMESTAMPTZ DEFAULT now()
    );
    CREATE UNIQUE INDEX IF NOT EXISTS idx_players_mc_uuid ON players(mc_uuid) WHERE mc_uuid IS NOT NULL;
    ALTER TABLE players ADD COLUMN IF NOT EXISTS fields JSONB NOT NULL DEFAULT '{}'::jsonb;
    ALTER TABLE players ADD COLUMN IF NOT EXISTS ranches JSONB NOT NULL DEFAULT '{}'::jsonb;
    ALTER TABLE players ADD COLUMN IF NOT EXISTS mob_farms JSONB NOT NULL DEFAULT '{}'::jsonb;
    ALTER TABLE players ADD COLUMN IF NOT EXISTS farm_frac JSONB NOT NULL DEFAULT '{}'::jsonb;
    ALTER TABLE players ADD COLUMN IF NOT EXISTS last_farm BIGINT;
    ALTER TABLE players ADD COLUMN IF NOT EXISTS current_zone TEXT NOT NULL DEFAULT 'mine';
    ALTER TABLE players ADD COLUMN IF NOT EXISTS market JSONB NOT NULL DEFAULT '{}'::jsonb;
    ALTER TABLE players ADD COLUMN IF NOT EXISTS mine_frac JSONB NOT NULL DEFAULT '{}'::jsonb;
    ALTER TABLE players ADD COLUMN IF NOT EXISTS last_mine BIGINT;
    ALTER TABLE players ADD COLUMN IF NOT EXISTS warehouses JSONB NOT NULL DEFAULT '{}'::jsonb;
    ALTER TABLE players ADD COLUMN IF NOT EXISTS last_bill_day TEXT;
    ALTER TABLE players ADD COLUMN IF NOT EXISTS loan BIGINT NOT NULL DEFAULT 0;
    ALTER TABLE players ADD COLUMN IF NOT EXISTS events_log JSONB NOT NULL DEFAULT '[]'::jsonb;
    ALTER TABLE players ADD COLUMN IF NOT EXISTS history JSONB NOT NULL DEFAULT '[]'::jsonb;
    ALTER TABLE players ADD COLUMN IF NOT EXISTS day_rev BIGINT NOT NULL DEFAULT 0;
    ALTER TABLE players ADD COLUMN IF NOT EXISTS wage_level REAL NOT NULL DEFAULT 1;
    ALTER TABLE players ADD COLUMN IF NOT EXISTS timed_events JSONB NOT NULL DEFAULT '[]'::jsonb;
    ALTER TABLE players ADD COLUMN IF NOT EXISTS assemblers JSONB NOT NULL DEFAULT '{}'::jsonb;
    ALTER TABLE players ADD COLUMN IF NOT EXISTS craft_target TEXT;
    ALTER TABLE players ADD COLUMN IF NOT EXISTS last_manufacture BIGINT;
    ALTER TABLE players ADD COLUMN IF NOT EXISTS labs INT NOT NULL DEFAULT 0;
    ALTER TABLE players ADD COLUMN IF NOT EXISTS research_points DOUBLE PRECISION NOT NULL DEFAULT 0;
    ALTER TABLE players ADD COLUMN IF NOT EXISTS last_research BIGINT;
    ALTER TABLE players ADD COLUMN IF NOT EXISTS unlocks JSONB NOT NULL DEFAULT '[]'::jsonb;
    ALTER TABLE players ADD COLUMN IF NOT EXISTS city_level INT NOT NULL DEFAULT 1;
    ALTER TABLE players ADD COLUMN IF NOT EXISTS city_xp DOUBLE PRECISION NOT NULL DEFAULT 0;
    ALTER TABLE players ADD COLUMN IF NOT EXISTS bankrupt_since TEXT;
    ALTER TABLE players ADD COLUMN IF NOT EXISTS competitors JSONB NOT NULL DEFAULT '[]'::jsonb;
    ALTER TABLE players ADD COLUMN IF NOT EXISTS stat_blocks BIGINT NOT NULL DEFAULT 0;
    ALTER TABLE players ADD COLUMN IF NOT EXISTS stat_earned BIGINT NOT NULL DEFAULT 0;
    ALTER TABLE players ADD COLUMN IF NOT EXISTS stat_sold BIGINT NOT NULL DEFAULT 0;
    ALTER TABLE players ADD COLUMN IF NOT EXISTS login_streak INT NOT NULL DEFAULT 0;
    ALTER TABLE players ADD COLUMN IF NOT EXISTS q_mined BIGINT NOT NULL DEFAULT 0;
    ALTER TABLE players ADD COLUMN IF NOT EXISTS q_sold BIGINT NOT NULL DEFAULT 0;
    ALTER TABLE players ADD COLUMN IF NOT EXISTS quest_claimed BOOLEAN NOT NULL DEFAULT false;
    ALTER TABLE players ADD COLUMN IF NOT EXISTS golden_until BIGINT NOT NULL DEFAULT 0;
    ALTER TABLE players ADD COLUMN IF NOT EXISTS golden_id TEXT;
    ALTER TABLE players ADD COLUMN IF NOT EXISTS golden_next BIGINT NOT NULL DEFAULT 0;
    ALTER TABLE players ADD COLUMN IF NOT EXISTS heritage BIGINT NOT NULL DEFAULT 0;
    ALTER TABLE players ADD COLUMN IF NOT EXISTS heritage_claimed BIGINT NOT NULL DEFAULT 0;
    ALTER TABLE players ADD COLUMN IF NOT EXISTS heritage_upgrades JSONB NOT NULL DEFAULT '[]'::jsonb;
    ALTER TABLE players ADD COLUMN IF NOT EXISTS heritage_path TEXT;
    ALTER TABLE players ADD COLUMN IF NOT EXISTS prestige_count INT NOT NULL DEFAULT 0;
    ALTER TABLE players ADD COLUMN IF NOT EXISTS automations JSONB NOT NULL DEFAULT '{}'::jsonb;
    ALTER TABLE players ADD COLUMN IF NOT EXISTS company_name TEXT;
    ALTER TABLE players ADD COLUMN IF NOT EXISTS emblem TEXT NOT NULL DEFAULT 'pick';
    ALTER TABLE players ADD COLUMN IF NOT EXISTS theme TEXT NOT NULL DEFAULT 'indigo';
    ALTER TABLE players ADD COLUMN IF NOT EXISTS game_mode TEXT NOT NULL DEFAULT 'normal';
    ALTER TABLE players ADD COLUMN IF NOT EXISTS lang TEXT NOT NULL DEFAULT 'fr';
  `);
}

// Random daily setbacks scaled to the operation. No windfalls — money never appears from nowhere.
function rollEvent(dailyCost) {
  const scale = Math.max(dailyCost, 3000);
  const amt = (lo, hi) => Math.floor(scale * (lo + Math.random() * (hi - lo)));
  const negative = [
    () => ({ emoji: "🔧", key: "ev_breakdown", msg: SRV.ev_breakdown.fr, coins: -amt(0.6, 1.7) }),
    () => ({ emoji: "🏛️", key: "ev_inspection", msg: SRV.ev_inspection.fr, coins: -amt(0.5, 2) }),
    () => ({ emoji: "🚑", key: "ev_accident", msg: SRV.ev_accident.fr, coins: -amt(0.8, 2.2) }),
    () => ({ emoji: "🦹", key: "ev_burglary", msg: SRV.ev_burglary.fr, coins: -amt(0.5, 1.8) }),
    () => ({ emoji: "⚡", key: "ev_power", msg: SRV.ev_power.fr, coins: -amt(0.4, 1.2) }),
    () => ({ emoji: "📉", key: "ev_collapse", msg: SRV.ev_collapse.fr, coins: -amt(0.7, 1.9) }),
  ];
  return negative[Math.floor(Math.random() * negative.length)]();
}

// F-H: liquidate the player's most valuable assets at 50% to recover `target` coins (bank seizure).
function seizeAssets(player, target) {
  let recovered = 0, guard = 0;
  const pools = [
    { obj: (player.machines ||= {}), list: MACHINES },
    { obj: (player.refineries ||= {}), list: REFINERIES },
    { obj: (player.assemblers ||= {}), list: ASSEMBLERS },
    { obj: (player.vehicles ||= {}), list: VEHICLES },
    { obj: (player.warehouses ||= {}), list: WAREHOUSES },
  ];
  while (recovered < target && guard++ < 10000) {
    let best = null, bestVal = 0, bestPool = null;
    for (const pool of pools) for (const item of pool.list) {
      const owned = pool.obj[item.id] || 0;
      if (owned > 0) { const lc = costOf(item.baseCost, item.growth, owned - 1); if (lc > bestVal) { bestVal = lc; best = item; bestPool = pool; } }
    }
    if ((player.labs || 0) > 0) { const lc = labCost((player.labs || 0) - 1); if (lc > bestVal) { bestVal = lc; best = "lab"; bestPool = null; } }
    if (!best || bestVal <= 0) break;
    if (best === "lab") player.labs = (player.labs || 0) - 1;
    else bestPool.obj[best.id] = (bestPool.obj[best.id] || 0) - 1;
    recovered += Math.max(1, Math.floor(bestVal * 0.5));
  }
  return recovered;
}

// U10: total cost of buying `n` units priced geometrically from `owned` (base × growth^k).
function bulkCost(base, growth, owned, n) {
  let c = 0; for (let k = 0; k < n; k++) c += Math.ceil(base * Math.pow(growth, owned + k)); return c;
}
function reqN(body) { return Math.max(1, Math.min(1000, Math.floor(Number(body?.n) || 1))); }

function hashPw(pw) {
  const salt = randomBytes(16).toString("hex");
  return { salt, hash: scryptSync(pw, salt, 64).toString("hex") };
}
function verifyPw(pw, salt, hash) {
  const h = scryptSync(pw, salt, 64).toString("hex");
  return h.length === hash.length && timingSafeEqual(Buffer.from(h), Buffer.from(hash));
}

// trustProxy: behind the Nginx Proxy Manager, the real client IP is in X-Forwarded-For.
// Port 8100 is only reachable via the proxy on the LAN (not WAN-exposed), so trusting it is safe.
const app = Fastify({ logger: false, bodyLimit: 16 * 1024, trustProxy: true });
await app.register(cookie);
await app.register(fstatic, {
  root: FRONTEND_DIR, wildcard: false,
  setHeaders: (res, path) => {
    // hashed assets are immutable (cache forever); the HTML must always revalidate so updates show
    if (path.endsWith(".html")) res.setHeader("cache-control", "no-cache, must-revalidate");
    else if (path.includes("/assets/")) res.setHeader("cache-control", "public, max-age=31536000, immutable");
  },
});

// --- P7 hardening: per-player mutex, auth rate-limit, security headers -----

// Serialize every mutating request of a given player so concurrent calls can't
// double-spend (the read→spend→persist sequence is otherwise non-atomic).
const playerLocks = new Map(); // playerId -> tail promise of the lock chain
function acquireLock(key) {
  const prev = playerLocks.get(key) || Promise.resolve();
  let release;
  const held = new Promise((res) => { release = res; });
  const tail = prev.then(() => held);
  playerLocks.set(key, tail);
  tail.finally(() => { if (playerLocks.get(key) === tail) playerLocks.delete(key); });
  return prev.then(() => release);
}

// Simple per-IP sliding-window limiter for auth endpoints (anti brute-force).
const authHits = new Map(); // ip -> timestamps[]
function rateLimitAuth(ip) {
  const now = Date.now();
  const arr = (authHits.get(ip) || []).filter((t) => now - t < 60_000);
  arr.push(now);
  authHits.set(ip, arr);
  if (arr.length > 20) { const e = new Error("rate_limited"); e.statusCode = 429; throw e; }
}
setInterval(() => {
  const now = Date.now();
  for (const [ip, arr] of authHits) {
    const keep = arr.filter((t) => now - t < 60_000);
    if (keep.length) authHits.set(ip, keep); else authHits.delete(ip);
  }
}, 120_000).unref();

const AUTH_PATHS = new Set(["/api/register", "/api/login"]);
const CARGO_PATHS = new Set(["/api/cargo/link", "/api/cargo/claim", "/api/cargo/pending", "/api/cargo/link-token", "/api/cargo/deposit"]);
// Spending endpoints frozen when debt passes 50% of the credit limit (F-H). Borrow/repay/sell stay open
// so the player can climb out of debt.
const PURCHASE_PATHS = new Set(["/api/buy/machine", "/api/buy/upgrade", "/api/hire", "/api/buy/housing",
  "/api/buy/warehouse", "/api/buy/amenity", "/api/buy/refinery", "/api/buy/assembler", "/api/buy/lab",
  "/api/shop/pickaxe", "/api/buy/vehicle", "/api/buy/fuel", "/api/buy/field", "/api/buy/ranch", "/api/buy/mobfarm"]);

app.addHook("onSend", async (req, reply, payload) => {
  reply.header("X-Content-Type-Options", "nosniff");
  reply.header("X-Frame-Options", "SAMEORIGIN");
  reply.header("Referrer-Policy", "same-origin");
  return payload;
});

// CORS for the public site (epicube.ch) calling this API with the shared .epicube.ch session cookie.
const CORS_ORIGINS = new Set(["https://epicube.ch", "https://www.epicube.ch", "https://gestion.epicube.ch"]);
app.addHook("onRequest", async (req, reply) => {
  const origin = req.headers.origin;
  if (!origin || !CORS_ORIGINS.has(origin)) return;
  reply.header("Access-Control-Allow-Origin", origin);
  reply.header("Access-Control-Allow-Credentials", "true");
  reply.header("Vary", "Origin");
  if (req.method === "OPTIONS") {
    reply.header("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    reply.header("Access-Control-Allow-Headers", "content-type");
    reply.header("Access-Control-Max-Age", "86400");
    return reply.code(204).send();
  }
});

app.addHook("preHandler", async (req, reply) => {
  if (req.method !== "POST") return;
  const url = req.url.split("?")[0];
  if (!url.startsWith("/api/")) return;
  if (AUTH_PATHS.has(url)) { rateLimitAuth(req.ip); return; }
  if (url === "/api/logout" || CARGO_PATHS.has(url)) return; // no per-player game lock
  const sid = req.cookies?.sid;
  if (!sid) return; // handler will answer 401
  const row = (await pool.query("SELECT player_id FROM sessions WHERE token=$1", [sid])).rows[0];
  if (!row) return;
  req._release = await acquireLock(row.player_id);
  if (PURCHASE_PATHS.has(url)) {
    const pr = (await pool.query("SELECT coins, machines, workers, refineries, lang FROM players WHERE id=$1", [row.player_id])).rows[0];
    if (pr && Number(pr.coins) < 0) {
      const d = -Number(pr.coins);
      const l = creditLimit(pr.machines || {}, pr.workers || 0, pr.refineries || {});
      if (d >= 0.5 * l) { reply.code(403).send({ error: "frozen", message: srv("err_frozen", playerLang(pr)) }); return reply; }
    }
  }
});
app.addHook("onResponse", async (req) => { if (req._release) { req._release(); req._release = null; } });
// Global error handler: log the cause, return a clean JSON instead of an opaque 500.
app.setErrorHandler((err, req, reply) => {
  if (err.statusCode === 429) return reply.code(429).send({ error: "rate_limited" });
  console.error("API error", req.method, req.url, "-", err.message);
  reply.code(err.statusCode && err.statusCode < 500 ? err.statusCode : 500).send({ error: "server_error" });
});

async function currentPlayer(req) {
  const token = req.cookies.sid;
  if (!token) return null;
  const r = await pool.query(
    "SELECT p.* FROM sessions s JOIN players p ON p.id = s.player_id WHERE s.token = $1", [token]);
  return r.rows[0] || null;
}

// Bill operating costs once per real day (no per-second drain; income still only from selling).
function accrue(player) {
  const now = Date.now();
  // Operating costs are billed ONCE PER REAL DAY (a daily invoice at Paris midnight), not per second.
  const today = realDay(Date.now());
  if (!player.last_bill_day) { player.last_bill_day = today; player._billed = 0; player._newEvents = []; player.last_accrual = now; return 0; }
  const days = dayDiff(player.last_bill_day, today);
  if (days <= 0) { player._billed = 0; player._newEvents = []; return 0; }
  const daily = dailyCostOf(player);
  const bill = Math.floor(daily * days);
  let c = Number(player.coins) - bill;
  // Bank loan accrues interest daily (1.5%/day).
  let loan = Number(player.loan || 0);
  if (loan > 0) loan = Math.floor(loan * Math.pow(1 + LOAN_INTEREST, days));
  player.loan = loan;
  // Random setback (one per day-crossing). ~28% so the loss rate matches the old negative rate
  // (windfalls removed → no more money from nowhere).
  const evs = [];
  if (Math.random() < 0.28) {
    const ev = rollEvent(daily);
    c += ev.coins;
    evs.push({ t: now, emoji: ev.emoji, key: ev.key, msg: ev.msg, coins: ev.coins });
  }
  // Timed crises/booms: prune expired, occasionally schedule a new one (telegraphed when applicable).
  let timed = pruneTimed(player.timed_events, now);
  if (timed.length < 2 && Math.random() < 0.4) timed.push(rollTimedEvent(now));
  player.timed_events = timed;
  // F-I: rival miners shift their targets/market share each day.
  if (Array.isArray(player.competitors) && player.competitors.length) player.competitors = evolveCompetitors(player.competitors);
  // C12: difficulty mode tunes debt rate and whether the bank can seize.
  const mode = gameModeById(player.game_mode);
  // DEBT: the balance can go NEGATIVE (like a national debt). Negative balances compound interest daily.
  if (c < 0) c = Math.floor(c * Math.pow(1 + DEBT_INTEREST * mode.debtMult, days));
  // F-H: progressive bankruptcy — debt can't grow forever. Past the credit limit, after a 1-day grace,
  // the bank seizes assets (liquidated at 50%) to bring the debt back to ~80% of the limit.
  const limit = creditLimit(player.machines || {}, player.workers || 0, player.refineries || {});
  const debt = Math.max(0, -c);
  if (debt > limit && mode.seize) {
    if (!player.bankrupt_since) player.bankrupt_since = today;
    else if (dayDiff(player.bankrupt_since, today) >= 1) {
      const recovered = seizeAssets(player, debt - Math.floor(limit * 0.8));
      if (recovered > 0) { c += recovered; evs.push({ t: now, emoji: "🏦", key: "ev_seizure", msg: SRV.ev_seizure.fr, coins: recovered }); }
      player.bankrupt_since = today;
    }
  } else player.bankrupt_since = null;
  player.coins = c;
  // Close the day(s) just ended: snapshot treasury, the bill, sales revenue and net event swing.
  const evSwing = evs.reduce((s, e) => s + e.coins, 0);
  const dayRev = Number(player.day_rev || 0);
  const hist = Array.isArray(player.history) ? player.history : [];
  hist.unshift({ d: player.last_bill_day, coins: c, bill, rev: dayRev, ev: evSwing });
  player.history = hist.slice(0, 30);
  player.day_rev = 0;
  // A3: daily login streak + loyalty reward = a production boost (never money). Reset daily quests.
  player.login_streak = (days === 1 ? Number(player.login_streak || 0) + 1 : 1);
  const dboost = Math.min(0.10 + 0.05 * player.login_streak, 0.6);
  player.timed_events = [...(player.timed_events || []), { type: "daily", emoji: "🎁",
    key: "t_daily", args: [player.login_streak], label: srv("t_daily", "fr", [player.login_streak]), start: now, until: now + 4 * 3600000, priceMult: 1, prodMult: 1 + dboost }];
  player._dailyReward = { streak: player.login_streak, boost: dboost };
  player.q_mined = 0; player.q_sold = 0; player.quest_claimed = false;
  player.last_bill_day = today;
  player._billed = bill;
  player._newEvents = evs;
  player.events_log = [...evs, ...(Array.isArray(player.events_log) ? player.events_log : [])].slice(0, 12);
  player.last_accrual = now;
  return -bill;
}
const DEBT_INTEREST = 0.04; // 4% per real day on a negative balance (debt grows if unpaid)
const BILL_TZ = "Europe/Paris";
const realDay = (ts) => new Date(ts).toLocaleDateString("en-CA", { timeZone: BILL_TZ }); // YYYY-MM-DD
const dayDiff = (a, b) => Math.round((Date.parse(b + "T00:00:00Z") - Date.parse(a + "T00:00:00Z")) / 86400000);
function msUntilMidnight() {
  const [h, m, s] = new Date().toLocaleTimeString("en-GB", { timeZone: BILL_TZ, hour12: false }).split(":").map(Number);
  return (86400 - (h * 3600 + m * 60 + s)) * 1000;
}

// Daily operating cost with the R&D engineering discount applied to machine upkeep.
function dailyCostOf(player) {
  const tb = techBonuses(player.unlocks);
  const fin = finances(player.machines || {}, player.workers || 0, player.amenities || {}, player.refineries || {}, Number(player.wage_level ?? 1));
  return Math.round(fin.upkeep * tb.upkeepMult * heritageMult(player).upkeep * gameModeById(player.game_mode).upkeep) + fin.wages + fin.fuel;
}
// Labs accrue research points over wall-clock time (Science techs speed this up).
function accrueResearch(player) {
  const now = Date.now();
  const last = Number(player.last_research || now);
  const elapsed = Math.min(Math.max(0, now - last), OFFLINE_CAP_MS);
  player.last_research = now;
  const tb = techBonuses(player.unlocks);
  player.research_points = Number(player.research_points || 0) + (labRate(player.labs || 0) * tb.researchMult * heritageMult(player).research * elapsed) / 1000;
}

// Machines + workers auto-mine BLOCKS (of the current zone, weighted) into the inventory over time.
// Sub-unit production carried in mine_frac; this is the only thing the operation produces (sell it!).
// A2: which achievements are unlocked + their cumulative production multiplier (Cookie-Clicker style).
function achieveState(player) {
  const sum = (o) => Object.values(o || {}).reduce((a, b) => a + (b || 0), 0);
  const ctx = {
    blocks: Number(player.stat_blocks || 0), earned: Number(player.stat_earned || 0), sold: Number(player.stat_sold || 0),
    nMach: sum(player.machines), nRef: sum(player.refineries), pickIndex: player.pick_index || 0,
    cityLevel: player.city_level || 1, techs: Array.isArray(player.unlocks) ? player.unlocks.length : 0, techTotal: TECHS.length,
  };
  let bonus = 0;
  const list = ACHIEVEMENTS.map((a) => { const done = !!a.check(ctx); if (done) bonus += a.bonus; return { id: a.id, name: gd(a.id, "name", player.lang, a.name), desc: gd(a.id, "desc", player.lang, a.desc), bonus: a.bonus, done }; });
  return { list, mult: 1 + bonus };
}

// A3: the 3 rotating daily quests (reset at midnight by accrue). Reward = a production boost, never money.
function questState(player) {
  const quests = [
    { id: "mine", label: srv("q_mine", playerLang(player)), icon: "pick", cur: Number(player.q_mined || 0), tgt: 300 },
    { id: "earn", label: srv("q_earn", playerLang(player)), icon: "coins", cur: Number(player.day_rev || 0), tgt: 5000 },
    { id: "sell", label: srv("q_sell", playerLang(player)), icon: "package", cur: Number(player.q_sold || 0), tgt: 150 },
  ];
  quests.forEach((q) => { q.cur = Math.min(q.cur, q.tgt); q.done = q.cur >= q.tgt; });
  return { quests, allDone: quests.every((q) => q.done) };
}

// A6: rare "filon d'or" (Golden Cookie-style). Server-authoritative spawn so it can't be forged.
// It appears at random intervals; the player must click it within its lifespan to collect a
// production FRENZY (never money — respects "zéro argent passif"). Anchored to fetch time so the
// player always gets the full window even with a 10s poll.
const GOLDEN_LIFESPAN = 22000;          // 22s on screen
const GOLDEN_MIN = 180000, GOLDEN_MAX = 480000; // next vein 3–8 min later
const goldenDelay = () => GOLDEN_MIN + Math.floor(Math.random() * (GOLDEN_MAX - GOLDEN_MIN));
function maybeGolden(player, now) {
  const until = Number(player.golden_until || 0); // pg returns BIGINT as a string — coerce
  const next = Number(player.golden_next || 0);
  if (!next) { player.golden_next = now + goldenDelay(); return; } // first time: schedule, never spawn instantly
  // expire an uncollected vein → schedule the next one
  if (until && now >= until) {
    player.golden_until = 0; player.golden_id = null; player.golden_next = now + goldenDelay();
    return;
  }
  // spawn when due (anchor lifespan to NOW = the moment it's revealed)
  if (!until && now >= next) {
    player.golden_id = randomBytes(8).toString("hex");
    player.golden_until = now + GOLDEN_LIFESPAN;
  }
}

// A6/C10: grant a golden-vein frenzy (production boost, never money) and clear the vein. Shared by the
// manual collect endpoint and the C10 "auto-collect" automation.
function grantGoldenFrenzy(player, now) {
  const fusion = Math.random() < 0.22;
  const mult = fusion ? 7 : 3, secs = fusion ? 30 : 60;
  player.timed_events = [...(player.timed_events || []), { type: "golden", emoji: "💎",
    key: fusion ? "t_golden_fusion" : "t_golden_rich",
    label: fusion ? SRV.t_golden_fusion.fr : SRV.t_golden_rich.fr,
    start: now, until: now + secs * 1000, priceMult: 1, prodMult: mult }];
  player.golden_until = 0; player.golden_id = null; player.golden_next = now + goldenDelay();
  return { mult, secs, fusion };
}

// C10: optional automation modules (bought + toggled). Runs server-side each tick before persist.
async function runAutomation(player, now) {
  const auto = player.automations || {};
  // auto-contract FIRST: honour every active contract we can satisfy from stock (priority over auto-sell,
  // so the seller doesn't liquidate goods a contract needs).
  if (auto.autocontract === true) {
    const cs = (await pool.query("SELECT id, good_id, qty, reward FROM contracts WHERE player_id=$1 AND status='active'", [player.id])).rows;
    for (const c of cs) {
      const have = Number((await pool.query("SELECT qty FROM inventory WHERE player_id=$1 AND block_id=$2", [player.id, c.good_id])).rows[0]?.qty || 0);
      if (have >= Number(c.qty)) {
        await pool.query("UPDATE inventory SET qty=qty-$3 WHERE player_id=$1 AND block_id=$2", [player.id, c.good_id, Number(c.qty)]);
        player.coins = Number(player.coins) + Number(c.reward);
        player.day_rev = Number(player.day_rev || 0) + Number(c.reward);
        player.stat_earned = Number(player.stat_earned || 0) + Number(c.reward); player.stat_sold = Number(player.stat_sold || 0) + Number(c.qty); player.q_sold = Number(player.q_sold || 0) + Number(c.qty);
        await pool.query("UPDATE contracts SET status='done' WHERE id=$1", [c.id]);
      }
    }
  }
  // auto-sell: liquidate surplus at market so mined blocks aren't lost to a full warehouse.
  if (auto.autosell === true) {
    const cap = storageCapacity(player.warehouses || {});
    const rows = (await pool.query("SELECT block_id, qty FROM inventory WHERE player_id=$1 AND qty>0 ORDER BY qty DESC", [player.id])).rows;
    let used = rows.reduce((s, r) => s + Number(r.qty), 0);
    if (used >= 0.9 * cap) {
      for (const r of rows) {
        if (used < 0.8 * cap) break;
        const b = blockById(r.block_id); if (!b) continue;
        const qty = Number(r.qty);
        const rev = applyMarketSale(player, b.id, b.value, qty, now);
        player.coins = Number(player.coins) + rev;
        player.stat_earned = Number(player.stat_earned || 0) + rev; player.stat_sold = Number(player.stat_sold || 0) + qty; player.q_sold = Number(player.q_sold || 0) + qty;
        await pool.query("UPDATE inventory SET qty=0 WHERE player_id=$1 AND block_id=$2", [player.id, b.id]);
        used -= qty;
      }
    }
  }
}

// Paquet B — prestige/Héritage state. mods fold into the global multiplier stacks (prod/price/upkeep/research).
function heritageMult(player) {
  return heritageMods(player.heritage_upgrades || [], player.heritage_path || null);
}
function heritageState(player) {
  const owned = new Set(Array.isArray(player.heritage_upgrades) ? player.heritage_upgrades : []);
  const claimed = Number(player.heritage_claimed || 0);
  const spend = Number(player.heritage || 0);
  const potential = heritagePotential(player.stat_earned);
  const gain = Math.max(0, potential - claimed); // Héritage a prestige right now would grant
  const nodes = HERITAGE_UPGRADES.map((u) => ({
    id: u.id, name: gd(u.id, "name", player.lang, u.name), desc: gd(u.id, "desc", player.lang, u.desc), icon: u.icon, cost: u.cost, req: u.req,
    owned: owned.has(u.id),
    locked: claimed < u.req,                       // B9 gating: needs lifetime-claimed ≥ req
    affordable: !owned.has(u.id) && claimed >= u.req && spend >= u.cost,
  }));
  const paths = HERITAGE_PATHS.map((p) => ({ ...p, name: gd(p.id, "name", player.lang, p.name), desc: gd(p.id, "desc", player.lang, p.desc) }));
  return { heritage: spend, claimed, potential, gain, prestigeCount: Number(player.prestige_count || 0),
    path: player.heritage_path || null, paths, nodes, mods: heritageMult(player) };
}

async function autoMine(player) {
  const now = Date.now();
  const last = Number(player.last_mine || now);
  const elapsed = Math.min(Math.max(0, now - last), OFFLINE_CAP_MS);
  player.last_mine = now;
  const rate = productionRate(player.machines || {}, player.workers || 0, player.amenities || {}, Number(player.wage_level ?? 1))
    * timedProdMult(player.timed_events, now) * techBonuses(player.unlocks).prodMult * achieveState(player).mult * heritageMult(player).prod; // timed + R&D + achievements + Héritage scale production
  if (rate <= 0 || elapsed <= 0) { player._offlineBlocks = 0; return; }
  // Finite storage: mined blocks beyond capacity are lost.
  const cap = storageCapacity(player.warehouses || {});
  const used = Number((await pool.query("SELECT COALESCE(SUM(qty),0) AS s FROM inventory WHERE player_id=$1", [player.id])).rows[0].s);
  const room = Math.max(0, cap - used);
  let total = Math.min((rate * elapsed) / 1000, room);
  if (total <= 0) { player._offlineBlocks = 0; player._storageFull = used >= cap; return; }
  let zb = BLOCKS.filter((b) => b.zone === validZone(player.current_zone));
  if (!zb.length) zb = BLOCKS;
  const totalW = zb.reduce((s, b) => s + (b.weight || 1), 0);
  const frac = { ...(player.mine_frac || {}) };
  const add = {};
  for (const b of zb) {
    frac[b.id] = (frac[b.id] || 0) + (total * (b.weight || 1)) / totalW;
    const whole = Math.floor(frac[b.id]);
    if (whole > 0) { add[b.id] = whole; frac[b.id] -= whole; }
  }
  player.mine_frac = frac;
  let produced = 0;
  for (const id in add) {
    produced += add[id];
    await pool.query(`INSERT INTO inventory(player_id, block_id, qty) VALUES($1,$2,$3)
      ON CONFLICT (player_id, block_id) DO UPDATE SET qty = inventory.qty + $3`, [player.id, id, add[id]]);
  }
  player._offlineBlocks = produced;
  player.stat_blocks = Number(player.stat_blocks || 0) + produced; // lifetime stat
  player.q_mined = Number(player.q_mined || 0) + produced; // daily quest counter
}

// Lazy refining: refineries convert raw blocks into higher-value goods over wall-clock time (chains possible).
async function refine(player) {
  const now = Date.now();
  const last = Number(player.last_refine || now);
  const elapsed = Math.min(Math.max(0, now - last), OFFLINE_CAP_MS);
  player.last_refine = now;
  let budget = Math.floor((refineRate(player.refineries || {}) * elapsed) / 1000);
  if (budget <= 0) return;
  const rows = (await pool.query("SELECT block_id, qty FROM inventory WHERE player_id=$1 AND qty>0", [player.id])).rows;
  const inv = {};
  for (const r of rows) inv[r.block_id] = Number(r.qty);
  const changed = new Set();
  let guard = 0;
  while (budget > 0 && guard++ < 2000) {
    let best = null, bestVal = -1;
    for (const id in inv) {
      const recipeOut = RECIPE[id];
      if (inv[id] > 0 && recipeOut) {
        const out = blockById(recipeOut);
        if (out && out.value > bestVal) { bestVal = out.value; best = id; }
      }
    }
    if (best === null) break;
    const out = RECIPE[best];
    const n = Math.min(budget, inv[best]);
    inv[best] -= n;
    inv[out] = (inv[out] || 0) + n;
    budget -= n;
    changed.add(best); changed.add(out);
  }
  for (const id of changed) {
    await pool.query(`INSERT INTO inventory(player_id, block_id, qty) VALUES($1,$2,$3)
      ON CONFLICT (player_id, block_id) DO UPDATE SET qty = $3`, [player.id, id, Math.max(0, inv[id] || 0)]);
  }
}

// Lazy manufacturing: assemblers build the chosen product from refined inputs over wall-clock time.
// Multi-input recipes with yields; intermediates (e.g. stick) are auto-crafted; the limiting input is
// reported as the bottleneck. The player picks ONE target product (craft_target) — a real factory decision.
async function manufacture(player) {
  const now = Date.now();
  const last = Number(player.last_manufacture || now);
  const elapsed = Math.min(Math.max(0, now - last), OFFLINE_CAP_MS);
  player.last_manufacture = now;
  player._bottleneck = null;
  const target = player.craft_target;
  if (!target || !MANUFACTURE[target]) return;
  let budget = Math.floor((assembleRate(player.assemblers || {}) * elapsed) / 1000);
  if (budget <= 0) return;
  const rows = (await pool.query("SELECT block_id, qty FROM inventory WHERE player_id=$1 AND qty>0", [player.id])).rows;
  const inv = {};
  for (const r of rows) inv[r.block_id] = Number(r.qty);
  const changed = new Set();
  let bottleneck = null;

  // Ensure inv holds `qty` of `id`, crafting intermediates if possible. False = blocked (missing raw input).
  function ensure(id, qty, depth) {
    while ((inv[id] || 0) < qty) {
      const r = MANUFACTURE[id];
      if (!r || depth > 4) { bottleneck = id; return false; } // a raw/refined input is missing
      if (budget < 1) return false;
      for (const sub in r.needs) if (!ensure(sub, r.needs[sub], depth + 1)) return false;
      for (const sub in r.needs) { inv[sub] -= r.needs[sub]; changed.add(sub); }
      inv[id] = (inv[id] || 0) + r.yield; changed.add(id); budget--;
    }
    return true;
  }

  let guard = 0;
  while (budget >= 1 && guard++ < 100000) {
    const r = MANUFACTURE[target];
    let ok = true;
    for (const sub in r.needs) if (!ensure(sub, r.needs[sub], 1)) { ok = false; break; }
    if (!ok) break;
    for (const sub in r.needs) { inv[sub] -= r.needs[sub]; changed.add(sub); }
    inv[target] = (inv[target] || 0) + r.yield; changed.add(target); budget--;
  }
  player._bottleneck = bottleneck;
  for (const id of changed) {
    await pool.query(`INSERT INTO inventory(player_id, block_id, qty) VALUES($1,$2,$3)
      ON CONFLICT (player_id, block_id) DO UPDATE SET qty = $3`, [player.id, id, Math.max(0, inv[id] || 0)]);
  }
}

// Lazy farming: crop fields, ranches (fed by crops) and mob farms mint goods into the inventory
// over wall-clock time. Sub-unit production is carried in farm_frac so slow producers never lose it.
async function farm(player) {
  const now = Date.now();
  const last = Number(player.last_farm || now);
  const elapsed = Math.min(Math.max(0, now - last), OFFLINE_CAP_MS);
  player.last_farm = now;
  if (elapsed <= 0) return;
  const sec = elapsed / 1000;
  const fields = player.fields || {}, ranches = player.ranches || {}, mobFarms = player.mob_farms || {};
  const cropRate = cropRateTotal(fields);
  const appetite = appetiteTotal(ranches);
  const fmult = feedMult(feedCoverage(fields, ranches));
  const netCropFrac = cropRate > 0 ? Math.max(0, 1 - appetite / cropRate) : 0; // crops eaten by animals don't accumulate

  const prod = {}; // good -> float produced this period
  for (const f of CROP_FARMS) { const n = fields[f.id] || 0; if (n) prod[f.good] = (prod[f.good] || 0) + n * f.rate * netCropFrac * sec; }
  for (const r of RANCHES) { const n = ranches[r.id] || 0; if (n) for (const d of r.drops) prod[d.good] = (prod[d.good] || 0) + n * d.rate * fmult * sec; }
  for (const m of MOB_FARMS) { const n = mobFarms[m.id] || 0; if (n) for (const d of m.drops) prod[d.good] = (prod[d.good] || 0) + n * d.rate * sec; }
  if (Object.keys(prod).length === 0) return;

  const frac = { ...(player.farm_frac || {}) };
  const add = {};
  for (const good in prod) {
    frac[good] = (frac[good] || 0) + prod[good];
    const whole = Math.floor(frac[good]);
    if (whole > 0) { add[good] = whole; frac[good] -= whole; }
  }
  player.farm_frac = frac;
  for (const good in add) {
    await pool.query(`INSERT INTO inventory(player_id, block_id, qty) VALUES($1,$2,$3)
      ON CONFLICT (player_id, block_id) DO UPDATE SET qty = inventory.qty + $3`, [player.id, good, add[good]]);
  }
}

// Shipments that have reached their (real-world) arrival time become pending Minecraft deliveries.
async function processShipments(player) {
  const now = Date.now();
  const arrived = (await pool.query(
    "SELECT id, good_id, qty, dest FROM shipments WHERE player_id=$1 AND status='transit' AND arrive_at<=$2",
    [player.id, now])).rows;
  for (const s of arrived) {
    await pool.query("UPDATE shipments SET status='done' WHERE id=$1", [s.id]);
    await pool.query("INSERT INTO deliveries(player_id, good_id, qty, ready_at, dest) VALUES($1,$2,$3,$4,$5)",
      [player.id, s.good_id, s.qty, now, s.dest]);
  }
}

// Keep ~3 contract offers on the board (prune expired) and fail active contracts past their deadline.
async function manageContracts(player) {
  const now = Date.now();
  await pool.query("DELETE FROM contracts WHERE player_id=$1 AND status='offered' AND offer_exp<$2", [player.id, now]);
  const overdue = (await pool.query(
    "SELECT id, good_id, qty, penalty FROM contracts WHERE player_id=$1 AND status='active' AND deadline<$2", [player.id, now])).rows;
  for (const c of overdue) {
    await pool.query("UPDATE contracts SET status='failed' WHERE id=$1", [c.id]);
    player.coins = Number(player.coins) - Number(c.penalty);
    const gn = goodName(c.good_id, "fr");
    const ev = { t: now, emoji: "📋", key: "ev_contract_missed", goodId: c.good_id, args: [gn, c.qty], msg: srv("ev_contract_missed", "fr", [gn, c.qty]), coins: -Number(c.penalty) };
    player.events_log = [ev, ...(Array.isArray(player.events_log) ? player.events_log : [])].slice(0, 12);
    player._newEvents = [...(player._newEvents || []), ev];
  }
  const offered = Number((await pool.query("SELECT count(*) c FROM contracts WHERE player_id=$1 AND status='offered'", [player.id])).rows[0].c);
  for (let i = offered; i < 3; i++) {
    const good = CONTRACT_GOODS[Math.floor(Math.random() * CONTRACT_GOODS.length)];
    const b = blockById(good); if (!b) continue;
    const t = genContractTerms(b.value, now);
    const rm = cityRewardMult(player.city_level); // a bigger City commissions more lucrative contracts
    await pool.query(
      "INSERT INTO contracts(player_id, good_id, qty, reward, penalty, status, offer_exp, created_at) VALUES($1,$2,$3,$4,$5,'offered',$6,$7)",
      [player.id, good, t.qty, Math.floor(t.reward * rm), Math.floor(t.penalty * rm), now + CONTRACT_OFFER_TTL_MS, now]);
  }
}

async function persist(player) {
  await pool.query(
    `UPDATE players SET coins=$1, pick_index=$2, machines=$3, efficiency=$4, fortune=$5,
       last_accrual=$6, current_block=$7, block_served_at=$8, workers=$9, housing=$10, amenities=$11,
       refineries=$12, last_refine=$13, vehicles=$14, fuel=$15,
       fields=$17, ranches=$18, mob_farms=$19, farm_frac=$20, last_farm=$21, current_zone=$22,
       market=$23, mine_frac=$24, last_mine=$25, warehouses=$26, last_bill_day=$27,
       loan=$28, events_log=$29, history=$30, day_rev=$31, wage_level=$32, timed_events=$33,
       assemblers=$34, craft_target=$35, last_manufacture=$36,
       labs=$37, research_points=$38, last_research=$39, unlocks=$40,
       city_level=$41, city_xp=$42, bankrupt_since=$43, competitors=$44,
       stat_blocks=$45, stat_earned=$46, stat_sold=$47,
       login_streak=$48, q_mined=$49, q_sold=$50, quest_claimed=$51,
       golden_until=$52, golden_id=$53, golden_next=$54,
       heritage=$55, heritage_claimed=$56, heritage_upgrades=$57, heritage_path=$58, prestige_count=$59,
       automations=$60, company_name=$61, emblem=$62, theme=$63, game_mode=$64, lang=$65 WHERE id=$16`,
    [Number(player.coins), player.pick_index, JSON.stringify(player.machines || {}),
     player.efficiency || 0, player.fortune || 0, player.last_accrual,
     player.current_block, player.block_served_at,
     player.workers || 0, JSON.stringify(player.housing || {}), JSON.stringify(player.amenities || {}),
     JSON.stringify(player.refineries || {}), player.last_refine,
     JSON.stringify(player.vehicles || {}), Number(player.fuel || 0), player.id,
     JSON.stringify(player.fields || {}), JSON.stringify(player.ranches || {}),
     JSON.stringify(player.mob_farms || {}), JSON.stringify(player.farm_frac || {}), player.last_farm,
     validZone(player.current_zone), JSON.stringify(player.market || {}),
     JSON.stringify(player.mine_frac || {}), player.last_mine, JSON.stringify(player.warehouses || {}),
     player.last_bill_day || null, Number(player.loan || 0), JSON.stringify(player.events_log || []),
     JSON.stringify(player.history || []), Number(player.day_rev || 0), clampWage(player.wage_level ?? 1),
     JSON.stringify(player.timed_events || []), JSON.stringify(player.assemblers || {}),
     player.craft_target || null, player.last_manufacture,
     player.labs || 0, Number(player.research_points || 0), player.last_research,
     JSON.stringify(Array.isArray(player.unlocks) ? player.unlocks : []),
     player.city_level || 1, Number(player.city_xp || 0), player.bankrupt_since || null,
     JSON.stringify(Array.isArray(player.competitors) ? player.competitors : []),
     Number(player.stat_blocks || 0), Number(player.stat_earned || 0), Number(player.stat_sold || 0),
     Number(player.login_streak || 0), Number(player.q_mined || 0), Number(player.q_sold || 0), !!player.quest_claimed,
     Number(player.golden_until || 0), player.golden_id || null, Number(player.golden_next || 0),
     Number(player.heritage || 0), Number(player.heritage_claimed || 0),
     JSON.stringify(Array.isArray(player.heritage_upgrades) ? player.heritage_upgrades : []),
     player.heritage_path || null, Number(player.prestige_count || 0),
     JSON.stringify(player.automations || {}), player.company_name || null,
     player.emblem || "pick", player.theme || "indigo", player.game_mode || "normal",
     LANGS.includes(player.lang) ? player.lang : "fr"]);
}

// B7: wipe the run back to a fresh start, KEEPING identity, lifetime stats, achievements (derived),
// the Minecraft link, daily streak and the whole Héritage meta-layer. Deletes per-run table rows.
async function resetRun(player) {
  const now = Date.now();
  Object.assign(player, {
    coins: 0, pick_index: 0, current_block: null, block_served_at: now,
    machines: {}, efficiency: 0, fortune: 0, workers: 0, housing: {}, amenities: {},
    refineries: {}, last_refine: now, assemblers: {}, craft_target: null, last_manufacture: now,
    vehicles: {}, fuel: 0, fields: {}, ranches: {}, mob_farms: {}, farm_frac: {}, last_farm: now,
    current_zone: DEFAULT_ZONE, market: {}, mine_frac: {}, last_mine: now, warehouses: {},
    loan: 0, events_log: [], history: [], day_rev: 0, wage_level: 1, timed_events: [],
    labs: 0, research_points: 0, last_research: now, unlocks: [],
    city_level: 1, city_xp: 0, bankrupt_since: null, competitors: genCompetitors(),
    golden_until: 0, golden_id: null, golden_next: 0, last_accrual: now,
  });
  await pool.query("DELETE FROM inventory WHERE player_id=$1", [player.id]);
  await pool.query("DELETE FROM contracts WHERE player_id=$1", [player.id]);
  await pool.query("DELETE FROM shipments WHERE player_id=$1", [player.id]);
  await pool.query("DELETE FROM deliveries WHERE player_id=$1", [player.id]);
  await persist(player);
}

async function buildState(player) {
  const lang = playerLang(player);
  accrue(player);
  accrueResearch(player);
  await autoMine(player);
  await refine(player);
  await manufacture(player);
  await farm(player);
  await processShipments(player);
  await manageContracts(player);
  if (!Array.isArray(player.competitors) || player.competitors.length === 0) player.competitors = genCompetitors();
  player.timed_events = pruneTimed(player.timed_events, Date.now());
  if (!player.current_block || !blockById(player.current_block)) {
    player.current_block = pickRandomBlock(validZone(player.current_zone));
    player.block_served_at = Date.now();
  }
  // Reward grants & event spawns MUST run before persist so their mutations (timed_events,
  // quest_claimed, golden vein token) are saved — otherwise they regenerate every fetch.
  const nowM = Date.now();
  const ach = achieveState(player);
  const qs = questState(player);
  // A3: grant the "all daily quests done" reward once per day — a production boost (never money).
  if (qs.allDone && !player.quest_claimed) {
    player.timed_events = [...(player.timed_events || []), { type: "quest", emoji: "🎉",
      key: "t_quest", label: SRV.t_quest.fr, start: nowM, until: nowM + 4 * 3600000, priceMult: 1, prodMult: 1.4 }];
    player.quest_claimed = true; player._questReward = true;
  }
  maybeGolden(player, nowM);
  // C10 auto-collect: drone grabs the vein without a click.
  if ((player.automations || {}).autogold === true && Number(player.golden_until || 0) > nowM) grantGoldenFrenzy(player, nowM);
  await runAutomation(player, nowM);
  await persist(player);
  const inv = await pool.query("SELECT block_id, qty FROM inventory WHERE player_id=$1 AND qty>0", [player.id]);
  const inventory = {};
  for (const row of inv.rows) inventory[row.block_id] = Number(row.qty);
  const ship = await pool.query("SELECT id, vehicle, good_id, qty, arrive_at, dest FROM shipments WHERE player_id=$1 AND status='transit' ORDER BY arrive_at", [player.id]);
  const busy = {};
  for (const s of ship.rows) busy[s.vehicle] = (busy[s.vehicle] || 0) + 1;
  const deliv = await pool.query("SELECT good_id, SUM(qty)::bigint AS qty FROM deliveries WHERE player_id=$1 AND status='pending' GROUP BY good_id", [player.id]);
  const contr = await pool.query("SELECT id, good_id, qty, reward, penalty, status, offer_exp, deadline FROM contracts WHERE player_id=$1 AND status IN ('offered','active') ORDER BY status DESC, id", [player.id]);
  // Current market price factor (0..1) per good held — so the Sac shows real sell value.
  const tb = techBonuses(player.unlocks);
  const hm = heritageMult(player);
  const priceMult = timedPriceMult(player.timed_events, nowM) * tb.priceMult * citySellMult(player.city_level) * hm.price; // crash/boom + R&D + City + Héritage
  const prodMult = timedProdMult(player.timed_events, nowM) * tb.prodMult * ach.mult * hm.prod;
  const prices = {};
  for (const id in inventory) {
    const m = (player.market || {})[id];
    prices[id] = priceFactor(m ? decaySat(Number(m.sat) || 0, Number(m.t) || nowM, nowM) : 0) * priceMult * compPriceMult(id, player.competitors);
  }
  const wageLevel = clampWage(player.wage_level ?? 1);
  const fin = finances(player.machines || {}, player.workers || 0, player.amenities || {}, player.refineries || {}, wageLevel);
  let stockUsed = 0, stockValue = 0;
  for (const id in inventory) {
    stockUsed += inventory[id];
    const b = blockById(id);
    if (b) stockValue += Math.floor(inventory[id] * b.value * (prices[id] ?? 1));
  }
  const storageCap = storageCapacity(player.warehouses || {});
  return {
    username: player.username,
    stats: {
      blocks: Number(player.stat_blocks || 0),
      earned: Number(player.stat_earned || 0),
      sold: Number(player.stat_sold || 0),
      days: player.created_at ? Math.max(1, Math.ceil((Date.now() - new Date(player.created_at).getTime()) / 86400000)) : 1,
    },
    achievements: ach.list,
    achieveMult: ach.mult,
    heritage: heritageState(player),
    prestigeResult: player._prestige || null,
    automations: AUTOMATIONS.map((a) => ({ id: a.id, name: a.name, desc: a.desc, icon: a.icon, cost: a.cost,
      owned: a.id in (player.automations || {}), on: (player.automations || {})[a.id] === true })),
    profile: { companyName: player.company_name || player.username, emblem: player.emblem || "pick",
      theme: player.theme || "indigo", mode: player.game_mode || "normal", lang,
      modes: GAME_MODES, emblems: EMBLEMS, themes: THEMES },
    quests: qs.quests,
    questAllDone: qs.allDone,
    questClaimed: !!player.quest_claimed,
    loginStreak: Number(player.login_streak || 0),
    dailyReward: player._dailyReward || null,
    goldenVein: Number(player.golden_until || 0) > nowM ? { id: player.golden_id, until: Number(player.golden_until) } : null,
    goldenReward: player._goldenReward || null,
    coins: Number(player.coins),
    pickIndex: player.pick_index,
    inventory,
    prices,
    finances: fin,
    block: player.current_block,
    machines: player.machines || {},
    efficiency: player.efficiency || 0,
    fortune: player.fortune || 0,
    workers: player.workers || 0,
    housing: player.housing || {},
    amenities: player.amenities || {},
    capacity: housingCapacity(player.housing || {}),
    qol: morale(player.workers || 0, player.amenities || {}, wageLevel), // unified morale (comfort + pay)
    comfortQol: qol(player.workers || 0, player.amenities || {}),
    wageLevel, wageMin: WAGE_MIN, wageMax: WAGE_MAX,
    refineries: player.refineries || {},
    refineRate: refineRate(player.refineries || {}),
    assemblers: player.assemblers || {},
    assembleRate: assembleRate(player.assemblers || {}),
    craftTarget: player.craft_target || null,
    bottleneck: player._bottleneck || null,
    vehicles: player.vehicles || {},
    fuel: Number(player.fuel || 0),
    busy,
    shipments: ship.rows.map((s) => ({ id: s.id, vehicle: s.vehicle, good: s.good_id, qty: Number(s.qty), arriveAt: Number(s.arrive_at), dest: s.dest })),
    deliveries: deliv.rows.map((d) => ({ good: d.good_id, qty: Number(d.qty) })),
    cargo: { linked: !!player.mc_uuid, name: player.mc_name || null },
    zone: validZone(player.current_zone),
    zones: ZONES,
    fields: player.fields || {},
    ranches: player.ranches || {},
    mobFarms: player.mob_farms || {},
    cropRate: cropRateTotal(player.fields || {}),
    appetite: appetiteTotal(player.ranches || {}),
    feedCov: feedCoverage(player.fields || {}, player.ranches || {}),
    ratePerSec: 0,                   // no per-second money movement — charges are billed once per day
    blockRate: fin.blocks * prodMult, // blocks/s auto-mined into the Sac (incl. timed events + R&D)
    dailyCharges: dailyCostOf(player), // operating costs billed each real day (with R&D upkeep cut)
    nextBillIn: msUntilMidnight(),
    billed: player._billed || 0,     // amount taken at the last day-crossing (for the banner)
    onStrike: onStrike(player.workers || 0, player.amenities || {}, wageLevel),
    loan: Number(player.loan || 0),
    creditLimit: creditLimit(player.machines || {}, player.workers || 0, player.refineries || {}),
    debtStage: (() => {
      const d = Math.max(0, -Number(player.coins));
      const l = creditLimit(player.machines || {}, player.workers || 0, player.refineries || {});
      return Number(player.coins) >= 0 ? 0 : (d < 0.5 * l ? 1 : d < l ? 2 : 3); // 0 ok · 1 alerte · 2 gel · 3 saisie
    })(),
    loanTiers: LOANS,
    events: (player.events_log || []).map((e) => locEvent(e, lang)),
    newEvents: (player._newEvents || []).map((e) => locEvent(e, lang)),
    warehouses: player.warehouses || {},
    storage: { used: stockUsed, cap: storageCap },
    stockValue,
    offlineBlocks: player._offlineBlocks || 0,
    history: player.history || [],          // last 30 closed days: {d, coins, bill, rev, ev}
    dayRev: Number(player.day_rev || 0),    // sales revenue accumulated so far today
    timedActive: activeTimed(player.timed_events, nowM).map((e) => locTimed(e, lang)),     // ongoing crises/booms (with until)
    timedUpcoming: upcomingTimed(player.timed_events, nowM).map((e) => locTimed(e, lang)), // telegraphed events (with start)
    labs: player.labs || 0,
    labCost: labCost(player.labs || 0),
    researchPoints: Number(player.research_points || 0),
    researchRate: labRate(player.labs || 0) * tb.researchMult, // RP/s
    unlocks: Array.isArray(player.unlocks) ? player.unlocks : [],
    techMods: { prod: tb.prodMult, price: tb.priceMult, upkeep: tb.upkeepMult, research: tb.researchMult },
    contracts: contr.rows.map((c) => ({ id: c.id, good: c.good_id, qty: Number(c.qty), reward: Number(c.reward),
      penalty: Number(c.penalty), status: c.status, offerExp: Number(c.offer_exp) || null, deadline: Number(c.deadline) || null,
      have: inventory[c.good_id] || 0 })),
    city: {
      level: player.city_level || 1,
      xp: Math.floor(Number(player.city_xp || 0)),
      xpToNext: cityXpToNext(player.city_level || 1),
      buyFactor: CITY_BUY_FACTOR,
      sellMult: citySellMult(player.city_level || 1),
      rewardMult: cityRewardMult(player.city_level || 1),
      demands: cityDemands(player.city_level || 1).map((g) => ({ good: g, have: inventory[g] || 0, value: (blockById(g) || {}).value || 0 })),
    },
    competitors: (player.competitors || []).map((c) => ({ name: c.name, good: c.good, goodName: (blockById(c.good) || {}).name || c.good, share: c.share, priceMult: compPriceMult(c.good, player.competitors) })),
    campaignCost: Math.max(20000, Math.floor(creditLimit(player.machines || {}, player.workers || 0, player.refineries || {}) * 0.05)),
  };
}

function setSession(reply, token) {
  // domain ".epicube.ch" → the session is shared by gestion.epicube.ch AND the public site epicube.ch.
  reply.setCookie("sid", token, { path: "/", httpOnly: true, sameSite: "lax", secure: true,
    domain: ".epicube.ch", maxAge: 60 * 60 * 24 * 365 });
}

app.post("/api/register", async (req, reply) => {
  const { username, password } = req.body || {};
  if (!/^[\w]{3,20}$/.test(username || "") || !password || password.length < 4)
    return reply.code(400).send({ error: "invalid" });
  const exists = await pool.query("SELECT 1 FROM players WHERE username=$1", [username]);
  if (exists.rowCount) return reply.code(409).send({ error: "taken" });
  const { salt, hash } = hashPw(password);
  const r = await pool.query(
    "INSERT INTO players(username, pass_hash, pass_salt) VALUES($1,$2,$3) RETURNING *", [username, hash, salt]);
  const token = randomBytes(24).toString("hex");
  await pool.query("INSERT INTO sessions(token, player_id) VALUES($1,$2)", [token, r.rows[0].id]);
  setSession(reply, token);
  return buildState(r.rows[0]);
});

app.post("/api/login", async (req, reply) => {
  const { username, password } = req.body || {};
  const r = await pool.query("SELECT * FROM players WHERE username=$1", [username || ""]);
  const p = r.rows[0];
  if (!p || !verifyPw(password || "", p.pass_salt, p.pass_hash))
    return reply.code(401).send({ error: "bad_credentials" });
  const token = randomBytes(24).toString("hex");
  await pool.query("INSERT INTO sessions(token, player_id) VALUES($1,$2)", [token, p.id]);
  setSession(reply, token);
  return buildState(p);
});

app.post("/api/logout", async (req, reply) => {
  if (req.cookies.sid) await pool.query("DELETE FROM sessions WHERE token=$1", [req.cookies.sid]);
  reply.clearCookie("sid", { path: "/", domain: ".epicube.ch" });
  return { ok: true };
});

app.get("/api/state", async (req, reply) => {
  const p = await currentPlayer(req);
  if (!p) return reply.code(401).send({ error: "unauthenticated" });
  return buildState(p);
});

// A5: leaderboards — exploits the server-authoritative multiplayer DB.
// Three boards, each: top 10 + this player's own rank (so everyone sees where they stand).
const LB_BOARDS = [
  { key: "wealth", labelKey: "lb_wealth", icon: "coins", col: "coins" },
  { key: "tonnage", labelKey: "lb_tonnage", icon: "pick", col: "stat_blocks" },
  { key: "earned", labelKey: "lb_earned", icon: "sales", col: "stat_earned" },
];
app.get("/api/leaderboard", async (req, reply) => {
  const p = await currentPlayer(req);
  if (!p) return reply.code(401).send({ error: "unauthenticated" });
  const lang = playerLang(p);
  const total = Number((await pool.query("SELECT COUNT(*)::int AS n FROM players")).rows[0].n);
  const boards = [];
  for (const b of LB_BOARDS) {
    const top = await pool.query(
      `SELECT username, ${b.col}::bigint AS v FROM players ORDER BY ${b.col} DESC, id ASC LIMIT 10`);
    const mine = Number(p[b.col] || 0);
    // rank = how many players strictly outrank me, +1
    const rank = Number((await pool.query(
      `SELECT COUNT(*)::int AS n FROM players WHERE ${b.col} > $1`, [mine])).rows[0].n) + 1;
    boards.push({
      key: b.key, label: srv(b.labelKey, lang), icon: b.icon,
      top: top.rows.map((r, i) => ({ pos: i + 1, name: r.username, value: Number(r.v), me: r.username === p.username })),
      meRank: rank, meValue: mine, meName: p.username,
    });
  }
  return { total, boards };
});

// A6: collect the golden vein → a production FRENZY (never coins). Server validates the token+window.
app.post("/api/golden/collect", async (req, reply) => {
  const p = await currentPlayer(req);
  if (!p) return reply.code(401).send({ error: "unauthenticated" });
  accrue(p);
  const now = Date.now();
  const valid = req.body?.id && p.golden_id === req.body.id && now < Number(p.golden_until || 0);
  if (valid) p._goldenReward = grantGoldenFrenzy(p, now); // 78% ×3/60s · 22% ×7/30s (Cookie Clicker odds)
  return buildState(p);
});

// B7/B8: prestige ("Héritage") — ascend, banking meta-currency, picking a voie, wiping the run.
app.post("/api/prestige", async (req, reply) => {
  const p = await currentPlayer(req);
  if (!p) return reply.code(401).send({ error: "unauthenticated" });
  accrue(p);
  const potential = heritagePotential(p.stat_earned);
  const gain = potential - Number(p.heritage_claimed || 0);
  if (gain < 1) return reply.code(400).send({ error: "not_enough", message: srv("err_not_enough", playerLang(p)) });
  const path = HERITAGE_PATHS.find((x) => x.id === req.body?.path);
  if (!path) return reply.code(400).send({ error: "no_path", message: srv("err_no_path", playerLang(p)) });
  p.heritage = Number(p.heritage || 0) + gain;
  p.heritage_claimed = potential;
  p.prestige_count = Number(p.prestige_count || 0) + 1;
  p.heritage_path = path.id;
  await resetRun(p);
  p._prestige = { gain, path: path.id, pathName: path.name, count: p.prestige_count };
  return buildState(p);
});

// B7/B9: spend Héritage on a meta-upgrade (gated by lifetime-claimed threshold).
app.post("/api/heritage/buy", async (req, reply) => {
  const p = await currentPlayer(req);
  if (!p) return reply.code(401).send({ error: "unauthenticated" });
  const u = HERITAGE_UPGRADES.find((x) => x.id === req.body?.id);
  if (!u) return reply.code(400).send({ error: "invalid" });
  const owned = new Set(Array.isArray(p.heritage_upgrades) ? p.heritage_upgrades : []);
  if (owned.has(u.id)) return reply.code(400).send({ error: "owned" });
  if (Number(p.heritage_claimed || 0) < u.req) return reply.code(403).send({ error: "locked" });
  if (Number(p.heritage || 0) < u.cost) return reply.code(402).send({ error: "too_poor" });
  p.heritage = Number(p.heritage || 0) - u.cost;
  p.heritage_upgrades = [...owned, u.id];
  return buildState(p);
});

// C10: buy an automation module (one-time, coins), then it can be toggled on/off.
app.post("/api/automation/buy", async (req, reply) => {
  const p = await currentPlayer(req);
  if (!p) return reply.code(401).send({ error: "unauthenticated" });
  accrue(p);
  const a = automationById(req.body?.id);
  if (!a) return reply.code(400).send({ error: "invalid" });
  const auto = { ...(p.automations || {}) };
  if (a.id in auto) return reply.code(400).send({ error: "owned" });
  if (Number(p.coins) < a.cost) return reply.code(402).send({ error: "too_poor" });
  p.coins = Number(p.coins) - a.cost;
  auto[a.id] = true; // owned + on by default
  p.automations = auto;
  return buildState(p);
});
app.post("/api/automation/toggle", async (req, reply) => {
  const p = await currentPlayer(req);
  if (!p) return reply.code(401).send({ error: "unauthenticated" });
  const a = automationById(req.body?.id);
  const auto = { ...(p.automations || {}) };
  if (!a || !(a.id in auto)) return reply.code(400).send({ error: "not_owned" });
  auto[a.id] = !auto[a.id];
  p.automations = auto;
  return buildState(p);
});

// C12: personalize — company name, emblem, colour theme, difficulty mode (all validated).
app.post("/api/profile/customize", async (req, reply) => {
  const p = await currentPlayer(req);
  if (!p) return reply.code(401).send({ error: "unauthenticated" });
  const b = req.body || {};
  if (typeof b.companyName === "string") p.company_name = b.companyName.slice(0, 28).trim() || null;
  if (typeof b.emblem === "string" && EMBLEMS.includes(b.emblem)) p.emblem = b.emblem;
  if (typeof b.theme === "string" && THEMES.includes(b.theme)) p.theme = b.theme;
  if (typeof b.mode === "string" && GAME_MODES.some((m) => m.id === b.mode)) p.game_mode = b.mode;
  if (typeof b.lang === "string" && LANGS.includes(b.lang)) p.lang = b.lang;
  return buildState(p);
});

// Authoritative block break: validates a minimum wall-clock time per block (anti-cheat floor).
app.post("/api/break", async (req, reply) => {
  const p = await currentPlayer(req);
  if (!p) return reply.code(401).send({ error: "unauthenticated" });
  accrue(p);
  if (!p.current_block || !blockById(p.current_block)) { p.current_block = pickRandomBlock(validZone(p.current_zone)); p.block_served_at = Date.now(); }
  const block = blockById(p.current_block);
  const pick = PICKAXES[p.pick_index];
  const info = breakSeconds(block, pick, p.efficiency || 0);
  const minMs = Math.max(200, info.seconds * 0.2 * 1000); // clicking allowed up to ~5x hold speed, never instant
  const elapsed = Date.now() - Number(p.block_served_at || 0);
  if (elapsed < minMs) return reply.code(429).send({ error: "too_fast", waitMs: minMs - elapsed });

  if (info.canHarvest) {
    // Like Minecraft: the block drops into the inventory (Fortune adds extra drops). No money here —
    // the player turns blocks into coins by selling from the Sac.
    const qty = 1 + (p.fortune || 0);
    await pool.query(`INSERT INTO inventory(player_id, block_id, qty) VALUES($1,$2,$3)
      ON CONFLICT (player_id, block_id) DO UPDATE SET qty = inventory.qty + $3`, [p.id, block.id, qty]);
    p.stat_blocks = Number(p.stat_blocks || 0) + qty; // lifetime stat
    p.q_mined = Number(p.q_mined || 0) + qty; // daily quest counter
  }
  p.current_block = pickRandomBlock(validZone(p.current_zone));
  p.block_served_at = Date.now();
  return buildState(p);
});

// Switch mining zone: validates, picks a fresh block from that zone.
app.post("/api/zone", async (req, reply) => {
  const p = await currentPlayer(req);
  if (!p) return reply.code(401).send({ error: "unauthenticated" });
  accrue(p);
  const z = validZone(req.body?.zone);
  p.current_zone = z;
  p.current_block = pickRandomBlock(z);
  p.block_served_at = Date.now();
  return buildState(p);
});

app.post("/api/buy/machine", async (req, reply) => {
  const p = await currentPlayer(req);
  if (!p) return reply.code(401).send({ error: "unauthenticated" });
  accrue(p);
  const machine = machineById(req.body?.id);
  if (!machine) return reply.code(400).send({ error: "invalid" });
  const owned = (p.machines || {})[machine.id] || 0;
  const n = reqN(req.body);
  const cost = bulkCost(machine.baseCost, machine.growth, owned, n);
  if (Number(p.coins) < cost) return reply.code(402).send({ error: "too_poor" });
  p.coins = Number(p.coins) - cost;
  p.machines = { ...(p.machines || {}), [machine.id]: owned + n };
  return buildState(p);
});

app.post("/api/buy/upgrade", async (req, reply) => {
  const p = await currentPlayer(req);
  if (!p) return reply.code(401).send({ error: "unauthenticated" });
  accrue(p);
  const type = req.body?.type;
  const u = UPGRADES[type];
  if (!u) return reply.code(400).send({ error: "invalid" });
  const level = type === "efficiency" ? (p.efficiency || 0) : (p.fortune || 0);
  if (level >= u.max) return reply.code(400).send({ error: "maxed" });
  const cost = upgradeCost(type, level);
  if (Number(p.coins) < cost) return reply.code(402).send({ error: "too_poor" });
  p.coins = Number(p.coins) - cost;
  if (type === "efficiency") p.efficiency = level + 1; else p.fortune = level + 1;
  return buildState(p);
});

app.post("/api/hire", async (req, reply) => {
  const p = await currentPlayer(req);
  if (!p) return reply.code(401).send({ error: "unauthenticated" });
  accrue(p);
  const workers = p.workers || 0;
  if (workers >= housingCapacity(p.housing || {}))
    return reply.code(409).send({ error: "no_housing" });
  const cost = workerHireCost(workers);
  if (Number(p.coins) < cost) return reply.code(402).send({ error: "too_poor" });
  p.coins = Number(p.coins) - cost;
  p.workers = workers + 1;
  return buildState(p);
});

// Set the wage level (0.6–2.0): higher pay raises morale (ends strikes) but costs more per day.
app.post("/api/wage", async (req, reply) => {
  const p = await currentPlayer(req);
  if (!p) return reply.code(401).send({ error: "unauthenticated" });
  accrue(p);
  p.wage_level = clampWage(req.body?.level);
  return buildState(p);
});

app.post("/api/buy/housing", async (req, reply) => {
  const p = await currentPlayer(req);
  if (!p) return reply.code(401).send({ error: "unauthenticated" });
  accrue(p);
  const h = housingById(req.body?.id);
  if (!h) return reply.code(400).send({ error: "invalid" });
  const owned = (p.housing || {})[h.id] || 0;
  const n = reqN(req.body);
  const cost = bulkCost(h.baseCost, h.growth, owned, n);
  if (Number(p.coins) < cost) return reply.code(402).send({ error: "too_poor" });
  p.coins = Number(p.coins) - cost;
  p.housing = { ...(p.housing || {}), [h.id]: owned + n };
  return buildState(p);
});

app.post("/api/buy/warehouse", async (req, reply) => {
  const p = await currentPlayer(req);
  if (!p) return reply.code(401).send({ error: "unauthenticated" });
  accrue(p);
  const w = warehouseById(req.body?.id);
  if (!w) return reply.code(400).send({ error: "invalid" });
  const owned = (p.warehouses || {})[w.id] || 0;
  const n = reqN(req.body);
  const cost = bulkCost(w.baseCost, w.growth, owned, n);
  if (Number(p.coins) < cost) return reply.code(402).send({ error: "too_poor" });
  p.coins = Number(p.coins) - cost;
  p.warehouses = { ...(p.warehouses || {}), [w.id]: owned + n };
  return buildState(p);
});

app.post("/api/loan/borrow", async (req, reply) => {
  const p = await currentPlayer(req);
  if (!p) return reply.code(401).send({ error: "unauthenticated" });
  accrue(p);
  const amount = Number(req.body?.amount);
  if (!LOANS.includes(amount)) return reply.code(400).send({ error: "invalid" });
  const limit = creditLimit(p.machines || {}, p.workers || 0, p.refineries || {});
  if (Number(p.loan || 0) + amount > limit) return reply.code(409).send({ error: "over_limit" });
  p.coins = Number(p.coins) + amount;
  p.loan = Number(p.loan || 0) + amount;
  return buildState(p);
});

app.post("/api/loan/repay", async (req, reply) => {
  const p = await currentPlayer(req);
  if (!p) return reply.code(401).send({ error: "unauthenticated" });
  accrue(p);
  const loan = Number(p.loan || 0);
  if (loan <= 0) return reply.code(400).send({ error: "no_loan" });
  let amount = Math.floor(Number(req.body?.amount) || loan);
  amount = Math.min(amount, loan, Math.max(0, Number(p.coins)));
  if (amount <= 0) return reply.code(402).send({ error: "too_poor" });
  p.coins = Number(p.coins) - amount;
  p.loan = loan - amount;
  return buildState(p);
});

app.post("/api/buy/amenity", async (req, reply) => {
  const p = await currentPlayer(req);
  if (!p) return reply.code(401).send({ error: "unauthenticated" });
  accrue(p);
  const a = amenityById(req.body?.id);
  if (!a) return reply.code(400).send({ error: "invalid" });
  const owned = (p.amenities || {})[a.id] || 0;
  const n = reqN(req.body);
  const cost = bulkCost(a.baseCost, a.growth, owned, n);
  if (Number(p.coins) < cost) return reply.code(402).send({ error: "too_poor" });
  p.coins = Number(p.coins) - cost;
  p.amenities = { ...(p.amenities || {}), [a.id]: owned + n };
  return buildState(p);
});

app.post("/api/buy/refinery", async (req, reply) => {
  const p = await currentPlayer(req);
  if (!p) return reply.code(401).send({ error: "unauthenticated" });
  accrue(p);
  const r = refineryById(req.body?.id);
  if (!r) return reply.code(400).send({ error: "invalid" });
  const owned = (p.refineries || {})[r.id] || 0;
  const n = reqN(req.body);
  const cost = bulkCost(r.baseCost, r.growth, owned, n);
  if (Number(p.coins) < cost) return reply.code(402).send({ error: "too_poor" });
  p.coins = Number(p.coins) - cost;
  p.refineries = { ...(p.refineries || {}), [r.id]: owned + n };
  return buildState(p);
});

app.post("/api/buy/assembler", async (req, reply) => {
  const p = await currentPlayer(req);
  if (!p) return reply.code(401).send({ error: "unauthenticated" });
  accrue(p); await refine(p); await manufacture(p);
  const a = assemblerById(req.body?.id);
  if (!a) return reply.code(400).send({ error: "invalid" });
  const owned = (p.assemblers || {})[a.id] || 0;
  const n = reqN(req.body);
  const cost = bulkCost(a.baseCost, a.growth, owned, n);
  if (Number(p.coins) < cost) return reply.code(402).send({ error: "too_poor" });
  p.coins = Number(p.coins) - cost;
  p.assemblers = { ...(p.assemblers || {}), [a.id]: owned + n };
  return buildState(p);
});

app.post("/api/buy/lab", async (req, reply) => {
  const p = await currentPlayer(req);
  if (!p) return reply.code(401).send({ error: "unauthenticated" });
  accrue(p); accrueResearch(p);
  const owned = p.labs || 0;
  const cost = labCost(owned);
  if (Number(p.coins) < cost) return reply.code(402).send({ error: "too_poor" });
  p.coins = Number(p.coins) - cost;
  p.labs = owned + 1;
  return buildState(p);
});

// Unlock a tech: requires prerequisites met and enough research points.
app.post("/api/research", async (req, reply) => {
  const p = await currentPlayer(req);
  if (!p) return reply.code(401).send({ error: "unauthenticated" });
  accrue(p); accrueResearch(p);
  const t = techById(req.body?.id);
  if (!t) return reply.code(400).send({ error: "invalid" });
  if (!techUnlockable(t.id, p.unlocks)) return reply.code(409).send({ error: "locked" });
  if (Number(p.research_points || 0) < t.cost) return reply.code(402).send({ error: "not_enough_rp" });
  p.research_points = Number(p.research_points || 0) - t.cost;
  p.unlocks = [...(Array.isArray(p.unlocks) ? p.unlocks : []), t.id];
  return buildState(p);
});

// Choose which product the assembly lines build (a single focus, like a factory's production target).
app.post("/api/craft", async (req, reply) => {
  const p = await currentPlayer(req);
  if (!p) return reply.code(401).send({ error: "unauthenticated" });
  accrue(p); await refine(p); await manufacture(p);
  const target = req.body?.target;
  if (target && !MANUFACTURE[target]) return reply.code(400).send({ error: "invalid" });
  p.craft_target = target || null;
  return buildState(p);
});

// --- F-G: supply the City (bulk buyer, levels up) ------------------------
app.post("/api/city/supply", async (req, reply) => {
  const p = await currentPlayer(req);
  if (!p) return reply.code(401).send({ error: "unauthenticated" });
  accrue(p); await refine(p); await manufacture(p);
  const good = req.body?.good;
  const level = p.city_level || 1;
  if (!good || !cityDemands(level).includes(good)) return reply.code(400).send({ error: "not_demanded" });
  const b = blockById(good);
  const have = Number((await pool.query("SELECT qty FROM inventory WHERE player_id=$1 AND block_id=$2", [p.id, good])).rows[0]?.qty || 0);
  if (!b || have <= 0) return reply.code(400).send({ error: "empty" });
  const pay = Math.max(1, Math.floor(have * b.value * CITY_BUY_FACTOR * heritageMult(p).price)); // floor: a supply always pays ≥1
  p.coins = Number(p.coins) + pay;
  p.day_rev = Number(p.day_rev || 0) + pay;
  p.stat_earned = Number(p.stat_earned || 0) + pay; p.stat_sold = Number(p.stat_sold || 0) + have; p.q_sold = Number(p.q_sold || 0) + have;
  p.city_xp = Number(p.city_xp || 0) + have * b.value;
  let lvl = level;
  while (Number(p.city_xp) >= cityXpToNext(lvl)) { p.city_xp = Number(p.city_xp) - cityXpToNext(lvl); lvl++; }
  p.city_level = lvl;
  await pool.query("UPDATE inventory SET qty=0 WHERE player_id=$1 AND block_id=$2", [p.id, good]);
  return buildState(p);
});

// --- F-I: marketing campaign to push a competitor back on a flooded good ---
app.post("/api/compete", async (req, reply) => {
  const p = await currentPlayer(req);
  if (!p) return reply.code(401).send({ error: "unauthenticated" });
  accrue(p);
  const good = req.body?.good;
  const comps = Array.isArray(p.competitors) ? p.competitors : [];
  if (!comps.some((c) => c.good === good)) return reply.code(400).send({ error: "no_competitor" });
  const cost = Math.max(20000, Math.floor(creditLimit(p.machines || {}, p.workers || 0, p.refineries || {}) * 0.05));
  if (Number(p.coins) < cost) return reply.code(402).send({ error: "too_poor" });
  p.coins = Number(p.coins) - cost;
  p.competitors = comps.map((c) => (c.good === good ? { ...c, share: Math.max(0.1, Number(c.share) - 0.3) } : c));
  return buildState(p);
});

// --- F-F: contract endpoints (accept / fulfill / decline) ----------------
app.post("/api/contract/accept", async (req, reply) => {
  const p = await currentPlayer(req);
  if (!p) return reply.code(401).send({ error: "unauthenticated" });
  accrue(p);
  const id = Number(req.body?.id);
  const c = (await pool.query("SELECT id FROM contracts WHERE id=$1 AND player_id=$2 AND status='offered'", [id, p.id])).rows[0];
  if (!c) return reply.code(404).send({ error: "not_found" });
  await pool.query("UPDATE contracts SET status='active', deadline=$2, offer_exp=NULL WHERE id=$1", [id, Date.now() + CONTRACT_DEADLINE_MS]);
  return buildState(p);
});
app.post("/api/contract/fulfill", async (req, reply) => {
  const p = await currentPlayer(req);
  if (!p) return reply.code(401).send({ error: "unauthenticated" });
  accrue(p); await refine(p); await manufacture(p);
  const id = Number(req.body?.id);
  const c = (await pool.query("SELECT good_id, qty, reward FROM contracts WHERE id=$1 AND player_id=$2 AND status='active'", [id, p.id])).rows[0];
  if (!c) return reply.code(404).send({ error: "not_found" });
  const have = Number((await pool.query("SELECT qty FROM inventory WHERE player_id=$1 AND block_id=$2", [p.id, c.good_id])).rows[0]?.qty || 0);
  if (have < Number(c.qty)) return reply.code(409).send({ error: "not_enough" });
  await pool.query("UPDATE inventory SET qty=qty-$3 WHERE player_id=$1 AND block_id=$2", [p.id, c.good_id, Number(c.qty)]);
  p.coins = Number(p.coins) + Number(c.reward);
  p.day_rev = Number(p.day_rev || 0) + Number(c.reward);
  p.stat_earned = Number(p.stat_earned || 0) + Number(c.reward); p.stat_sold = Number(p.stat_sold || 0) + Number(c.qty); p.q_sold = Number(p.q_sold || 0) + Number(c.qty);
  await pool.query("UPDATE contracts SET status='done' WHERE id=$1", [id]);
  return buildState(p);
});
app.post("/api/contract/decline", async (req, reply) => {
  const p = await currentPlayer(req);
  if (!p) return reply.code(401).send({ error: "unauthenticated" });
  await pool.query("DELETE FROM contracts WHERE id=$1 AND player_id=$2 AND status='offered'", [Number(req.body?.id), p.id]);
  return buildState(p);
});

// Apply a sale through the dynamic market: price falls as the good's saturation rises.
function applyMarketSale(p, goodId, baseValue, qty, now) {
  const market = p.market || {};
  const m = market[goodId] || { sat: 0, t: now };
  const sat = decaySat(Number(m.sat) || 0, Number(m.t) || now, now);
  const r = marketSell(baseValue, qty, sat);
  // Floor: any non-empty sale yields at least 1 coin (the cheapest blocks at low qty used to round to 0).
  const revenue = Math.max(1, Math.floor(r.revenue * timedPriceMult(p.timed_events, now) * techBonuses(p.unlocks).priceMult * citySellMult(p.city_level) * compPriceMult(goodId, p.competitors) * heritageMult(p).price)); // crash/boom + R&D + City + competition + Héritage
  market[goodId] = { sat: r.newSat, t: now };
  p.market = market;
  p.day_rev = Number(p.day_rev || 0) + revenue; // track today's sales revenue for the income statement
  return revenue;
}

app.post("/api/sell", async (req, reply) => {
  const p = await currentPlayer(req);
  if (!p) return reply.code(401).send({ error: "unauthenticated" });
  accrue(p); await refine(p);
  const b = blockById(req.body?.id);
  if (!b) return reply.code(400).send({ error: "invalid" });
  const row = (await pool.query("SELECT qty FROM inventory WHERE player_id=$1 AND block_id=$2", [p.id, b.id])).rows[0];
  const qty = row ? Number(row.qty) : 0;
  if (qty <= 0) return reply.code(400).send({ error: "empty" });
  const rev = applyMarketSale(p, b.id, b.value, qty, Date.now());
  p.coins = Number(p.coins) + rev;
  p.stat_earned = Number(p.stat_earned || 0) + rev; p.stat_sold = Number(p.stat_sold || 0) + qty; p.q_sold = Number(p.q_sold || 0) + qty;
  await pool.query("UPDATE inventory SET qty=0 WHERE player_id=$1 AND block_id=$2", [p.id, b.id]);
  return buildState(p);
});

app.post("/api/sell-all", async (req, reply) => {
  const p = await currentPlayer(req);
  if (!p) return reply.code(401).send({ error: "unauthenticated" });
  accrue(p); await refine(p);
  const rows = (await pool.query("SELECT block_id, qty FROM inventory WHERE player_id=$1 AND qty>0", [p.id])).rows;
  const now = Date.now();
  let total = 0, soldQty = 0;
  for (const r of rows) {
    const b = blockById(r.block_id);
    if (b) { total += applyMarketSale(p, b.id, b.value, Number(r.qty), now); soldQty += Number(r.qty); }
  }
  if (total > 0) {
    p.coins = Number(p.coins) + total;
    p.stat_earned = Number(p.stat_earned || 0) + total; p.stat_sold = Number(p.stat_sold || 0) + soldQty; p.q_sold = Number(p.q_sold || 0) + soldQty;
    await pool.query("UPDATE inventory SET qty=0 WHERE player_id=$1", [p.id]);
  }
  return buildState(p);
});

app.post("/api/shop/pickaxe", async (req, reply) => {
  const p = await currentPlayer(req);
  if (!p) return reply.code(401).send({ error: "unauthenticated" });
  accrue(p);
  const index = Number(req.body?.index);
  if (!Number.isInteger(index) || index <= p.pick_index || index >= PICKAXES.length)
    return reply.code(400).send({ error: "invalid" });
  const cost = PICKAXES[index].cost;
  if (Number(p.coins) < cost) return reply.code(402).send({ error: "too_poor" });
  p.coins = Number(p.coins) - cost; p.pick_index = index;
  return buildState(p);
});

app.post("/api/buy/vehicle", async (req, reply) => {
  const p = await currentPlayer(req);
  if (!p) return reply.code(401).send({ error: "unauthenticated" });
  accrue(p);
  const v = vehicleById(req.body?.id);
  if (!v) return reply.code(400).send({ error: "invalid" });
  const owned = (p.vehicles || {})[v.id] || 0;
  const n = reqN(req.body);
  const cost = bulkCost(v.baseCost, v.growth, owned, n);
  if (Number(p.coins) < cost) return reply.code(402).send({ error: "too_poor" });
  p.coins = Number(p.coins) - cost;
  p.vehicles = { ...(p.vehicles || {}), [v.id]: owned + n };
  return buildState(p);
});

app.post("/api/buy/fuel", async (req, reply) => {
  const p = await currentPlayer(req);
  if (!p) return reply.code(401).send({ error: "unauthenticated" });
  accrue(p);
  const qty = Math.floor(Number(req.body?.qty));
  if (!Number.isFinite(qty) || qty <= 0) return reply.code(400).send({ error: "invalid" });
  const cost = qty * FUEL_PRICE;
  if (Number(p.coins) < cost) return reply.code(402).send({ error: "too_poor" });
  p.coins = Number(p.coins) - cost;
  p.fuel = Number(p.fuel || 0) + qty;
  return buildState(p);
});

app.post("/api/ship", async (req, reply) => {
  const p = await currentPlayer(req);
  if (!p) return reply.code(401).send({ error: "unauthenticated" });
  accrue(p); await refine(p); await processShipments(p);
  const v = vehicleById(req.body?.vehicle);
  const good = blockById(req.body?.good);
  if (!v || !good) return reply.code(400).send({ error: "invalid" });
  const dest = req.body?.dest != null ? String(req.body.dest).toLowerCase() : null;
  if (dest !== null && !CARGO_WORLDS.has(dest)) return reply.code(400).send({ error: "bad_dest" });
  const owned = (p.vehicles || {})[v.id] || 0;
  if (owned <= 0) return reply.code(409).send({ error: "no_vehicle" });
  const inTransit = Number((await pool.query(
    "SELECT count(*) AS c FROM shipments WHERE player_id=$1 AND vehicle=$2 AND status='transit'", [p.id, v.id])).rows[0].c);
  if (inTransit >= owned) return reply.code(409).send({ error: "all_busy" });
  if (Number(p.fuel || 0) < v.fuel) return reply.code(409).send({ error: "no_fuel" });
  const have = Number((await pool.query(
    "SELECT qty FROM inventory WHERE player_id=$1 AND block_id=$2", [p.id, good.id])).rows[0]?.qty || 0);
  const qty = Math.min(v.cap, have);
  if (qty <= 0) return reply.code(400).send({ error: "empty" });
  p.fuel = Number(p.fuel || 0) - v.fuel;
  await pool.query("UPDATE inventory SET qty = qty - $3 WHERE player_id=$1 AND block_id=$2", [p.id, good.id, qty]);
  const now = Date.now();
  await pool.query(
    "INSERT INTO shipments(player_id, vehicle, good_id, qty, depart_at, arrive_at, dest) VALUES($1,$2,$3,$4,$5,$6,$7)",
    [p.id, v.id, good.id, qty, now, now + v.transitSec * 1000, dest]);
  return buildState(p);
});

// --- Farm purchases (crop fields, ranches, mob farms) ---------------------
async function buyFarmFacility(req, reply, list, column) {
  const p = await currentPlayer(req);
  if (!p) return reply.code(401).send({ error: "unauthenticated" });
  accrue(p);
  await farm(p); // credit production at the current facility counts before adding one
  const fac = list.find((x) => x.id === req.body?.id);
  if (!fac) return reply.code(400).send({ error: "invalid" });
  const owned = (p[column] || {})[fac.id] || 0;
  const n = reqN(req.body);
  const cost = bulkCost(fac.baseCost, fac.growth, owned, n);
  if (Number(p.coins) < cost) return reply.code(402).send({ error: "too_poor" });
  p.coins = Number(p.coins) - cost;
  p[column] = { ...(p[column] || {}), [fac.id]: owned + n };
  return buildState(p);
}
app.post("/api/buy/field", (req, reply) => buyFarmFacility(req, reply, CROP_FARMS, "fields"));
app.post("/api/buy/ranch", (req, reply) => buyFarmFacility(req, reply, RANCHES, "ranches"));
app.post("/api/buy/mobfarm", (req, reply) => buyFarmFacility(req, reply, MOB_FARMS, "mob_farms"));

// --- P6: Minecraft bridge (account linking + delivery claim) --------------
// Web-side: the logged-in player generates a short code to type in Minecraft.
app.post("/api/cargo/code", async (req, reply) => {
  const p = await currentPlayer(req);
  if (!p) return reply.code(401).send({ error: "unauthenticated" });
  const code = Array.from(randomBytes(4)).map((b) => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[b % 32]).join("");
  const exp = Date.now() + CODE_TTL_MS;
  await pool.query("UPDATE players SET cargo_code=$1, cargo_code_exp=$2 WHERE id=$3", [code, exp, p.id]);
  return { code, ttlMs: CODE_TTL_MS };
});
app.post("/api/cargo/unlink", async (req, reply) => {
  const p = await currentPlayer(req);
  if (!p) return reply.code(401).send({ error: "unauthenticated" });
  await pool.query("UPDATE players SET mc_uuid=NULL, mc_name=NULL WHERE id=$1", [p.id]);
  p.mc_uuid = null; p.mc_name = null;
  return buildState(p);
});

// Web-side: the player opened the in-game clickable link (/link/<token>) and is logged in →
// bind their Minecraft account (carried by the token) to this web player. No code typing.
app.post("/api/cargo/link-confirm", async (req, reply) => {
  const p = await currentPlayer(req);
  if (!p) return reply.code(401).send({ error: "unauthenticated" });
  const token = String(req.body?.token || "");
  const row = (await pool.query("SELECT mc_uuid, mc_name FROM cargo_links WHERE token=$1 AND exp > $2", [token, Date.now()])).rows[0];
  if (!row) return reply.code(404).send({ error: "bad_token" });
  await pool.query("UPDATE players SET mc_uuid=NULL WHERE mc_uuid=$1 AND id<>$2", [row.mc_uuid, p.id]); // unbind from any other player
  await pool.query("UPDATE players SET mc_uuid=$1, mc_name=$2 WHERE id=$3", [row.mc_uuid, row.mc_name, p.id]);
  await pool.query("DELETE FROM cargo_links WHERE token=$1", [token]); // one-time
  p.mc_uuid = row.mc_uuid; p.mc_name = row.mc_name;
  return { ok: true, mcName: row.mc_name, username: p.username };
});

// Mod-side: authenticated by the shared CARGO_KEY header.
function cargoAuthed(req) {
  return CARGO_KEY && req.headers["x-cargo-key"] === CARGO_KEY;
}
// Mod-side: create a one-time binding token for a Minecraft account and return the clickable URL the
// mod sends to the player in chat. They click it → /link/<token> → login/register → bound. No code typing.
app.post("/api/cargo/link-token", async (req, reply) => {
  if (!cargoAuthed(req)) return reply.code(403).send({ error: "forbidden" });
  const uuid = String(req.body?.uuid || "");
  const name = String(req.body?.name || "");
  if (!uuid) return reply.code(400).send({ error: "invalid" });
  const token = randomBytes(16).toString("hex");
  await pool.query("DELETE FROM cargo_links WHERE mc_uuid=$1 OR exp < $2", [uuid, Date.now()]); // one live token per MC account + prune
  await pool.query("INSERT INTO cargo_links(token, mc_uuid, mc_name, exp) VALUES($1,$2,$3,$4)",
    [token, uuid, name, Date.now() + CODE_TTL_MS]);
  return { url: `${PUBLIC_BASE}/link/${token}`, ttlMs: CODE_TTL_MS };
});
app.post("/api/cargo/link", async (req, reply) => {
  if (!cargoAuthed(req)) return reply.code(403).send({ error: "forbidden" });
  const code = String(req.body?.code || "").toUpperCase();
  const uuid = String(req.body?.uuid || "");
  const name = String(req.body?.name || "");
  if (!code || !uuid) return reply.code(400).send({ error: "invalid" });
  const row = (await pool.query(
    "SELECT id FROM players WHERE cargo_code=$1 AND cargo_code_exp > $2", [code, Date.now()])).rows[0];
  if (!row) return reply.code(404).send({ error: "bad_code" });
  // Unbind this Minecraft account from any previous player, then bind here.
  await pool.query("UPDATE players SET mc_uuid=NULL WHERE mc_uuid=$1 AND id<>$2", [uuid, row.id]);
  const upd = (await pool.query(
    "UPDATE players SET mc_uuid=$1, mc_name=$2, cargo_code=NULL, cargo_code_exp=NULL WHERE id=$3 RETURNING username",
    [uuid, name, row.id])).rows[0];
  return { ok: true, username: upd.username };
});
app.post("/api/cargo/claim", async (req, reply) => {
  if (!cargoAuthed(req)) return reply.code(403).send({ error: "forbidden" });
  const uuid = String(req.body?.uuid || "");
  if (!uuid) return reply.code(400).send({ error: "invalid" });
  const pl = (await pool.query("SELECT id, username FROM players WHERE mc_uuid=$1", [uuid])).rows[0];
  if (!pl) return reply.code(404).send({ error: "not_linked" });
  // P1: the calling Depot tells us which world it is. A convoy is claimable only on its destination world
  // (dest = world), plus legacy convoys with no destination (dest IS NULL) which stay claimable anywhere.
  const world = req.body?.world ? String(req.body.world).toLowerCase() : null;
  // Atomically take the pending deliveries for this player on this world. Each row = one convoy (shipment) —
  // the mod needs per-convoy granularity for the gold tax (1/convoy) and the "depot off" loss roll (per convoy).
  const rows = (world
    ? await pool.query(
      "UPDATE deliveries SET status='claimed' WHERE player_id=$1 AND status='pending' AND (dest=$2 OR dest IS NULL) RETURNING good_id, qty",
      [pl.id, world])
    : await pool.query(
      "UPDATE deliveries SET status='claimed' WHERE player_id=$1 AND status='pending' RETURNING good_id, qty",
      [pl.id])).rows;
  const agg = {};
  for (const r of rows) agg[r.good_id] = (agg[r.good_id] || 0) + Number(r.qty);
  const items = Object.entries(agg).map(([good, qty]) => ({ good, qty }));
  const convoys = rows.map((r) => ({ good: r.good_id, qty: Number(r.qty) }));
  return { ok: true, username: pl.username, items, convoys, count: rows.length };
});
app.post("/api/cargo/pending", async (req, reply) => {
  if (!cargoAuthed(req)) return reply.code(403).send({ error: "forbidden" });
  const uuid = String(req.body?.uuid || "");
  const pl = (await pool.query("SELECT id, username FROM players WHERE mc_uuid=$1", [uuid])).rows[0];
  if (!pl) return reply.code(404).send({ error: "not_linked" });
  // P1: only count/return convoys bound for the calling Depot's world (dest = world) or legacy ones (dest NULL).
  const world = req.body?.world ? String(req.body.world).toLowerCase() : null;
  const filt = world ? " AND (dest=$2 OR dest IS NULL)" : "";
  const args = world ? [pl.id, world] : [pl.id];
  const rows = (await pool.query(
    "SELECT good_id, SUM(qty)::bigint AS qty FROM deliveries WHERE player_id=$1 AND status='pending'" + filt + " GROUP BY good_id",
    args)).rows;
  const cnt = Number((await pool.query("SELECT COUNT(*)::int AS n FROM deliveries WHERE player_id=$1 AND status='pending'" + filt, args)).rows[0].n);
  return { ok: true, username: pl.username, items: rows.map((r) => ({ good: r.good_id, qty: Number(r.qty) })), convoys: cnt };
});
// Mod-side "fret montant" (upward freight): the Depot ships physical items from a world UP into the web Sac.
// The mod has already converted the items to goods. We credit `inventory` atomically; idemKey makes retries
// safe (the mod only removes the items in-game AFTER a 200/409, so nothing is ever lost). See
// docs/cosmos-epicube/05-design-et-evolution/01-fret-montant.md.
app.post("/api/cargo/deposit", async (req, reply) => {
  if (!cargoAuthed(req)) return reply.code(403).send({ error: "forbidden" });
  const uuid = String(req.body?.uuid || "");
  const idemKey = req.body?.idemKey ? String(req.body.idemKey).slice(0, 200) : null;
  const items = Array.isArray(req.body?.items) ? req.body.items : null;
  if (!uuid || !items || items.length === 0) return reply.code(400).send({ error: "empty" });
  const pl = (await pool.query("SELECT id, username FROM players WHERE mc_uuid=$1", [uuid])).rows[0];
  if (!pl) return reply.code(404).send({ error: "not_linked" });
  // Sanitise the manifest: keep positive integer quantities, merge duplicate goods.
  const merged = {};
  for (const it of items) {
    const good = String(it?.good || "").trim().slice(0, 64);
    const qty = Math.floor(Number(it?.qty));
    if (!good || !(qty > 0) || !Number.isFinite(qty)) continue;
    merged[good] = (merged[good] || 0) + qty;
  }
  const credited = Object.entries(merged).map(([good, qty]) => ({ good, qty }));
  if (credited.length === 0) return reply.code(400).send({ error: "empty" });
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    if (idemKey) {
      // Anti-replay: claim the idem_key first. If it already exists, this deposit was already credited.
      const ins = await client.query(
        "INSERT INTO cargo_deposits(idem_key, player_id, payload) VALUES($1,$2,$3) ON CONFLICT (idem_key) DO NOTHING",
        [idemKey, pl.id, JSON.stringify(credited)]);
      if (ins.rowCount === 0) { await client.query("ROLLBACK"); return reply.code(409).send({ error: "replay" }); }
    }
    for (const { good, qty } of credited) {
      await client.query(
        `INSERT INTO inventory(player_id, block_id, qty) VALUES($1,$2,$3)
         ON CONFLICT (player_id, block_id) DO UPDATE SET qty = inventory.qty + EXCLUDED.qty`,
        [pl.id, good, qty]);
    }
    await client.query("COMMIT");
    return { ok: true, username: pl.username, credited };
  } catch (e) {
    await client.query("ROLLBACK").catch(() => {});
    console.error("cargo/deposit error:", e.message);
    return reply.code(500).send({ error: "server" });
  } finally {
    client.release();
  }
});

// --- Aegis guild proxy --------------------------------------------------------
// The SITE relays guild-management actions (web session auth) to the Aegis mod's local HTTP API.
// owner = the connected web player's mc_uuid. Never uses the Cargo key. Every route returns JSON
// (HTTP 200) and never throws an unhandled 500. The "guilde complète" shape is rebuilt after each op.

// POST JSON to the Aegis API with the shared key + ~6s timeout. Unreachable → { ok:false }.
async function aegisCall(apiPath, body) {
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 6000);
    let res;
    try {
      res = await fetch(AEGIS_API_BASE + apiPath, {
        method: "POST",
        headers: { "content-type": "application/json", "x-aegis-key": AEGIS_KEY },
        body: JSON.stringify(body || {}),
        signal: ctrl.signal,
      });
    } finally { clearTimeout(timer); }
    let data = null;
    try { data = await res.json(); } catch { data = null; }
    return { ok: res.ok, status: res.status, data };
  } catch {
    return { ok: false, status: 0, data: null }; // unreachable / timeout / network error
  }
}

// Build the full "guilde complète" response the site expects after every guild operation.
function aegisGuildResponse(p, data) {
  const members = Array.isArray(data?.members) ? data.members.map((m) => ({
    uuid: m.uuid, name: m.name,
    perms: { break: !!m?.perms?.break, build: !!m?.perms?.build, container: !!m?.perms?.container },
  })) : [];
  const zones = Array.isArray(data?.zones) ? data.zones.map((z) => ({
    type: z.type, dimension: z.dimension, x: z.x, y: z.y, z: z.z, radius: z.radius, powered: !!z.powered,
  })) : [];
  return { ok: true, mc: { uuid: p.mc_uuid, name: p.mc_name || null }, members, zones };
}

// Resolve the session player + their owner mc_uuid. Returns a guard object the route can short-circuit on.
// { player, owner } on success; { err } carrying the JSON body to send (no_mc / not_impl) otherwise.
function aegisGuard(p) {
  if (!p.mc_uuid) return { err: { ok: false, error: "no_mc" } };
  if (!AEGIS_KEY) return { err: { ok: false, error: "not_impl" } };
  return { player: p, owner: p.mc_uuid };
}

app.get("/api/aegis/guild", async (req, reply) => {
  const p = await currentPlayer(req);
  if (!p) return reply.code(401).send({ error: "unauthenticated" });
  const g = aegisGuard(p);
  if (g.err) return g.err;
  const r = await aegisCall("/guild/get", { owner: g.owner });
  if (!r.ok) return { ok: false, error: "not_impl" };
  return aegisGuildResponse(p, r.data);
});

app.post("/api/aegis/guild/add", async (req, reply) => {
  const p = await currentPlayer(req);
  if (!p) return reply.code(401).send({ error: "unauthenticated" });
  const g = aegisGuard(p);
  if (g.err) return g.err;
  const name = String(req.body?.name || "").trim();
  if (!name) return { ok: false, message: "introuvable" };
  const r = await aegisCall("/guild/add", { owner: g.owner, name });
  if (!r.ok) return { ok: false, error: "not_impl" };
  if (r.data?.error === "name_not_found") return { ok: false, message: `${name} introuvable` };
  return aegisGuildResponse(p, r.data);
});

app.post("/api/aegis/guild/remove", async (req, reply) => {
  const p = await currentPlayer(req);
  if (!p) return reply.code(401).send({ error: "unauthenticated" });
  const g = aegisGuard(p);
  if (g.err) return g.err;
  const uuid = String(req.body?.uuid || "");
  if (!uuid) return { ok: false, error: "not_impl" };
  const r = await aegisCall("/guild/remove", { owner: g.owner, uuid });
  if (!r.ok) return { ok: false, error: "not_impl" };
  return aegisGuildResponse(p, r.data);
});

app.post("/api/aegis/guild/perms", async (req, reply) => {
  const p = await currentPlayer(req);
  if (!p) return reply.code(401).send({ error: "unauthenticated" });
  const g = aegisGuard(p);
  if (g.err) return g.err;
  const uuid = String(req.body?.uuid || "");
  const key = String(req.body?.key || "");
  const val = req.body?.val;
  if (!uuid || !["break", "build", "container"].includes(key) || typeof val !== "boolean") {
    return { ok: false, error: "not_impl" };
  }
  const r = await aegisCall("/guild/perms", { owner: g.owner, uuid, key, val });
  if (!r.ok) return { ok: false, error: "not_impl" };
  return { ok: true };
});

// SPA fallback
app.setNotFoundHandler((req, reply) => {
  if (req.raw.url.startsWith("/api")) return reply.code(404).send({ error: "not_found" });
  reply.header("cache-control", "no-cache, must-revalidate");
  return reply.sendFile("index.html");
});

await initDb();
await app.listen({ port: PORT, host: "0.0.0.0" });
console.log("Epicube Gestion server on :" + PORT);
