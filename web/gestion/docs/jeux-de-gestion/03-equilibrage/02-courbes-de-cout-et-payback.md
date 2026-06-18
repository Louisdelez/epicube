# Équilibrage 2 — Courbes de coût & payback

## Le principe du coût géométrique
Le coût d'un bâtiment/upgrade doit croître **géométriquement** avec le nombre déjà possédé :
```
coût(n) = base × growth^n        (growth typique : 1.12 à 1.20)
```
Exemple growth 1.15, base 100 : 100, 115, 132, 152, 175, 201… La 10e unité coûte ~350, la 20e ~1 400.

## Le payback (temps de rentabilisation)
```
payback(n) = coût(n) / profit_net_marginal(n)
```
**Règle d'or** : le payback doit **augmenter** avec n. Si la 20e mine se rembourse aussi vite que la 1re,
la croissance est exponentielle gratuite (runaway). En faisant croître le payback, la croissance ralentit
naturellement — chaque achat devient un **arbitrage**, pas un automatisme.

## Marges fines volontaires
Un bon jeu de gestion garde des **marges fines** : chaque achat est une décision risquée, pas une
évidence. Victoria 3, Capitalism Lab, Frostpunk imposent des marges serrées qui rendent chaque dépense
significative. À l'inverse, les idle « cheater » ont des marges énormes (tout achat est bon).

## Le double effet : coût ↑ ET rendement marginal ↓
Deux leviers combinables pour ralentir le snowball :
1. **Coût croissant** (géométrique) — déjà décrit.
2. **Rendement décroissant** : la n-ème unité produit/rapporte un peu moins (saturation du gisement,
   du marché, de la main-d'œuvre). Anno : main-d'œuvre partagée qui se dilue.

## Comment les références le font
- **Idle games** (à imiter avec prudence) : coût × ~1.15 par achat est le standard du genre incremental.
- **Anno / Cities** : coûts de construction + maintenance croissante ; les services coûtent plus cher à
  mesure que la ville grandit.
- **Victoria 3** : économies d'échelle plafonnées (+1 %/niveau, max +20 %) → pas de rendement infini.

## Application Mine Tycoon
- ✅ Coûts géométriques sur les bâtiments ; dureté des blocs ×3 (rallonge le temps de minage des blocs
  de valeur).
- **À vérifier** : tracer le **payback de chaque palier** (machine, employé, raffinerie, entrepôt) et
  s'assurer qu'il **croît**. Si un palier a un payback plus court que le précédent, c'est un trou
  d'équilibrage (achat évident → snowball).
- Outil : un tableur interne (ou `docs/BALANCE.md`) listant coût, profit marginal, payback par palier.
