# Décision de version — 26.1.2 vs 1.21.1

> **Le choix fondateur.** Vérifié via l'API Modrinth (`/v2/project/<slug>/version`) le 2026-06-19.

## Correction du brief
Contrairement à ce qu'on croyait, **26.1.2 a déjà l'ENGINE** : Terralith, Tectonic, Towns & Towers, TerraBlender,
Biolith, Lithostitched, Sodium, Iris, Fabric API, Farmer's Delight (Refab)… **existent sur 26.x**. Ce qui **manque
sur 26.x = le CONTENU/structures** : **Nature's Spirit, Regions Unexplored, CTOV, When Dungeons Arise, Croptopia,
la suite YUNG's, BYG** — tous **plafonnent à 1.21.1** (YUNG's va à 1.21.4, mais ça n'aide pas si le reste cape à 1.21.1).

## ✅ Recommandation : **Minecraft 1.21.1 (Fabric)**
**C'est la SEULE version où chaque mod nommé a un build Fabric simultané** — et la cible de modding la plus
mûre/peuplée. 1.21.4/1.21.5 perdent Nature's Spirit, RU, WDA, Croptopia. 26.x perd tout le contenu/structures.

| Membre du stack | 1.21.1 | 1.21.4 | 26.1.2 |
| --- | --- | --- | --- |
| Nature's Spirit / Regions Unexplored / When Dungeons Arise | ✅ | ❌ | ❌ |
| Croptopia | ✅ 4.2.4 | ❌ | ❌ |
| CTOV | ✅ 3.6.3 | ⚠️ | ❌ |
| Suite YUNG's | ✅ 5.1.x | ✅ 5.4.0 | ❌ |
| Terralith / Tectonic / Towns & Towers | ✅ | ✅ | ✅ |
| Farmer's Delight (Refab) | ✅ | (gap) | ✅ |
| Sodium / Iris | ✅ (beta) | ✅ | ✅ |

> ⚠️ Sur 1.21.1, **Sodium/Iris sont en beta** (dev parti sur 26.x) — fonctionnels, mais pas « release ». Tout le
> reste est release. (Et le serveur dédié n'exécute pas Sodium/Iris de toute façon.)

## Le vrai arbitrage
| | **Rester 26.1.2** | **Passer 1.21.1** ⭐ |
| --- | --- | --- |
| Mods custom Epicube (revenant/cargo/aegis/ah) | ✅ déjà buildés | ❌ à **porter** (backport) |
| Monde actuel | ✅ gardé | ❌ neuf (voulu de toute façon) |
| Engine/perf/terrain (Terralith, Tectonic, T&T, FD, Sodium/Iris) | ✅ | ✅ |
| **Biomes (NS/RU/BYG/BOP-Fabric) + structures (CTOV/WDA/YUNG's) + Croptopia** | ❌ **inexistants sur 26.x** | ✅ tous présents |
| **Refonte TOTALE possible ?** | ❌ **non** (le contenu n'existe pas) | ✅ **oui, aujourd'hui** |

## 3 options
- **A. Refonte totale MAINTENANT sur 1.21.1** ⭐ (si l'overhaul est la priorité) : monde neuf + tout le stack.
  Coût = **porter revenant/cargo/aegis/ah de 26.1.2 → 1.21.1** (backport, gérable, APIs 1.21.1 stables) → [`portage-epicube.md`](portage-epicube.md).
- **B. Overhaul-light sur 26.1.2** (zéro portage) : **Terralith + Tectonic + Towns & Towers + Farmer's Delight Refab +
  Sodium/Iris** (tous sur 26.x). On **perd** les biomes variés, les structures et Croptopia. Pas la refonte totale.
- **C. Attendre** que NS/RU/CTOV/YUNG's/Croptopia migrent vers 26.x (ça arrive — BOP/Terralith/Tectonic déjà là).
  Risque : timing inconnu, certains mods (RU, WDA) updatent lentement.

## Reco
Si **la refonte totale est le vrai but → Option A (1.21.1)**. C'est le seul endroit où le stack curé coexiste,
on fait un monde neuf de toute façon. Sinon **Option B (26.1.2)** = rafraîchissement terrain/biome correct sans portage.

→ Modlist exacte avec versions épinglées : [`../02-stack-mods/00-modlist-complete.md`](../02-stack-mods/00-modlist-complete.md).
