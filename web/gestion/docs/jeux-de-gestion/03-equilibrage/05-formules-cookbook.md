# Équilibrage 5 — Cookbook de formules

Recettes de formules prêtes à l'emploi, tirées des jeux de référence et de l'implémentation actuelle de
Mine Tycoon. À adapter par tuning des constantes.

## Coût géométrique (bâtiments/upgrades)
```
coût(n) = base × growth^n          # growth 1.12–1.20
```

## Payback (à faire croître)
```
payback(n) = coût(n) / profit_net_marginal(n)
```

## Production (blocs/s — pas de coins)
```
production = Σ(machine.base) + workers × WORKER_OUTPUT × workerProdMult
prodMult(q) = 0.4 + 0.6 × q          # q = qualité/QoL ∈ [0,1]
workerProdMult = onStrike ? 0 : prodMult(QoL)
```

## Marché dynamique (offre/demande)
```
# Mine Tycoon (actuel)
prix(sat) = base × max(floor, 1 / (1 + sat))        # floor = 0.12
sat décroît : sat(t+Δ) = sat(t) × 0.5^(Δ / halfLife)   # halfLife = 25 min
marketSell : intégrer le prix sur le lot vendu (ln)

# Victoria 3 (alternative à bandes)
prix = base × [1 + 0.75 × clamp((achats−ventes)/min(achats,ventes), ±1)]   # 25–175 %
```

## Main-d'œuvre & QoL
```
QoL = min(1, confort_fourni / nb_travailleurs)
onStrike si QoL < STRIKE_QOL          # 0.35
WORKER_WAGE = 180 / jour
```

## Stockage
```
capacité = STORAGE_BASE + Σ(entrepôts × cap_unitaire)    # base 4000
ajouté = min(produit, capacité − stock)
```

## Finance
```
dette(t+1) = dette(t) × (1 + DEBT_INTEREST)^jours         # DEBT_INTEREST = 0.04/j
prêt : LOAN_INTEREST = 0.015/j
credit_limit = 200000 + unités_productives × 25000
déficit rationnel si croissance > intérêt                  # Victoria 3
```

## Facturation journalière (échéance, pas par seconde)
```
today = realDay(now)                                       # "en-CA", timeZone Europe/Paris
si today ≠ last_bill_day :
    jours = dayDiff(last_bill_day, today)
    facture = floor(charges_quotidiennes × jours)
    appliquer intérêts (prêt, puis dette si solde < 0)
    ~50 % de chance : rollEvent(charges_quotidiennes)
```

## Événements (bornés, proportionnels)
```
si rand() < proba_journalière :                            # ~50 %
    event = pondérer(events, poids)                        # ~45 % positifs
    montant = facteur × charges_quotidiennes               # ∝ taille → juste
# variante RimWorld : montant ∝ richesse_totale
```

## Ratios de chaîne de production (Factorio/Anno style)
```
nb_machines_amont = ceil(débit_aval_requis / débit_machine_amont)
débit_chaîne = min(débit de chaque étape)                  # le goulot
# ex. Anno Pain : 2 fermes blé : 1 moulin : 2 boulangeries (2:1:2)
# ex. Factorio circuits : 3 assembleurs câble : 2 circuits verts (3:2)
```

## Nœuds de ressources à pureté (Satisfactory style)
```
débit = base_foreuse × pureté × (clock% / 100)            # pureté ∈ {0.5, 1, 2}
# overclocking : P = base × (clock%/100)^1.321928          # conso exponentielle
```

## Coût de recherche
```
coût_techno(n) = base × growth^n
points/s = Σ(labos × rendement × bonus_pop)
```

> Toutes ces constantes vivent dans `app-server/data.js` (et son miroir `app/src/game/gameData.js`).
> Centraliser le tuning là pour itérer sans réécrire la logique. Voir
> [`../05-methodologie/03-playtest-et-tuning.md`](../05-methodologie/03-playtest-et-tuning.md).
