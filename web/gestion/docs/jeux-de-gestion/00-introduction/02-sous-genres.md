# 02 — Les sous-genres de la gestion

Le genre se décline en familles qui partagent le socle (pas d'argent gratuit) mais diffèrent par leur
**focus** et leur **boucle de jeu**. Mine Tycoon est un **hybride factory + business sim** avec des
briques de **colony sim**.

## 1. Business sim / Tycoon
**Focus** : entreprise, marché, profit, concurrence.
**Exemples** : Capitalism Lab, Transport Tycoon/OpenTTD, Game Dev Tycoon, Software Inc, Rise of Industry.
**Cœur** : le prix est une variable de décision ; la concurrence IA prend des parts de marché ; le
cash-flow est la contrainte dure. → [business-sim/](../01-references/business-sim/)

## 2. City builder
**Focus** : ville, services, budget, zonage, population.
**Exemples** : SimCity, Cities: Skylines, Tropico.
**Cœur** : zonage (on désigne, la simulation construit), feedbacks négatifs (trafic, pollution,
criminalité), valeur foncière agrégée, émergence. → [city-builders/](../01-references/city-builders/)

## 3. Factory / automation
**Focus** : chaînes de production, débits, ratios, logistique.
**Exemples** : Factorio, Satisfactory, Dyson Sphere Program, Shapez.
**Cœur** : zéro argent, pure conversion ; la boucle « repérer un goulot → réorganiser → augmenter le
débit » accroche pour des centaines d'heures. → [factory-automation/](../01-references/factory-automation/)

## 4. Colony sim / survival
**Focus** : colonie, survie, moral, événements, rareté dure.
**Exemples** : RimWorld, Dwarf Fortress, Frostpunk, Banished, Oxygen Not Included.
**Cœur** : rareté qui se consomme, moral/mécontentement, événements à conséquences, choix moraux. La
tension permanente et l'imprévu créent les histoires. → [colony-survival/](../01-references/colony-survival/)

## 5. Grand strategy économique
**Focus** : économie d'un pays/territoire, commerce, politique.
**Exemples** : Anno 1800/2070, Victoria 3, Offworld Trading Company.
**Cœur** : chaînes de production + tiers de population à besoins ; marché simulé de bout en bout.
→ [grand-strategy/](../01-references/grand-strategy/)

## 6. Institution management
**Focus** : hôpital, prison, parc, école…
**Exemples** : Prison Architect, Two Point Hospital, Planet Coaster, Theme Park.
**Cœur** : flux dirigé d'entités (patients, détenus), besoins, états d'échec progressifs, difficulté par
volume. → [institution/](../01-references/institution/)

## 7. Idle / incremental
**Focus** : croissance exponentielle, automatisation.
**Exemples** : Cookie Clicker, AdVenture Capitalist.
**Avertissement** : souvent *trop facile* (argent gratuit). À **éviter comme modèle** pour Mine Tycoon,
sauf à emprunter leurs bonnes idées (automatisation progressive, prestige) en gardant les contraintes du
genre gestion.

## Positionnement de Mine Tycoon

```
        factory (chaînes, ratios)          business sim (marché, finance)
                    \                          /
                     \                        /
                      ▼  MINE TYCOON  ◄──────
                              ▲
                              │
                     colony sim (main-d'œuvre, moral, grève, événements)
```

Miner des blocs → les transformer → les vendre sur un marché dynamique → payer des charges quotidiennes →
gérer une main-d'œuvre qui peut faire grève → encaisser des événements aléatoires → emprunter/s'endetter.
