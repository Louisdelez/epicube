# Modlist complète — versions épinglées (cible 1.21.1 Fabric)

> Toutes vérifiées présentes sur **1.21.1 Fabric** (API Modrinth ; Croptopia + Let's Do via CurseForge), 2026-06-19.
> Fabric Loader **0.16.x+**. Voir la décision : [`../01-decision-version/version-cible.md`](../01-decision-version/version-cible.md).

## Contenu / worldgen
| Mod | Version épinglée (1.21.1) | Dépendance framework |
| --- | --- | --- |
| Fabric API | `0.116.12+1.21.1` | — |
| **Terralith** | `2.6.2` | **Lithostitched** |
| **Tectonic** | `3.0.22-fabric-21.1` | TerraBlender |
| **TerraBlender** | `4.1.0.8` | — |
| **Lithostitched** | `1.7.10+beta4-fabric-21.1` | — |
| Biolith *(alt — inutile si TerraBlender présent)* | `3.0.12` | — |
| **Biomes O' Plenty** | `21.1.0.13` (beta) | GlitchCore `2.1.0.2` + TerraBlender |
| **BYG (Biomes We've Gone)** | `2.6.0-Fabric` | (intégré) |
| **Regions Unexplored** | `0.6.1-fabric-21.1` | TerraBlender |
| **Nature's Spirit** | `2.2.5-1.21.1` | TerraBlender |
| **Croptopia** | `croptopia-fabric-1.21.1-4.2.4` (CF) | — |
| **Farmer's Delight (Refabricated)** | `1.21.1-3.3.3` | — |

## Structures
| Mod | Version | Lib |
| --- | --- | --- |
| **Towns & Towers** | `1.13.9` | — |
| **CTOV** | `3.6.3` | **Lithostitched** |
| **When Dungeons Arise** | `2.1.68` | — |
| **YUNG's Better Dungeons** | `1.21.1-Fabric-5.1.4` | **YUNG's API** `1.21.1-Fabric-5.1.6` |
| YUNG's Strongholds/Mineshafts/Desert Temples/Nether Fortresses/Witch Huts/Ocean Monuments | `1.21.1-Fabric-5.1.x` | YUNG's API 5.1.6 |

## Perf / shaders / libs
| Mod | Version |
| --- | --- |
| **Sodium** | `mc1.21.1-0.8.12-beta.1-fabric` (beta, client) |
| **Iris** | `1.8.14-beta.1+1.21.1-fabric` (beta, client) |
| Architectury API | `13.0.8+fabric` |
| Cloth Config | `15.0.140+fabric` |
| MidnightLib | `1.9.3+1.21.1-fabric` |
| Cristel Lib | `fabric-1.21.1-3.1.7` |
| GlitchCore | `2.1.0.2` |
| YUNG's API | `1.21.1-Fabric-5.1.6` |
| EpheroLib | `1.2.0-1.21.1` |
| Patchouli | `1.21.1-93-fabric` |
| Kambrik | `8.0.0-beta.2` |
| Let's Do API *(si série Let's Do)* | `1.3.0` (CF) |

## Graphe de dépendances
```
Fabric API 0.116.12 ── requis par tout
├─ Lithostitched 1.7.10 ──► Terralith 2.6.2 , CTOV 3.6.3
├─ TerraBlender 4.1.0.8 ──► Tectonic , Regions Unexplored , Nature's Spirit , Biomes O' Plenty
├─ GlitchCore 2.1.0.2  ──► Biomes O' Plenty
├─ YUNG's API 5.1.6    ──► suite YUNG's
├─ Cloth Config 15.x   ──► (UIs de config)
├─ Architectury 13.x   ──► Farmer's Delight Refab, etc.
└─ Sodium (beta) ─ Iris (beta)   [rendu, indépendant du worldgen]
Autonomes : Croptopia, When Dungeons Arise, Towns & Towers, Farmer's Delight Refab, Patchouli, Kambrik, EpheroLib.
```

## Notes de compat (à lire)
1. **DEUX frameworks de biomes en même temps, et c'est OK** : Terralith 2.6.x + CTOV = **Lithostitched** ; les
   mods qui *ajoutent* des biomes (BOP, RU, Nature's Spirit, Tectonic) = **TerraBlender**. **Les deux cohabitent.**
   **Biolith** est une *alternative* à TerraBlender → **inutile si TerraBlender est là**, ne pas l'ajouter pour rien.
2. **Un seul générateur de terrain par dimension** : **Terralith ET Tectonic réécrivent tous deux le noise overworld**.
   Les faire tourner ensemble = « supporté mais expérimental » (Tectonic détecte Terralith). Pour un monde unique
   **propre, choisir UN driver** : Terralith (biomes riches, terrain ~vanilla) **ou** Tectonic (montagnes dramatiques).
   Pas de 3ᵉ mod de terrain (WWOO) sur la même dimension.
3. **Ordre des biomes = automatique** via les poids TerraBlender. BOP+RU+NS+BYG peuvent tous injecter → monde
   **très chargé**. Pour un monde **curé unique**, plutôt **BOP+RU+Nature's Spirit** *ou* **BYG-led**, pas tout à la fois.
4. **Sodium/Iris = beta** sur 1.21.1 (client only ; le serveur dédié ne les exécute pas).
5. **Croptopia + Let's Do = CurseForge** (script de download dédié) ; le reste sur Modrinth.

## Téléchargement (script)
- Modrinth : API `/v2/project/<slug>/version` → filtrer `game_versions=1.21.1` + `loaders=fabric` → `files[].url`.
- CurseForge : Croptopia (`croptopia`), Let's Do API (`do-api`) — pages projet.
→ Procédure dans [`../04-deploiement/plan-installation.md`](../04-deploiement/plan-installation.md).
