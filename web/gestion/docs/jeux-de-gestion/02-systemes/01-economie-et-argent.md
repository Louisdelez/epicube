# Système 1 — Économie & argent (le socle)

## Principe
L'argent n'est **jamais créé passivement**. Il **entre** par la vente (conversion de ressources) et
**sort** par les charges récurrentes. On raisonne en **flux net** (revenus − charges) et en **trésorerie**,
jamais en revenu brut.

## Fonctionnement
- **Faucets (sources)** : ventes, contrats, subventions, prêts, dividendes.
- **Sinks (puits)** : charges, salaires, entretien, taxes, amendes, intérêts, achats (croissants).
- Le joueur survit tant que faucets ≥ sinks sur la durée ; il croît en réinvestissant l'excédent.

## Formule type
```
flux_net_journalier = Σ(ventes) − Σ(charges + salaires + entretien + intérêts)
trésorerie(t+1) = trésorerie(t) + flux_net
```

## Comment les références le font
- **Factorio / Satisfactory** : poussent le principe à l'extrême — *aucune monnaie*. L'« argent » est la
  ressource elle-même ; tout est conversion. Aucun raccourci économique possible.
- **Victoria 3** : modèle comptable fermé (Stock-Flow Consistent) — 7 sources, 4 puits, 4 éponges. Chaque
  livre a une origine et une destination.
- **Capitalism Lab** : pas de cash supplémentaire entre les investissements ; chaque expansion est
  financée par les profits, l'emprunt (intérêts) ou la dilution (perte de contrôle).

## Piège
Un faucet trop généreux + des sinks faibles = **inflation / runaway** (le jeu devient trivial). C'est le
piège n°1 et n°2 du genre. → [`../00-introduction/04-pourquoi-cest-difficile.md`](../00-introduction/04-pourquoi-cest-difficile.md).

## Application Mine Tycoon
- ✅ **Déjà en place** : les machines/employés **minent des blocs** (pas des pièces) ; l'argent vient
  **uniquement de la vente** sur le marché. Les charges (entretien machines, salaires, raffineries) sont
  débitées **par jour réel** à minuit (Paris).
- Le flux net peut être **négatif** → dette (solde négatif), voir
  [`06-finance-dette-prets-faillite.md`](06-finance-dette-prets-faillite.md).
- À surveiller : que les faucets (prix de vente × volume) ne dépassent jamais durablement les sinks sans
  effort du joueur (marché dynamique qui chute à la surproduction comme garde-fou).
