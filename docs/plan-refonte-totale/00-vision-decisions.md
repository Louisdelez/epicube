# 00 — Vision & décisions fondatrices

## Scope : TOTAL, toutes dimensions
On change **tout** : terrain overworld, **biomes**, **grottes/souterrain**, **Nether**, **End**, structures,
agriculture/cuisine, flore, identité visuelle. Objectif : qu'on **ne reconnaisse plus** le Minecraft vanilla.

## Décision 1 — Version : **26.1.2** (confirmée)
Le serveur y est, les mods custom Epicube (cargo/aegis/revenant) y sont buildés, et **26.1.2 est très bien fourni**
(contrairement à la 1ʳᵉ impression). **26.1.2 > 26.2** en couverture mods (26.2 perd Terralith + Nullscape). → on reste **26.1.2**.
*(Détail : [`../refaire-mods-26/07-disponible-26x.md`](../refaire-mods-26/07-disponible-26x.md), [`../refaire-mods-26/09-caves-souterrain-end.md`](../refaire-mods-26/09-caves-souterrain-end.md).)*

## Décision 2 — Installer >> recréer
~80 % du contenu **existe** en 26.1.2 → on **installe**. On **crée** seulement les **3 trous** : Deep Dark/dimension
sculk, overhaul mineshaft, et le contenu 100 % maison (+ la colle recettes/identité).

## Décision 3 — Thème / piliers (reco « The Last City »)
Un seul thème pour la cohérence (anti-fourre-tout). Reco : **« The Last City »** — un **hub central** (ville moderne)
= dernier bastion ; les terres sauvages (Terralith/Tectonic) reconquises et dangereuses ; **caves** = un monde souterrain
à explorer ; End (Nullscape) = vide alien. *(L'user se fout du spawn actuel → le hub peut être minimal ou recréé.)*
Piliers ex. : *Exploration / Terres sauvages / Survie gérée / Souterrain vivant / Découverte récompensée*.
*(Cadre identité complet : [`../nouveau-minecraft/03-monde/identite-unique.md`](../nouveau-minecraft/03-monde/identite-unique.md).)*

## Décision 4 — Monde NEUF
La worldgen ne touche que les chunks neufs → **monde neuf** obligatoire (sinon couture). L'user ne tient pas au spawn
actuel → **repartir de 0** est aligné. Pré-générer (Chunky) après install complète.

## Décision 5 — Server-side au max, modpack assumé pour le reste
- **Server-side (clients vanilla OK)** : Terralith, Tectonic, Towns & Towers, Dungeons and Taverns, Explorify, Nullscape,
  Incendium (datapacks/blocs vanilla), + nos datapacks maison + Polymer.
- **Client requis (nouveaux blocs/items)** : Biomes O' Plenty, Croptopia, Farmer's Delight, Dynamic Trees, Worlium ?…
  → un **modpack** Modrinth/CurseForge à distribuer. **Polymer** sert à pousser notre contenu maison sans mod client.

## Ce qui change vs ce qui reste
| Change | Reste (volontaire) |
| --- | --- |
| Terrain, biomes, grottes, Nether, End, structures, agriculture, cuisine, flore, identité | Combat, redstone, automatisation/tech, magie (hors scope — on ne fait pas un « fourre-tout RPG ») |

## Risques connus (à gérer en Phase 2)
- **Worlium ↔ Terralith** : tous deux touchent `final_density` → **tester sur monde jetable** ; fallback = Terralith + Infinity Cave sans Worlium.
- **2 trous sans mod 26.1.2** : Deep Dark (Deeper&Darker absent) + mineshaft overhaul (YUNG's cap 1.21.4) → datapack.
- **Micro-biomes** si trop d'injecteurs → 1 base (Terralith) + 1-2 max, ajuster les poids.
- **Perf** : worldgen lourde → C2ME/Lithium + pré-gen.
