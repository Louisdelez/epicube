# Statut open-source / licences / activité

> Licences lues directement dans les `LICENSE` des repos ; builds 26.x via métadonnées Modrinth ; 2026-06-19.
> **26.1.2** = « Tiny Takeover » (24 mars 2026) — 1ʳᵉ release **désobfusquée** (nouveau schéma `année.drop.hotfix`).

## 🔑 La découverte capitale
**La couche LIBRAIRIE worldgen est DÉJÀ portée en 26.x.** TerraBlender, Biolith, Lithostitched, GlitchCore,
Architectury, Cloth Config, Cristel Lib, Kambrik ont tous des builds **26.1.2/26.2**. → Pour un mod de contenu qui
en dépend, porter = surtout **recompiler contre le framework 26.x + refonte du build-script (Mojang mappings)**,
**pas réécrire la logique worldgen**. Exceptions sans build 26.x : **YUNG's API, EpheroLib, Patchouli**.

## Mods de contenu
| Mod | Licence | Forker+redistribuer un build 26.1.2 ? | Framework + statut 26.x | Effort |
| --- | --- | --- | --- | --- |
| **Croptopia** (original, Thonk) | **ARR** (CF affiche « MIT » à tort) | ❌ forker bloqué — **MAIS build 26.1.2 EXISTE → on l'INSTALLE** (`croptopia-fabric-26.1.2-4.3.1.jar`) | autonome | **installer, pas recréer** |
| **Croptopia Refabricated** (pcal43) | **MIT** ✅ | ✅ forkable — **mais cap 1.21.10, PAS de 26.x** | — | inutile pour 26.x |
| **Nature's Spirit** | **code MIT** / assets ARR | ✅ **OUI** (recompiler le code ; garder leur art tel quel) | **Biolith ✅ 26.1.2/26.2** (branche `biolith`) | **S-M** |
| **Regions Unexplored** | **All Rights Reserved** | ❌ **BLOQUÉ (licence)** | migre vers Lithostitched (26.x ✅) | recréer/attendre |
| **CTOV** (villages) | **CC BY-NC-ND 4.0** | ❌ **BLOQUÉ (ND = pas de dérivé)** | Cristel Lib + Lithostitched (26.x ✅) | attendre l'upstream |
| **When Dungeons Arise** | **ARR, closed-source** | ❌ **BLOQUÉ** (pas de source) | autonome | recréer/attendre |
| **Suite YUNG's Better X** | **LGPL-3.0** | ✅ **OUI (copyleft : fork reste LGPL + source publiée)** | YUNG's API (branches 26.1.1/26.1.2 actives) | **M** |
| **BYG (Biomes We've Gone)** | **All Rights Reserved** | ❌ **BLOQUÉ (licence)** | autonome | recréer |
| **Biomes O' Plenty** | **All Rights Reserved** | ❌ **BLOQUÉ (licence)** | TerraBlender (26.x ✅) mais BOP=ARR | recréer |

## Librairies / frameworks
| Lib | Licence | Forkable ? | 26.x ? | Note |
| --- | --- | --- | --- | --- |
| **TerraBlender** | LGPL-3.0 | ✅ (copyleft) | **26.1.2 ✅** | pont de régions BOP/BWG |
| **Biolith** | LGPL-3.0 | ✅ (copyleft) | **26.1.x/26.2 ✅** (v3.5.2) | RU/Nature's Spirit migrent dessus |
| **Lithostitched** | **MIT** | ✅ (permissif) | **26.1.2/26.2 ✅** | le plus facile à forker |
| **YUNG's API** | LGPL-3.0 | ✅ (copyleft) | branches 26.1.1/26.1.2 actives (pas de release Modrinth) | port communautaire en cours |
| **GlitchCore** | ARR | ❌ | **26.1.x ✅** (publié par Glitchfiend) | helper BOP/BWG |
| **EpheroLib** | LGPL-3.0-only* | ✅ probable* | **pas de 26.x** (~1.21.5) | lib de Croptopia. *pas de LICENSE in-repo → vérifier |
| **Patchouli** | CC BY-NC-SA 3.0 | ✅ sous conditions (NC + ShareAlike + crédit) | **pas de 26.x** (~1.21.1) | guides in-game (pas worldgen) |
| **Cristel Lib** | CC BY-NC-ND 4.0 | ❌ (ND) | **26.1.x/26.2 ✅** | déjà porté → on dépend, on ne forke pas |
| **Architectury** | LGPL-3.0 | ✅ | **26.1.x/26.2 ✅** | abstraction multiloader |
| **Cloth Config** | LGPL-3.0 | ✅ | **26.1.x/26.2 ✅** | écrans de config |
| **Kambrik** | MPL-2.0 | ✅ (copyleft faible) | **26.1.x ✅** | helper Kotlin |

## Légende licences
- **Permissif** = MIT (Lithostitched, code Nature's Spirit) → fork libre.
- **Copyleft forkable** = LGPL-3.0 / MPL-2.0 → fork OK **mais** le code de lib modifié **reste sous la même licence + source publiée**.
- **Bloqué** = ARR (Croptopia, RU, WDA, BYG, BOP, GlitchCore) et **CC-BY-NC-ND** (CTOV, Cristel Lib) → **interdiction
  légale** de redistribuer un build modifié/porté.

→ Stratégie par mod + changements d'API 1.21.1→26.x : [`02-strategie-portage.md`](02-strategie-portage.md).
