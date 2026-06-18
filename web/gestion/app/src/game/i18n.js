// i18n engine for Epicube Gestion.
// Strategy: game DATA (block/item/zone/vehicle/tech names) live as `name`/`label`/`desc` fields
// keyed by a stable `id`. We snapshot the French originals once, then MUTATE those fields in place
// to the active language (fallback = French). Since gameData/catalog are ES-module singletons shared
// by reference everywhere (ALL_ITEMS, itemName(), etc.), one mutation updates the whole app.
// UI chrome strings live in ./ui_strings.js and are read via t(key, ...args).

import blocksTR from "./i18n_blocks.json";   // { blocks:{id:{en,de,es,it}}, zones:{id:{...}} }
import dataTR from "./i18n_data.json";        // { items, tiers, upgrades, amenityDesc, techs, branches, vehicleModes }
import { UI } from "./ui_strings.js";
import {
  BLOCKS, ZONES, PICKAXES, MACHINES, UPGRADES, HOUSING, AMENITIES, WAREHOUSES,
  REFINED, COOKED, REFINERIES, PRODUCTS, ASSEMBLERS, LAB, TECHS, TECH_BRANCHES,
  CROPS, ANIMAL_DROPS, MOB_DROPS, CROP_FARMS, RANCHES, MOB_FARMS, VEHICLES, TIERS,
} from "./gameData.js";

export const LANGS = ["fr", "en", "de", "es", "it"];
export const LANG_LABEL = { fr: "Français", en: "English", de: "Deutsch", es: "Español", it: "Italiano" };

const NAME_ARRAYS = [PICKAXES, MACHINES, HOUSING, WAREHOUSES, REFINED, COOKED, REFINERIES,
  PRODUCTS, ASSEMBLERS, CROPS, ANIMAL_DROPS, MOB_DROPS, CROP_FARMS, RANCHES, MOB_FARMS, VEHICLES, AMENITIES];

// --- snapshot French originals once (before any mutation) ---
let snapped = false;
const BRANCHES_FR = [...TECH_BRANCHES];
function snapshot() {
  if (snapped) return; snapped = true;
  for (const b of BLOCKS) b._fr = b.name;
  for (const z of ZONES) z._fr = z.name;
  for (const arr of NAME_ARRAYS) for (const o of arr) o._fr = o.name;
  for (const a of AMENITIES) a._frDesc = a.desc;
  for (const v of VEHICLES) v._frMode = v.mode;
  LAB._fr = LAB.name;
  for (const k in TIERS) TIERS[k]._frLabel = TIERS[k].label;
  for (const k in UPGRADES) { UPGRADES[k]._frLabel = UPGRADES[k].label; UPGRADES[k]._frDesc = UPGRADES[k].desc; }
  for (const t of TECHS) { t._frName = t.name; t._frDesc = t.desc; t._frBranch = t.branch; }
}

const pick = (m, id, lang) => { const e = m && m[id]; return (e && e[lang]) || null; };

// --- apply a language to all game data (mutates in place) ---
export function applyLang(lang) {
  if (!LANGS.includes(lang)) lang = "fr";
  snapshot();
  L = lang;
  if (lang === "fr") {
    // restore French originals
    for (const b of BLOCKS) b.name = b._fr;
    for (const z of ZONES) z.name = z._fr;
    for (const arr of NAME_ARRAYS) for (const o of arr) o.name = o._fr;
    for (const a of AMENITIES) a.desc = a._frDesc;
    for (const v of VEHICLES) v.mode = v._frMode;
    LAB.name = LAB._fr;
    for (const k in TIERS) TIERS[k].label = TIERS[k]._frLabel;
    for (const k in UPGRADES) { UPGRADES[k].label = UPGRADES[k]._frLabel; UPGRADES[k].desc = UPGRADES[k]._frDesc; }
    for (const t of TECHS) { t.name = t._frName; t.desc = t._frDesc; t.branch = t._frBranch; }
    for (let i = 0; i < TECH_BRANCHES.length; i++) TECH_BRANCHES[i] = BRANCHES_FR[i];
  } else {
    for (const b of BLOCKS) b.name = pick(blocksTR.blocks, b.id, lang) || b._fr;
    for (const z of ZONES) z.name = pick(blocksTR.zones, z.id, lang) || z._fr;
    for (const arr of NAME_ARRAYS) for (const o of arr) o.name = pick(dataTR.items, o.id, lang) || o._fr;
    LAB.name = pick(dataTR.items, "lab", lang) || LAB._fr;
    for (const a of AMENITIES) { const e = dataTR.amenityDesc?.[a.id]; a.desc = (e && e[lang]) || a._frDesc; }
    for (const v of VEHICLES) { const e = dataTR.vehicleModes?.[v._frMode]; v.mode = (e && e[lang]) || v._frMode; }
    for (const k in TIERS) { const e = dataTR.tiers?.[k]; TIERS[k].label = (e && e[lang]) || TIERS[k]._frLabel; }
    for (const k in UPGRADES) { const e = dataTR.upgrades?.[k]; UPGRADES[k].label = (e?.label?.[lang]) || UPGRADES[k]._frLabel; UPGRADES[k].desc = (e?.desc?.[lang]) || UPGRADES[k]._frDesc; }
    for (const t of TECHS) { const e = dataTR.techs?.[t.id]; t.name = (e?.name?.[lang]) || t._frName; t.desc = (e?.desc?.[lang]) || t._frDesc; const be = dataTR.branches?.[t._frBranch]; t.branch = (be && be[lang]) || t._frBranch; }
    for (let i = 0; i < TECH_BRANCHES.length; i++) { const be = dataTR.branches?.[BRANCHES_FR[i]]; TECH_BRANCHES[i] = (be && be[lang]) || BRANCHES_FR[i]; }
  }
  try { localStorage.setItem("mt_lang", lang); } catch { /* noop */ }
}

// --- current language ---
export let L = "fr";
export function getLang() { return L; }

// Resolve the initial language: server profile.lang > localStorage > navigator > 'fr'.
export function initLang(serverLang) {
  let lang = serverLang;
  if (!LANGS.includes(lang)) { try { lang = localStorage.getItem("mt_lang"); } catch { lang = null; } }
  if (!LANGS.includes(lang)) { const n = (typeof navigator !== "undefined" ? navigator.language : "fr" || "fr").slice(0, 2).toLowerCase(); lang = LANGS.includes(n) ? n : "fr"; }
  applyLang(lang);
  return lang;
}

// --- UI string lookup: t('key.path', arg0, arg1...) with {0},{1} placeholders ---
export function t(key, ...args) {
  const tableFor = (lang) => { let v = UI[lang]; for (const k of key.split(".")) v = v && v[k]; return v; };
  let s = tableFor(L); if (s == null) s = tableFor("fr"); if (s == null) return key;
  if (args.length) s = s.replace(/\{(\d+)\}/g, (_, i) => (args[i] != null ? args[i] : ""));
  return s;
}
