# Système 3 — Marché, offre & demande (+ prix, qualité, marque, contrats)

## Principe
Vendre **augmente l'offre** → fait **baisser le prix**. La demande/le prix **remontent** avec le temps
(retour à la moyenne). Ce mécanisme empêche le **dumping infini** d'une ressource — un garde-fou
anti-runaway essentiel.

## Fonctionnement
Chaque bien a un **prix de base** et une **fourchette** (plancher/plafond). Le prix réagit à la saturation
du marché, qui augmente à la vente et **décroît** dans le temps (demi-vie).

## Formules types
**Élasticité simple (intégrer sur le lot vendu)** :
```
prix(saturation) = base × max(plancher, 1 / (1 + saturation))
saturation décroît avec demi-vie : sat(t+Δ) = sat(t) × 0.5^(Δ / halfLife)
```
**Victoria 3** :
```
prix = base × [1 + 0,75 × clamp((achats − ventes)/min(achats,ventes), ±1)]   (fourchette 25-175 %)
```

## Le prix comme décision (Capitalism Lab)
Le prix n'est pas fixe — c'est une **variable que le joueur règle**, qui interagit avec :
- **Qualité** (meilleure qualité → on vend plus cher sans perdre de ventes),
- **Marque/réputation** (loyauté → prime de prix, prix plancher garanti),
- **Marketing**, **concurrence** (prix trop haut → le client va chez l'IA).

## Contrats & demande structurée
Vendre X unités à **prix fixe** sous **délai** (Transport Tycoon : subventions ×1,5-3 pendant 1 an ;
Prison Architect : contrats avance+solde). Sécurise un revenu mais contraint la production ; pénalité si
non honoré.

## Piège
Marché trop mou → on dumpe quand même (pas de tension). Marché trop dur → invendable (frustration).
Régler `plancher`, `échelle`, `demi-vie` avec soin. → [`../03-equilibrage/05-formules-cookbook.md`](../03-equilibrage/05-formules-cookbook.md).

## Application Mine Tycoon
- ✅ **Déjà en place** : marché dynamique par bien (`base × max(0.12, 1/(1+sat))`), demi-vie ~25 min, le
  prix chute à la vente et remonte. Affichage « marché X% » + valeur ajustée dans le Sac.
- **Pistes** : prix comme décision active (vendre maintenant vs attendre la remontée), **contrats**
  (livrer X en N jours pour un prix fixe), réputation/marque du joueur (prime de prix), acheteurs IA avec
  besoins propres. → systèmes [13](13-concurrence-et-ia.md), [10](10-population-et-besoins.md).
