# Système 11 — Temps, cycles & progression

## Principe
Le temps structure la pression (échéances) et la croissance (paliers). Deux choix fondamentaux : **temps
réel** (pression) vs **pause active** (réflexion), et **échéances marquantes** vs **grignotage continu**.

## Temps : réel, cycles, échéances
- **Temps réel** (Frostpunk, Factorio) : pression continue. **Pause active** (RimWorld, Two Point,
  Prison Architect) : gérer sans stress temporel.
- **Cycles** : jour/nuit, saisons (RimWorld Quadrums), ères (Tropico).
- **Échéances** : facturation/salaires alignés sur des moments marquants (minuit, fin de semaine).

> **Principe clé** : préférer des **échéances marquantes** (facture journalière) au **grignotage par
> seconde**, qui est peu lisible.

## Progression & courbe de difficulté
- Difficulté **croissante mais progressive** : early facile (apprentissage), late dense (systèmes empilés).
- **Coûts géométriques** : `coût(n) = base × growth^n` (growth 1.12-1.2).
- Le **payback** (coût / profit net) doit **croître** par palier → croissance ralentie, pas exponentielle.

## Formules types
```
coût_bâtiment(n) = base × growth^possédés
payback(n) = coût(n) / profit_net_marginal(n)      # doit augmenter avec n
facturation : débitée 1×/jour réel à une heure fixe (minuit Paris)
```

## Comment les références le font
- **Mine Tycoon / Frostpunk** : facturation à échéance fixe (jour réel) plutôt que par seconde.
- **Anno** : jalons de population (35 Workers → 1 Artisan → …) débloquent des systèmes graduellement.
- **Two Point Hospital** : difficulté **par volume** (70 → 300+ patients), pas par nouvelles mécaniques.
- **Tropico** : progression par **ères** réutilisant les infrastructures.

## Piège
Grignotage continu par seconde = peu lisible, peu marquant. Coûts linéaires = croissance trop facile.
Difficulté en pic (frustration) ou plateau (ennui).

## Application Mine Tycoon
- ✅ **Déjà en place** : charges débitées **1×/jour réel** à minuit Paris (`realDay`, `dayDiff`,
  `msUntilMidnight`), coûts géométriques, dureté des blocs ×3, raretés + poids d'apparition. « Prochaine
  facture » affichée.
- **Pistes** : progression par **âges miniers** (Pierre → Fer → Industrielle → Technologique) réutilisant
  les infrastructures ; jalons débloquant de nouveaux systèmes (marché contrats, R&D, pont MC).
