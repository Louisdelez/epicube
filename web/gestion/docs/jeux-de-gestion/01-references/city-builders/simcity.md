# SimCity

## Fiche d'identité

| Champ | Détail |
|---|---|
| **Développeur** | Maxis (Will Wright, Jeff Braun) |
| **Éditeurs** | Broderbund (1989), Maxis, EA Games |
| **Genre** | City-builder / simulation de gestion / sandbox |
| **Entrées** | SimCity (1989), SC 2000 (1993), SC 3000 (1999), SC 4 (2003), SC 2013 |
| **Influences** | *Urban Dynamics* de Jay Forrester (MIT), théorie des systèmes |
| **Statut** | Série dormante depuis 2013, remplacée par Cities: Skylines |

---

## Concept & boucle de gameplay

Will Wright conçoit SimCity comme un **"software toy"** — un système à explorer, sans win-condition. Le joueur est jardinier d'une entité vivante qui lui résiste (inspiration : le modèle forrestérien des dynamiques urbaines, boucles de rétroaction non-linéaires).

```
Zone → Infrastructure → Attraction résidents/entreprises → Impôts
→ Financement des services → Qualité de vie → Croissance ou déclin
→ Besoin de nouvelles infrastructures → Tension budgétaire → Décision
```

Boucle ouverte : la croissance génère de nouveaux problèmes (trafic, criminalité, pollution). **Effets différés** : une école améliore l'éducation sur des décennies. **Budget annuel** : arbitrage une fois par an.

---

## Systèmes de gestion détaillés

### 1. Zonage RCI

Le joueur **désigne des zones** (ne place pas les bâtiments), la simulation décide ce qui émerge.
- **Résidentiel** : densités faible/moyenne/haute ; richesse R$/R$$/R$$$ (SC4) avec exigences différentes.
- **Commercial** : sensible à la fréquentation, à l'éducation, à la valeur foncière.
- **Industriel** (SC4) : ID (dirty, pollue), IM (manufacturing), IHT (high-tech, exige éducation + zéro pollution). Agriculture = 4e type.

Le zonage crée une **ségrégation spatiale automatique** (émergence).

### 2. Demande RCI

Curseurs de demande positifs/négatifs. Facteurs : équilibre emplois/travailleurs, **caps de demande** (libérés par les connexions régionales — cœur du Regional Play SC4), niveau d'éducation (population instruite → repousse l'industrie sale).

### 3. Budget municipal & taxes

Taxes R/C/I réglables (défaut 9 %, plage 0-20 %), différenciées par richesse (SC4). **Effet Laffer simulé** : taux trop élevé → fuite. Dépenses : services (budget ajustable par couverture), transport (dégradation si sous-financé), énergie/eau, ordures. Premières années déficitaires. Négociations voisines (SC3000/SC4) : achat/vente eau/électricité.

### 4. Services publics (couverture radiale)

Police (réduit criminalité), Pompiers (incendies), Santé (espérance de vie), Éducation (EQ, impact sur qualification → type d'industrie → valeur foncière, **délai 10-30 ans**).

### 5. Réseaux

Électricité (centrales : charbon/nucléaire/solaire/fusion), Eau (SC2000+, flux abstrait), Routes/transport (colonne vertébrale, agents cherchent un chemin), Ordures (SC3000+).

### 6. Feedbacks négatifs

**Pollution** (air/eau/sol/bruit → baisse valeur foncière). **Criminalité** (corrélée à faible valeur foncière/chômage/absence police → boucle amplificatrice). **Trafic** (SC4 : chaque déplacement = agent ; congestion bloque l'économie ; Rush Hour Route Query).

### 7. Valeur foncière

**Signal agrégé** de l'attractivité. + : parcs, eau, centre, services, faible criminalité/pollution. − : industrie sale, trafic, pollution, abandon. Détermine le type de bâtiment qui émerge → stratification automatique → gentrification simulée.

### 8. Glassbox (SimCity 2013)

Simulation de **chaque agent individuellement** (Sims, ressources circulant sur les routes). Visuellement saisissant mais **défauts structurels** : pathfinding primitif (bus vides en file), affectation résidentielle brisée (Sims ne rentrent pas chez eux), RCI désintégré, bâtiments qui s'améliorent seuls, performance.

### 9. Désastres

Incendie, inondation, tornade, séisme, Godzilla, OVNIs. Déclenchement partiel lié aux décisions (détruire écoles/hôpitaux ↑ fréquence ; aéroport → crash). **Fonction** : tester la robustesse systémique (ville bien maillée absorbe mieux).

---

## Équilibrage & difficulté

Friction par **timing des investissements** (trop tôt = faillite, trop tard = stagnation). Courbe : démarrage déficitaire → seuil critique → expansion → maturité fragile. Effet Laffer (>12-14 % = fuite). Scénarios préconstruits (SC1989 : Détroit en déclin).

---

## Pourquoi ça marche

1. **Émergence par systèmes couplés** (effets de second ordre : autoroute = mobilité + trafic + pollution).
2. **Feedback immédiat + décisions longues** (dualité temporelle).
3. **La ville comme miroir** de ses décisions (lisible).
4. **Asymétrie coûts/bénéfices différés** (vrai dilemme politique).
5. **Le joueur construit sa propre complexité** (croît avec la maîtrise).
6. **Identité narrative auto-générée** (propriété narrative).

---

## Forces & faiblesses

**Forces** : pionnier du sandbox non-compétitif, complexité accessible (info visualisée), richesse du feedback loop, SC4 = sommet technique (simulation régionale, encore utilisé en urbanisme), longévité communautaire.

**Faiblesses** : biais idéologiques encodés (ville suburbaine américaine, croissance illimitée = succès — cf. MagnaSanti), flux de travail uniquement (pas de loisirs), transport en commun sous-développé, absence de marché immobilier réel.

**L'échec de SC2013** : (1) always-online = DRM déguisé (réfuté par un modder), lancement désastreux ; (2) villes 2 km² ; (3) Glassbox ambitieux mais brisé ; (4) multijoueur forcé non fonctionnel. Metacritic 9.5 (previews) → 4.0 (joueurs). A directement provoqué Cities: Skylines.

---

## Leçons transférables pour Mine Tycoon

1. **Zonage comme délégation** : désigner des zones d'activité, la simulation décide ce qui pousse.
2. **Feedbacks négatifs** comme moteur de tension (pollution, fatigue, saturation des routes).
3. **Valeur foncière** = signal agrégé lisible (couleur/icône/chiffre par zone).
4. **Différenciation temporelle** : mineur formé produit + dans 10 ans mais coûte maintenant.
5. **Région** comme mécanisme de scaling (chaque biome/serveur = "ville", flux inter-régions).
6. **JAMAIS forcer l'always-online** pour masquer des limites (mode solo robuste non-négociable).
7. **Émergence comme storytelling** (filon épuisé force migration, crise de logements crée un bidonville).
8. **Transparence des systèmes** : chaque déclin a une cause visible (cartes de chaleur, graphes RCI).

---

*Sources : Wikipedia SimCity/SC2013/SC4, Kotaku "Complete Guide to the SimCity Disaster", Failed Architecture, Simtropolis, SC4 Devotion Wiki, TechCrunch (DRM).*
