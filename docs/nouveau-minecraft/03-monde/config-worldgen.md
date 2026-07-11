# Config & équilibrage worldgen

## 1. Règles dures (rappel)
- **Un seul générateur de TERRAIN par dimension** (Tectonic / WWOO / Big Globe / Lithosphere s'excluent).
  On empile des **biomes** par-dessus, jamais deux générateurs.
- **Versions mod > datapack** quand on empile (arbitrage de régions via TerraBlender/Biolith).
- Paires exclusives : Incendium ✗ Amplified Nether ; Nullscape ✗ la plupart des mods End.
- Matcher **TerraBlender/Biolith/Lithostitched + Fabric API** à la version exacte de la cible.

## 2. Couche de coexistence des biomes
- **TerraBlender** (BoP/BWG) **ou** **Biolith** (moderne, Terralith/Tectonic) **ou** **Lithostitched**.
- **Chaque mod de biomes prend une part de poids** → plus on empile, **plus les biomes rétrécissent**
  (micro-biomes). **Règle** : 1 base (Terralith) + **1-2 injecteurs max**.
- Beaucoup de mods exposent un **config** (poids/fréquence des régions) dans `config/` → ajuster pour des
  biomes plus grands ou plus rares.

## 3. Terrain : Tectonic + Terralith
- Versions **mod** des deux (compat intégrée) **ou** le datapack **Terratonic** (le merge officiel). Ne pas
  mélanger datapack-Tectonic + datapack-Terralith séparément.

## 4. Nether / End / Caves
- **Nether** : Incendium **ou** Amplified Nether (pas les deux). **End** : Nullscape. **Caves** : YUNG's Better Caves.
- Chacun a sa hauteur/terrain ; vérifier la compat (cf. exclusions).

## 5. Performance
- **C2ME** (Concurrent Chunk Management Engine) + **Lithium** → accélèrent la **génération**.
- **FerriteCore** → RAM. **Pré-générer** (Chunky) hors pointe = le gros levier anti-lag d'exploration.
- Allouer assez de RAM JVM ; surveiller le temps de gen/chunk au lancement.

## 6. Vérification visuelle
- **BlueMap** (déjà en place) pour visualiser le terrain généré, choisir la seed, repérer un beau spawn.
- Pré-gen une petite zone test → render → valider l'esthétique avant de pré-gen tout.

> La sélection **include/exclude** des biomes/structures (identité) est dans
> [`identite-unique.md`](identite-unique.md) ; la modlist exacte dans [`../02-stack-mods/00-modlist-complete.md`](../02-stack-mods/00-modlist-complete.md).
