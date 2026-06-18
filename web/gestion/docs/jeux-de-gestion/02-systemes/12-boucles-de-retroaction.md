# Système 12 — Boucles de rétroaction

> *« Les boucles de rétroaction négatives sont le E=mc² du game design. »* — Game Developer

## Principe
Deux types de boucles façonnent la dynamique d'un jeu de gestion :

- **Positive (snowball)** : succès → plus de moyens → plus de succès. À **limiter**, sinon le jeu devient
  trivial (le riche s'enrichit sans effort).
- **Négative (auto-régulation)** : « plus tu pousses, plus ça résiste ». **C'est elle qui garde le défi**
  et empêche le runaway.

## Fonctionnement des boucles négatives
Le système est conçu pour que **le succès génère ses propres contraintes** :
- Le marché qui **chute** quand on vend trop (offre/demande).
- Les besoins qui **croissent** avec la population (Anno).
- Les intérêts qui **montent** avec la dette.
- Les événements/menaces qui **scalent** avec la richesse (RimWorld) ou la pollution (Factorio).

## Comment les références le font
- **Anno 1800** : plus de population = plus de besoins = plus de chaînes à entretenir + plus de
  main-d'œuvre requise. Auto-équilibrant.
- **RimWorld** : wealth scaling — doubler la richesse ≈ doubler les raids. Boucle positive **inversée**.
- **Factorio** : plus tu produis « sale », plus les biters attaquent fort (pollution → évolution).
- **Capitalism Lab** : croissance → inflation → la banque centrale ↑ les taux → le joueur paie ses
  emprunts plus cher → pénalisé par son propre succès.
- **Cities: Skylines** : croissance → trafic → services ralentis → bonheur ↓ → valeur foncière ↓.

## Piège
Trop de boucle positive = snowball trivial. Trop de boucle négative = le joueur n'a jamais le sentiment de
progresser (frustration). L'art est de **doser** : laisser snowballer un peu, puis freiner.

## Application Mine Tycoon
- ✅ **Déjà en place** (boucles négatives) : marché dynamique (vendre baisse le prix), charges qui scalent
  avec la taille (machines/employés/raffineries), événements proportionnels, dette à intérêt composé,
  besoins de stockage croissants.
- **Pistes** : renforcer le couplage (événements ∝ richesse façon RimWorld ; besoins de population
  croissants façon Anno) pour que **grandir coûte de la complexité**, pas juste de l'argent.
