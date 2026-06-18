# Transport Tycoon / OpenTTD

## Fiche d'identité

| Champ | Détail |
|---|---|
| **Titre** | Transport Tycoon (1994) → Transport Tycoon Deluxe (1995) |
| **Développeur** | Chris Sawyer (solo, en assembleur x86) |
| **Éditeur** | MicroProse |
| **OpenTTD** | Remake open-source (2004–), cargodist stable : 1.4.0 (2014) |
| **Genre** | Simulation de gestion / Tycoon / Transport |
| **Plateformes** | DOS, puis Windows/macOS/Linux/iOS/Android (OpenTTD) |
| **Durée** | 1900–2100 (200 ans in-game), ~30–60 h réelles |
| **Statut** | Classique fondateur du genre |

---

## Concept & boucle de gameplay

Le joueur dirige une compagnie de transport de 1900 à 2100. Objectif : maximiser la valeur de l'entreprise via des réseaux (trains, camions, bateaux, avions) reliant industries et villes.

```
1. IDENTIFIER une source (mine, ferme, raffinerie) et un puits (usine, centrale, ville)
2. CONSTRUIRE la route et les gares
3. ACHETER des véhicules + affecter à la ligne (ordres de chargement)
4. ENCAISSER le revenu au déchargement
5. REMBOURSER le prêt bancaire
6. RÉINVESTIR pour étendre/améliorer
7. COMPOSER avec vieillissement, concurrence, évolution des industries
```

**Boucle méta** : industries bien desservies → croissent → plus de cargo → plus de revenus. Villes desservies → grandissent. **Tension centrale** : expansion rapide (s'endetter, conquérir les meilleures industries) vs rentabilité (ne pas crouler sous les intérêts). Cette tension s'estompe hélas vers 1960-1970 (trésorerie pléthorique).

---

## Systèmes de gestion détaillés

### Offre & demande aux gares / industries

**Catchment Area** : chaque gare capture la production des industries/maisons dans un rayon fixe. **Compétition** : si plusieurs gares (compagnies différentes) captent une industrie, le cargo est divisé proportionnellement au **rating de gare**. **Ping** : un véhicule doit avoir visité la gare en chargement pour que l'industrie l'alimente.

**Production dynamique** (smooth economy) : 4,5 %/mois de chance de changement. Si <60 % transporté : 33 % hausse / 67 % baisse. Si >80 % : 83 % hausse / 17 % baisse. Les puits de pétrole tempérés ne peuvent que décroître (épuisement).

### Chaînes de production (biome Temperate)

```
COAL MINE → POWER STATION
IRON ORE ─┐
          ├► STEEL MILL → FACTORY → TOWN (Goods)
LIVESTOCK ┤
GRAIN ────┘
OIL WELL → OIL REFINERY → TOWN (Goods)
```

Une Factory produit même avec un seul des trois inputs (en moindre quantité). Chaînes Arctic (Food Plant nécessaire à la croissance des villes en altitude), Tropical (Water Tower nécessaire en désert).

### Formule de revenu de transport

```
Income = (((distance / 2 × timefactor × amount) >> 7) × cargo_price_factor) >> 13
```

- `distance` = distance Manhattan entre les gares (pas le trajet réel)
- `timefactor` par morceaux : 255 si transit ≤ Days1 ; décroît -0,4 %/jour ensuite ; plancher 31 (~12 % du max)

| Cargo | Prix base | Days1 | Days2 | Note |
|---|---|---|---|---|
| Passengers | 3 185 | 0 | 24 | dégradation très rapide |
| Mail | 4 550 | 20 | 90 | tolérant |
| Coal | 5 916 | 7 | 255 | très tolérant |
| Goods | 6 144 | 5 | 28 | rapide → avions/TGV |
| Valuables | 7 509 | 1 | 32 | premium, avions |
| Food | 5 688 | 0 | 30 | immédiat |
| Wood (subtropical) | 7 964 | 15 | 255 | très rentable |

**Principe** : cargos périssables → véhicules rapides ; matières brutes (charbon, minerai) tolèrent la lenteur → trains lourds.

### Rating de gare (0-100 %)

Calculé toutes les 2,5 jours (max ±2 pts). Facteurs : dernier passage <15 s (51 %), cargo en attente <100 (16 %), vitesse max >85 km/h (0-17 %), âge véhicule 0 an (13 %), statue en ville (10 %). Détermine la part de production captée vs concurrent.

### Coûts d'exploitation & entretien

Running costs **annuels fixes par véhicule** (un camion qui attend coûte autant). Infrastructure maintenance (OpenTTD, off par défaut) : `Cost = Nt × Ct × √Na` → doubler le réseau coûte ~280 % (croissance N^1.5). Tunnels/ponts comptent ×4 (rail) ou ×8 (route). Mécanisme anti-expansion indiscriminée.

### Vieillissement & pannes

Modèles en 3 phases (introduction → pic → obsolescence). Fiabilité individuelle décroît entre révisions. Révision → reset au max actuel. Sans révision : pannes (trains s'arrêtent sur voie = blocage cascade). Difficulté Reduced (Easy) / Normal (Medium/Hard).

### Prêts, intérêts, faillite

Prêt max £300 000 (défaut), plage £100 000-500 000, paliers £10 000. Taux : 2 % (Easy) / 3 % (Medium) / 4 % (Hard), prélevé mensuellement sur le solde restant. Inflation (off par défaut) : revenus réels en 2090 = 18 % de 1920. **Pas de faillite formelle** : solde négatif = plus de construction. Rachat possible (transfère la dette).

### Subventions

Offres pour trajets spécifiques. Première compagnie à établir le service gagne, durée 1 an. Multiplicateur : ×3 (Easy) / ×2 (Medium) / ×1,5 (Hard). **Incompatible avec Cargodist**. Principale source de tension compétitive en multijoueur classique.

### Cargodist (OpenTTD 1.4.0)

Chaque unité de cargo a une **destination spécifique**. 3 modes : Manuel (vanilla), Symétrique (A→B ≈ B→A), Asymétrique (flux libres). Link Graph par type de cargo (vert = capacité OK, rouge = goulot). Transforme l'optimisation : **équilibrer capacité et flux** plutôt que maximiser le débit brut. Désactive les subventions.

### Récessions (optionnel)

2-3 fois/siècle, 9-12 mois, production industrie et villes réduite à 50 %, aucune nouvelle industrie.

---

## Équilibrage & difficulté

| Paramètre | Easy | Medium | Hard |
|---|---|---|---|
| Concurrents max | 2 | 4 | 7 |
| Taux d'intérêt | 2 % | 3 % | 4 % |
| Prêt max | £300 000 | £150 000 | £100 000 |
| Multiplicateur subsides | ×3 | ×2 | ×1,5 |

**Courbe en U inversé** : les premières années (1900-1915) sont les plus tendues ; vers 1950-1960 la trésorerie devient abondante → échec quasi impossible. **Défaut fondamental** : après ~30 ans, les décisions économiques n'ont plus d'enjeu. Correctifs OpenTTD : infrastructure maintenance (N^1.5), inflation, récessions.

---

## Pourquoi ça marche

1. **Feedback loop visuel** : voir les trains charger/rouler/décharger = la récompense.
2. **Profondeur émergente** sans complexité artificielle (règles simples, complexité par interaction).
3. **Rating de gare** = proxy de qualité de service.
4. **Formule distance × temps** = décisions de réseau non triviales.
5. **Interface-toy** : chaque véhicule cliquable, suivi en live.
6. **Progression techno** (diesel → maglev) sur 100 ans.

---

## Forces & faiblesses

**Forces** : chaînes de production organiques, compétition par qualité de service (sans confrontation directe), liberté de réseau, modabilité extrême (NewGRF, FIRS).

**Faiblesses** : **effondrement de la tension économique à mi-partie** (défaut majeur), IA catastrophique, busywork du remplacement de flotte, limites de véhicules artificielles, signalisation = barrière d'entrée, pas de vraie demande (on ne peut jamais livrer "trop").

---

## Leçons transférables pour Mine Tycoon

1. **Chaînes multi-étapes** : 2-3 niveaux de transformation (bloc brut → minerai → lingot → objet vendu).
2. **Formule distance × temps** : ressources livrées vite et loin valent plus.
3. **Rating de service** pour la compétition multijoueur (meilleur service = plus grande part).
4. **Croissance dynamique des industries** : mine bien évacuée → produit plus.
5. **Prêt + intérêts mensuels** pour la tension économique initiale.
6. **Corriger le piège mi-partie** : coûts d'infrastructure croissants (N^1.5) + cycles de demande.
7. **Subventions** = objectifs ponctuels (livrer X en 7 jours pour ×2 revenus).
8. **Cargodist** → routage dynamique des ressources vers les meilleurs marchés.
9. **Progression décennale** (paliers techno) comme motivation de persistance.
10. **Sink permanent** au-delà du prêt (taxes foncières, usure, R&D) pour éviter l'argent infini.

---

*Sources : Transport Tycoon Wiki, wiki.openttd.org (cargo payment rates, station ratings, cargodist, infrastructure maintenance), tt-forums.net.*
