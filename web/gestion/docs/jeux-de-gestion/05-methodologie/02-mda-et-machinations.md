# Méthodologie 2 — MDA & modélisation (Machinations)

## Le framework MDA
**Mechanics → Dynamics → Aesthetics** : des règles simples (mechanics) créent des comportements émergents
(dynamics) qui créent l'expérience ressentie (aesthetics).

- **Mechanics** : les règles (un bloc se mine en N secondes, vendre baisse le prix, une grève si QoL<35 %).
- **Dynamics** : ce qui émerge (le joueur diversifie ses ventes pour ne pas crasher un marché, anticipe
  les factures, gère le moral avant la grève).
- **Aesthetics** : ce que le joueur ressent (tension, maîtrise, satisfaction de l'optimisation).

> On conçoit en partant des **aesthetics** voulues (ici : tension de gestion réaliste, satisfaction
> d'optimiser) et on remonte aux mechanics qui les produisent.

## Systèmes interconnectés
La règle d'or : **chaque système doit toucher les autres**. La grève (main-d'œuvre) touche la production
qui touche le stock qui touche la trésorerie qui touche la capacité d'investir. Un système isolé
(« orphelin » — cf. le câblage de Prison Architect) n'apporte rien.

Test : pour chaque système, lister **au moins 2 autres systèmes qu'il affecte** et **2 qui l'affectent**.
Si un système n'a pas ces liens, il est décoratif.

## Modéliser avant de coder (Machinations)
**Machinations** est un outil de modélisation des flux de ressources (faucets, sinks, pools, converters,
gates). Avant de coder un système économique, le modéliser permet de :
- repérer les déséquilibres (faucet > sinks),
- simuler des milliers de tours rapidement,
- visualiser les boucles de rétroaction.

Même sans l'outil, **dessiner le graphe de flux** (qui produit quoi, qui consomme quoi) avant
d'implémenter évite les trous d'équilibrage.

## Application Mine Tycoon
- Le modèle de flux est déjà cohérent (lazy accrual, pas de tick global). 
- **Pratique recommandée** : avant chaque nouveau système (R&D, contrats, concurrents), dessiner son
  graphe de flux et vérifier ses liens avec les systèmes existants (au moins 2 entrants, 2 sortants).

---
*Sources : [Machinations.io — feedback loops](https://machinations.io/articles/game-systems-feedback-loops-and-how-they-help-craft-player-experiences),
Hunicke/LeBlanc/Zubek — MDA Framework.*
