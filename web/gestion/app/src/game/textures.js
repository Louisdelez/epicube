import { BLOCKS } from "./gameData.js";

// Default pack: the official 26.1.2 block textures bundled under /tex (served by the app).
// Players can still import their own pack/.jar to override it.
const DEFAULT_NAMES = [...new Set(BLOCKS.map((b) => b.tex))];
for (let i = 0; i < 10; i++) DEFAULT_NAMES.push("destroy_stage_" + i);
export const DEFAULT_PACK = {
  cache: Object.fromEntries(DEFAULT_NAMES.map((n) => [n, `/tex/${n}.png`])),
  count: DEFAULT_NAMES.length,
  isDefault: true,
};

// Loads official Minecraft block textures from the player's OWN copy:
// a resource-pack .zip OR the version .jar (assets/minecraft/textures/block/*.png).
// Files are read locally in the browser; nothing is uploaded or redistributed.
export async function loadTexturePack(file) {
  const { default: JSZip } = await import("jszip"); // lazy: keep JSZip out of the main bundle
  const zip = await JSZip.loadAsync(file);
  const cache = {}; // name -> objectURL
  const blockDir = "assets/minecraft/textures/block/";
  const entries = Object.keys(zip.files).filter(
    (p) => p.startsWith(blockDir) && p.endsWith(".png")
  );
  for (const path of entries) {
    const name = path.slice(blockDir.length, -4); // strip dir + ".png"
    const blob = await zip.files[path].async("blob");
    cache[name] = URL.createObjectURL(blob);
  }
  return { cache, count: entries.length };
}

export function textureUrl(pack, texName) {
  if (!pack || !pack.cache) return null;
  return pack.cache[texName] || null;
}
