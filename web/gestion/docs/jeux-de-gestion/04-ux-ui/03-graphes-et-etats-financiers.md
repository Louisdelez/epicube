# UX/UI 3 — Graphes & états financiers

## Principe
Un jeu de gestion économique mérite mieux qu'un simple solde : un **compte de résultat lisible** (revenus
vs charges) et des **graphes historiques** (trésorerie, prix) permettent au joueur de comprendre **les
tendances**, pas seulement l'instant.

## Le compte de résultat (income statement)
Décomposer le flux net en lignes lisibles :
```
Revenus
  + Ventes (par bien)
  + Contrats / subventions
Charges
  − Entretien machines
  − Salaires
  − Entretien raffineries
  − Carburant / logistique
  − Intérêts (prêt + dette)
  − Amendes / pertes (événements)
= Résultat net / jour
```
Capitalism Lab et Victoria 3 montrent que rendre lisible une économie complexe via des lignes claires est
ce qui transforme « je perds de l'argent » en « je perds de l'argent **à cause des salaires** ».

## Les graphes historiques
- **Courbe de trésorerie** (les N derniers jours) : voir si on monte ou on coule.
- **Courbe de prix** par bien : repérer les remontées de marché (quand vendre).
- **Production/consommation** dans le temps (Factorio : graphes 5/10/60 min).

## Pourquoi c'est important
Sans historique, le joueur navigue à l'aveugle (piège de l'opacité — Victoria 3 au lancement). Avec, il
peut **anticiper** : « ma trésorerie baisse depuis 3 jours, il faut agir ».

## Application Mine Tycoon
- ⚠️ **Partiel** : le dashboard montre l'instant (charges/jour, prochaine facture, valeur stock) mais pas
  d'historique ni de compte de résultat détaillé.
- **Pistes prioritaires** (faible effort, fort impact) :
  - **Compte de résultat** : décomposer `finances()` en lignes affichées (déjà calculé côté serveur :
    blocks, upkeep, wages, fuel, costs).
  - **Graphe de trésorerie** : stocker un historique journalier (events_log existe déjà comme modèle) et
    le tracer.
  - **Graphe de prix** par bien (le marché est déjà simulé).
- → roadmap : [`../06-application-mine-tycoon/03-roadmap-priorisee.md`](../06-application-mine-tycoon/03-roadmap-priorisee.md).
