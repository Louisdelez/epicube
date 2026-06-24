# Terrain & génération du monde (Fabric 1.21.x)

Voir d'abord l'avertissement « monde existant vs neuf » dans le [README](README.md).

## Tableau comparatif

| Projet | Type | Ce que ça change | Fabric 1.21.x | Côté | TerraBlender/Biolith ? | Combine avec mods de biomes ? |
| --- | --- | --- | --- | --- | --- | --- |
| **Terralith** | Mod **et** datapack | +95 biomes, refonte des biomes vanilla, nouveaux terrains (canyons, îles flottantes, fosses océaniques), cave-biomes, structures. **Blocs vanilla only** | ✅ | server-side (clients vanilla OK) | non (intégré) | oui via TerraBlender. La version **datapack** clashe avec d'autres datapacks de biomes |
| **Tectonic** | Mod **et** datapack | **Forme du terrain** pure : chaînes de montagnes (>y300), océans profonds, rivières souterraines, tunnels de lave, canyons, plateaux. **N'ajoute pas de biomes** | ✅ (1.21.x) | server-side | non (compatible TerraBlender/Biolith) | oui — conçu pour héberger les biomes d'autres mods |
| **Terratonic** | Datapack | Le merge officiel **Tectonic + Terralith** (si tu utilises les versions datapack) | ✅ | server-side | non | (c'est la combo) |
| **WWOO** (William Wythers) | Datapack **et** mod | ~200 biomes refondus, terrain réaliste/atmosphérique, transitions douces. **Blocs vanilla only** | ✅ (mod) | server-side (clients vanilla OK) | non | limité (refonte complète → générateur primaire) |
| **Continents** | Datapack | Redistribue les masses terrestres : continents/îles épars dans de vastes océans | ✅ | server-side | **non** (réarrange les biomes vanilla) | oui (se superpose à Terralith) |
| **Geophilic** | Datapack | Refonte **subtile** des biomes overworld vanilla. Léger | ✅ | server-side | non | bon compagnon léger |
| **Lithosphere** | Mod | Terrain overworld plus **lisse/cinématique** (supprime le fracturé vanilla) | 1.21 (vérifier build) | server-side | non | terrain-only (comme Tectonic) |
| **Big Globe** | **Mod only** | Refonte **totale** des 3 dimensions : overworld **2048** de haut, caves, biomes, +100 blocs | ✅ | **client + serveur requis** | non (système propre) | autres biomes → datapack de compat dédié |
| **Incendium** | Datapack (aussi mod) | Refonte **Nether** : 8 biomes, 9+ structures, armes/mobs | ✅ | server-side | non | **incompatible Amplified Nether** |
| **Amplified Nether** | Datapack | Nether doublé (256), terrain 3D amplifié. Pas de contenu | ✅ | server-side | non | **incompatible Incendium** |
| **Nullscape** | Datapack (aussi mod) | Refonte **End** → dimension alien, hauteur 384, îles fractales | ✅ | server-side | non | **incompatible** la plupart des mods End sauf Better End |
| **YUNG's Better Caves** | Mod | Refonte des **caves** : cavernes, lacs/rivières souterrains, océans de lave (+ garde les noise-caves vanilla) | ✅ (1.21.1) | server-side | non | large compat worldgen |
| **TerraBlender** | Lib | Système de régions/poids pour faire coexister plusieurs mods de biomes | ✅ | server-side | — | requis par BoP |
| **Biolith** | Lib | API de placement de biomes (moderne, compatible TerraBlender + Fabric Biome API) | ✅ | server-side | — | alternative moderne |
| **Chunky** | Utilitaire | **Pré-génère** les chunks (anti-lag d'exploration) | ✅ | server-side | — | — |

> *« Reterraforming »* : pas de projet Fabric 1.21.x vérifiable sous ce nom (probablement non maintenu).

## Caves
- **YUNG's Better Caves** = le choix fiable (cavernes, lacs/rivières, lave ; garde les noise-caves vanilla).
  Se marie avec **YUNG's Cave Biomes** et **Alex's Caves**. Deep Dark/Ancient Cities = vanilla depuis 1.19.

## Compatibilité & ordre
- **Fabric API** requis par tous les *mods* (pas les datapacks-only).
- **TerraBlender** (standard Glitchfiend, requis par BoP) **ou** **Biolith** (moderne) = la couche qui fait
  coexister plusieurs mods de biomes sans qu'ils se battent.
- **Un seul générateur de TERRAIN par dimension** (Tectonic / WWOO / Big Globe / Lithosphere s'excluent). On
  peut empiler des **biomes** par-dessus un générateur, pas deux générateurs.
- **Versions mod >> datapack** quand on empile (les datapacks de biomes se clobberent, pas d'arbitrage de régions).
- Paires exclusives : Incendium ✗ Amplified Nether ; Nullscape ✗ la plupart des mods End ; Big Globe remplace tout.
- Matcher **TerraBlender/Biolith/Fabric API** à la version exacte (1.21.1 vs 1.21.4…).

## Perf
- La worldgen overhaul coûte **plus cher à générer** (payé une fois/chunk). Mitiger : **Chunky** (pré-gen hors
  pointe) + **C2ME** + **Lithium**.
- **Ordre critique** : installer la worldgen **AVANT** de pré-générer. Sinon Chunky cuit l'ancien générateur
  partout → tu graves la couture dans toute la map. Pré-générer **petit** (ex. 5k) pour pouvoir agrandir.

## Combos recommandés
- **A. Vanilla en plus beau (recommandé, clients vanilla OK)** : Tectonic (mod) + Terralith (mod) + YUNG's
  Better Caves + Nullscape (End) + Incendium *ou* Amplified Nether (Nether) [+ Geophilic/Continents] +
  Chunky/C2ME/Lithium. **Monde neuf.**
- **B. Overhaul maximal (engagé, mod côté client requis)** : Big Globe + datapacks de compat. Monde neuf.
- **C. Overworld réaliste, clients vanilla** : WWOO (mod) + YUNG's Better Caves + pack Nether/End.

*Liens : Modrinth/CurseForge des projets ci-dessus (Terralith, Tectonic, WWOO, Continents, Geophilic, Big
Globe, Incendium, Amplified Nether, Nullscape, YUNG's Better Caves, TerraBlender, Biolith, Chunky).*
