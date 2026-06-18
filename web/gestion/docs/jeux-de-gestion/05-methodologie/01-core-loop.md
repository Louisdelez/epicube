# Méthodologie 1 — Le core loop

## Principe
Le **core loop** est la boucle de 30 secondes à 2 minutes que le joueur répète sans cesse. C'est la
colonne vertébrale du jeu : si elle est satisfaisante, tout le reste s'y greffe. Si elle est ennuyeuse,
aucun contenu ne sauvera le jeu.

## Identifier son core loop
Pour chaque jeu de référence :
- **Factorio** : repérer un goulot → réorganiser → augmenter le débit → repérer le suivant.
- **Anno** : satisfaire un besoin → la population monte → nouveau besoin → nouvelle chaîne.
- **Transport Tycoon** : relier source/puits → encaisser → réinvestir → étendre.
- **RimWorld** : gérer un besoin/une crise → conséquence → nouvelle crise.

## Le core loop de Mine Tycoon
```
MINER des blocs (tap + machines/employés)
   → GÉRER le stock (capacité finie)
       → VENDRE sur le marché (prix dynamique)
           → PAYER les charges (échéance journalière)
               → INVESTIR (machines, employés, raffineries, entrepôts)
                   → MINER plus / mieux  ───┐
   ◄────────────────────────────────────────┘
```

Greffes sur cette boucle : raffinage/cuisson (valeur ajoutée), farm (production parallèle), logistique
(expédition MC), dette/prêts (financement), grève (contrainte main-d'œuvre), événements (aléa), pont MC
(débouché réel).

## Tester son core loop
- Est-il **satisfaisant à répéter** isolément, sans le reste ? (le « toy » de Will Wright)
- A-t-il un **feedback immédiat** à chaque tour ? (chiffre, animation, son)
- Génère-t-il une **décision** à chaque tour, ou est-il automatique ?

## Application Mine Tycoon
- ✅ Core loop clair et server-authoritative. Feedback immédiat (combat-text, drop, marché).
- **Garder en tête** : chaque nouvelle feature doit **renforcer** ce core loop (lui ajouter une décision),
  pas le diluer. Avant d'ajouter un système, se demander : « où se branche-t-il sur la boucle
  miner→stock→vendre→charges→investir ? »
