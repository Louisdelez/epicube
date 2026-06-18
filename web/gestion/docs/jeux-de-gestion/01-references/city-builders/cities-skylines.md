# Cities: Skylines

## Fiche d'identité

| Champ | CS1 | CS2 |
|---|---|---|
| **Développeur / Éditeur** | Colossal Order / Paradox | idem |
| **Sortie** | 10 mars 2015 | 24 octobre 2023 |
| **Moteur** | Unity | Unity (Burst/ECS) |
| **Population simulée** | ~1 M cims | ~10 M agents |
| **Né de** | l'échec de SimCity 2013 | CS1 |

CS1 sorti en 2 ans par un studio finlandais d'une vingtaine de personnes, immédiatement positionné comme référence du city-builder moderne (trafic réaliste + mods Steam Workshop). CS2 refond l'économie à plus grande échelle (perfs initialement mitigées, corrigées par **Economy 2.0** 2024-2025).

---

## Concept & boucle de gameplay

Le joueur est maire-urbaniste-gestionnaire : tracer routes, zoner, déployer services, équilibrer un budget, pendant qu'une simulation peuple la ville et génère des embouteillages.

```
Débloquer terrain → Tracer routes → Zoner RCI → Demande satisfaite
→ Population croît → Jalons → Nouveaux services requis
→ Pression trafic/budget → Solutions → [boucle]
```

Chaque **cim** est un agent (foyer, emploi, éducation, richesse, santé) qui choisit l'itinéraire **le plus court**. **Tension** : croissance auto-entretenue mais **dette de complexité** croissante. Pas de game over, mais une ville mal gérée stagne/se dépeuple.

---

## Systèmes de gestion détaillés

### 1. Zonage & densité

Gratuit, instantané (peindre des cellules). Résidentiel basse/haute densité, Commercial, Industriel (importe ou produit), Bureaux (CS2 : biens immatériels, travailleurs qualifiés, zéro pollution). **Montée de niveau** : valeur foncière élevée + cims heureux → plus de densité → plus de taxes → plus de pression. Boucle auto-amplifiante cassée par pollution/trafic/service insuffisant.

### 2. Demande RCI

3 barres. R reflète emplois disponibles vs population active (50 % = équilibre). C : ratio cible 1 travailleur/8 habitants. I/Bureau : tirée par demande de biens, éducation, politiques.

### 3. Budget par service & curseurs

Curseur 50-150 % par service : 50 %→25 % efficacité, 100 %→100 %, 150 %→125 % (rendements décroissants). After Dark : deux curseurs jour/nuit. Revenus : impôts par zone, péages, bénéfices TC, subventions (CS1 ; **supprimées en CS2 Economy 2.0**). Dépenses CS2 : import de services externes **proportionnel à la population** (pénalise les grandes villes).

### 4. Prêts

CS1 : plusieurs tranches par jalon. CS2 : un seul emprunt ajustable, taux réduit en investissant dans Hôtel de Ville / Banque Centrale.

### 5. Taxes par catégorie

CS1 : défaut 9 %, plage 1-29 %, optimum 9-12 %. CS2 : base 11 %, plage -10 % à +30 % (négatif = subvention), **par catégorie de produit** (pilotage sectoriel). Taxes industrielles élevées → faillite → dépeuplement → spirale négative.

### 6. Trafic & logistique (cœur du défi)

Réseau nœuds/segments (Bézier). Simulation 4×/s, rendu interpolé. Véhicules = objets physiques. Cims : itinéraire **le plus court non recalculé**, sélection de voie précoce, **pas de changement de voie** (testé : chaos total sinon). **Téléportation** comme filet anti-gridlock. Logistique CS2 : chaîne 4 étapes (extraction → transfo → industrie → commerce), poids des ressources, faillite si coûts transport trop élevés. TC = seul contre-mesure structurelle aux embouteillages.

### 7. Services publics (couverture par rayon/véhicule)

Eau, électricité, santé, éducation, police, pompiers, déchets, funéraire, transports. Les véhicules de service **font partie du trafic** → boucle cruelle : mauvais trafic → services ralentis → bonheur ↓ → valeur foncière ↓ → recettes ↓ → services sous-financés.

### 8. Éducation & évolution industrie → bureaux

CS1 : 4 niveaux (non éduqué → hautement éduqué). CS2 : 5 niveaux. L'industrie générique ne recrute plus si tous diplômés (refusent les postes sous-qualifiés). Les **bureaux** absorbent les diplômés → remplacement de l'industrie polluante. Anticiper avec universités tôt. Population éduquée = moins de déchets.

### 9. Politiques de district

CS1 : outil peinture, politiques par catégorie (services, taxation, urbanisme — Highrise Ban, sociétal). CS2 : 7 politiques district + 5 directives ville (trafic lourd, ralentisseurs, gated, stationnement payant, vitesse illimitée autoroute, anti-pollution).

### 10. Economy 2.0 (CS2)

Suppression des subventions. Flux réel : foyers paient loyer → trésor ; achats → commerces → industrie → extracteurs ; salaires → foyers ; impôts → ville. Loyer = f(valeur foncière, zone, niveau, taille). Locataires insolvables → **sans-abri** (squattent les parcs). Faillite d'entreprise si recrutement impossible ou transport trop cher. Prix de ressources baissent en cas de surproduction (régulation O/D).

---

## Équilibrage & difficulté

Difficulté par défaut **faible** (pas de game over, pas de rébellion). Sources organiques : trafic (principal), budget serré early, transition éducative, pression de service, faillites/sans-abri (CS2). **Courbe inversée** : early difficile → late facile (les problèmes se règlent à coup de budget). Leviers : argent de départ, mode Difficile, catastrophes (DLC).

---

## Pourquoi ça marche

1. **Lisible à plusieurs niveaux** (débutant voit les voitures, expert lit les overlays).
2. **Feedback immédiat et visuel**.
3. **Trafic comme métaphore permanente** (problèmes urbains réels).
4. **Profondeur par émergence** (systèmes simples, interactions complexes).
5. **Mods** (100 000+ assets) = longévité.
6. **Progression jalonnée** gratifiante.

---

## Forces & faiblesses

**Forces** : simulation de trafic la plus réaliste du genre, modularité des DLC, accessibilité, écosystème mod, économie profonde (CS2 post Economy 2.0).

**Faiblesses** : late game plat, absence d'objectifs narratifs, passivité des cims (pas de rébellion), peu de profondeur de choix infra, CS2 catastrophique au lancement, absence de propriété foncière stratégique.

---

## Leçons transférables pour Mine Tycoon

1. **Demande RCI** comme barres visibles par type de ressource (sur/sous-capacité).
2. **Transition industrie → bureaux** comme arc de progression (extraction brute → automatisation → finance).
3. **Curseurs budgétaires** (50-150 %, rendements non linéaires) = micro-décisions accessibles.
4. **Trafic comme goulot universel** : bottlenecks logistiques > limites de production brute.
5. **Feedback émergent** plutôt que punition explicite (machine qui fume, convoyeur saturé).
6. **Progression jalonnée** ouvrant un nouveau système (pas juste un skin/plafond).
7. **Économie avec mémoire** (persistance : prix collectifs, entreprises qui disparaissent, contrats).
8. **Joueur architecte de ses problèmes** : dette de complexité (grandir coûte de la complexité, pas juste de l'argent).

---

*Sources : Wiki CS1/CS2, Paradox dev diaries (Economy 2.0), Colossal Order GDC talks (traffic simulation).*
