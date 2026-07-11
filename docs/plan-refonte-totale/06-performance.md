# 06 — Performance & pré-génération

> Worldgen lourde (BoP + Terralith + 4 mods de structures + Croptopia) → **perf + pré-gen = obligatoires**.

## 1. Mods de perf
| Mod | Config | Reco |
| --- | --- | --- |
| **C2ME** | `config/c2me.toml` | gen multi-thread (le plus gros levier de pré-gen). Worker threads ≈ **cœurs − 2**. `allowThreadedFeatures` : laisser `false`, n'activer que si 0 crash worldgen en test |
| **Lithium** | `config/lithium.properties` | tout `true` (optimisation pure) |
| **Starlight** | — | lumière rapide (avec C2ME) |
| **FerriteCore** | `ferritecore.mixin.properties` | réduit la RAM (gros gain vu le nb de biomes/registres) |
| **ModernFix** | `modernfix-mixins.properties` | mémoire + démarrage ; `dynamic_resources` économise la RAM (tester) |
| **spark** | — | profilage (`/spark profiler`, `/spark tps`) |

## 2. JVM / RAM (Aikar's flags, Java 21)
Allouer **12 Go** (BoP+Terralith+structures+Croptopia = registres lourds). `Xms = Xmx`.
```
java -Xms12G -Xmx12G \
 -XX:+UseG1GC -XX:+ParallelRefProcEnabled -XX:MaxGCPauseMillis=200 \
 -XX:+UnlockExperimentalVMOptions -XX:+DisableExplicitGC -XX:+AlwaysPreTouch \
 -XX:G1NewSizePercent=40 -XX:G1MaxNewSizePercent=50 -XX:G1HeapRegionSize=16M \
 -XX:G1ReservePercent=15 -XX:G1HeapWastePercent=5 -XX:G1MixedGCCountTarget=4 \
 -XX:InitiatingHeapOccupancyPercent=20 -XX:G1MixedGCLiveThresholdPercent=90 \
 -XX:G1RSetUpdatingPauseTimePercent=5 -XX:SurvivorRatio=32 \
 -XX:+PerfDisableSharedMem -XX:MaxTenuringThreshold=1 \
 -jar fabric-server-launch.jar nogui
```
*(Le bloc `G1NewSizePercent=40 / G1MaxNewSizePercent=50 / G1HeapRegionSize=16M / G1ReservePercent=15 / IHOP=20` = l'ajustement documenté pour ≥12 Go.)*

## 3. server.properties (worldgen lourde)
| Clé | Reco | Pourquoi |
| --- | --- | --- |
| `view-distance` | **10** | coût quadratique par +1 |
| `simulation-distance` | **8** | sous le view-distance ; pilote le coût de tick |
| `max-tick-time` | **60000** (et **−1 PENDANT la pré-gen seulement**) | la gen lourde peut déclencher le watchdog 60s et crasher en pleine pré-gen |

## 4. Pré-génération (Chunky) — APRÈS install/config complète
```
# Overworld
/chunky radius 5000     # ≈ 10000×10000 ; 3000-5000 pour petit/moyen serveur
/chunky spawn
/chunky start
/chunky pause           # reprenable, survit aux redémarrages
# Nether (÷~8 car voyage 8×)
/chunky world minecraft:the_nether
/chunky radius 1500
/chunky start
# End
/chunky world minecraft:the_end
/chunky radius 1500
/chunky start
```
- Pré-gen **hors pointe**, `max-tick-time=-1` le temps de la pré-gen (restaurer après), **pause** si joueurs en ligne.
- **Pré-gen petit** = on pourra **agrandir** la world-border + re-run Chunky plus tard sans régénérer les builds.

## 5. Ordre & vérif
1. Installer + configurer **tout** (mods + datapacks maison) **AVANT** de générer/pré-générer.
2. Générer le monde (seed figée) → spawn/hub → **pré-gen**.
3. Surveiller via **spark** (TPS/MSPT) + **BlueMap** (rendu). Viser **TPS 20** stable hors pré-gen.

> Détail config/dé-conflit : [`02-config-mods.md`](02-config-mods.md). Monde/seed : [`04-monde-worldgen.md`](04-monde-worldgen.md).
