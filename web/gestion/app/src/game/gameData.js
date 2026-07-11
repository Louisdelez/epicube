// Block / pickaxe data (ES module).
// Full block catalog + zones are auto-generated from the MC 26.1.2 jar (catalog.js).
import { BLOCKS, ZONES } from "./catalog.js";
export { BLOCKS, ZONES };

// Spawn probability (%) of a block within its zone — drives the rarity display.
export function spawnPercent(block, zone) {
  if (!block) return 0;
  const z = zone || block.zone;
  const pool = BLOCKS.filter((b) => b.zone === z);
  const total = pool.reduce((s, b) => s + (b.weight || 1), 0);
  return total > 0 ? ((block.weight || 1) / total) * 100 : 0;
}

export const TIERS = {
  common:    { color: "#8a8a8a", weight: 60, label: "Commun" },
  uncommon:  { color: "#5fa84e", weight: 22, label: "Peu commun" },
  rare:      { color: "#3d7be0", weight: 12, label: "Rare" },
  epic:      { color: "#b14de0", weight: 5,  label: "Épique" },
  legendary: { color: "#e0a93d", weight: 1,  label: "Légendaire" },
};


export const PICKAXES = [
  { id: "wood",      name: "Pioche en bois",      mult: 2,  harvest: 1, cost: 0 },
  { id: "stone",     name: "Pioche en pierre",    mult: 4,  harvest: 2, cost: 50 },
  { id: "iron",      name: "Pioche en fer",       mult: 6,  harvest: 3, cost: 500 },
  { id: "gold",      name: "Pioche en or",        mult: 12, harvest: 1, cost: 3000 },
  { id: "diamond",   name: "Pioche en diamant",   mult: 8,  harvest: 4, cost: 8000 },
  { id: "netherite", name: "Pioche en netherite", mult: 9,  harvest: 5, cost: 40000 },
];

// --- P2: machines (auto-miners) + upgrades ---
export const MACHINES = [
  { id: "hand",      name: "Foreuse à main",     rate: 0.5, baseCost: 50,      growth: 1.15 },
  { id: "electric",  name: "Foreuse électrique", rate: 3,   baseCost: 600,     growth: 1.15 },
  { id: "excavator", name: "Excavatrice",        rate: 15,  baseCost: 7000,    growth: 1.15 },
  { id: "quarry",    name: "Carrière (Quarry)",  rate: 80,  baseCost: 80000,   growth: 1.15 },
  { id: "laser",     name: "Foreuse laser",      rate: 400, baseCost: 1000000, growth: 1.15 },
];
// Operating costs (mirror of server data.js) for display.
export const MACHINE_UPKEEP = { hand: 30, electric: 200, excavator: 1000, quarry: 5500, laser: 30000 }; // par jour
export const WORKER_WAGE = 180; // par jour
export const UPGRADES = {
  efficiency: { max: 5, baseCost: 500,  growth: 4, label: "Efficacité", desc: "Mine plus vite" },
  fortune:    { max: 3, baseCost: 1000, growth: 5, label: "Fortune",    desc: "+1 drop par bloc et par niveau" },
};
export function machineCost(machine, owned) { return Math.ceil(machine.baseCost * Math.pow(machine.growth, owned)); }
export function upgradeCost(type, level) { const u = UPGRADES[type]; return Math.ceil(u.baseCost * Math.pow(u.growth, level)); }
export function coinMult(fortune) { return 1 + 0.34 * (fortune || 0); }
export function machineRate(machines, fortune) {
  let base = 0;
  for (const m of MACHINES) base += (machines?.[m.id] || 0) * m.rate;
  return base * coinMult(fortune);
}

// --- P3: management (workers, housing, quality of life) ---
export const HOUSING = [
  { id: "tent",      name: "Tente",       cap: 2,   baseCost: 200,    growth: 1.12 },
  { id: "house",     name: "Maison",      cap: 6,   baseCost: 2000,   growth: 1.12 },
  { id: "apartment", name: "Appartement", cap: 25,  baseCost: 25000,  growth: 1.12 },
  { id: "tower",     name: "Tour",        cap: 100, baseCost: 300000, growth: 1.12 },
];
export const AMENITIES = [
  { id: "canteen", name: "Cantine",  cov: 5,  baseCost: 1500,  growth: 1.12, desc: "Nourriture" },
  { id: "park",    name: "Parc",     cov: 8,  baseCost: 6000,  growth: 1.12, desc: "Loisirs" },
  { id: "clinic",  name: "Clinique", cov: 15, baseCost: 40000, growth: 1.12, desc: "Santé" },
];
export const STORAGE_BASE = 4000;
export const WAREHOUSES = [
  { id: "crate", name: "Caisses",           cap: 4000,   baseCost: 1500,   growth: 1.16 },
  { id: "depot", name: "Hangar",            cap: 20000,  baseCost: 12000,  growth: 1.16 },
  { id: "silo",  name: "Silo industriel",   cap: 100000, baseCost: 90000,  growth: 1.16 },
  { id: "hub",   name: "Centre logistique", cap: 600000, baseCost: 700000, growth: 1.16 },
];
export const WORKER_OUTPUT = 2;
export function costOf(base, growth, owned) { return Math.ceil(base * Math.pow(growth, owned)); }
export function workerHireCost(workers) { return Math.ceil(100 * Math.pow(1.07, workers)); }
export function housingCapacity(housing) { let c = 0; for (const h of HOUSING) c += (housing?.[h.id] || 0) * h.cap; return c; }

// --- P4: refined goods + recipes + refineries ---
export const REFINED = [
  { id: "r_stone", name: "Pierre", value: 8 }, { id: "r_smooth_stone", name: "Pierre lisse", value: 20 },
  { id: "r_glass", name: "Verre", value: 10 }, { id: "r_planks", name: "Planches", value: 8 },
  { id: "r_flint", name: "Silex", value: 4 }, { id: "r_copper", name: "Lingot de cuivre", value: 40 },
  { id: "r_iron", name: "Lingot de fer", value: 60 }, { id: "r_gold", name: "Lingot d'or", value: 120 },
  { id: "r_redstone", name: "Redstone", value: 90 }, { id: "r_lapis", name: "Lapis-lazuli", value: 110 },
  { id: "r_emerald", name: "Émeraude", value: 250 }, { id: "r_diamond", name: "Diamant", value: 600 },
].map((b) => ({ ...b, tier: "refined" }));
export const RECIPE = {
  cobblestone: "r_stone", r_stone: "r_smooth_stone", stone: "r_smooth_stone",
  sand: "r_glass", oak_log: "r_planks", gravel: "r_flint",
  copper_ore: "r_copper", iron_ore: "r_iron", gold_ore: "r_gold",
  redstone_ore: "r_redstone", lapis_ore: "r_lapis", emerald_ore: "r_emerald", diamond_ore: "r_diamond",
  wheat: "bread", potato: "baked_potato", beef: "cooked_beef", porkchop: "cooked_porkchop",
  chicken_raw: "cooked_chicken", mutton: "cooked_mutton", rabbit_raw: "cooked_rabbit",
};
export const COOKED = [
  { id: "bread", name: "Pain", value: 6 }, { id: "baked_potato", name: "Pomme de terre cuite", value: 6 },
  { id: "cooked_beef", name: "Steak", value: 9 }, { id: "cooked_porkchop", name: "Côte de porc cuite", value: 9 },
  { id: "cooked_chicken", name: "Poulet cuit", value: 8 }, { id: "cooked_mutton", name: "Mouton cuit", value: 8 },
  { id: "cooked_rabbit", name: "Lapin cuit", value: 8 },
].map((b) => ({ ...b, tier: "refined" }));
export const REFINERIES = [
  { id: "furnace", name: "Four", rate: 0.3, baseCost: 1000, growth: 1.15 },
  { id: "blast", name: "Haut-fourneau", rate: 2, baseCost: 12000, growth: 1.15 },
  { id: "factory", name: "Usine", rate: 12, baseCost: 150000, growth: 1.15 },
];
export function refineRate(refineries) { let c = 0; for (const r of REFINERIES) c += (refineries?.[r.id] || 0) * r.rate; return c; }

// --- F-D: deep production chains (manufacturing) — mirror of server data.js ---
export const PRODUCTS = [
  { id: "stick", name: "Bâton", value: 3 }, { id: "iron_bars", name: "Barreaux de fer", value: 26 },
  { id: "rail", name: "Rail", value: 30 }, { id: "iron_door", name: "Porte en fer", value: 130 },
  { id: "shears", name: "Cisailles", value: 140 }, { id: "iron_sword", name: "Épée en fer", value: 145 },
  { id: "piston", name: "Piston", value: 240 }, { id: "iron_pickaxe", name: "Pioche en fer", value: 200 },
  { id: "minecart", name: "Wagonnet", value: 320 }, { id: "compass", name: "Boussole", value: 360 },
  { id: "hopper", name: "Entonnoir", value: 420 }, { id: "clock", name: "Horloge", value: 620 },
  { id: "anvil", name: "Enclume", value: 800 }, { id: "diamond_pickaxe", name: "Pioche en diamant", value: 1900 },
].map((b) => ({ ...b, tier: "product" }));
export const MANUFACTURE = {
  stick: { needs: { r_planks: 1 }, yield: 4 },
  iron_bars: { needs: { r_iron: 6 }, yield: 16 },
  rail: { needs: { r_iron: 6, stick: 1 }, yield: 16 },
  iron_door: { needs: { r_iron: 6 }, yield: 3 },
  shears: { needs: { r_iron: 2 }, yield: 1 },
  iron_sword: { needs: { r_iron: 2, stick: 1 }, yield: 1 },
  piston: { needs: { r_planks: 3, r_stone: 4, r_iron: 1, r_redstone: 1 }, yield: 1 },
  iron_pickaxe: { needs: { r_iron: 3, stick: 2 }, yield: 1 },
  minecart: { needs: { r_iron: 5 }, yield: 1 },
  compass: { needs: { r_iron: 4, r_redstone: 1 }, yield: 1 },
  hopper: { needs: { r_iron: 5, r_planks: 8 }, yield: 1 },
  clock: { needs: { r_gold: 4, r_redstone: 1 }, yield: 1 },
  anvil: { needs: { r_iron: 12 }, yield: 1 },
  diamond_pickaxe: { needs: { r_diamond: 3, stick: 2 }, yield: 1 },
};
export const ASSEMBLERS = [
  { id: "workbench", name: "Établi", rate: 0.4, baseCost: 4000, growth: 1.15 },
  { id: "press", name: "Presse hydraulique", rate: 2.5, baseCost: 35000, growth: 1.15 },
  { id: "assembler", name: "Chaîne d'assemblage", rate: 14, baseCost: 300000, growth: 1.15 },
];
export function assembleRate(assemblers) { let c = 0; for (const a of ASSEMBLERS) c += (assemblers?.[a.id] || 0) * a.rate; return c; }

// --- F-E: R&D / tech tree — mirror of server data.js ---
export const LAB = { id: "lab", name: "Laboratoire de R&D", rate: 0.12, baseCost: 15000, growth: 1.18 };
export function labCost(owned) { return Math.ceil(LAB.baseCost * Math.pow(LAB.growth, owned)); }
export const TECHS = [
  { id: "A1", branch: "Automatisation", name: "Automatisation I", desc: "+15% production", cost: 50, req: [] },
  { id: "A2", branch: "Automatisation", name: "Automatisation II", desc: "+25% production", cost: 160, req: ["A1"] },
  { id: "A3", branch: "Automatisation", name: "Automatisation III", desc: "+40% production", cost: 600, req: ["A2"] },
  { id: "M1", branch: "Marché", name: "Négoce I", desc: "+10% prix de vente", cost: 60, req: [] },
  { id: "M2", branch: "Marché", name: "Négoce II", desc: "+20% prix de vente", cost: 190, req: ["M1"] },
  { id: "M3", branch: "Marché", name: "Négoce III", desc: "+35% prix de vente", cost: 650, req: ["M2"] },
  { id: "E1", branch: "Ingénierie", name: "Ingénierie I", desc: "−15% charges machines", cost: 80, req: [] },
  { id: "E2", branch: "Ingénierie", name: "Ingénierie II", desc: "−15% charges (cumul −30%)", cost: 260, req: ["E1"] },
  { id: "E3", branch: "Ingénierie", name: "Ingénierie III", desc: "−15% charges (cumul −45%)", cost: 720, req: ["E2"] },
  { id: "S1", branch: "Science", name: "Science I", desc: "+50% vitesse de recherche", cost: 40, req: [] },
  { id: "S2", branch: "Science", name: "Science II", desc: "+100% vitesse de recherche", cost: 220, req: ["S1"] },
  { id: "S3", branch: "Science", name: "Synergie", desc: "+20% prod & +10% prix", cost: 850, req: ["S2", "A2", "M2"] },
];
export const TECH_BRANCHES = ["Automatisation", "Marché", "Ingénierie", "Science"];
export function techUnlockable(id, unlocks) {
  const t = TECHS.find((x) => x.id === id); if (!t) return false;
  const u = new Set(unlocks || []);
  return !u.has(id) && t.req.every((r) => u.has(r));
}

// --- Farm: agriculture (crops), livestock (ranches), mob farms ---
export const CROPS = [
  { id: "wheat", name: "Blé", value: 3 }, { id: "carrot", name: "Carotte", value: 3 },
  { id: "potato", name: "Pomme de terre", value: 3 }, { id: "beetroot", name: "Betterave", value: 4 },
  { id: "sugar_cane", name: "Canne à sucre", value: 4 }, { id: "pumpkin", name: "Citrouille", value: 6 },
  { id: "cocoa_beans", name: "Fèves de cacao", value: 5 }, { id: "sweet_berries", name: "Baies sucrées", value: 4 },
  { id: "nether_wart", name: "Verrue du Nether", value: 12 },
].map((b) => ({ ...b, tier: "crop" }));
export const ANIMAL_DROPS = [
  { id: "egg", name: "Œuf", value: 3 }, { id: "feather", name: "Plume", value: 2 },
  { id: "chicken_raw", name: "Poulet cru", value: 4 }, { id: "porkchop", name: "Côte de porc", value: 5 },
  { id: "mutton", name: "Mouton cru", value: 4 }, { id: "wool", name: "Laine", value: 6 },
  { id: "beef", name: "Bœuf", value: 5 }, { id: "leather", name: "Cuir", value: 10 },
  { id: "milk", name: "Lait", value: 10 }, { id: "rabbit_raw", name: "Lapin cru", value: 4 },
  { id: "rabbit_hide", name: "Peau de lapin", value: 6 }, { id: "rabbit_foot", name: "Patte de lapin", value: 40 },
  { id: "honeycomb", name: "Rayon de miel", value: 10 }, { id: "honey_bottle", name: "Bouteille de miel", value: 8 },
].map((b) => ({ ...b, tier: "animal" }));
export const MOB_DROPS = [
  { id: "rotten_flesh", name: "Chair putréfiée", value: 2 }, { id: "bone", name: "Os", value: 3 },
  { id: "arrow", name: "Flèche", value: 2 }, { id: "string", name: "Ficelle", value: 3 },
  { id: "spider_eye", name: "Œil d'araignée", value: 6 }, { id: "gunpowder", name: "Poudre à canon", value: 8 },
  { id: "slime_ball", name: "Boule de slime", value: 10 }, { id: "magma_cream", name: "Crème de magma", value: 20 },
  { id: "prismarine_shard", name: "Éclat de prismarine", value: 12 }, { id: "prismarine_crystals", name: "Cristaux de prismarine", value: 18 },
  { id: "phantom_membrane", name: "Membrane de Phantom", value: 30 }, { id: "ender_pearl", name: "Perle de l'Ender", value: 40 },
  { id: "blaze_rod", name: "Bâton de Blaze", value: 50 }, { id: "nautilus_shell", name: "Coquille de nautile", value: 60 },
  { id: "ghast_tear", name: "Larme de Ghast", value: 80 }, { id: "shulker_shell", name: "Carapace de Shulker", value: 250 },
  { id: "wither_skeleton_skull", name: "Tête de Wither squelette", value: 400 },
].map((b) => ({ ...b, tier: "mob" }));
export const FARM_GOODS = [...CROPS, ...ANIMAL_DROPS, ...MOB_DROPS];

export const CROP_FARMS = [
  { id: "wheat_field", name: "Champ de blé", good: "wheat", rate: 0.6, baseCost: 300, growth: 1.14 },
  { id: "carrot_field", name: "Champ de carottes", good: "carrot", rate: 0.6, baseCost: 400, growth: 1.14 },
  { id: "potato_field", name: "Champ de patates", good: "potato", rate: 0.6, baseCost: 400, growth: 1.14 },
  { id: "beet_field", name: "Champ de betteraves", good: "beetroot", rate: 0.5, baseCost: 800, growth: 1.14 },
  { id: "cane_farm", name: "Plantation de canne", good: "sugar_cane", rate: 0.5, baseCost: 1800, growth: 1.14 },
  { id: "pumpkin_field", name: "Champ de citrouilles", good: "pumpkin", rate: 0.4, baseCost: 4000, growth: 1.14 },
  { id: "cocoa_farm", name: "Plantation de cacao", good: "cocoa_beans", rate: 0.4, baseCost: 7000, growth: 1.14 },
  { id: "wart_farm", name: "Ferme de verrues", good: "nether_wart", rate: 0.3, baseCost: 25000, growth: 1.14 },
];
export const RANCHES = [
  { id: "henhouse", name: "Poulailler", feed: 0.4, baseCost: 600, growth: 1.14, drops: [{ good: "egg", rate: 0.5 }, { good: "feather", rate: 0.3 }, { good: "chicken_raw", rate: 0.15 }] },
  { id: "piggery", name: "Porcherie", feed: 0.6, baseCost: 2500, growth: 1.14, drops: [{ good: "porkchop", rate: 0.5 }] },
  { id: "sheepfold", name: "Bergerie", feed: 0.6, baseCost: 4000, growth: 1.14, drops: [{ good: "wool", rate: 0.45 }, { good: "mutton", rate: 0.3 }] },
  { id: "cowshed", name: "Étable", feed: 0.8, baseCost: 9000, growth: 1.14, drops: [{ good: "beef", rate: 0.4 }, { good: "leather", rate: 0.3 }, { good: "milk", rate: 0.2 }] },
  { id: "hutch", name: "Clapier", feed: 0.5, baseCost: 15000, growth: 1.14, drops: [{ good: "rabbit_raw", rate: 0.35 }, { good: "rabbit_hide", rate: 0.3 }, { good: "rabbit_foot", rate: 0.02 }] },
  { id: "apiary", name: "Rucher", feed: 0.3, baseCost: 30000, growth: 1.14, drops: [{ good: "honeycomb", rate: 0.3 }, { good: "honey_bottle", rate: 0.25 }] },
];
export const MOB_FARMS = [
  { id: "zombie_farm", name: "Ferme à zombies", baseCost: 5000, growth: 1.15, drops: [{ good: "rotten_flesh", rate: 0.8 }] },
  { id: "skeleton_farm", name: "Ferme à squelettes", baseCost: 8000, growth: 1.15, drops: [{ good: "bone", rate: 0.6 }, { good: "arrow", rate: 0.5 }] },
  { id: "spider_farm", name: "Ferme à araignées", baseCost: 12000, growth: 1.15, drops: [{ good: "string", rate: 0.6 }, { good: "spider_eye", rate: 0.25 }] },
  { id: "creeper_farm", name: "Ferme à creepers", baseCost: 25000, growth: 1.15, drops: [{ good: "gunpowder", rate: 0.4 }] },
  { id: "slime_farm", name: "Ferme à slimes", baseCost: 40000, growth: 1.15, drops: [{ good: "slime_ball", rate: 0.4 }] },
  { id: "magma_farm", name: "Ferme à cubes de magma", baseCost: 70000, growth: 1.15, drops: [{ good: "magma_cream", rate: 0.3 }] },
  { id: "guardian_farm", name: "Ferme à guardians", baseCost: 120000, growth: 1.15, drops: [{ good: "prismarine_shard", rate: 0.4 }, { good: "prismarine_crystals", rate: 0.2 }] },
  { id: "phantom_farm", name: "Ferme à phantoms", baseCost: 180000, growth: 1.15, drops: [{ good: "phantom_membrane", rate: 0.2 }] },
  { id: "enderman_farm", name: "Ferme à endermen", baseCost: 250000, growth: 1.15, drops: [{ good: "ender_pearl", rate: 0.25 }] },
  { id: "blaze_farm", name: "Ferme à blazes", baseCost: 350000, growth: 1.15, drops: [{ good: "blaze_rod", rate: 0.25 }] },
  { id: "drowned_farm", name: "Ferme à noyés", baseCost: 600000, growth: 1.15, drops: [{ good: "nautilus_shell", rate: 0.1 }, { good: "rotten_flesh", rate: 0.3 }] },
  { id: "ghast_farm", name: "Ferme à Ghasts", baseCost: 900000, growth: 1.15, drops: [{ good: "ghast_tear", rate: 0.08 }, { good: "gunpowder", rate: 0.2 }] },
  { id: "wither_farm", name: "Ferme à Wither-squelettes", baseCost: 1500000, growth: 1.15, drops: [{ good: "bone", rate: 0.4 }, { good: "wither_skeleton_skull", rate: 0.03 }] },
  { id: "shulker_farm", name: "Ferme à Shulkers", baseCost: 3000000, growth: 1.15, drops: [{ good: "shulker_shell", rate: 0.05 }] },
];
export function feedMult(cov) { return 0.3 + 0.7 * cov; }

export const ALL_ITEMS = [...BLOCKS, ...REFINED, ...FARM_GOODS, ...COOKED, ...PRODUCTS];

// --- P5: logistics (vehicles, fuel, shipments) ---
// 4 transport MODES (fixed long delivery times) × petit/grand size. Mirror of app-server/data.js.
export const VEHICLES = [
  { id: "camion_p", name: "Camionnette",      mode: "Camion", icon: "truck", cap: 384,  transitSec: 86400,  fuel: 12,  baseCost: 6000,    growth: 1.3 },
  { id: "camion_g", name: "Semi-remorque",    mode: "Camion", icon: "truck", cap: 1024, transitSec: 86400,  fuel: 24,  baseCost: 16000,   growth: 1.3 },
  { id: "bateau_p", name: "Chaland",          mode: "Bateau", icon: "truck", cap: 1024, transitSec: 172800, fuel: 30,  baseCost: 30000,   growth: 1.3 },
  { id: "bateau_g", name: "Porte-conteneurs", mode: "Bateau", icon: "truck", cap: 2560, transitSec: 172800, fuel: 55,  baseCost: 70000,   growth: 1.3 },
  { id: "avion_p",  name: "Turbopropulseur",  mode: "Avion",  icon: "truck", cap: 128,  transitSec: 43200,  fuel: 40,  baseCost: 55000,   growth: 1.3 },
  { id: "avion_g",  name: "Avion-cargo",      mode: "Avion",  icon: "truck", cap: 320,  transitSec: 43200,  fuel: 75,  baseCost: 130000,  growth: 1.3 },
  { id: "fusee_p",  name: "Navette",          mode: "Fusée",  icon: "truck", cap: 96,   transitSec: 21600,  fuel: 80,  baseCost: 280000,  growth: 1.3 },
  { id: "fusee_g",  name: "Fusée lourde",     mode: "Fusée",  icon: "truck", cap: 192,  transitSec: 21600,  fuel: 150, baseCost: 600000,  growth: 1.3 },
];
export const FUEL_PRICE = 10;
export function vehicleById(id) { return VEHICLES.find((v) => v.id === id); }
// Cosmos Epicube: worlds a convoy can be shipped to (ids must match the server's CARGO_WORLDS).
export const SHIP_DESTS = [{ id: "genesis", name: "Genesis" }, { id: "nova", name: "Nova" }];
export function destName(id) { return (SHIP_DESTS.find((d) => d.id === id) || {}).name || id; }
export function itemName(id) { const b = ALL_ITEMS.find((x) => x.id === id); return b ? b.name : id; }

export function pickRandomBlock() {
  const total = Object.values(TIERS).reduce((s, t) => s + t.weight, 0);
  let roll = Math.random() * total;
  let chosenTier = "common";
  for (const [key, t] of Object.entries(TIERS)) {
    if (roll < t.weight) { chosenTier = key; break; }
    roll -= t.weight;
  }
  const pool = BLOCKS.filter((b) => b.tier === chosenTier);
  return pool[Math.floor(Math.random() * pool.length)];
}
