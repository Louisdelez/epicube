# Système 13 — Concurrence, IA & états d'échec

## Principe
Des concurrents (IA ou autres joueurs) prennent des parts de marché, cassent les prix, sortent de
meilleurs produits → poussent le joueur à innover. La concurrence est un **anti-monopole** et une source
de pression permanente sans confrontation directe nécessaire.

## Fonctionnement
- Concurrents qui entrent sur les marchés rentables (anti-rente).
- Partage de marché proportionnel à un score (prix, qualité, service).
- États d'échec : faillite (hard), stagnation/grève prolongée (soft) — idéalement **progressifs**.

## Comment les références le font
- **Capitalism Lab** : l'IA entre dès qu'un marché est rentable ; répartition équilibrée entre classes →
  aucune niche non contestée. OPA hostile (≥50 % des actions) = game over.
- **Transport Tycoon** : partage de cargo proportionnel au **rating de gare** (compétition par qualité de
  service, pas par prix).
- **Tropico** : superpuissances dont la jauge à 0 = game over.
- **Prison Architect** : 5 conditions d'échec progressives (24h pour redresser, bail-out une fois).

## Piège
IA incompétente (Transport Tycoon, Anno) = pas de vraie menace, juste une gêne. IA trop agressive =
injuste. La concurrence doit être **lisible** (voir où on perd des parts) et **contrable** (innover,
baisser les prix, améliorer le service).

## Application Mine Tycoon
- ❌ **Absent** (concurrents IA).
- **Pistes** :
  - **Concurrents miniers IA** qui ouvrent des mines sur les mêmes gisements si le joueur tarde ou si les
    marges sont visibles → course à la concession.
  - **Compétition multijoueur indirecte** : rating de service (vitesse, régularité, capacité) → plus
    grande part des contrats/production locale (modèle Transport Tycoon, sans PvP direct).
  - **États d'échec progressifs** : dette → saisie → faillite (au lieu d'une dette infinie).
- → finance : [`06-finance-dette-prets-faillite.md`](06-finance-dette-prets-faillite.md).
