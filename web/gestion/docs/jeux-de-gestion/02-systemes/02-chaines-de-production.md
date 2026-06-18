# Système 2 — Chaînes de production

## Principe
Matière brute → intermédiaire → bien fini. Chaque étape a son **bâtiment**, son **débit** et son **ratio**.
La profondeur vient du nombre d'étapes et de l'asymétrie des ratios.

## Fonctionnement
- Une chaîne de 5-7 étapes est exponentiellement plus engageante qu'une chaîne de 2 étapes : chaque étape
  est un **point de décision** (combien de machines ? quel upgrade ?) et un **goulot potentiel**.
- Le **goulot** (bottleneck) est l'étape la plus lente ; il détermine le débit de toute la chaîne.

## Formule type
```
nb_machines_amont = ceil(débit_aval_requis / débit_machine_amont)
débit_chaîne = min(débit de chaque étape)
```

## Comment les références le font
- **Factorio** : ratios précis et chiffrés — 2 fours pierre / 1 foreuse, 3 assembleurs câble / 2 circuits.
  Le « spaghetti factory » naît d'un mauvais ratio ; le « Main Bus » le résout.
- **Satisfactory** : les **Screws** sont un goulot démultiplicateur *intentionnel* (le premier « ratio
  choc »). Recettes alternatives pour réorganiser les dépendances.
- **Anno 1800** : Pain = 2 fermes blé → 1 moulin → 2 boulangeries (2:1:2). L'électricité **double** la
  productivité dans son rayon → reset des ratios en mid-game.
- **Victoria 3** : méthodes de production (basique → mécanisée → électrique) changent intrants/personnel.

## Piège
Déséquilibre des ratios → stocks qui débordent d'un côté, pénurie de l'autre. Sans débits affichés, le
joueur ne peut pas calculer — l'optimisation devient aléatoire.

## Application Mine Tycoon
- ⚠️ **Partiel** : le raffinage existe (brut → raffiné → cuit) mais pas de chaînes multi-étapes profondes
  avec ratios et goulots.
- **Piste prioritaire** : chaînes minerai → lingot → plaque → composant → outil/objet, chaque étape
  multipliant la valeur mais ajoutant une contrainte de débit. Afficher le débit de chaque machine
  (« ce fondeur traite 10 minerais/min ») pour rendre les ratios calculables.
- → roadmap : [`../06-application-mine-tycoon/03-roadmap-priorisee.md`](../06-application-mine-tycoon/03-roadmap-priorisee.md).
