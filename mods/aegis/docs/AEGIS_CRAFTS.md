# Aegis — Recettes de craft des blocs

Recettes de fabrication des 5 blocs custom du mod **Aegis**. Toutes sont des recettes **en forme**
(`crafting_shaped`, motif précis à respecter dans la table de craft 3×3) — pas de placage libre.
Chaque craft donne **1 bloc**. Fichiers : `src/main/resources/data/aegis/recipe/<bloc>.json`.

**Logique de design** : chaque bloc a un **cœur thématique** entouré d'un **cadre** cohérent (façon machine
vanilla). La **redstone** est le fil rouge « alimenté / énergie » commun à tous.

---

## 1) 🛡️ Bloc de Protection — `protection_block`

Cadre pierre + redstone, cœur lapis (abordable, défense de base).

```
Pierre    Redstone  Pierre
Redstone  Bloc-Lapis  Redstone
Pierre    Redstone  Pierre
```
**Coût** : 4 pierre + 4 redstone + 1 bloc de lapis-lazuli.

---

## 2) 💎 Bloc Champ de Force — `force_field_block`

Cadre verre + redstone, cœur diamant (le plus cher — défense ultime).

```
Verre     Redstone     Verre
Redstone  Bloc-Diamant  Redstone
Verre     Redstone     Verre
```
**Coût** : 4 verre + 4 redstone + 1 bloc de diamant.

---

## 3) 🔥 Bloc de Dégâts — `damage_block`

Cadre cobblestone + redstone, cœur magma (piège).

```
Cobblestone  Redstone   Cobblestone
Redstone     Bloc-Magma  Redstone
Cobblestone  Redstone   Cobblestone
```
**Coût** : 4 cobblestone + 4 redstone + 1 bloc de magma.

---

## 4) ⚙️ Générateur — `generator`

Cadre fer, cœur four, redstone au-dessus + charbon en dessous (produit l'énergie à partir de carburant).

```
Fer       Redstone  Fer
Fer       Four      Fer
Fer       Charbon   Fer
```
**Coût** : 6 lingots de fer + 1 redstone + 1 four + 1 charbon.

---

## 5) 🔋 Batterie — `battery`

Cadre lingots de cuivre + redstone, cœur bloc de cuivre (stocke l'énergie pour la nuit).

```
Lingot-Cuivre  Redstone     Lingot-Cuivre
Redstone       Bloc-Cuivre  Redstone
Lingot-Cuivre  Redstone     Lingot-Cuivre
```
**Coût** : 4 lingots de cuivre + 4 redstone + 1 bloc de cuivre.

---

## Hiérarchie de coût
| Bloc | Cœur | Tier |
|---|---|---|
| Bloc de Protection | lapis | bon marché (entrée) |
| Bloc de Dégâts | magma | bon marché |
| Batterie | cuivre | utilitaire |
| Générateur | four + fer | utilitaire |
| Bloc Champ de Force | diamant | premium (défense ultime) |

> Pour rééquilibrer une recette : éditer le `.json` correspondant, rebuild du jar Aegis, redéploiement
> dans `mods/`, puis redémarrage du serveur (les recettes sont chargées au démarrage).
