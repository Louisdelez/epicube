# 04 — Pourquoi un (bon) jeu de gestion est difficile à concevoir

Concevoir un jeu de gestion qui reste **tendu et juste** est l'un des défis les plus subtils du game
design. Voici les pièges récurrents, observés à travers les 14 jeux de référence.

## Piège n°1 — L'effondrement de la tension à mi-partie

**Symptôme** : après quelques heures, le joueur est tellement riche que les décisions n'ont plus d'enjeu.
**Cas d'école** : Transport Tycoon (après ~15 ans in-game, l'argent s'accumule sans limite, le prêt perd
sa pertinence) ; Tropico, Cities: Skylines, Anno (endgame plat).
**Cause** : faucets qui scalent plus vite que les sinks.
**Remède** : coûts qui croissent avec la taille (maintenance N^1.5 d'OpenTTD), marché qui chute à la
surproduction, besoins qui croissent avec la population (Anno), événements qui ponctionnent ∝ la richesse
(RimWorld). → voir [`../03-equilibrage/03-anti-runaway-et-inflation.md`](../03-equilibrage/03-anti-runaway-et-inflation.md).

## Piège n°2 — L'argent gratuit / le revenu passif

**Symptôme** : le joueur gagne de l'argent « tout seul » sans rien convertir.
**Conséquence** : le jeu devient un idle cheater sans gestion réelle.
**Remède** : tout revenu doit venir d'une **conversion** (production → vente). C'est le principe n°1 du
genre. → [`01-definition-et-genre.md`](01-definition-et-genre.md).

## Piège n°3 — La RNG punitive non télégraphiée

**Symptôme** : des événements aléatoires frappent sans avertissement et ruinent le joueur → injustice.
**Remède** : télégraphier (ligne temporelle de Frostpunk), borner les montants (∝ taille), mélanger
positif/négatif. → [`../02-systemes/07-evenements-et-crises.md`](../02-systemes/07-evenements-et-crises.md).

## Piège n°4 — L'opacité (échec inexpliqué)

**Symptôme** : le joueur perd ou stagne sans comprendre pourquoi (cas Victoria 3 : « pourquoi ce bâtiment
est-il non rentable ? »).
**Remède** : chaque déclin doit avoir une **cause visible** (cartes de chaleur SimCity, flèches
d'approvisionnement Anno, % d'utilisation Factorio, icônes d'alerte Two Point Hospital).
→ [`../04-ux-ui/`](../04-ux-ui/01-tableau-de-bord.md).

## Piège n°5 — La punition trop brutale

**Symptôme** : une erreur = game over instantané → frustration.
**Remède** : **états d'échec progressifs** (Prison Architect : faillite = 24h pour redresser ; dette →
avertissement → saisie → faillite). Dégradation graduelle (Anno : -50 % productivité avant l'arrêt).
→ [`../02-systemes/06-finance-dette-prets-faillite.md`](../02-systemes/06-finance-dette-prets-faillite.md).

## Piège n°6 — La formule gagnante figée

**Symptôme** : une recette optimale émerge (Tropico 4:2:1, soudoyer les factions) et toutes les parties
se ressemblent.
**Remède** : choix mutuellement exclusifs (branches R&D, recettes alternatives de Satisfactory),
événements qui forcent l'adaptation, concurrence IA qui contre le joueur.

## Piège n°7 — La courbe d'apprentissage trop raide

**Symptôme** : le joueur abandonne avant de comprendre (RimWorld, Victoria 3, Factorio).
**Remède** : introduire les systèmes graduellement (tiers d'Anno, subventions-tutoriel de Prison
Architect, niveaux de Two Point Hospital), feedback lisible immédiat (Game Dev Tycoon).

## La tension entre accessibilité et profondeur

Le génie d'un bon jeu de gestion est de paraître **simple en surface** et d'être **profond en dessous** :
- Two Point Hospital : difficulté par volume, pas par nouvelles mécaniques → accessible.
- Game Dev Tycoon : une « note » visible cache une formule à 9 facteurs.
- Factorio : poser une foreuse est trivial ; optimiser une mégabase est un art.

> **Règle d'or** : le joueur doit pouvoir agir dès la première minute, et continuer à découvrir de la
> profondeur après 100 heures.
