# UX/UI 1 — Le tableau de bord (panneau de contrôle)

## Principe
Le tableau de bord est le **cœur de l'UX** d'un jeu de gestion. Il doit montrer, **en un coup d'œil**,
l'état de tous les systèmes : trésorerie, flux, production, stock, main-d'œuvre, installations.

## Ce qu'un bon dashboard affiche
1. **Trésorerie** : solde (rouge si négatif/dette), charges/jour, prochaine échéance, valeur du stock.
2. **Production** : débit (blocs/s ou unités/min), % d'utilisation des machines.
3. **Stockage** : barre used/cap, alerte si plein.
4. **Personnel** : nombre, moral/QoL, alerte de grève.
5. **Installations** : machines, raffineries, entrepôts.
6. **Finance** : dette, prêts, limite de crédit.
7. **Journal** : derniers événements.

## Principes de lisibilité
- **Montrer le net, pas le brut** : « +320/jour » est plus utile que « 1 200 de revenus » seul.
- **Montrer l'effet avant l'achat** : payback, % d'apparition, impact d'un upgrade.
- **Plusieurs niveaux de lecture** : un chiffre global pour le débutant, des détails au survol pour
  l'expert (Cities: Skylines).
- **Information à la demande** : tooltips, panneaux détaillés, graphes (ne pas tout afficher d'un coup).

## Comment les références le font
- **Capitalism Lab** : barres offre/demande colorées, taux d'utilisation des unités, P&L par firme — une
  économie complexe rendue lisible par des indicateurs simples.
- **Anno** : flèches d'approvisionnement en temps réel (on voit le goulot sans menu).
- **Factorio** : interface de production (touche P) avec taux d'entrée/sortie et graphes 5/10/60 min.
- **Two Point Hospital** : icônes flottantes, alertes en vue dézoomée.

## Application Mine Tycoon
- ✅ **Déjà en place** : onglet **Bilan** (défaut) avec Trésorerie (coins/dette, charges/jour, prochaine
  facture, valeur stock), Production (blocs/s), Stockage (barre used/cap), Personnel, Installations,
  Entrepôts, Banque (loan/creditLimit/tiers), Journal des événements, alerte de grève.
- **Pistes** : ajouter le **% d'utilisation** des machines, l'effet prévu d'un achat (payback affiché),
  et des **graphes** (voir [`03-graphes-et-etats-financiers.md`](03-graphes-et-etats-financiers.md)).
