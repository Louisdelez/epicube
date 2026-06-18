// Authoritative game data + Minecraft mining formula (server side).
// Full block catalog + zones are auto-generated from the MC 26.1.2 jar (catalog.js).
import { BLOCKS, ZONES } from "./catalog.js";
export { BLOCKS, ZONES };
export const ZONE_IDS = new Set(ZONES.map((z) => z.id));
export const DEFAULT_ZONE = "plaine";

export const TIERS = {
  common: { weight: 60 }, uncommon: { weight: 22 }, rare: { weight: 12 }, epic: { weight: 5 }, legendary: { weight: 1 },
};

export const PICKAXES = [
  { id: "wood", mult: 2, harvest: 1, cost: 0 },
  { id: "stone", mult: 4, harvest: 2, cost: 50 },
  { id: "iron", mult: 6, harvest: 3, cost: 500 },
  { id: "gold", mult: 12, harvest: 1, cost: 3000 },
  { id: "diamond", mult: 8, harvest: 4, cost: 8000 },
  { id: "netherite", mult: 9, harvest: 5, cost: 40000 },
];

// --- P4: refined goods + recipes + refineries ----------------------------
export const REFINED = [
  { id: "r_stone",        name: "Pierre",            value: 8,   tier: "refined" },
  { id: "r_smooth_stone", name: "Pierre lisse",      value: 20,  tier: "refined" },
  { id: "r_glass",        name: "Verre",             value: 10,  tier: "refined" },
  { id: "r_planks",       name: "Planches",          value: 8,   tier: "refined" },
  { id: "r_flint",        name: "Silex",             value: 4,   tier: "refined" },
  { id: "r_copper",       name: "Lingot de cuivre",  value: 40,  tier: "refined" },
  { id: "r_iron",         name: "Lingot de fer",     value: 60,  tier: "refined" },
  { id: "r_gold",         name: "Lingot d'or",       value: 120, tier: "refined" },
  { id: "r_redstone",     name: "Redstone",          value: 90,  tier: "refined" },
  { id: "r_lapis",        name: "Lapis-lazuli",      value: 110, tier: "refined" },
  { id: "r_emerald",      name: "Émeraude",          value: 250, tier: "refined" },
  { id: "r_diamond",      name: "Diamant",           value: 600, tier: "refined" },
];
// input block id -> output id (chains possible: cobblestone -> r_stone -> r_smooth_stone)
export const RECIPE = {
  cobblestone: "r_stone", r_stone: "r_smooth_stone", stone: "r_smooth_stone",
  sand: "r_glass", oak_log: "r_planks", gravel: "r_flint",
  copper_ore: "r_copper", iron_ore: "r_iron", gold_ore: "r_gold",
  redstone_ore: "r_redstone", lapis_ore: "r_lapis", emerald_ore: "r_emerald", diamond_ore: "r_diamond",
  // Cooking farm produce at the refineries (furnace/blast/factory): raw food -> cooked food.
  wheat: "bread", potato: "baked_potato", beef: "cooked_beef", porkchop: "cooked_porkchop",
  chicken_raw: "cooked_chicken", mutton: "cooked_mutton", rabbit_raw: "cooked_rabbit",
};
export const REFINERIES = [
  { id: "furnace", name: "Four",         rate: 0.3, baseCost: 1000,   growth: 1.15 },
  { id: "blast",   name: "Haut-fourneau", rate: 2,  baseCost: 12000,  growth: 1.15 },
  { id: "factory", name: "Usine",        rate: 12,  baseCost: 150000, growth: 1.15 },
];
export function refineryById(id) { return REFINERIES.find((r) => r.id === id); }
export function refineRate(refineries) {
  let c = 0; for (const r of REFINERIES) c += (refineries?.[r.id] || 0) * r.rate; return c;
}

// Cooked foods: refinery outputs of raw farm produce (all valid Minecraft item ids).
export const COOKED = [
  { id: "bread",           name: "Pain",            value: 6, tier: "refined" },
  { id: "baked_potato",    name: "Pomme de terre cuite", value: 6, tier: "refined" },
  { id: "cooked_beef",     name: "Steak",           value: 9, tier: "refined" },
  { id: "cooked_porkchop", name: "Côte de porc cuite", value: 9, tier: "refined" },
  { id: "cooked_chicken",  name: "Poulet cuit",     value: 8, tier: "refined" },
  { id: "cooked_mutton",   name: "Mouton cuit",     value: 8, tier: "refined" },
  { id: "cooked_rabbit",   name: "Lapin cuit",      value: 8, tier: "refined" },
];

// --- F-D: deep production chains (manufacturing) -------------------------
// Finished/intermediate goods (all valid Minecraft item ids → bridge to MC). Built by ASSEMBLERS from
// refined inputs via multi-input recipes with yields. The margin over raw ingots is thin ON PURPOSE:
// the real win is diversifying into separate markets (each product has its own saturation) — selling
// only raw ingots crashes that one market. Intermediates (stick) are auto-produced as needed.
export const PRODUCTS = [
  { id: "stick",           name: "Bâton",             value: 3,    tier: "product" },
  { id: "iron_bars",       name: "Barreaux de fer",   value: 26,   tier: "product" },
  { id: "rail",            name: "Rail",              value: 30,   tier: "product" },
  { id: "iron_door",       name: "Porte en fer",      value: 130,  tier: "product" },
  { id: "shears",          name: "Cisailles",         value: 140,  tier: "product" },
  { id: "iron_sword",      name: "Épée en fer",       value: 145,  tier: "product" },
  { id: "piston",          name: "Piston",            value: 240,  tier: "product" },
  { id: "iron_pickaxe",    name: "Pioche en fer",     value: 200,  tier: "product" },
  { id: "minecart",        name: "Wagonnet",          value: 320,  tier: "product" },
  { id: "compass",         name: "Boussole",          value: 360,  tier: "product" },
  { id: "hopper",          name: "Entonnoir",         value: 420,  tier: "product" },
  { id: "clock",           name: "Horloge",           value: 620,  tier: "product" },
  { id: "anvil",           name: "Enclume",           value: 800,  tier: "product" },
  { id: "diamond_pickaxe", name: "Pioche en diamant", value: 1900, tier: "product" },
];
// output id -> { needs: {inputId: qty}, yield } (yield = units produced per craft op, MC-style batches).
export const MANUFACTURE = {
  stick:           { needs: { r_planks: 1 }, yield: 4 },
  iron_bars:       { needs: { r_iron: 6 }, yield: 16 },
  rail:            { needs: { r_iron: 6, stick: 1 }, yield: 16 },
  iron_door:       { needs: { r_iron: 6 }, yield: 3 },
  shears:          { needs: { r_iron: 2 }, yield: 1 },
  iron_sword:      { needs: { r_iron: 2, stick: 1 }, yield: 1 },
  piston:          { needs: { r_planks: 3, r_stone: 4, r_iron: 1, r_redstone: 1 }, yield: 1 },
  iron_pickaxe:    { needs: { r_iron: 3, stick: 2 }, yield: 1 },
  minecart:        { needs: { r_iron: 5 }, yield: 1 },
  compass:         { needs: { r_iron: 4, r_redstone: 1 }, yield: 1 },
  hopper:          { needs: { r_iron: 5, r_planks: 8 }, yield: 1 },
  clock:           { needs: { r_gold: 4, r_redstone: 1 }, yield: 1 },
  anvil:           { needs: { r_iron: 12 }, yield: 1 },
  diamond_pickaxe: { needs: { r_diamond: 3, stick: 2 }, yield: 1 },
};
export const ASSEMBLERS = [
  { id: "workbench",  name: "Établi",                rate: 0.4, baseCost: 4000,   growth: 1.15 },
  { id: "press",      name: "Presse hydraulique",    rate: 2.5, baseCost: 35000,  growth: 1.15 },
  { id: "assembler",  name: "Chaîne d'assemblage",   rate: 14,  baseCost: 300000, growth: 1.15 },
];
export function assemblerById(id) { return ASSEMBLERS.find((a) => a.id === id); }
export function assembleRate(assemblers) { let c = 0; for (const a of ASSEMBLERS) c += (assemblers?.[a.id] || 0) * a.rate; return c; }

export function blockById(id) {
  return BLOCKS.find((b) => b.id === id) || REFINED.find((b) => b.id === id)
    || FARM_GOODS.find((b) => b.id === id) || COOKED.find((b) => b.id === id)
    || PRODUCTS.find((b) => b.id === id);
}

// --- P5: logistics (vehicles, fuel, shipments) ---------------------------
// cap = items/shipment, transitSec = real-world delay, fuel = consumed per shipment.
// Realistic logistics: 4 transport MODES, each a fixed (long, Clash-of-Clans-style) delivery TIME.
// Capacity ranks Bateau > Camion >> Avion > Fusée; speed ranks Fusée > Avion > Camion > Bateau.
// Each mode has a "petit" (cheap, low cap) and "grand" (pricey, high cap) size — SAME time within a mode.
// You can own several of any vehicle: each owned unit = one extra shipment in flight (more total space).
export const VEHICLES = [
  // 🚚 Camion — 24 h, gros volume, un peu plus rapide que le bateau
  { id: "camion_p", name: "Camionnette",     mode: "Camion", icon: "truck", cap: 384,  transitSec: 86400,  fuel: 12,  baseCost: 6000,    growth: 1.3 },
  { id: "camion_g", name: "Semi-remorque",   mode: "Camion", icon: "truck", cap: 1024, transitSec: 86400,  fuel: 24,  baseCost: 16000,   growth: 1.3 },
  // 🚢 Bateau — 48 h, capacité maximale mais le plus lent
  { id: "bateau_p", name: "Chaland",         mode: "Bateau", icon: "truck", cap: 1024, transitSec: 172800, fuel: 30,  baseCost: 30000,   growth: 1.3 },
  { id: "bateau_g", name: "Porte-conteneurs",mode: "Bateau", icon: "truck", cap: 2560, transitSec: 172800, fuel: 55,  baseCost: 70000,   growth: 1.3 },
  // ✈️ Avion — 12 h, peu de place mais rapide
  { id: "avion_p",  name: "Turbopropulseur", mode: "Avion",  icon: "truck", cap: 128,  transitSec: 43200,  fuel: 40,  baseCost: 55000,   growth: 1.3 },
  { id: "avion_g",  name: "Avion-cargo",     mode: "Avion",  icon: "truck", cap: 320,  transitSec: 43200,  fuel: 75,  baseCost: 130000,  growth: 1.3 },
  // 🚀 Fusée — 6 h, le moins de place mais le plus rapide
  { id: "fusee_p",  name: "Navette",         mode: "Fusée",  icon: "truck", cap: 96,   transitSec: 21600,  fuel: 80,  baseCost: 280000,  growth: 1.3 },
  { id: "fusee_g",  name: "Fusée lourde",    mode: "Fusée",  icon: "truck", cap: 192,  transitSec: 21600,  fuel: 150, baseCost: 600000,  growth: 1.3 },
];
export function vehicleById(id) { return VEHICLES.find((v) => v.id === id); }
export const FUEL_PRICE = 10; // coins per fuel unit

// --- Farm: agriculture (crops), livestock (ranches), mob farms -----------
// New tradeable goods produced over wall-clock time by farm facilities.
export const CROPS = [
  { id: "wheat",         name: "Blé",               value: 3,  tier: "crop" },
  { id: "carrot",        name: "Carotte",           value: 3,  tier: "crop" },
  { id: "potato",        name: "Pomme de terre",    value: 3,  tier: "crop" },
  { id: "beetroot",      name: "Betterave",         value: 4,  tier: "crop" },
  { id: "sugar_cane",    name: "Canne à sucre",     value: 4,  tier: "crop" },
  { id: "pumpkin",       name: "Citrouille",        value: 6,  tier: "crop" },
  { id: "cocoa_beans",   name: "Fèves de cacao",    value: 5,  tier: "crop" },
  { id: "sweet_berries", name: "Baies sucrées",     value: 4,  tier: "crop" },
  { id: "nether_wart",   name: "Verrue du Nether",  value: 12, tier: "crop" },
];
export const ANIMAL_DROPS = [
  { id: "egg",          name: "Œuf",                value: 3,  tier: "animal" },
  { id: "feather",      name: "Plume",              value: 2,  tier: "animal" },
  { id: "chicken_raw",  name: "Poulet cru",         value: 4,  tier: "animal" },
  { id: "porkchop",     name: "Côte de porc",       value: 5,  tier: "animal" },
  { id: "mutton",       name: "Mouton cru",         value: 4,  tier: "animal" },
  { id: "wool",         name: "Laine",              value: 6,  tier: "animal" },
  { id: "beef",         name: "Bœuf",               value: 5,  tier: "animal" },
  { id: "leather",      name: "Cuir",               value: 10, tier: "animal" },
  { id: "milk",         name: "Lait",               value: 10, tier: "animal" },
  { id: "rabbit_raw",   name: "Lapin cru",          value: 4,  tier: "animal" },
  { id: "rabbit_hide",  name: "Peau de lapin",      value: 6,  tier: "animal" },
  { id: "rabbit_foot",  name: "Patte de lapin",     value: 40, tier: "animal" },
  { id: "honeycomb",    name: "Rayon de miel",      value: 10, tier: "animal" },
  { id: "honey_bottle", name: "Bouteille de miel",  value: 8,  tier: "animal" },
];
export const MOB_DROPS = [
  { id: "rotten_flesh",          name: "Chair putréfiée",        value: 2,   tier: "mob" },
  { id: "bone",                  name: "Os",                     value: 3,   tier: "mob" },
  { id: "arrow",                 name: "Flèche",                 value: 2,   tier: "mob" },
  { id: "string",                name: "Ficelle",                value: 3,   tier: "mob" },
  { id: "spider_eye",            name: "Œil d'araignée",         value: 6,   tier: "mob" },
  { id: "gunpowder",             name: "Poudre à canon",         value: 8,   tier: "mob" },
  { id: "slime_ball",            name: "Boule de slime",         value: 10,  tier: "mob" },
  { id: "magma_cream",           name: "Crème de magma",         value: 20,  tier: "mob" },
  { id: "prismarine_shard",      name: "Éclat de prismarine",    value: 12,  tier: "mob" },
  { id: "prismarine_crystals",   name: "Cristaux de prismarine", value: 18,  tier: "mob" },
  { id: "phantom_membrane",      name: "Membrane de Phantom",    value: 30,  tier: "mob" },
  { id: "ender_pearl",           name: "Perle de l'Ender",       value: 40,  tier: "mob" },
  { id: "blaze_rod",             name: "Bâton de Blaze",         value: 50,  tier: "mob" },
  { id: "nautilus_shell",        name: "Coquille de nautile",    value: 60,  tier: "mob" },
  { id: "ghast_tear",            name: "Larme de Ghast",         value: 80,  tier: "mob" },
  { id: "shulker_shell",         name: "Carapace de Shulker",    value: 250, tier: "mob" },
  { id: "wither_skeleton_skull", name: "Tête de Wither squelette", value: 400, tier: "mob" },
];
export const FARM_GOODS = [...CROPS, ...ANIMAL_DROPS, ...MOB_DROPS];

// Facilities: own N, each produces its good(s) at rate × N (lazy accrual, like machines).
export const CROP_FARMS = [
  { id: "wheat_field",   name: "Champ de blé",         good: "wheat",       rate: 0.6, baseCost: 300,    growth: 1.14 },
  { id: "carrot_field",  name: "Champ de carottes",    good: "carrot",      rate: 0.6, baseCost: 400,    growth: 1.14 },
  { id: "potato_field",  name: "Champ de patates",     good: "potato",      rate: 0.6, baseCost: 400,    growth: 1.14 },
  { id: "beet_field",    name: "Champ de betteraves",  good: "beetroot",    rate: 0.5, baseCost: 800,    growth: 1.14 },
  { id: "cane_farm",     name: "Plantation de canne",  good: "sugar_cane",  rate: 0.5, baseCost: 1800,   growth: 1.14 },
  { id: "pumpkin_field", name: "Champ de citrouilles", good: "pumpkin",     rate: 0.4, baseCost: 4000,   growth: 1.14 },
  { id: "cocoa_farm",    name: "Plantation de cacao",  good: "cocoa_beans", rate: 0.4, baseCost: 7000,   growth: 1.14 },
  { id: "wart_farm",     name: "Ferme de verrues",     good: "nether_wart", rate: 0.3, baseCost: 25000,  growth: 1.14 },
];
// Ranches consume feed (crops); output is scaled by feed coverage. drops = [{good, rate}].
export const RANCHES = [
  { id: "henhouse",  name: "Poulailler", feed: 0.4, baseCost: 600,   growth: 1.14, drops: [{ good: "egg", rate: 0.5 }, { good: "feather", rate: 0.3 }, { good: "chicken_raw", rate: 0.15 }] },
  { id: "piggery",   name: "Porcherie",  feed: 0.6, baseCost: 2500,  growth: 1.14, drops: [{ good: "porkchop", rate: 0.5 }] },
  { id: "sheepfold", name: "Bergerie",   feed: 0.6, baseCost: 4000,  growth: 1.14, drops: [{ good: "wool", rate: 0.45 }, { good: "mutton", rate: 0.3 }] },
  { id: "cowshed",   name: "Étable",     feed: 0.8, baseCost: 9000,  growth: 1.14, drops: [{ good: "beef", rate: 0.4 }, { good: "leather", rate: 0.3 }, { good: "milk", rate: 0.2 }] },
  { id: "hutch",     name: "Clapier",    feed: 0.5, baseCost: 15000, growth: 1.14, drops: [{ good: "rabbit_raw", rate: 0.35 }, { good: "rabbit_hide", rate: 0.3 }, { good: "rabbit_foot", rate: 0.02 }] },
  { id: "apiary",    name: "Rucher",     feed: 0.3, baseCost: 30000, growth: 1.14, drops: [{ good: "honeycomb", rate: 0.3 }, { good: "honey_bottle", rate: 0.25 }] },
];
// Mob farms need no feed (hostile mobs spawn freely); high build cost, high-value drops.
export const MOB_FARMS = [
  { id: "zombie_farm",   name: "Ferme à zombies",           baseCost: 5000,    growth: 1.15, drops: [{ good: "rotten_flesh", rate: 0.8 }] },
  { id: "skeleton_farm", name: "Ferme à squelettes",        baseCost: 8000,    growth: 1.15, drops: [{ good: "bone", rate: 0.6 }, { good: "arrow", rate: 0.5 }] },
  { id: "spider_farm",   name: "Ferme à araignées",         baseCost: 12000,   growth: 1.15, drops: [{ good: "string", rate: 0.6 }, { good: "spider_eye", rate: 0.25 }] },
  { id: "creeper_farm",  name: "Ferme à creepers",          baseCost: 25000,   growth: 1.15, drops: [{ good: "gunpowder", rate: 0.4 }] },
  { id: "slime_farm",    name: "Ferme à slimes",            baseCost: 40000,   growth: 1.15, drops: [{ good: "slime_ball", rate: 0.4 }] },
  { id: "magma_farm",    name: "Ferme à cubes de magma",    baseCost: 70000,   growth: 1.15, drops: [{ good: "magma_cream", rate: 0.3 }] },
  { id: "guardian_farm", name: "Ferme à guardians",         baseCost: 120000,  growth: 1.15, drops: [{ good: "prismarine_shard", rate: 0.4 }, { good: "prismarine_crystals", rate: 0.2 }] },
  { id: "phantom_farm",  name: "Ferme à phantoms",          baseCost: 180000,  growth: 1.15, drops: [{ good: "phantom_membrane", rate: 0.2 }] },
  { id: "enderman_farm", name: "Ferme à endermen",          baseCost: 250000,  growth: 1.15, drops: [{ good: "ender_pearl", rate: 0.25 }] },
  { id: "blaze_farm",    name: "Ferme à blazes",            baseCost: 350000,  growth: 1.15, drops: [{ good: "blaze_rod", rate: 0.25 }] },
  { id: "drowned_farm",  name: "Ferme à noyés",             baseCost: 600000,  growth: 1.15, drops: [{ good: "nautilus_shell", rate: 0.1 }, { good: "rotten_flesh", rate: 0.3 }] },
  { id: "ghast_farm",    name: "Ferme à Ghasts",            baseCost: 900000,  growth: 1.15, drops: [{ good: "ghast_tear", rate: 0.08 }, { good: "gunpowder", rate: 0.2 }] },
  { id: "wither_farm",   name: "Ferme à Wither-squelettes", baseCost: 1500000, growth: 1.15, drops: [{ good: "bone", rate: 0.4 }, { good: "wither_skeleton_skull", rate: 0.03 }] },
  { id: "shulker_farm",  name: "Ferme à Shulkers",          baseCost: 3000000, growth: 1.15, drops: [{ good: "shulker_shell", rate: 0.05 }] },
];

export function farmFacilityById(id) {
  return CROP_FARMS.find((f) => f.id === id) || RANCHES.find((r) => r.id === id) || MOB_FARMS.find((m) => m.id === id);
}
export function cropRateTotal(fields) { let c = 0; for (const f of CROP_FARMS) c += (fields?.[f.id] || 0) * f.rate; return c; }
export function appetiteTotal(ranches) { let a = 0; for (const r of RANCHES) a += (ranches?.[r.id] || 0) * r.feed; return a; }
export function feedCoverage(fields, ranches) {
  const ap = appetiteTotal(ranches);
  if (ap <= 0) return 1;
  return Math.min(1, cropRateTotal(fields) / ap);
}
export function feedMult(cov) { return 0.3 + 0.7 * cov; } // underfed animals still produce 30%

// Pick a random block from a zone's pool, weighted by each block's spawn weight.
export function pickRandomBlock(zone = DEFAULT_ZONE) {
  let pool = BLOCKS.filter((b) => b.zone === zone);
  if (pool.length === 0) pool = BLOCKS;
  const total = pool.reduce((s, b) => s + (b.weight || 1), 0);
  let roll = Math.random() * total;
  for (const b of pool) { roll -= (b.weight || 1); if (roll < 0) return b.id; }
  return pool[pool.length - 1].id;
}
// Spawn probability (%) of a block within its zone — for display.
export function spawnPercent(block, zone) {
  const z = zone || block.zone;
  const pool = BLOCKS.filter((b) => b.zone === z);
  const total = pool.reduce((s, b) => s + (b.weight || 1), 0);
  return total > 0 ? ((block.weight || 1) / total) * 100 : 0;
}
export function validZone(z) { return ZONE_IDS.has(z) ? z : DEFAULT_ZONE; }

export function breakSeconds(block, pick, efficiency = 0) {
  const canHarvest = pick.harvest >= block.req;
  let speed = pick.mult;
  if (efficiency > 0) speed += efficiency * efficiency + 1;
  const dmg = speed / block.hardness / (canHarvest ? 30 : 100);
  const ticks = Math.max(1, Math.ceil(1 / dmg));
  return { seconds: ticks / 20, canHarvest };
}

// --- P2: machines (auto-miners) + upgrades + idle ------------------------
export const MACHINES = [
  { id: "hand",      name: "Foreuse à main",      rate: 0.5, baseCost: 50,      growth: 1.15 },
  { id: "electric",  name: "Foreuse électrique",  rate: 3,   baseCost: 600,     growth: 1.15 },
  { id: "excavator", name: "Excavatrice",         rate: 15,  baseCost: 7000,    growth: 1.15 },
  { id: "quarry",    name: "Carrière (Quarry)",   rate: 80,  baseCost: 80000,   growth: 1.15 },
  { id: "laser",     name: "Foreuse laser",       rate: 400, baseCost: 1000000, growth: 1.15 },
];
export function machineById(id) { return MACHINES.find((m) => m.id === id); }
export function machineCost(machine, owned) { return Math.ceil(machine.baseCost * Math.pow(machine.growth, owned)); }

// --- Operating costs (real management: income is NET, not gross) -----------
// Electricity/maintenance per machine, billed PER REAL DAY (a daily invoice, not a per-second drain).
export const MACHINE_UPKEEP = { hand: 30, electric: 200, excavator: 1000, quarry: 5500, laser: 30000 };
export function machineUpkeep(machines) {
  let c = 0; for (const m of MACHINES) c += (machines?.[m.id] || 0) * (MACHINE_UPKEEP[m.id] || 0); return c;
}

export const UPGRADES = {
  efficiency: { max: 5, baseCost: 500,  growth: 4, label: "Efficacité" },
  fortune:    { max: 3, baseCost: 1000, growth: 5, label: "Fortune" },
};
export function upgradeCost(type, level) {
  const u = UPGRADES[type];
  return Math.ceil(u.baseCost * Math.pow(u.growth, level));
}
export function coinMult(fortune) { return 1 + 0.34 * (fortune || 0); }
export function machineRate(machines, fortune) {
  let base = 0;
  for (const m of MACHINES) base += (machines?.[m.id] || 0) * m.rate;
  return base * coinMult(fortune);
}
export const OFFLINE_CAP_MS = 4 * 3600 * 1000; // idle credited for at most 4h offline

// --- F-E: R&D / tech tree -------------------------------------------------
// Labs generate research points over time; techs (4 branches, with prerequisites) spend them on
// permanent global bonuses: production, sell price, lower machine charges, faster research.
export const LAB = { id: "lab", name: "Laboratoire de R&D", rate: 0.12, baseCost: 15000, growth: 1.18 };
export function labCost(owned) { return Math.ceil(LAB.baseCost * Math.pow(LAB.growth, owned)); }
export function labRate(labs) { return (labs || 0) * LAB.rate; } // research points/s
export const TECHS = [
  { id: "A1", branch: "Automatisation", name: "Automatisation I",   desc: "+15% production",            cost: 50,  req: [],                 effect: { prod: 0.15 } },
  { id: "A2", branch: "Automatisation", name: "Automatisation II",  desc: "+25% production",            cost: 160, req: ["A1"],             effect: { prod: 0.25 } },
  { id: "A3", branch: "Automatisation", name: "Automatisation III", desc: "+40% production",            cost: 600, req: ["A2"],             effect: { prod: 0.40 } },
  { id: "M1", branch: "Marché",         name: "Négoce I",           desc: "+10% prix de vente",         cost: 60,  req: [],                 effect: { price: 0.10 } },
  { id: "M2", branch: "Marché",         name: "Négoce II",          desc: "+20% prix de vente",         cost: 190, req: ["M1"],             effect: { price: 0.20 } },
  { id: "M3", branch: "Marché",         name: "Négoce III",         desc: "+35% prix de vente",         cost: 650, req: ["M2"],             effect: { price: 0.35 } },
  { id: "E1", branch: "Ingénierie",     name: "Ingénierie I",       desc: "−15% charges machines",      cost: 80,  req: [],                 effect: { upkeepCut: 0.15 } },
  { id: "E2", branch: "Ingénierie",     name: "Ingénierie II",      desc: "−15% charges (cumul −30%)",  cost: 260, req: ["E1"],             effect: { upkeepCut: 0.15 } },
  { id: "E3", branch: "Ingénierie",     name: "Ingénierie III",     desc: "−15% charges (cumul −45%)",  cost: 720, req: ["E2"],             effect: { upkeepCut: 0.15 } },
  { id: "S1", branch: "Science",        name: "Science I",          desc: "+50% vitesse de recherche",  cost: 40,  req: [],                 effect: { research: 0.5 } },
  { id: "S2", branch: "Science",        name: "Science II",         desc: "+100% vitesse de recherche", cost: 220, req: ["S1"],             effect: { research: 1.0 } },
  { id: "S3", branch: "Science",        name: "Synergie",           desc: "+20% prod & +10% prix",      cost: 850, req: ["S2", "A2", "M2"], effect: { prod: 0.20, price: 0.10 } },
];
export function techById(id) { return TECHS.find((t) => t.id === id); }
export function techUnlockable(id, unlocks) {
  const t = techById(id); if (!t) return false;
  const u = new Set(unlocks || []);
  if (u.has(id)) return false;
  return t.req.every((r) => u.has(r));
}
export function techBonuses(unlocks) {
  const u = new Set(unlocks || []);
  let prod = 0, price = 0, upkeepCut = 0, research = 0;
  for (const t of TECHS) if (u.has(t.id)) { const e = t.effect || {}; prod += e.prod || 0; price += e.price || 0; upkeepCut += e.upkeepCut || 0; research += e.research || 0; }
  return { prodMult: 1 + prod, priceMult: 1 + price, upkeepMult: Math.max(0.4, 1 - upkeepCut), researchMult: 1 + research };
}

// --- Bank loans: voluntary cash now, repaid with interest (cheaper than the 4%/day overdraft) ---
export const LOAN_INTEREST = 0.015;                       // 1.5% per real day on the outstanding loan
export const LOANS = [25000, 100000, 500000, 2000000];    // borrowable amounts
export function creditLimit(machines, workers, refineries) {
  const units = Object.values(machines || {}).reduce((a, b) => a + b, 0)
    + (workers || 0) + Object.values(refineries || {}).reduce((a, b) => a + b, 0);
  return 200000 + units * 25000;                          // bigger operation = more collateral
}

// --- P3: management (workers, housing, quality of life) ------------------
export const HOUSING = [
  { id: "tent",      name: "Tente",       cap: 2,   baseCost: 200,    growth: 1.12 },
  { id: "house",     name: "Maison",      cap: 6,   baseCost: 2000,   growth: 1.12 },
  { id: "apartment", name: "Appartement", cap: 25,  baseCost: 25000,  growth: 1.12 },
  { id: "tower",     name: "Tour",        cap: 100, baseCost: 300000, growth: 1.12 },
];
export const AMENITIES = [
  { id: "canteen", name: "Cantine",  cov: 5,  baseCost: 1500,  growth: 1.12 },
  { id: "park",    name: "Parc",     cov: 8,  baseCost: 6000,  growth: 1.12 },
  { id: "clinic",  name: "Clinique", cov: 15, baseCost: 40000, growth: 1.12 },
];
// --- Storage: finite warehouse capacity. Mined blocks overflow (are lost) when full → you must sell. ---
export const STORAGE_BASE = 4000;
export const WAREHOUSES = [
  { id: "crate", name: "Caisses",            cap: 4000,   baseCost: 1500,   growth: 1.16 },
  { id: "depot", name: "Hangar",             cap: 20000,  baseCost: 12000,  growth: 1.16 },
  { id: "silo",  name: "Silo industriel",    cap: 100000, baseCost: 90000,  growth: 1.16 },
  { id: "hub",   name: "Centre logistique",  cap: 600000, baseCost: 700000, growth: 1.16 },
];
export function warehouseById(id) { return WAREHOUSES.find((w) => w.id === id); }
export function storageCapacity(warehouses) {
  let c = STORAGE_BASE; for (const w of WAREHOUSES) c += (warehouses?.[w.id] || 0) * w.cap; return c;
}

export const WORKER_OUTPUT = 2.4;     // blocks/s per worker at full morale (auto-mining)
export const WORKER_WAGE = 180;       // base salary PER REAL DAY per worker (scaled by the wage level)
export const WORKER_BASE_COST = 150;
export const WORKER_GROWTH = 1.08;
// Wage level: the player sets how generously workers are paid. Higher pay costs more but lifts morale
// (a second lever besides comfort to prevent/end a strike); lower pay saves money but tanks morale.
export const WAGE_MIN = 0.6, WAGE_MAX = 2.0, WAGE_DEFAULT = 1.0;
export function clampWage(w) { return Math.max(WAGE_MIN, Math.min(WAGE_MAX, Number(w) || WAGE_DEFAULT)); }
export function wageBonus(wageLevel) { return (clampWage(wageLevel) - 1) * 0.5; } // ±0.2 / +0.5 morale swing
export function workerWageTotal(workers, wageLevel) { return Math.round((workers || 0) * WORKER_WAGE * clampWage(wageLevel)); }
// Refineries burn fuel: a daily cost while owned (must be fed with goods to pay off).
export const REFINERY_UPKEEP = { furnace: 80, blast: 500, factory: 3500 };
export function refineryUpkeep(refineries) {
  let c = 0; for (const r of REFINERIES) c += (refineries?.[r.id] || 0) * (REFINERY_UPKEEP[r.id] || 0); return c;
}

export function housingById(id) { return HOUSING.find((h) => h.id === id); }
export function amenityById(id) { return AMENITIES.find((a) => a.id === id); }
export function costOf(base, growth, owned) { return Math.ceil(base * Math.pow(growth, owned)); }
export function workerHireCost(workers) { return Math.ceil(WORKER_BASE_COST * Math.pow(WORKER_GROWTH, workers)); }

export function housingCapacity(housing) {
  let c = 0; for (const h of HOUSING) c += (housing?.[h.id] || 0) * h.cap; return c;
}
export function amenityCoverage(amenities) {
  let c = 0; for (const a of AMENITIES) c += (amenities?.[a.id] || 0) * a.cov; return c;
}
export function qol(workers, amenities) {
  if (!workers || workers <= 0) return 1;
  return Math.min(1, amenityCoverage(amenities) / workers);
}
export function prodMult(q) { return 0.4 + 0.6 * q; } // morale 0 -> 40% output, morale 1 -> 100%

// MORALE unifies comfort (amenities) AND pay (wage level). It drives productivity and strikes.
export function morale(workers, amenities, wageLevel) {
  if (!workers || workers <= 0) return 1;
  return Math.max(0, Math.min(1, qol(workers, amenities) + wageBonus(wageLevel)));
}
// Strike: when morale falls below the threshold, workers walk out and produce NOTHING (but wages are
// still owed → a strike drains money for zero output). End it by adding comfort OR raising the wage.
export const STRIKE_QOL = 0.35;
export function onStrike(workers, amenities, wageLevel) {
  return (workers || 0) > 0 && morale(workers, amenities, wageLevel) < STRIKE_QOL;
}
export function workerProdMult(workers, amenities, wageLevel) {
  return onStrike(workers, amenities, wageLevel) ? 0 : prodMult(morale(workers, amenities, wageLevel));
}

// Auto-mining output in BLOCKS/s (NOT coins) — machines + workers (morale-modulated). Money is NEVER
// created passively: these blocks land in the Sac and must be SOLD. Operating costs still drain coins.
export function productionRate(machines, workers, amenities, wageLevel) {
  let machineBase = 0;
  for (const m of MACHINES) machineBase += (machines?.[m.id] || 0) * m.rate;
  const workerBase = (workers || 0) * WORKER_OUTPUT * workerProdMult(workers, amenities, wageLevel);
  return machineBase + workerBase;
}
// Finances: blocks/s mined (income source = selling them) vs coins/s of operating costs (a drain).
export function finances(machines, workers, amenities, refineries, wageLevel) {
  const blocks = productionRate(machines, workers, amenities, wageLevel);
  const upkeep = machineUpkeep(machines);
  const wages = workerWageTotal(workers, wageLevel);
  const fuel = refineryUpkeep(refineries || {});
  const costs = upkeep + wages + fuel;
  return { blocks, upkeep, wages, fuel, costs, cash: -costs };
}

// --- Dynamic market: selling a good depresses its price; it recovers over time ---
// Forces diversifying what you sell and refining low-value goods (no infinite dumping).
export const MARKET = { scale: 280, floor: 0.12, halfLifeMs: 25 * 60 * 1000 };
export function decaySat(sat, t, now) {
  if (!sat || !t) return 0;
  return sat * Math.pow(0.5, Math.max(0, now - t) / MARKET.halfLifeMs);
}
// Price multiplier at a given saturation level (1 = full base price).
export function priceFactor(sat) { return Math.max(MARKET.floor, 1 / (1 + sat)); }
// Sell `qty` units of a base-value good at current saturation; integrates the falling price
// across the batch. Returns { revenue, newSat }.
export function marketSell(baseValue, qty, sat) {
  const s0 = sat, s1 = sat + qty / MARKET.scale;
  let f = (s1 - s0 < 1e-9) ? 1 / (1 + s0) : Math.log((1 + s1) / (1 + s0)) / (s1 - s0);
  f = Math.max(MARKET.floor, f);
  return { revenue: Math.floor(baseValue * qty * f), newSat: s1 };
}

// --- Timed events & crises: temporary global modifiers, often telegraphed before they hit ---
// Market crash/boom shift every price for a window; breakdowns/bonanzas shift production.
export const TIMED_EVENTS = [
  { type: "crash",     emoji: "📉", label: "Krach du marché",     priceMult: 0.55, telegraph: true,  leadMinH: 2, leadMaxH: 6, durMinH: 4, durMaxH: 10 },
  { type: "boom",      emoji: "📈", label: "Flambée des cours",   priceMult: 1.6,  telegraph: true,  leadMinH: 2, leadMaxH: 6, durMinH: 3, durMaxH: 8 },
  { type: "breakdown", emoji: "🛠️", label: "Avarie d'équipement", prodMult: 0.55,  telegraph: false, durMinH: 2, durMaxH: 6 },
  { type: "bonanza",   emoji: "💎", label: "Filon exceptionnel",  prodMult: 1.5,   telegraph: false, durMinH: 2, durMaxH: 6 },
];
const H = 3600 * 1000;
export function rollTimedEvent(now) {
  const e = TIMED_EVENTS[Math.floor(Math.random() * TIMED_EVENTS.length)];
  const lead = e.telegraph ? (e.leadMinH + Math.random() * (e.leadMaxH - e.leadMinH)) * H : 0;
  const dur = (e.durMinH + Math.random() * (e.durMaxH - e.durMinH)) * H;
  const start = now + lead;
  return { type: e.type, emoji: e.emoji, label: e.label, start, until: start + dur,
           priceMult: e.priceMult || 1, prodMult: e.prodMult || 1 };
}
// --- F-F: market contracts — fixed-price timed orders (premium over spot, penalty if missed) ---
// Goods that buyers commission. Picked weighted-ish at random; qty/reward scale with the good's value.
export const CONTRACT_GOODS = [
  "coal", "iron_ore", "copper_ore", "gold_ore", "redstone_ore", "lapis_ore", "diamond_ore",
  "r_iron", "r_gold", "r_copper", "r_redstone", "r_diamond",
  "rail", "iron_bars", "iron_pickaxe", "minecart", "hopper", "clock",
  "wheat", "beef", "wool", "leather", "bone", "gunpowder", "ender_pearl", "blaze_rod",
];
// Build one contract offer for a good of base value `value`. Returns {qty, reward, penalty}.
export function genContractTerms(value, now) {
  const v = Math.max(1, value);
  let qty;
  if (v < 10) qty = 500 + Math.floor(Math.random() * 2500);
  else if (v < 100) qty = 100 + Math.floor(Math.random() * 700);
  else qty = 20 + Math.floor(Math.random() * 180);
  const premium = 1.3 + Math.random() * 0.5;             // 1.3×–1.8× spot value
  const reward = Math.floor(qty * v * premium);
  const penalty = Math.floor(reward * 0.4);              // miss the deadline → eat 40% of the reward
  return { qty, reward, penalty };
}
export const CONTRACT_OFFER_TTL_MS = 36 * 3600 * 1000;  // an offer stays on the board ~1.5 days
export const CONTRACT_DEADLINE_MS = 3 * 24 * 3600 * 1000; // once accepted, deliver within 3 days

// --- F-G: the City — a buyer that levels up as you supply it, unlocking better contracts/prices ---
// Bulk buyer at 85% of spot but with NO saturation (vs the spot market that crashes on volume) → dumping
// to the City beats crashing the market. Supplying grows the City, which boosts contract rewards & prices
// and reveals new demanded goods. The real value is long-term (leveling the market), not the cash.
export const CITY_DEMAND_ORDER = [
  "cobblestone", "coal", "iron_ore", "r_iron", "wheat", "copper_ore", "r_copper", "gold_ore", "r_gold",
  "rail", "redstone_ore", "r_redstone", "beef", "wool", "diamond_ore", "r_diamond", "iron_pickaxe",
  "minecart", "ender_pearl", "clock", "blaze_rod", "diamond_pickaxe",
];
export const CITY_BUY_FACTOR = 0.85;
export function cityXpToNext(level) { return Math.floor(5000 * Math.pow(1.6, (level || 1) - 1)); }
export function cityDemands(level) { return CITY_DEMAND_ORDER.slice(0, Math.min(CITY_DEMAND_ORDER.length, 3 + ((level || 1) - 1))); }
export function citySellMult(level) { return 1 + 0.01 * ((level || 1) - 1); }   // small global spot-price bonus
export function cityRewardMult(level) { return 1 + 0.03 * ((level || 1) - 1); } // contracts pay more as the City grows

// --- F-I: AI competitors — rival miners flood certain goods, pushing THOSE spot prices down ---
// They rotate targets over time, so the strategic answer is to diversify (sell what they aren't flooding)
// or route via the City/contracts (which bypass the spot market). A marketing campaign pushes them back.
export const COMPETITOR_NAMES = ["DeepRock SARL", "NetherCorp", "BedrockExtract", "OreLords Inc.", "MagmaDrill", "EnderMining Co.", "CubicResources", "PixelOre Ltd"];
export const COMPETITOR_GOODS = CONTRACT_GOODS; // same basket of common sellables
function randGood() { return COMPETITOR_GOODS[Math.floor(Math.random() * COMPETITOR_GOODS.length)]; }
export function genCompetitors() {
  const names = [...COMPETITOR_NAMES].sort(() => Math.random() - 0.5).slice(0, 4);
  return names.map((n) => ({ name: n, good: randGood(), share: 0.2 + Math.random() * 0.3 }));
}
export function evolveCompetitors(comps) {
  return (comps || []).map((c) => ({
    name: c.name,
    good: Math.random() < 0.25 ? randGood() : c.good,                         // sometimes pivot to a new good
    share: Math.max(0.1, Math.min(0.7, Number(c.share) + (Math.random() - 0.5) * 0.2)),
  }));
}
// Per-good spot-price multiplier from competition (1 = no pressure, down to 0.3 when heavily flooded).
export function compPriceMult(good, comps) {
  let s = 0; for (const c of (comps || [])) if (c.good === good) s += Number(c.share) || 0;
  return Math.max(0.3, 1 - s * 0.5);
}

export function pruneTimed(timed, now) { return (timed || []).filter((t) => now < Number(t.until)); }
export function activeTimed(timed, now) { return (timed || []).filter((t) => now >= Number(t.start) && now < Number(t.until)); }
export function upcomingTimed(timed, now) { return (timed || []).filter((t) => now < Number(t.start)); }
export function timedPriceMult(timed, now) { return activeTimed(timed, now).reduce((m, t) => m * (Number(t.priceMult) || 1), 1); }
export function timedProdMult(timed, now) { return activeTimed(timed, now).reduce((m, t) => m * (Number(t.prodMult) || 1), 1); }

// A2 — Achievements with a global production bonus (Cookie-Clicker style: collecting is a strategy).
// check(ctx) where ctx = { blocks, earned, sold, nMach, nRef, pickIndex, cityLevel, techs, techTotal }.
export const ACHIEVEMENTS = [
  { id: "mine1k",   name: "Mineur",            desc: "Miner 1 000 blocs",                bonus: 0.01, check: (c) => c.blocks >= 1e3 },
  { id: "mine10k",  name: "Mineur confirmé",   desc: "Miner 10 000 blocs",               bonus: 0.02, check: (c) => c.blocks >= 1e4 },
  { id: "mine100k", name: "Foreur",            desc: "Miner 100 000 blocs",              bonus: 0.03, check: (c) => c.blocks >= 1e5 },
  { id: "mine1m",   name: "Maître mineur",     desc: "Miner 1 million de blocs",         bonus: 0.05, check: (c) => c.blocks >= 1e6 },
  { id: "earn1k",   name: "Premier salaire",   desc: "Gagner 1 000 pièces au total",     bonus: 0.01, check: (c) => c.earned >= 1e3 },
  { id: "earn100k", name: "Entrepreneur",      desc: "Gagner 100 000 pièces au total",   bonus: 0.02, check: (c) => c.earned >= 1e5 },
  { id: "earn1m",   name: "Magnat",            desc: "Gagner 1 million au total",        bonus: 0.03, check: (c) => c.earned >= 1e6 },
  { id: "earn100m", name: "Empire minier",     desc: "Gagner 100 millions au total",     bonus: 0.05, check: (c) => c.earned >= 1e8 },
  { id: "mach1",    name: "Automatisation",    desc: "Acheter ta 1ère machine",          bonus: 0.01, check: (c) => c.nMach >= 1 },
  { id: "mach10",   name: "Flotte de foreuses",desc: "Posséder 10 machines",             bonus: 0.03, check: (c) => c.nMach >= 10 },
  { id: "refine1",  name: "Industriel",        desc: "Construire ta 1ère usine",         bonus: 0.02, check: (c) => c.nRef >= 1 },
  { id: "picknether",name:"Pioche ultime",     desc: "Obtenir la pioche en netherite",   bonus: 0.03, check: (c) => c.pickIndex >= 5 },
  { id: "city5",    name: "Bienfaiteur",       desc: "Faire monter la Ville au niveau 5",bonus: 0.03, check: (c) => c.cityLevel >= 5 },
  { id: "city10",   name: "Métropole",         desc: "Ville niveau 10",                  bonus: 0.05, check: (c) => c.cityLevel >= 10 },
  { id: "alltech",  name: "Génie",             desc: "Débloquer toutes les technologies",bonus: 0.05, check: (c) => c.techs >= c.techTotal },
];

// ===== Paquet B — Prestige / Héritage (endgame meta-layer) =====
// Meta-currency "Héritage" earned by ascending. Monotonic with all-time earnings (Cookie Clicker model):
// potential = floor(cbrt(stat_earned / SCALE)); a prestige grants (potential - already-claimed).
export const HERITAGE_SCALE = 1_000_000;
export const heritagePotential = (statEarned) => Math.floor(Math.cbrt(Math.max(0, Number(statEarned || 0)) / HERITAGE_SCALE));

// B7 meta-tree + B9 gating: each node costs spendable Héritage and unlocks at a lifetime-claimed threshold `req`.
// eff multipliers fold into the global stacks (prod/price/upkeep/research).
export const HERITAGE_UPGRADES = [
  { id: "tools",      name: "Outils ancestraux",   desc: "+50% production",          icon: "pick",     cost: 1,  req: 0,  eff: { prod: 1.5 } },
  { id: "market",     name: "Comptoir familial",   desc: "+40% prix de vente",       icon: "coins",    cost: 1,  req: 0,  eff: { price: 1.4 } },
  { id: "logi",       name: "Logistique héritée",  desc: "−25% charges",             icon: "truck",    cost: 2,  req: 1,  eff: { upkeep: 0.75 } },
  { id: "cadence",    name: "Cadence héritée",     desc: "+60% production",          icon: "factory",  cost: 3,  req: 2,  eff: { prod: 1.6 } },
  { id: "labo",       name: "Savoir transmis",     desc: "×2 vitesse de recherche",  icon: "research", cost: 3,  req: 3,  eff: { research: 2 } },
  { id: "empire",     name: "Empire familial",     desc: "×2 production",            icon: "city",     cost: 6,  req: 6,  eff: { prod: 2 } },
  { id: "dynastie",   name: "Dynastie marchande",  desc: "×2 prix de vente",         icon: "sales",    cost: 10, req: 12, eff: { price: 2 } },
  { id: "singularite",name: "Singularité",         desc: "×3 production",            icon: "party",    cost: 18, req: 20, eff: { prod: 3 } },
];

// B8 voies/factions: chosen at EACH prestige, rewrites which existing systems explode → replays content.
export const HERITAGE_PATHS = [
  { id: "industrie", name: "Industrie", icon: "factory",  desc: "×2 production — mine et usine à plein régime",        eff: { prod: 2 } },
  { id: "negoce",    name: "Négoce",    icon: "coins",    desc: "×2 prix de vente — le marché t'appartient",          eff: { price: 2 } },
  { id: "tech",      name: "Tech",      icon: "research", desc: "+30% production & ×3 recherche — la science d'abord",eff: { prod: 1.3, research: 3 } },
  { id: "agro",      name: "Agro",      icon: "crops",    desc: "+50% production & −40% charges — exploitation sobre", eff: { prod: 1.5, upkeep: 0.6 } },
];

// Fold owned upgrades + active path into one multiplier set. Pure; safe to call anywhere.
export function heritageMods(upgrades, pathId) {
  const owned = new Set(Array.isArray(upgrades) ? upgrades : []);
  const m = { prod: 1, price: 1, upkeep: 1, research: 1 };
  for (const u of HERITAGE_UPGRADES) if (owned.has(u.id)) for (const k in u.eff) m[k] *= u.eff[k];
  const path = HERITAGE_PATHS.find((p) => p.id === pathId);
  if (path) for (const k in path.eff) m[k] *= path.eff[k];
  return m;
}

// ===== Paquet C — confort & profondeur =====
// C10: optional automation modules, bought once with coins, then toggled. Framed as progression rewards.
export const AUTOMATIONS = [
  { id: "autosell",     name: "Vente automatique",   desc: "Vend le surplus dès que le stockage est presque plein", icon: "coins",    cost: 75_000 },
  { id: "autogold",     name: "Drone à filons",      desc: "Ramasse les filons d'or tout seul",                     icon: "gem",      cost: 250_000 },
  { id: "autocontract", name: "Bureau des contrats", desc: "Honore automatiquement les contrats réalisables",       icon: "contract", cost: 600_000 },
];
export const automationById = (id) => AUTOMATIONS.find((a) => a.id === id);

// C12: difficulty modes (server-side multipliers) + cosmetic emblems/themes (validated here, rendered client-side).
export const GAME_MODES = [
  { id: "chill",    name: "Tranquille", desc: "−40% charges, aucune saisie — pour jouer relax", icon: "morale",  upkeep: 0.6, debtMult: 0.5, seize: false },
  { id: "normal",   name: "Normal",     desc: "L'équilibre standard",                            icon: "dash",    upkeep: 1.0, debtMult: 1.0, seize: true },
  { id: "hardcore", name: "Hardcore",   desc: "+40% charges, dette plus rude — pour les pros",   icon: "danger",  upkeep: 1.4, debtMult: 1.5, seize: true },
];
export const gameModeById = (id) => GAME_MODES.find((m) => m.id === id) || GAME_MODES[1];
export const EMBLEMS = ["pick", "gem", "factory", "crops", "city", "party", "refinery", "truck"];
export const THEMES = ["indigo", "emerald", "amber", "crimson", "cyan", "violet"];
