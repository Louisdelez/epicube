# RimWorld

## Fiche d'identité

| Champ | Détail |
|---|---|
| **Développeur** | Ludeon Studios (Tynan Sylvester) |
| **Early Access** | Novembre 2013 ; **v1.0** : 17 octobre 2018 |
| **Genre** | Colony sim / **générateur de récits** |
| **Revenus** | >100 M$ (août 2020) |
| **Metacritic** | 87/100 (PC), 92/100 (Xbox) |
| **DLC** | Royalty (2020), Ideology (2021), Biotech (2022), Anomaly (2024), Odyssey (2025) |

---

## Concept & boucle de gameplay

RimWorld se définit comme un **générateur d'histoires**, pas un jeu à gagner. 3 survivants s'écrasent ; le joueur gère leur survie. L'objectif (partir) est un cap, pas une fin obligatoire.

```
Arrivée → Construction/culture/recrutement → Gestion moral/besoins/compétences
→ Recherche → Commerce/diplomatie → Événements → Escalade ∝ richesse
→ Fin (victoire, extinction, ou récit mémorable)
```

Chaque événement provoque une réaction en chaîne (famine → vol → guerre → raid → colon traumatisé tue le chien → dépression avant un raid). Ce tissu de conséquences = "l'histoire".

---

## Systèmes de gestion détaillés

### 1. Narrateur IA (Storyteller)

- **Cassandra Classic** : tragédie déterministe, escalade progressive (1-2 menaces/quadrum).
- **Phoebe Chillax** : pastoral trompeur (paix → complaisance → raid dévastateur).
- **Randy Random** : absurde (×0,5-1,5 aléatoire, plusieurs menaces simultanées).

Surveille : richesse, colons, animaux, multiplicateur (100-500 %), temps, **facteur d'adaptation** (s'attend à ~1 perte/20-30 jours ; survivre sans pertes ↑ difficulté).

### 2. Wealth scaling (moteur de difficulté)

Items/animaux/colons 100 %, structures 50 %, **matières brutes ~20 %** (levier). Plafond 1 M. Entre 14 000 et 400 000 : ~1 point de raid / 160,83 wealth (jusqu'à 4 200 sur 10 000). **Doubler la richesse ≈ doubler les raids.** Mode alternatif : Wealth Independent (basé sur le temps).

### 3. Humeur, moral, crises mentales

Mood 0-100 % (Target instantané + Mood réel qui converge). **Pensées** (+/-) : belle chambre, repas de qualité, cadavre en vue, mort observée. Seuils : Minor (~30 %, errance), Major (~20 %, alcoolisme/fugue), Extreme (~10 %, berserk/incendie/meurtre). **Risque** (pas certitude) augmentant avec le temps sous le seuil. **Inspirations** si mood très élevé (×3 vitesse).

### 4. Besoins

Nourriture (qualité compte : repas simple neutre, fin +5, festif +12, cru -7, chair humaine -20), Repos (qualité du lit), Loisir/Joy (catégories selon traits), Confort, Beauté (environnement), Espace (outdoors), Interactions sociales (opinions +100/-100, mort d'un proche -30 à -60).

### 5. Compétences & Passions

12 compétences (Shooting, Construction, Mining, Cooking, Medicine, Social, Intellectual...), niveau 0-20 (niv. 20 ~4× niv. 10). **Passions** : Minor (🔥 +100 % XP), Major (🔥🔥 +150 %). **La passion > niveau de départ.** Dégradation des compétences non pratiquées.

### 6. Travail & priorités

Work Tab : priorités 1-4 ou désactivé. Firefighting/Patient en priorité 1 pour tous. Docteur/Cook réservés aux meilleurs. **Bills** sur établis (quantité, stockage, matières). "Un colon qui fait tout fait tout mal" → spécialisation récompensée.

### 7. Production & artisanat

Brut → composants → équipements → luxe. Établis (Smithy, Tailor, Sculpture, Cooking, Drug Lab). **Qualité** Awful → Legendary selon compétence (×0,5-3,5 valeur).

### 8. Commerce

Vaisseaux orbitaux (Comms Console + Trade Beacon, règle **60/140** : vend à 60 %, achète à 140 %) et caravanes (Social du négociateur ~2 %/niveau). **Wealth management** : vendre retire la richesse de la carte (réduit les raids). Goodwill factions (gifting 160 = +1).

### 9. Raids & événements

Hiérarchie : Faction → Type (Assault/Sapper/Siege/Mechanoid) → Arrivée (pied/drop pods/shuttle) → Composition. Événements : raids, épidémies, infestations, Toxic Fallout (atmosphère toxique 2,5-10,5 jours), Cold Snap, Blight, fugues, migrants. Mort d'un chef de gang → émeute garantie.

### 10. Température, saisons, nourriture périssable

Confort colons 16-21°C (hypothermie/coup de chaleur). Cultures >5-10°C. Nourriture se décompose à T>0°C ; congélateur = conservation indéfinie. Quadrums (4×15 jours). Biomes (Ice Sheet = congélateur gratuit mais agriculture impossible ; Tropical = maladies).

### 11. Santé (Hediffs)

Capacités par partie du corps (Consciousness, Moving, Manipulation, Sight, Breathing, Blood Pumping). Saignement → mort en heures. Tend → Treat → Surgery (taux de réussite ∝ Medicine, échec possible). Médicaments (Herbal/Industrial/Glitterworld). Prothèses (simple → bionique 125 % → Archotech 150 %).

---

## Équilibrage & difficulté

**Wealth-based scaling** : boucle de feedback positive **inversée** (mieux tu joues, plus dur). `Points = (Wealth/160,83) + Time + Adaptation × ThreatScale`. Contre-stratégies : stocker des matières brutes (20 %), vendre les surplus, gifter, beacon comme leurre. Réglages : Threat Scale 50-500 %, Commitment Mode (permadeath).

---

## Pourquoi ça marche (générateur d'histoires)

1. **Cadre fixe, variables libres** (géographie, traits aléatoires = contexte narratif unique).
2. **Personnages semi-autonomes** (friction intention/exécution).
3. **Cascade de conséquences** (chaque lien mécanique mais narrativement fascinant).
4. **Apophénie** : graphismes minimalistes → l'imagination remplit les blancs.
5. **L'échec comme récit valide** (la destruction = fin d'une histoire, pas échec).
6. **Collaboration algorithme-joueur** (le storyteller co-auteur).

---

## Forces & faiblesses

**Forces** : profondeur systémique organique, rejouabilité quasi infinie, modding exceptionnel, courbe qui récompense, investissement émotionnel fort (joueurs nomment leurs colons).

**Faiblesses** : performance fin de partie (single-thread, TPS chute), wealth scaling punitif/opaque, Work Tab confus, DLC inégaux, accusations de récupération de mods, courbe d'entrée élevée ("ta première colonie va mourir").

---

## Leçons transférables pour Mine Tycoon

1. **Moral comme jauge de tension narrative** (pas juste pénalité) : sous un seuil → ralentissement/sabotage/grève/départ.
2. **Événements adaptatifs basés sur la richesse** (pas le temps) : "j'ai attiré ça en devenant trop riche" — petite mine sous les radars, méga-mine attire syndicats/concurrents.
3. **Besoins** = micro-décisions permanentes (salle de loisir maintenant ou attendre ?).
4. **Difficulté adaptative + feedback clair** (jauge de "pression externe" visible).
5. **Cascade de conséquences** : éboulement → blessés → production ↓ → salaires ↓ → moral ↓ → grève.
6. **L'échec comme expérience valide** : "bilan de la mine" (records, moments marquants) → souvenir partageable.

---

*Sources : rimworldwiki.com (storyteller, wealth, mood, needs, health), Ludeon forums, Tynan Sylvester (Designing Games).*
