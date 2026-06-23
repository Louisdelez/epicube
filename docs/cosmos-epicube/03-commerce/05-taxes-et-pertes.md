# 💰 Taxes et pertes — l'économie du risque

> *« La Déchirure ne fait pas crédit. Elle prend son or, ou elle prend ta cargaison. »*

Faire passer un convoi **coûte**. Deux choses peuvent vous être prises : de l'**or** (la taxe, prévisible) et de la **marchandise** (le risque, si vous jouez l'éteint). Ce fichier explique le **droit de passage**, le **pari du Dépôt éteint**, la **pré-vérification de capacité**, et donne un **tableau de décision** au Régisseur.

## 🪙 Le droit de passage — la taxe prévisible

> **Tout convoi réceptionné coûte 1 lingot d'or.** (`GOLD_PER_CONVOY = 1`.)

La Régie d'Orbita prélève un **droit de passage** : **1 lingot d'or par convoi**. C'est la rétribution du couloir de transfert. À la réception sur un **Dépôt allumé** :

> Le mod exige **or ≥ nombre de convois** dans le Dépôt. S'il y a 5 convois prêts, il faut **au moins 5 lingots d'or** en réserve pour tout matérialiser.

L'or se garde **dans le Dépôt** (réserve de taxe — rappel : l'or n'est **pas** du carburant, cf. [`03-le-depot.md`](03-le-depot.md)). Pas assez d'or → la matérialisation ne se fait pas pour les convois non couverts.

## 🎲 Le pari du Dépôt éteint — le risque

Un Dépôt **allumé** (balise `LIT`, alimenté) guide le convoi : **arrivée garantie à 100 %** (sous réserve d'or et de place). Un Dépôt **éteint** ne guide rien : le convoi tente la Déchirure **à l'aveugle**.

> Sur un Dépôt **éteint**, avec un **claim explicite**, chaque convoi est joué **indépendamment** :
> **30 % d'arrivée / 70 % de perte** (`ARRIVE_CHANCE_WHEN_OFF = 0.30`).

C'est un **pari par convoi** : sur 10 convois réceptionnés à froid, on en perd statistiquement **7**. Et c'est **irréversible** (`claim` est destructif). On n'éteint un Dépôt que pour des marchandises **sans valeur** ou quand on accepte sciemment la perte.

```
   Dépôt ALLUMÉ  ──▶  arrive 100 %   (coûte : 1 or/convoi + carburant)
   Dépôt ÉTEINT  ──▶  arrive 30 %    (gratuit en carburant, mais 70 % part en fumée)
                       perdu  70 %
```

## 🛡️ La pré-vérification de capacité — la perte qui n'arrive pas

Avant **tout** claim, le mod calcule `freeCapacity` (la place restante dans les doubles coffres du Dépôt, max 12 doubles / 24 blocs coffre, rayon 6).

> **S'il n'y a pas assez de place, le claim est refusé — et RIEN n'est perdu.** Les convois restent en attente côté Orbita jusqu'à ce qu'on libère de l'espace.

C'est une protection délibérée : on ne perd **jamais** du fret par manque de coffres. Le débordement réel (au-delà de la capacité acceptée) part au **sol en drop**, jamais dans le néant. La seule perte « sèche » possible, c'est le **pari 30/70 du Dépôt éteint** — et celui-là, on le **choisit**.

## 📊 Tableau de décision du Régisseur

| État du Dépôt | Or disponible | Place libre | Résultat à la réception |
|---|---|---|---|
| 🟢 **Allumé** | or ≥ nb convois | oui | ✅ **Tout arrive** (100 %). Coût : 1 or/convoi + carburant de balise. |
| 🟢 **Allumé** | or < nb convois | oui | ⚠️ Seuls les convois **couverts par l'or** se matérialisent ; les autres **attendent**. |
| 🟢 **Allumé** | peu importe | **non** | ⛔ **Refus** (pré-check `freeCapacity`). **Rien perdu**, convois en attente. |
| 🔴 **Éteint** | — | oui | 🎲 **Pari 30/70** par convoi sur claim explicite. Perte probable, irréversible. |
| 🔴 **Éteint** | — | **non** | ⛔ **Refus** (place d'abord). Rien perdu. |

## 🧠 Conseils au Régisseur

> **1. Gardez la balise allumée pour tout ce qui compte.** Charbon (2 h/unité), bloc de charbon (≈ 18 h), ou mieux, une **grille Aegis** (0,3 EU/s) pour un quai permanent. Un Dépôt allumé est un Dépôt fiable.

> **2. Stockez de l'or au quai.** Toujours **au moins autant de lingots que de convois** prévus. Un convoi non couvert attend ; il ne se perd pas, mais il bloque le flux.

> **3. Faites de la place avant de réclamer.** 12 doubles coffres suffisent rarement pour un gros Bateau. Videz régulièrement, ou le claim sera refusé.

> **4. N'éteignez le Dépôt que pour du jetable.** Le 30/70 est un vrai pari : 70 % de pertes en moyenne. Réservez-le au tout-venant que vous ne pleurerez pas.

> **5. Surveillez deux jauges, toujours :** le **carburant de la flotte** (`FUEL_PRICE = 10`, sinon `/api/ship` refuse d'expédier — cf. [`04-flotte-et-delais.md`](04-flotte-et-delais.md)) et l'**or du Dépôt** (sinon la réception cale). Deux verrous indépendants.

## 🧾 Récapitulatif des constantes

| Constante | Valeur | Rôle |
|---|---|---|
| `GOLD_PER_CONVOY` | **1** | Droit de passage (or / convoi). |
| `ARRIVE_CHANCE_WHEN_OFF` | **0,30** | Chance d'arrivée par convoi, Dépôt éteint. |
| `FUEL_PRICE` | **10** | Prix unitaire du carburant de la flotte. |
| Capacité Dépôt | **12 doubles coffres** (24 blocs) | Plafond avant débordement au sol. |
| Rayon de pose des coffres | **6** | Zone de stockage auto autour du Dépôt. |

## 🔗 Voir aussi

- [Le Dépôt](03-le-depot.md) — alimentation, or, capacité.
- [Flotte et délais](04-flotte-et-delais.md) — le carburant de la flotte.
- [Anatomie d'un convoi](02-anatomie-d-un-convoi.md) — où interviennent taxe et risque.
- [Doctrine d'Orbita](01-doctrine-orbita.md) — pourquoi la friction (donc le coût) est le jeu.
