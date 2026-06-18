# Satisfactory

## Fiche d'identité

| Champ | Détail |
|---|---|
| **Développeur / Éditeur** | Coffee Stain Studios (Suède) |
| **Moteur** | Unreal Engine 4 → UE5 (nov. 2023) |
| **Early Access** | 19 mars 2019 ; **v1.0** : 10 septembre 2024 ; consoles nov. 2025 |
| **Genre** | Factory-builder sandbox FPS, solo + coop 4 joueurs |
| **Réception** | Metacritic 91/100, Steam 97 %, PC GOTY Golden Joystick 2024 |
| **Ventes** | 5,5 M (janvier 2024) |

---

## Concept & boucle de gameplay

Un "Pioneer" de FICSIT Inc. exploite une planète alien, automatise la production et assemble le **Space Elevator**. Pas d'ennemis principaux, pas de mort permanente — seule l'efficacité compte.

```
[COLLECTE MANUELLE] → HUB Tier 0
[AUTOMATISATION] Mineurs → Convoyeurs → Fonderies → Assembleurs
→ livrer au Space Elevator → Tier suivant
[OPTIMISATION] Recettes alt · Overclocking · Trains/drones · Usines verticales
```

Boucle micro : Observer (goulot) → Planifier (ratios) → Construire (manuel) → Connecter → Valider → Recommencer. **Récompense par observation** : regarder une ligne tourner à plein régime.

---

## Systèmes de gestion détaillés

### 1. Extraction sur nœuds (pureté)

| Pureté | × | Miner Mk.1 | Mk.2 | Mk.3 |
|---|---|---|---|---|
| Impure | 0,5 | 30/min | 60 | 120 |
| Normal | 1,0 | 60/min | 120 | 240 |
| Pure | 2,0 | 120/min | 240 | 480 |

`Débit = base × pureté × (clock%/100)`. Mk.3 overclocké 250 % sur Pure = **1 200/min** (= un convoyeur Mk.6). Nœuds Pure = ressources stratégiques rares.

### 2. Chaînes multi-étapes

Modular Frame : Iron Ore → Ingot → (Plate + Rod → **Screw**) → Reinforced Iron Plate → Frame. Les **Screws sont un goulot démultiplicateur intentionnel** (6 Constructors Screws pour 3 Assemblers RIP) — le premier "ratio choc". Graphe de dépendances forçant à raisonner sur l'usine entière.

### 3. Convoyeurs Mk.1-6

Mk.1 (60/min) → Mk.6 (1 200/min) en 9 paliers. Conveyor Lifts (vertical). Splitters/Mergers pour équilibrer les flux.

### 4. Overclocking & Power Shards

3 slots Power Shard/machine, +50 % clock max chacun (jusqu'à 250 %). `P = base × (clock%/100)^1,321928` → 250 % = 2,5× vitesse mais **3,36× énergie**. Toujours plus économe de dupliquer que d'overclocker, mais l'OC économise espace/logistique. Générateurs scalent **linéairement**. Power Slugs (bleu/jaune/violet) → Shards via MAM. **Somersloops** : doublent la production (1-4 slots/machine).

### 5. Logistique fluides & pipes

Pipeline Mk.1 (300 m³/min) / Mk.2 (600). Gravité : liquides ne montent pas sans Pump (head lift). Un segment = un seul fluide. Sloshing (by design). Packaging pour longues distances.

### 6. Énergie & bilan électrique

Biomass (30 MW) → Coal (75 MW, 15 coal + 45 m³ eau/min) → Fuel (250 MW) → Nuclear (2 500 MW, + déchet 10 Uranium Waste/min) → Geothermal. **Fusible** : conso > production + storage vide → réseau disjoncte (reset manuel). Marge +20-30 % impérative. Piège : Hoverpack (100 MW invisibles).

### 7. Recettes alternatives (Hard Drives + MAM)

118 Hard Drives (crash sites). Le MAM propose une sélection → choix permanent (rejouabilité). Meilleures : Cast Screw, Steel Screw (libère la filière fer), Stitched Iron Plate (élimine le goulot vis), Pure Iron Ingot (yield), Diluted Fuel, Recycled Plastic/Rubber.

### 8. Space Elevator (objectif de phases)

5 phases, quantités exponentielles (Phase 1 : 50 Smart Plating → Phase 5 : Nuclear Pasta, AI Expansion Server, Ballistic Warp Drive). À la fois verrou de progression et objectif concret.

### 9. Gestion verticale 3D (FPS)

Fondations 8×8 m sur grille. Étages dédiés à chaque étape (matières → fonderie → construction → assemblage → produit). Lift Chases pour le transport vertical. Construction **100 % manuelle** → décisions architecturales permanentes. Blueprints (Tier 4) : 4×4×8 fondations.

---

## Équilibrage & difficulté

Cœur intellectuel = calcul de ratios **à rebours** depuis le produit final. Outils communautaires (satisfactory-calculator.com SCIM, satisfactorytools.com, cheat sheets) — la complexité dépasse intentionnellement le calcul mental. Pas de game over : difficulté auto-infligée (usine mal ratioée = sous-régime, coupure d'énergie = redémarrage). Chaque phase exige un ordre de grandeur supplémentaire.

---

## Pourquoi ça marche

1. **Récompense visuelle immédiate** (ligne qui tourne).
2. **"One more thing" permanent** (Tiers).
3. **Liberté architecturale dans la contrainte** (créativité infinie).
4. **Apprentissage par l'échec invisible** (erreurs ralentissent, ne tuent pas).
5. **Coop** comme amplificateur (spécialisation naturelle).
6. **Permanence des décisions** (penser avant de construire).

---

## Forces & faiblesses

**Forces** : profondeur systémique, liberté architecturale, univers beau, progression lisible (Phase X), outils communautaires, coop naturelle.

**Faiblesses** : performance/lag (contradiction avec l'objectif de grandir), construction 100 % manuelle (reconstruire douloureux), monitoring difficile, courbe abrupte sans outils, endgame étroit, pas de pression externe, bugs de pipes.

---

## Leçons transférables pour Mine Tycoon

1. **Nœuds à pureté variable** × niveaux de foreuse = 9 paliers de débit (localiser les veines rares).
2. **Chaînes multi-étapes** avec ratios asymétriques (goulot pédagogique type Screws).
3. **Convoyeurs par paliers** comme proxy de puissance économique visible.
4. **Overclocking** comme levier tactique (coût rare + énergie exponentielle, pas upgrade passive).
5. **Space Elevator** = contrat de progression clair (toujours savoir ce qu'on vise et combien il manque).
6. **Recettes alternatives** = personnalisation de stratégie (rejouabilité multijoueur).
7. **Énergie** = ressource de 2e ordre (sources multiples, surcharge/disjoncteur).
8. **Feedback visuel** = récompense principale (animation, flux, débit temps réel).
9. **Monitoring limité** = tension douce (KPIs débloqués progressivement).
10. **Permanence** : coût de relocalisation des machines (réflexion anticipatoire).

---

*Sources : Satisfactory Wiki (overclocking, miners, conveyors, power), satisfactory-calculator.com, Satisfactory Cheat Sheet (GitHub).*
