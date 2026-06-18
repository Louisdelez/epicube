# Application 3 — Roadmap priorisée

Lacunes identifiées par le mapping ([`02-mapping-systemes.md`](02-mapping-systemes.md)), classées par
**impact × effort**. Impact ✦ (faible) à ✦✦✦ (fort).

## Quick wins (fort impact, faible effort) — à faire en premier

### 1. Compte de résultat + graphes financiers
**Impact ✦✦✦ · Effort faible.** Décomposer `finances()` (déjà calculé : blocks, upkeep, wages, fuel,
costs) en lignes affichées + historique de trésorerie journalier (réutiliser le modèle `events_log`) +
graphe de prix par bien. → résout l'opacité, donne de l'anticipation. Réf. Victoria 3, Capitalism Lab.
Voir [`../04-ux-ui/03-graphes-et-etats-financiers.md`](../04-ux-ui/03-graphes-et-etats-financiers.md).

### 2. Négociation salariale / fin de grève
**Impact ✦✦ · Effort faible.** Permettre de résoudre une grève par une **hausse de salaire** (choix coût
vs reprise), en plus du confort. Réf. Frostpunk, Victoria 3. Constante : `WORKER_WAGE` ajustable.

### 3. Événements temporaires
**Impact ✦ · Effort faible.** Krach/boom de marché sur durée, panne qui coupe une machine X heures. Réf.
Capitalism Lab, Two Point Hospital. Réutilise `rollEvent`.

## Chantiers moyens (fort impact, effort moyen)

### 4. Chaînes de production profondes
**Impact ✦✦✦ · Effort gros.** Matière → intermédiaire → produit fini avec **ratios** et goulots (façon
Anno/Factorio). Afficher le débit de chaque machine pour rendre les ratios calculables. Réf. Factorio,
Satisfactory, Anno. Voir [`../02-systemes/02-chaines-de-production.md`](../02-systemes/02-chaines-de-production.md).

### 5. Recherche & technologie (tech tree)
**Impact ✦✦ · Effort moyen.** Arbre R&D débloquant machines/recettes/zones/bonus, branches exclusives.
Réf. Factorio, Capitalism Lab. Voir [`../02-systemes/08-recherche-et-technologie.md`](../02-systemes/08-recherche-et-technologie.md).

### 6. Contrats de marché
**Impact ✦✦ · Effort moyen.** Vendre X unités à prix fixe sous délai, pénalité si non honoré. Sécurise un
revenu, contraint la production, donne des objectifs. Réf. Transport Tycoon (subventions), Prison
Architect (contrats).

### 7. Population/débouché à besoins croissants
**Impact ✦✦ · Effort moyen.** Un village/serveur MC qui consomme tes biens et monte en niveau → nouveau
marché pour des biens avancés (lié au pont Minecraft). Réf. Anno, Victoria 3. Voir
[`../02-systemes/10-population-et-besoins.md`](../02-systemes/10-population-et-besoins.md).

### 8. Faillite progressive & rebond
**Impact ✦✦ · Effort moyen.** Seuil de dette → conséquences (saisie d'actifs) + plan de redressement, au
lieu d'une dette qui croît à l'infini. Réf. Prison Architect (24h pour redresser), Victoria 3. Voir
[`../02-systemes/06-finance-dette-prets-faillite.md`](../02-systemes/06-finance-dette-prets-faillite.md).

## Chantiers lourds (fort impact, effort élevé)

### 9. Concurrents / PNJ
**Impact ✦✦✦ · Effort gros.** Concurrents miniers IA qui ouvrent des mines sur les mêmes gisements et
influent sur les prix → course à la concession, anti-monopole. Réf. Capitalism Lab, Transport Tycoon
(rating de service). Voir [`../02-systemes/13-concurrence-et-ia.md`](../02-systemes/13-concurrence-et-ia.md).

## Ordre recommandé
```
Phase A (quick wins)   : 1 (compte de résultat/graphes) → 2 (négociation grève) → 3 (events temporaires)
Phase B (profondeur)   : 4 (chaînes profondes) → 6 (contrats) → 5 (R&D)
Phase C (systémique)   : 7 (population/débouché) → 8 (faillite progressive) → 9 (concurrents IA)
```

> Chaque chantier doit être **mesuré** (test du runaway, payback par palier) avant et après. Voir
> [`../05-methodologie/03-playtest-et-tuning.md`](../05-methodologie/03-playtest-et-tuning.md).
