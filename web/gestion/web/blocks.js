// Block dataset for Mine Tycoon MVP.
// hardness = Minecraft hardness; req = min pickaxe harvest tier (0 hand,1 wood,2 stone,3 iron,4 diamond);
// tex = base texture name under assets/minecraft/textures/block/<tex>.png; tier = rarity; value = coins.
const TIERS = {
  common:    { color: 0x8a8a8a, weight: 60, label: "Commun",     mult: 1 },
  uncommon:  { color: 0x5fa84e, weight: 22, label: "Peu commun", mult: 3 },
  rare:      { color: 0x3d7be0, weight: 12, label: "Rare",       mult: 8 },
  epic:      { color: 0xb14de0, weight: 5,  label: "Épique",     mult: 25 },
  legendary: { color: 0xe0a93d, weight: 1,  label: "Légendaire", mult: 120 },
};

const BLOCKS = [
  // common
  { id: "dirt",        name: "Terre",            hardness: 0.5, req: 0, tex: "dirt",            tier: "common",    value: 1 },
  { id: "grass_block", name: "Bloc d'herbe",     hardness: 0.6, req: 0, tex: "grass_block_top", tier: "common",    value: 1 },
  { id: "sand",        name: "Sable",            hardness: 0.5, req: 0, tex: "sand",            tier: "common",    value: 1 },
  { id: "gravel",      name: "Gravier",          hardness: 0.6, req: 0, tex: "gravel",          tier: "common",    value: 1 },
  { id: "stone",       name: "Pierre",           hardness: 1.5, req: 1, tex: "stone",           tier: "common",    value: 2 },
  { id: "cobblestone", name: "Pierre taillée",   hardness: 2.0, req: 1, tex: "cobblestone",     tier: "common",    value: 2 },
  { id: "oak_log",     name: "Bûche de chêne",   hardness: 2.0, req: 0, tex: "oak_log",         tier: "common",    value: 3 },
  { id: "andesite",    name: "Andésite",         hardness: 1.5, req: 1, tex: "andesite",        tier: "common",    value: 2 },
  { id: "deepslate",   name: "Ardoise des abîmes", hardness: 3.0, req: 1, tex: "deepslate",     tier: "common",    value: 4 },
  // uncommon
  { id: "coal_ore",    name: "Minerai de charbon", hardness: 3.0, req: 1, tex: "coal_ore",      tier: "uncommon",  value: 8 },
  { id: "copper_ore",  name: "Minerai de cuivre",  hardness: 3.0, req: 2, tex: "copper_ore",    tier: "uncommon",  value: 12 },
  { id: "iron_ore",    name: "Minerai de fer",     hardness: 3.0, req: 2, tex: "iron_ore",      tier: "uncommon",  value: 18 },
  // rare
  { id: "gold_ore",    name: "Minerai d'or",       hardness: 3.0, req: 3, tex: "gold_ore",      tier: "rare",      value: 40 },
  { id: "redstone_ore", name: "Minerai de redstone", hardness: 3.0, req: 3, tex: "redstone_ore", tier: "rare",    value: 35 },
  { id: "lapis_ore",   name: "Minerai de lapis",   hardness: 3.0, req: 2, tex: "lapis_ore",     tier: "rare",      value: 45 },
  { id: "emerald_ore", name: "Minerai d'émeraude", hardness: 3.0, req: 3, tex: "emerald_ore",   tier: "rare",      value: 90 },
  // epic
  { id: "diamond_ore", name: "Minerai de diamant", hardness: 3.0, req: 3, tex: "diamond_ore",   tier: "epic",      value: 200 },
  { id: "obsidian",    name: "Obsidienne",         hardness: 50.0, req: 4, tex: "obsidian",     tier: "epic",      value: 300 },
  { id: "ancient_debris", name: "Débris antiques", hardness: 30.0, req: 4, tex: "ancient_debris_side", tier: "epic", value: 500 },
  // legendary
  { id: "diamond_block", name: "Bloc de diamant",  hardness: 5.0, req: 3, tex: "diamond_block", tier: "legendary", value: 1800 },
  { id: "netherite_block", name: "Bloc de netherite", hardness: 50.0, req: 4, tex: "netherite_block", tier: "legendary", value: 6000 },
  { id: "beacon",      name: "Balise",             hardness: 3.0, req: 0, tex: "beacon",        tier: "legendary", value: 4000 },
];

const PICKAXES = [
  { id: "wood",      name: "Pioche en bois",      mult: 2,  harvest: 1, cost: 0 },
  { id: "stone",     name: "Pioche en pierre",    mult: 4,  harvest: 2, cost: 50 },
  { id: "iron",      name: "Pioche en fer",       mult: 6,  harvest: 3, cost: 500 },
  { id: "gold",      name: "Pioche en or",        mult: 12, harvest: 1, cost: 3000 },
  { id: "diamond",   name: "Pioche en diamant",   mult: 8,  harvest: 4, cost: 8000 },
  { id: "netherite", name: "Pioche en netherite", mult: 9,  harvest: 5, cost: 40000 },
];
