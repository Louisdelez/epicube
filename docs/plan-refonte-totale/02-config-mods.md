# 02 — Configurer & dé-conflicter le stack

## ⚖️ LA règle qui gouverne tout
**Un seul mod possède la FORME du terrain (`noise_settings`/density functions) par dimension.** Biomes, structures,
carvers, features se **superposent** ; deux générateurs de terrain sur la même dimension = **murs de chunks**.
Mapping : Overworld → **Terratonic** ; Nether → **Incendium** ; End → **Nullscape**.

## 1. Terrain overworld : Terralith + Tectonic → **Terratonic**
- **Versions mod (notre cas)** : installer **Tectonic mod + Terralith mod** → **le mod Tectonic auto-charge Terratonic**
  quand il détecte Terralith, et l'ordonne correctement. **Rien à faire.** Ne PAS ajouter en plus le datapack Tectonic seul.
- ⚠️ **Jamais** ajouter à un monde existant (murs). **Monde neuf only.**

## 2. ⚠️ Grottes : Worlium / Infinity Cave vs Terratonic — LE point de risque n°1
- **Terratonic inclut déjà des megacaves** + **Terralith** apporte les **cave-biomes** → **base grottes déjà refondue**, sans rien d'autre.
- **Infinity Cave** étend la profondeur à **−128** → modifie quasi-sûrement le `noise_settings` overworld → **mutuellement
  exclusif avec Terratonic** (sauf patch de compat). **Worlium** non indexé publiquement → à **vérifier**.
- **Procédure** : inspecter le jar/datapack de Worlium/Infinity Cave → s'il contient `worldgen/noise_settings/overworld.json`
  ou `dimension/overworld.json` ou `worldgen/density_function/` → **c'est un propriétaire de terrain → conflit**. S'il
  n'a que `worldgen/configured_carver` + `worldgen/biome` → **superposable**.
- **Reco prudente** : **garder Terratonic (megacaves) + Terralith cave-biomes** comme base sûre. N'ajouter Worlium/Infinity
  Cave **que** s'ils sont carver/biome-only. **Tester sur monde jetable** + prévisualiser avec **jacobsjo's Datapack Map**.

## 3. Biomes (TerraBlender) — `config/terrablender.toml`
| Clé | Défaut | Reco | Effet |
| --- | --- | --- | --- |
| `overworld_region_size` | 3 | **4** | patches de biomes plus grands (corrige les « micro-biomes Terralith ») |
| `vanilla_overworld_region_weight` | 10 | **6** (ou 0) | réduit le vanilla → biomes moddés dominent |
| `nether_region_size` / `vanilla_nether_region_weight` | 2 / 10 | 2 / **0** | Incendium possède le Nether |
- Les poids **par mod** sont codés en dur (on n'ajuste que vanilla + taille de région). 1 base (Terralith) + **1-2 injecteurs max** (BoP).
- **Biolith** = config **par datapack** (placement précis, sub-biomes). **Lithostitched** = lib passive (juste à jour).
- ⚠️ Les biomes via TerraBlender/Biolith **ne sont PAS remplaçables** par Biome Replacer (diagnostic si un remplacement « ne fait rien »).

## 4. Structures (4 mods) → **Sparse Structures** (anti-surpopulation)
`config/sparsestructures.json5` :
| Clé | Reco | Effet |
| --- | --- | --- |
| `spreadFactor` | **2.5** | espace TOUTES les structures (×2.5 plus rares) |
| `idBasedSalt` | `true` | évite que des structures différentes se collent au même chunk |
| `customSpreadFactors` | `[]` → ajuster | override par structure si l'une reste trop/pas assez fréquente |
- Redémarrage requis. Alternative chirurgicale : override `worldgen/structure_set/*.json` (`spacing`/`separation`/`salt` unique) en datapack.

## 5. Croptopia & Farmer's Delight
- **Croptopia, cultures sauvages** : pilotées par **tags de biomes** `data/croptopia/tags/worldgen/biome/has_crop/*`.
  - Désactiver le wild : override avec listes **vides** `{"values": []}`.
  - **Faire pousser dans les biomes Terralith** : **ajouter** les IDs de biomes Terralith à ces tags (sinon les cultures n'y apparaissent pas — issue #590).
- **Croptopia ↔ Farmer's Delight** : ~4 cultures **doublons** (tomate/oignon…) non désactivables → unifier via tags/recettes si ça gêne.

## 6. Load order & diagnostic (Fabric)
- **Le pack de plus haute priorité REMPLACE** (pas de merge) — **sauf les tags** (mergés sauf `"replace": true`).
- Ordre : vanilla < datapacks intégrés aux mods < dossier `world/datapacks/` (alphabétique, **dernier = gagne**). C'est
  pourquoi **Terra**t**onic** > **Terra**l**ith** automatiquement.
- **Filet de sécurité** : livrer un petit datapack `zzz_overrides` dans `world/datapacks/` (alphabétiquement dernier →
  gagne toujours sur les datapacks intégrés) pour nos overrides `structure_set`/tags.
- **Diagnostic** : `/datapack list` (ordre), **jacobsjo's Datapack Map** (preview seed AVANT gen), `/locate biome|structure`
  (vérifie qu'un biome/structure génère vraiment), `logs/latest.log` (erreurs de registre worldgen au boot).

## ✅ Réglages de dé-conflit pour CE stack
1. **Terrain overworld = Terratonic only** (auto via mod Tectonic).
2. **Auditer Worlium/Infinity Cave** pour `noise_settings`/`dimension` → si propriétaire de terrain = **exclusif avec Terratonic** (choisir).
3. **Nether = Incendium only ; End = Nullscape only** (compatibles Terralith, dimensions différentes).
4. **TerraBlender** : `overworld_region_size = 4`, `vanilla_overworld_region_weight = 6`.
5. **Sparse Structures** : `spreadFactor = 2.5`, `idBasedSalt = true`.
6. **Croptopia** : ajouter les biomes Terralith aux tags `has_crop` (ou vider pour désactiver le wild) ; trancher les doublons FD.
7. **`zzz_overrides`** (datapack monde) pour gagner sur les built-ins.

## Conflits connus + fixes (résumé)
| Conflit | Symptôme | Fix |
| --- | --- | --- |
| Tectonic+Terralith sans Terratonic | murs de chunks | Terratonic (auto via mod) |
| Worlium/Infinity Cave vs Terratonic | murs/terrain flottant/vide | 1 propriétaire de terrain — lâcher le perdant |
| Terralith via TerraBlender + BoP | micro-biomes Terralith | `overworld_region_size = 4` |
| 4 mods de structures | tours/villages partout | Sparse Structures 2.5 |
| Croptopia absent des biomes Terralith | pas de cultures sauvages moddées | ajouter les biomes aux tags `has_crop` |
| Ajout worldgen sur monde existant | murs massifs | **monde neuf** toujours |
