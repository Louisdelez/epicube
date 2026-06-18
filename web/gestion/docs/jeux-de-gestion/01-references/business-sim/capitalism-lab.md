# Capitalism Lab

## Fiche d'identité

| Champ | Détail |
|---|---|
| **Studio** | Enlight Software Limited |
| **Designer** | Trevor Chan |
| **Jeu original** | Capitalism (1995, Interplay) |
| **Sequel** | Capitalism II (2001, Ubisoft / Virtual Programming pour Mac) |
| **Version étendue** | Capitalism Lab (14 décembre 2012, PC) |
| **Plateformes** | Windows (natif), macOS (Porting Kit), Linux (Lutris) |
| **DLC majeurs** | Subsidiary DLC, City Economic Simulation DLC, Digital Age DLC, Banking & Finance DLC |
| **Metacritic (Cap. II)** | 82/100 — IGN 9/10, GameSpot 8.5/10 |
| **Sous-genre** | Business Simulation / Tycoon / Économie sandbox |
| **Mods** | +1 000 produits additionnels via la communauté |

---

## Concept & boucle de gameplay (core loop)

### Prémisse fondamentale

Le joueur incarne un PDG à la tête d'une multinationale embryonnaire dotée d'un capital de départ (variable selon la difficulté). Il opère dans un monde simulé composé de plusieurs villes concurrentes, où des IA rivales construisent simultanément leurs empires commerciaux. L'objectif ultime : dominer les marchés, maximiser la valeur boursière de sa firme, ou remplir des conditions de victoire scénarisées (ex. : 70 % de parts de marché en voitures électriques + 3 M$/mois de revenus d'exportation).

### Boucle principale (macro)

```
CAPITAL DE DÉPART
        │
        ▼
[1] SCOUTING : analyser la demande locale, repérer les niches
        │
        ▼
[2] INVESTISSEMENT : construire fermes / usines / commerces / R&D
        │
        ▼
[3] PRODUCTION & CHAÎNE D'APPROVISIONNEMENT : flux de matières → semi-produits → produits finis
        │
        ▼
[4] VENTE : retail, export, vente aux concurrents
        │
        ▼
[5] RÉINVESTISSEMENT DES PROFITS : expansion géographique, R&D, publicité, acquisitions
        │
        ▼
[6] AJUSTEMENT COMPÉTITIF : surveillance des concurrents, optimisation des prix/qualité/marque
        └──────────────────────────────────────────────────────────────► retour à [1]
```

### Boucle micro (opérationnelle par firme)

Chaque établissement contient une **grille d'unités fonctionnelles** que le joueur configure manuellement : unités d'achat (purchasing), de fabrication (manufacturing), de vente (sales), de publicité (advertising), de R&D. Chaque unité est assignée à un produit et monte en niveau (1 → 9) via la formation. Le taux d'utilisation de chaque unité est visible en temps réel, forçant un dimensionnement précis.

---

## Systèmes de gestion détaillés

### 1. Offre & demande — Formation des prix

Le jeu simule un marché concurrentiel par des indicateurs visuels de flux : une **barre jaune (offre)** représente le niveau de stock/production, une **barre orange (demande)** représente la consommation souhaitée. Surproduction (jaune > orange) → les prix doivent baisser. Pénurie (orange > jaune) → les prix peuvent monter. Point d'équilibre : Q_offerte = Q_demandée au prix P.

Si le joueur domine un marché rentable, des concurrents IA entrent, augmentent l'offre totale, font baisser le prix d'équilibre et réduisent les marges — exactement comme en économie néoclassique.

**Ajustement par le joueur** : prix trop haut → perte de clients ; trop bas → marge nulle. **Segmentation** : version low-tech (prix bas) + version high-tech (premium) simultanément. **Pouvoir d'achat** : le salaire moyen d'une ville conditionne la demande pour les produits non essentiels (auto, électronique, luxe).

### 2. Qualité de produit

Trois vecteurs : (1) qualité des matières/semi-produits, (2) niveau technologique de production R&D (dominant pour les produits tech : un téléphone tire ~80 % de sa qualité du niveau tech, 20 % des composants), (3) niveau d'entraînement des unités (1→9 ; ferme : qualité ~30 au niv. 1, ~93 au niv. 9).

**Fermes** (partout, illimitées, qualité via training) vs **mines/ressources** (emplacements fixes, épuisables, training sans impact qualité). **Obsolescence** : produits tech dépassés perdent jusqu'à 100 % de part de marché (ex. essence → électrique dès 2005). Dépréciation lente/moyenne/rapide.

### 3. Marque & réputation

`Score de Marque = Brand Awareness + Brand Loyalty` (chacun 0-100, total plafonné à 100). **Awareness** : générée uniquement par la publicité. **Loyalty** : nécessite l'awareness préalable ; monte si qualité satisfait, descend si déçoit ou rupture d'appro.

**Pathologie marque à 0** : si le budget pub est sous le seuil d'entretien, les gains sont érodés avant accumulation. Dans une grande ville, dépenser 177 k$/mois quand les concurrents dépensent 1-4 M$ → zéro awareness net.

**3 stratégies (choix irréversible)** : Corporate Brand (synergies inter-produits, mais un incident pollue toute la marque) / Range Brand (par classe) / Unique Brand (isolation totale, budget × nombre de produits). **Changer en cours = perte totale du score accumulé.**

**Poids de la marque par catégorie** : cigarettes ~60 %, cosmétiques >30 %, viande congelée <20 %.

### 4. Marketing & publicité

Unités pub en point de vente (awareness locale + conversion). **Firmes médias** (journal/TV/Internet) vendent de l'espace pub à soi-même ET aux tiers : Revenu = (Rating × prix plage) × remplissage. Stratégie : budget max plusieurs années pour monter le rating, puis réduire au minimum de maintien. **CMO** gère automatiquement les campagnes. v12.0 : budget alloué en % entre produits.

### 5. R&D

Bureau CTO (expertise ≥20) → R&D Center → unités Standard (prévisible) ou Radical (risqué : +200 % tech = 50 % succès ; +400 % = 25 %). Chaque point d'expertise = +1 % perf R&D. Knowledge Points gagnés via sous-objectifs. Prérequis temporels/techno (smartphones après 2000, voitures électriques après 2005). **Premier inventeur** : 5 ans d'exclusivité locale. Sans DLC Customization : -10 %/an d'obsolescence techno automatique.

### 6. Chaînes d'approvisionnement & fabrication

Grille d'unités : `[Purchasing] → [Manufacturing] → [Sales]`. Un input peut alimenter jusqu'à 21 produits. **Stratégie géo** : usines en villes bas salaires, commerces en villes hauts salaires, fermes près des usines, usines près des seaports. v11.0 : Freight Cost Breakdown (% du prix de vente). Seaports industriels fournissent semi-produits (acier, composants, CPU). Entrepôts : revente à 120 % du coût d'acquisition.

### 7. Immobilier & commerces

Revenus locatifs stables, rendement inférieur aux industries, couverture contre l'inflation. **Décision** : investir si rendement locatif > taux d'intérêt. Indices Housing/Office (négatif = demande > offre = opportunité). Commerces : emplacement sur zones à fort trafic (heatmap rouge) essentiel. Spéculation foncière : acheter en périphérie, attendre la valorisation.

### 8. Concurrence IA

8 niveaux de difficulté (seul un petit nombre triomphe au niv. 8). AI Advanced Start (X années d'avance). **Répartition équilibrée entre classes de produits → aucune niche non contestée** (anti-monopole passif). v12.0 : Dynamic Strategy Changes. **Risque OPA** : si un tiers acquiert ≥50 % des actions → Game Over immédiat.

### 9. Cycles économiques (CES DLC — Keynésien)

`PIB = C + I + G + (X − M)`. Chaîne boom→bust : expansion → ↓chômage → ↑salaires → ↑consommation → ↑inflation → banque centrale ↑taux → ↓investissement → récession. **L'inflation érode la valeur réelle de la dette** : emprunter en boom, investir en actifs réels, rembourser pendant l'inflation = levier réel.

### 10. Marchés financiers & bourse

IPO via Subsidiary DLC. Emprunt max = 100 % des actifs courants. Banking DLC : banques avec bilan séparé (passif = dépôts, actif = prêts), Capital Ratio réglementaire. Ratios v12.0 : Debt-to-Equity, Interest Coverage.

### 11. États financiers complets

**Income Statement** : CA par produit, COGS, marge brute, marketing, R&D, salaires cadres, intérêts, résultat net, revenus d'investissement. **Balance Sheet** : actifs (immobilier, stocks, R&D capitalisé) / passifs (emprunts, dépôts) / fonds propres. KPI : Net Worth, capitalisation, part de marché, PIB ville, classements.

### 12. Import & export

Import : 10 produits max/firme, qualité configurable, Constant Supply (sinon épuisement → production locale). Stratégie d'entrée : importer → vendre retail → accumuler → pivoter vers fabrication locale. Export : 8 produits max, plafond d'achat par client, logiciels = ROI exceptionnel (coût quasi nul).

---

## Équilibrage & difficulté

1. **Pression concurrentielle permanente** : chaque profit visible attire des concurrents.
2. **Pas d'argent magique** : cash-flow comme contrainte dure (profits, emprunt avec intérêts, ou dilution).
3. **Complexité cognitive** : dizaines de paramètres interdépendants.
4. **Cycles macro imprévisibles** (récessions sans préavis).
5. **Obsolescence technologique forcée** (-10 %/an sans R&D).
6. **Risque OPA** : maintenir >50 % de ses actions en permanence.
7. **Bailout plafonné** : `200 M$ × (Population / 500 000)` (min 50 M$).

**Anti-triche économique** : marchés saturés → prix baisse mécaniquement ; marque s'effondre sans budget ; mines s'épuisent ; croissance génère inflation → la banque centrale remonte les taux → le joueur est pénalisé par son propre succès.

---

## Pourquoi ça marche — le sel du jeu

1. **Verticalité absolue de la chaîne de valeur** : extraction → semi-transfo → fabrication → entreposage → distribution → retail → pub → marque.
2. **Feedback immédiat et lisible** (barres offre/demande, taux d'utilisation, P&L par firme).
3. **Économie émergente, non scriptée** : les prix émergent de l'offre/demande réelles.
4. **Le trilemme qualité/prix/marque** pour chaque produit.
5. **Progression techno irréversible** + fenêtre de 5 ans d'exclusivité.
6. **Richesse des archétypes** : intégration verticale, pure retail, export spécialisé, holding, promoteur immobilier, banquier.
7. **Simulation macro couplée** (CES DLC).
8. **Menace de ruine** (OPA) comme épée de Damoclès.

---

## Forces & faiblesses

**Forces** : profondeur systémique inégalée, couplage économique réaliste, longévité, valeur pédagogique (cours universitaires), mises à jour gratuites continues, moddabilité, scalabilité de difficulté.

**Faiblesses** : courbe d'apprentissage abrupte, graphismes datés (moteur 2001), gestion micro-intensive, feedback opaque sur certains systèmes (marque à 0), ambiance froide/abstraite, multijoueur limité, simulation sociale absente.

---

## Leçons transférables pour Mine Tycoon

1. **Trilemme qualité/prix/marque** transposé à la ressource : pureté/rareté + marché spot vs contrats + réputation du gisement.
2. **Chaîne de valeur verticale** : paliers de transformation (brut → concentré → métal raffiné → composant), chacun + de valeur mais + de risque.
3. **Demande locale émergente** : acheteurs IA avec besoins propres (aciérie veut du fer, électronique veut du cuivre).
4. **Obsolescence des ressources** : charbon en déclin, lithium/terres rares en hausse — anticiper les shifts.
5. **Marque de mine** : track record → prime de marque + prix plancher garanti.
6. **Cycles économiques** : super-cycle minier, crise mondiale → gérer la trésorerie, éviter l'over-investment.
7. **Financement et levier** : emprunter pour creuser vite = risque de défaut si gisement décevant.
8. **Localisation géographique** : mine isolée (logistique chère, meilleur gisement) vs proche d'un port.
9. **Anti-monopole par IA** : concurrents qui ouvrent des mines sur les mêmes gisements.
10. **Tableau de bord par mine** : coût/tonne, prix spot, marge nette, durée de vie, ROCE.

---

*Sources : [capitalismlab.com](https://www.capitalismlab.com/) (Beginners Guide, Market Equilibrium, Brand FAQ, CES DLC, changelogs v11/v12), [Wikipedia — Capitalism II](https://en.wikipedia.org/wiki/Capitalism_II), MobyGames.*
