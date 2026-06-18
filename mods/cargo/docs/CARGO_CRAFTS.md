# Cargo — Recette de craft du Dépôt

Le mod **Cargo** ajoute un seul bloc : le **Dépôt** (`cargo:depot`), qui reçoit les marchandises du jeu web
Epicube Gestion. Recette **en forme** (`crafting_shaped`). Donne **1 Dépôt**.
Fichier : `src/main/resources/data/cargo/recipe/depot.json`.

---

## 📦 Dépôt — `depot`

Motif en croix : fer en haut/bas, coffres à gauche/droite, perle d'ender au centre.

```
(vide)  Fer          (vide)
Coffre  Perle-Ender  Coffre
(vide)  Fer          (vide)
```
**Coût** : 2 coffres + 2 lingots de fer + 1 perle d'ender.

---

## Rappel — fonctionnement du Dépôt
- **Craftable** (recette ci-dessus), posé n'importe où.
- **À alimenter** : clic-droit avec du **charbon** (1 charbon = 2 h d'autonomie) — il **éclaire** quand il a de l'énergie. Peut aussi être alimenté par la **grille Aegis** voisine (panneau solaire le jour / batterie la nuit).
- **Taxe** : clic-droit avec des **lingots d'or** → réserve. 1 lingot prélevé par convoi reçu.
- **Réception** : pose / clic-droit → pose automatiquement des **doubles coffres** remplis autour (rayon 6, max 12 doubles coffres). Si plein → casse les coffres vides. Si éteint et tu reçois quand même → 30 % arrive / 70 % perdu.

> Pour rééquilibrer : éditer `depot.json`, rebuild du jar Cargo, redéploiement dans `mods/`, redémarrage.
