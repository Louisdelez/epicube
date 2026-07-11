# Lumière — en couches, néon, ambiance

> La lumière est une **passe à part entière** (avant le paysage). Bien éclairé ≠ « lampes partout ».

## Lumière en couches (la marque des pros)
- **Cacher la source** : sea_lantern/glowstone **sous des tapis, dalles, trapdoors** → la zone est éclairée
  sans torche visible. Lumière de la **profondeur**, pas des surfaces nues.
- **Rétro-éclairer le verre** : source **derrière** un `tinted_glass`/verre teinté = mur-rideau qui **brille**.
- **Liserés** : `blue`/`light_blue_stained_glass` sur `glowstone`/`sea_lantern` le long des toits, médians de route,
  arêtes du monument = trim émissif (notre néon indigo).

## Chaud vs froid (ambiance)
- **Chaud** (torch, lantern, shroomlight, ochre_froglight, copper_bulb) → cosy, rustique, feu.
- **Froid** (sea_lantern, soul_lantern bleu, verdant/pearlescent_froglight, end_rod, glow via verre bleu) → tech, magie, glace.
- **Mélanger** chaud (fenêtres habitées) et froid (néons publics) crée du contraste et de la vie.

## Niveau de lumière (gameplay)
- Mobs spawn à light **0** (sources de lumière en bloc). Pour un spawn « safe » : garder light ≥ 1 partout
  (sea_lantern tous les ~6-8 blocs sous le sol, ou lampes de rue). Le **light level** se vérifie en jeu / via mods.
- `light` block (invisible, debug) pour éclairer sans bloc visible (donné via `/give` ou `/setblock minecraft:light[level=15]`).

## Blocs lumineux utiles (vanilla)
`sea_lantern` (15, propre, froid-blanc), `glowstone` (15), `shroomlight` (15, chaud), `froglight` (15, 3 teintes),
`lantern`/`soul_lantern` (15/10), `end_rod` (14, fin), `lightning_rod`, `copper_bulb` (état lit), `redstone_lamp[lit]`,
`amethyst`/`crying_obsidian`/`magma` (faibles), `light[level=0..15]` (invisible).

## Jour/nuit & rendu
BlueMap a un mode jour/nuit ; le modèle hires 3D garde sa lumière « cuite ». Pour capturer un build, viser le **jour**.
Le néon ressort surtout de nuit/en intérieur.
