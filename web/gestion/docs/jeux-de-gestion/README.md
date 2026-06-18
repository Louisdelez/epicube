# 📚 Les jeux de gestion — Bible de référence complète (A → Z)

> Documentation hiérarchique et exhaustive sur les jeux de gestion, conçue comme **bible de design**
> pour bâtir un vrai jeu de gestion réaliste, et appliquée à **Mine Tycoon**.
> Recherche menée via le web (sources citées dans chaque fiche) + analyse approfondie du genre.

## 🗂️ Arborescence

```
jeux-de-gestion/
├── README.md                         ← vous êtes ici (index général)
├── 00-introduction/                  Définition, sous-genres, histoire, difficulté du genre
│   ├── 01-definition-et-genre.md
│   ├── 02-sous-genres.md
│   ├── 03-histoire.md
│   └── 04-pourquoi-cest-difficile.md
├── 01-references/                    Catalogue analysé (14 fiches de jeux de référence)
│   ├── README.md                     ← tableau comparatif
│   ├── business-sim/
│   │   ├── capitalism-lab.md
│   │   ├── transport-tycoon-openttd.md
│   │   └── game-dev-tycoon.md
│   ├── city-builders/
│   │   ├── simcity.md
│   │   ├── cities-skylines.md
│   │   └── tropico.md
│   ├── factory-automation/
│   │   ├── factorio.md
│   │   └── satisfactory.md
│   ├── colony-survival/
│   │   ├── rimworld.md
│   │   └── frostpunk.md
│   ├── grand-strategy/
│   │   ├── anno-1800.md
│   │   └── victoria-3.md
│   └── institution/
│       ├── prison-architect.md
│       └── two-point-hospital.md
├── 02-systemes/                      Les mécaniques fondamentales (formules, pièges)
│   ├── README.md
│   ├── 01-economie-et-argent.md
│   ├── 02-chaines-de-production.md
│   ├── 03-marche-offre-demande.md
│   ├── 04-ressources-et-stockage.md
│   ├── 05-main-doeuvre-moral-greve.md
│   ├── 06-finance-dette-prets-faillite.md
│   ├── 07-evenements-et-crises.md
│   ├── 08-recherche-et-technologie.md
│   ├── 09-logistique-et-transport.md
│   ├── 10-population-et-besoins.md
│   ├── 11-temps-et-progression.md
│   ├── 12-boucles-de-retroaction.md
│   └── 13-concurrence-et-ia.md
├── 03-equilibrage/                   Principes & maths de l'équilibrage
│   ├── 01-sinks-et-faucets.md
│   ├── 02-courbes-de-cout-et-payback.md
│   ├── 03-anti-runaway-et-inflation.md
│   ├── 04-pacing-et-difficulte.md
│   └── 05-formules-cookbook.md
├── 04-ux-ui/                         Patterns d'interface
│   ├── 01-tableau-de-bord.md
│   ├── 02-alertes-et-feedback.md
│   └── 03-graphes-et-etats-financiers.md
├── 05-methodologie/                  Méthode de design
│   ├── 01-core-loop.md
│   ├── 02-mda-et-machinations.md
│   └── 03-playtest-et-tuning.md
└── 06-application-mine-tycoon/       Application concrète
    ├── 01-etat-actuel.md
    ├── 02-mapping-systemes.md
    ├── 03-roadmap-priorisee.md
    └── 04-checklist.md
```

## 🎯 Comment lire cette doc

- **Tu conçois une nouvelle feature ?** → lis le système concerné dans `02-systemes/`, puis vois comment 2-3 jeux de référence le font dans `01-references/`.
- **Tu veux équilibrer les nombres ?** → `03-equilibrage/` (sinks/faucets, courbes, formules cookbook).
- **Tu veux savoir quoi faire ensuite sur Mine Tycoon ?** → `06-application-mine-tycoon/03-roadmap-priorisee.md`.
- **Tu veux une vue d'ensemble rapide ?** → `01-references/README.md` (tableau comparatif).

## 🧭 Le principe fondateur du genre

> **Il n'y a jamais d'argent gratuit.** La monnaie est *convertie* depuis des ressources et *dépensée*
> dans des coûts récurrents. La croissance génère ses propres contraintes. L'échec est possible.
> Tout le reste (production, marché, main-d'œuvre, finance, événements) sert cette tension.

## 📖 Les 14 jeux de référence analysés

| Jeu | Sous-genre | Apport principal |
|---|---|---|
| **Capitalism Lab** | business sim | trilemme qualité/prix/marque, chaîne de valeur complète, concurrence IA |
| **Transport Tycoon / OpenTTD** | business sim | offre/demande aux nœuds, prêts/intérêts, formule distance×temps, cargodist |
| **Game Dev Tycoon** | business sim | combos cachés, feedback lisible, anti-piratage comme feature |
| **SimCity** | city builder | zonage, feedbacks négatifs, valeur foncière agrégée, émergence |
| **Cities: Skylines** | city builder | trafic/logistique comme cœur, Economy 2.0, curseurs budgétaires |
| **Tropico** | city builder | factions politiques, bonheur relatif, satire mécanique |
| **Factorio** | factory | ratios, goulots, automatisation, pression ∝ production |
| **Satisfactory** | factory | nœuds à pureté, overclocking, objectif de phases |
| **RimWorld** | colony sim | storyteller, wealth scaling, moral, générateur d'histoires |
| **Frostpunk** | colony sim | jauges Espoir/Mécontentement, Livre des Lois, dilemmes moraux |
| **Anno 1800** | grand strategy | tiers de population à besoins, chaînes + ratios, rétroaction négative |
| **Victoria 3** | grand strategy | marché par bien, salaires dynamiques, modèle comptable fermé |
| **Prison Architect** | institution | besoins, subventions = tutoriel, états d'échec progressifs |
| **Two Point Hospital** | institution | flux dirigé, difficulté par volume, humour fonctionnel |
