# Système 6 — Finance : dette, prêts, intérêts, faillite

## Principe
Le crédit permet de financer l'expansion avant d'avoir les fonds, mais à un coût (intérêt). La dette doit
rester gérable ; la faillite est l'état d'échec ultime — qui doit être **progressif**, pas brutal.

## Fonctionnement
- **Prêt** (volontaire) : cash immédiat, **limite de crédit** (collatéral), **intérêt** journalier.
- **Découvert/dette** (involontaire) : solde négatif autorisé, **intérêt pénalité** plus élevé.
- **États financiers** : compte de résultat (revenus − charges), bilan, trésorerie.
- **Règle d'or** : taux du prêt < taux du découvert (incite à emprunter plutôt qu'à tomber en découvert).

## Formules types
```
dette(t+1) = dette(t) × (1 + taux_journalier)
credit_limit = base + unités_productives × montant_par_unité
déficit valide si : croissance(PIB ou production) > taux d'intérêt   (Victoria 3)
```

## Comment les références le font
- **Transport Tycoon** : prêt max £300k, intérêt 2-4 %/an prélevé mensuellement. La meilleure mécanique
  de tension *précoce* du genre. Mais s'effondre à mi-partie (argent infini).
- **Victoria 3** : taux base 20 %, réduit par techs bancaires/grande puissance. Faillite = efface la dette
  mais pénalités sur 10 ans. **Déficit rationnel si croissance > intérêt.**
- **Capitalism Lab** : emprunt ≤ 100 % des actifs courants ; l'inflation érode la valeur réelle de la
  dette (emprunter en boom, rembourser en inflation = levier réel). Bailout plafonné.
- **Prison Architect** : faillite = **24h pour redresser** ; bail-out une fois/partie (état d'échec
  progressif).

## Piège
Dette qui **spirale** sans porte de sortie = game over frustrant. Toujours laisser un moyen de rebondir
(vendre des actifs, emprunter, contrat). Faillite instantanée = piège n°5.

## Application Mine Tycoon
- ✅ **Déjà en place** : dette (solde négatif autorisé, **+4 %/jour** DEBT_INTEREST) ; **prêts bancaires**
  (1.5 %/jour LOAN_INTEREST, paliers, `creditLimit = 200000 + unités×25000`) ; emprunt/remboursement dans
  le dashboard Banque. Le prêt (1.5 %) est moins cher que le découvert (4 %) → incite à emprunter avant
  de tomber en dette.
- **Pistes** :
  - **Faillite progressive** : seuil de dette → saisie d'actifs → plan de redressement (au lieu d'une
    dette qui croît à l'infini).
  - **Compte de résultat + graphes** (historique de trésorerie) — voir
    [`../04-ux-ui/03-graphes-et-etats-financiers.md`](../04-ux-ui/03-graphes-et-etats-financiers.md).
