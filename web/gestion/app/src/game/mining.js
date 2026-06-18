// Minecraft-accurate break-time formula.
// Returns the number of seconds of continuous mining required to break the block.
export function breakSeconds(block, pickaxe, efficiency = 0, haste = 0) {
  const canHarvest = pickaxe.harvest >= block.req;
  let speed = pickaxe.mult; // our universal pickaxe is treated as the correct tool type
  if (efficiency > 0) speed += efficiency * efficiency + 1;
  speed *= 1 + 0.2 * haste;
  const damagePerTick = speed / block.hardness / (canHarvest ? 30 : 100);
  const ticks = Math.max(1, Math.ceil(1 / damagePerTick));
  return { seconds: ticks / 20, canHarvest };
}

// Fraction [0..1] -> crack stage 0..9 (like Minecraft destroy_stage_N).
export function crackStage(fraction) {
  if (fraction <= 0) return -1;
  return Math.min(9, Math.floor(fraction * 10));
}
