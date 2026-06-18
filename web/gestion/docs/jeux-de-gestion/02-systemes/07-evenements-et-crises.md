# Système 7 — Événements aléatoires & crises (+ RNG maîtrisé)

## Principe
Des aubaines (subvention, contrat, filon, don) et des coups durs (panne, amende, accident, vol,
effondrement) frappent par hasard, avec des montants **proportionnels** à la taille de l'opération. Le
hasard crée des histoires — mais doit être **télégraphié et borné**.

## Fonctionnement
- À chaque tick majeur (passage de jour), **probabilité** d'un événement.
- Effet immédiat + **journal** des événements.
- Variante : effets **temporaires** (krach/boom de marché sur durée, panne qui coupe une machine X heures).

## Formules types
```
si rand() < proba_event_journalier :
    event = pondérer(events, poids)         # ~45-55 % positifs pour rester juste
    montant = facteur × coût_quotidien_ou_taille   # borné, proportionnel
```

## Comment les références le font
- **RimWorld** : événements **adaptatifs basés sur la richesse** (∝ wealth, pas le temps). Le storyteller
  orchestre l'intensité. « J'ai attiré ça en devenant trop riche. »
- **Frostpunk** : crises **scénarisées à dates fixes**, **télégraphiées** sur la ligne temporelle
  (anxiété par anticipation sans injustice).
- **Two Point Hospital** : épidémies et urgences (afflux soudain, délai imparti) comme **ruptures de
  rythme**.
- **Capitalism Lab / Transport Tycoon** : récessions (production -50 %) qui tendent les trésoreries.

## Piège
RNG punitive **non télégraphiée** = injuste (piège n°3). Doser fréquence et amplitude ; mélanger
positif/négatif ; borner les montants (∝ taille pour rester proportionnel).

## Application Mine Tycoon
- ✅ **Déjà en place** : ~50 %/jour, +/− **proportionnels au coût quotidien** (subvention, contrat, filon,
  don / panne, amende, accident, cambriolage, coupure, effondrement), **journal** des 12 derniers
  événements, bannière d'événement. Blocs minés pondérés par rareté (RNG maîtrisé).
- **Pistes** :
  - **Scaling sur la richesse** (RimWorld) : méga-mine attire plus d'inspections/saboteurs.
  - **Événements temporaires** : krach de marché X heures, panne qui coupe une machine.
  - **Télégraphier** les grosses crises (ligne temporelle Frostpunk).
