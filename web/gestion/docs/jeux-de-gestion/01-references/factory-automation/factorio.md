# Factorio

## Fiche d'identité

| Champ | Détail |
|---|---|
| **Studio** | Wube Software (~25 personnes, Prague) |
| **Sortie** | Early Access 2016, v1.0 le 14 août 2020, *Space Age* oct. 2024 |
| **Genre** | Automation / Factory-builder |
| **Méta-score** | 90/100, >98 % d'avis positifs Steam |
| **Tagline** | *"The factory must grow"* |

---

## Concept & boucle de gameplay

Un ingénieur s'écrase sur une planète alien et doit construire une usine assez puissante pour fabriquer une fusée. **Pas de monnaie, pas de marché** : seulement des ressources et la chaîne de transformation.

```
[Ressource brute] → forage → [Minerai] → fusion → [Plaques]
→ assemblage → [Intermédiaires] → assemblage + recherche
→ [Techno débloquée → nouvelles machines → boucle qui s'accélère]
```

**Boucle fondamentale** : repérer le goulot → réorganiser → augmenter le débit. Feedback positif : chaque techno permet de produire plus vite → rechercher plus vite. **Invariant psychologique** : la production ne tourne jamais assez vite ; dès qu'un goulot est résolu, un autre apparaît.

---

## Systèmes de gestion détaillés

### 1. Économie de conversion pure (zéro monnaie)

Aucun raccourci économique. Minerai de fer → Plaques → Engrenages/Circuits/Acier. Si les circuits manquent, tracer le problème jusqu'à la source. Pensée systémique pure.

### 2. Ratios entre machines

Foreuse électrique : 0,5 minerai/s. **~2 fours pierre / 1 foreuse** (42:23) ou **~1:1 four acier/électrique** (21:23). Circuits verts : 1 plaque fer + 3 câbles cuivre → ratio assembleurs câble:circuit = **3:2**. Circuits rouges : 2 câbles + 2 verts + 4 plastique (40:5:4:5). Circuits bleus : 20 verts + 2 rouges + 5 acide (15:10:16) — concentre tous les goulots.

### 3. Débit des convoyeurs & bras

| Convoyeur | Débit (2 voies) |
|---|---|
| Jaune | 15 items/s |
| Rouge | 30 items/s |
| Bleu | 45 items/s |
| Turbo (Space Age) | 60 items/s |

2 voies par convoyeur. Bras : basique 0,86/s, rapide 2,5/s, vrac/empileur jusqu'à 40/s. 3 bras rapides de chaque côté saturent un convoyeur jaune.

### 4. Logistique

**Convoyeurs** (masse, <500 tuiles) → **Trains** (long, 1 wagon = 2 000 items) → **Robots** (court, <50 tuiles, 1 pile/robot, inutilisables sur longue distance).

### 5. Recherche & Science Packs

Hiérarchie : Automation (rouge) → Logistic (vert) → Military → Chemical (bleu, le "mur") → Production (violet) → Utility (jaune) → Space (blanc). Escalade intentionnelle : chaque pack exige de maîtriser le précédent.

### 6. Énergie

Ressource de flux : si consommation > production, **toutes les machines ralentissent** (goulot invisible). Chaudières vapeur (charbon, pollue) → solaire → réacteurs nucléaires (40 MW). Charbon ↑ pollution ↑ attaques.

### 7. Pollution & Ennemis (pression)

Chaque machine émet de la pollution dans une nuée. Les Biters dans le rayon attaquent (vagues toutes les 1-10 min, taille ∝ pollution). **Évolution** (0-1) augmente avec : temps, pollution cumulée, **destruction de nids** (driver le plus violent). Piège : exterminer agressivement accélère l'évolution. Jouer proprement (solaire, modules efficacité) retarde la pression.

### 8. Modules & Beacons

Modules : Vitesse (+20-50 %, +conso), Productivité (+4-10 % output gratuit, -vitesse), Efficacité (-30-50 % conso, plancher 20 %). Beacons : transmettent à 9×9 tuiles, `effet ÷ √n`. Mégabases : ×4-5 production au prix d'une conso astronomique.

### 9. Blueprints

Empreintes copiables-collables de sections entières. Capitalisation des connaissances : un bon design ne se recalcule pas, il se réplique (factorioprints.com).

---

## Équilibrage & difficulté

**Complexité émergente** : aucun contenu "difficile" traditionnel. Le débutant crée un **"spaghetti factory"** ; un seul goulot paralyse 15 étapes. Diagnostic : ALT-mode, signaux de circuit, interface de production (touche P). Résolution : identifier → remonter à la cause → ajouter capacité → observer le goulot se déplacer. Le **Main Bus** (artère centrale) sacrifie la densité pour la lisibilité/extensibilité.

---

## Pourquoi ça marche

1. **Le joueur crée ses propres problèmes** ("tu te bats contre toi-même de 30 min en arrière").
2. **Feedback immédiat et lisible**.
3. **Satisfaction de l'automation** (manuel → autonome), répétée.
4. **Pas de gaspillage cognitif** (100 % construire/optimiser).
5. **Compétences réelles** (pensée systémique, goulots — cités par Musk, Lütke ; recherche NP-difficiles).

---

## Forces & faiblesses

**Forces** : profondeur systémique, feedback irréprochable, complexité émergente, modabilité immense (×5-10 durée de vie), qualité technique (60 UPS), blueprints, design "no-compromise".

**Faiblesses** : courbe abrupte (peu d'indications sur les ratios), absence de narration, anxiété de "bien faire", UI dense, multijoueur coopératif seulement, thème industriel rebutant.

---

## Leçons transférables pour Mine Tycoon

1. **Chaînes profondes** (5-7 étapes) >> chaînes 2 étapes : chaque étape = décision + goulot.
2. **Ratios comme mécanique de cœur** : "Fondeur traite 10/min, mine produit 25/min → il manque 1,5 fondeur".
3. **Le goulot comme moteur** : chaque amélioration **déplace** le goulot, pas le supprime.
4. **Automatisation comme récompense émotionnelle** (progressive : clic → mine auto → convoyeurs → fondeurs).
5. **Pression externe** ∝ production (concurrents, taxes, deadlines, météo).
6. **Blueprints / presets de layouts** (sauvegarder une cellule, déployer en 1 clic).
7. **Transparence des chiffres** : production/min, % utilisation, saturation convoyeurs ("Fondeur à 43 %").

---

*Sources : wiki.factorio.com (Transport_belt, inserters, Science_pack, Beacon, Electric_mining_drill, Electronic_circuit), forums.factorio.com (ratios), arxiv.org "The Factory Must Grow".*
