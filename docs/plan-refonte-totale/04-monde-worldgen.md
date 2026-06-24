# 04 — Monde, worldgen & spawn

> Détail : [`../nouveau-minecraft/03-monde/creation-monde.md`](../nouveau-minecraft/03-monde/creation-monde.md) +
> [`config-worldgen.md`](../nouveau-minecraft/03-monde/config-worldgen.md).

## 1. Ordre IMPÉRATIF
1. **Tous** les mods/datapacks worldgen installés + configurés **AVANT** de générer le monde.
2. Créer le **monde neuf**.
3. **Pré-générer** (Chunky) **après** → sinon on grave l'ancien générateur (couture).

## 2. Seed & type de monde
- **Tester plusieurs seeds**, screenshot via BlueMap/chunkbase, **figer** la meilleure (`level-seed=`).
- **Continents** (datapack, option) → spawn sur une **île/continent** dans de vastes océans → « monde unique » immédiat.
- Le générateur = celui des mods (Tectonic+Terralith remplacent le noise generator overworld).

## 3. World-border & pré-génération
- `worldborder set 10000` (délimite, évite la gen infinie).
- **Chunky** : `chunky radius 5000` → `chunky start`, **hors pointe**. Pré-gen **petit** pour pouvoir agrandir plus tard.

## 4. Datapacks (en plus des mods)
`world/datapacks/` : Continents, **nos datapacks maison** (mineshafts, Deep Dark, recettes/loot, biomes/structures custom),
Dungeons and Taverns/Explorify si en datapack. `/datapack list` pour vérifier.

## 5. Spawn / hub
- L'user ne tient pas au spawn actuel → **hub minimal** ou recréé via `mcbuild`. `setworldspawn` + protection (spawn-protection ou claim Aegis).
- Option : poser un hub sur l'île Continents + **waystones** vers les biomes/structures phares (si on assume Waystones côté client).

## 6. server.properties clés
```
level-seed=<seed figée>
level-name=world
view-distance=8-10 ; simulation-distance=6-8   (worldgen lourde → modéré)
max-world-size=<≥ world border>
spawn-protection=<0 si Aegis>
```
Perf détaillée (C2ME/JVM/RAM) : [`06-performance.md`](06-performance.md).
