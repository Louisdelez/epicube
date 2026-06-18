# Game Dev Tycoon

## Fiche d'identité

| Champ | Valeur |
|---|---|
| **Développeur** | Greenheart Games (Patrick et Daniel Klug) |
| **Sortie** | 10 décembre 2012 (PC/Mac), 2013 iOS, 2018 Android, Switch 81/100 |
| **Genre** | Simulation de gestion / Tycoon |
| **Moteur** | JavaScript + NW.js (moddable, 943+ mods Steam Workshop) |
| **Inspiration** | Game Dev Story (Kairosoft, 2010) |
| **Particularité** | Premier jeu à embarquer son anti-piratage comme mécanique |

---

## Concept & boucle de gameplay

Le joueur incarne un développeur solo en 1980 (garage) et le fait grandir en studio AAA à travers 40 ans d'histoire fictive de l'industrie.

```
CHOISIR combo (genre + sujet + plateforme + audience)
→ DÉVELOPPER (3 phases + bug fixing)
→ RECEVOIR notes et revenus (courbe de ventes)
→ GÉNÉRER Research Points (rapport post-release)
→ DÉPENSER RP (moteur, recherches, formations)
→ EMBAUCHER / FORMER → RECOMMENCER avec un combo différent
```

**Boucle méso** : progression d'offices (garage → bureau 1 → bureau 2 → siège), déblocage R&D Lab puis Hardware Lab, conventions G3, contrats éditeurs, Pirate Mode.

---

## Systèmes de gestion détaillés

### 1. Allocation de temps — sliders par phase

3 phases × 3 catégories. Chaque slider génère **Design** (orange, créatif) ou **Tech** (bleu, technique). La proportion finale D/T doit correspondre au **ratio idéal du genre**.

| Phase | Catégories (génère) |
|---|---|
| 1 | Engine (Tech), Gameplay (Design), Story (Design) |
| 2 | Dialogues (Design), Level Design (Tech), AI (Tech) |
| 3 | World Design (Design), Graphics (Tech), Sound (Design) |

Ratios cibles : Adventure 2,5 D/T (design-heavy) ; RPG 1,67 D/T ; Action ~1,8 T/D (tech-heavy) ; Simulation/Strategy ~1,6 T/D. **Règle** : ~2/3 de l'effort vers la dominante du genre.

### 2. Combos genre / sujet / plateforme / audience

Multiplicateur de qualité selon l'adéquation. Grandes combos : Fantasy+RPG+Mature, Sci-Fi+Action, Sports+Simulation, Game Dev+Simulation, Horror+Adventure. Plateformes fictives reconnaissables (G64=NES, Playsystem=PlayStation, mBox=Xbox). Sujets Mature réservés (Military, Horror) → malus sur plateforme Young. Multi-genre (v1.6) : les deux genres doivent être Grande Combo individuellement.

### 3. Score de qualité et notes

```
Game_Score = (Design + Tech) / Size_Modifier
           × (1 + D/T_Balance + Time_Mgmt + Sequel_Mod − Penalties)
           × Platform×Genre × Topic×Audience × Bug_Ratio × Trend
```

Size_Modifier : un petit jeu ne peut dépasser ~9/10. Bug_Ratio = 1 − (bugs restants/totaux). Le Game Score est comparé aux **attentes** (meilleur jeu précédent) : stagner = notes basses même avec un bon score absolu.

### 4. Hype & marketing

Hype (0-100) booste les ventes du jour 1. Campagnes (Magazine Ad → Demo → TV Trailer → G3 → AAA Marketing 500 RP + ~30 M$). **Une seule campagne suffit** (pas de cumul au-delà du cap). Moment optimal : milieu de développement.

### 5. Recherche (Research Points)

Générés par le rapport post-release (proportionnel au score). Arbre : Tutorials → Target Audience (an 3) → Casual Games → Marketing (an 4) → Sequels (an 8) → Multi-Genre (an 12) → R&D Lab (500 RP) → Hardware Lab → MMO → AAA Games.

### 6. Embauche & formation

Filtrage candidats : Algorithms (Engine/AI), Showreel (Gameplay/Story), Game Demo (Level/World/Graphics). Formation ~15 000 $ (Design / Tech / Mixte). **9 spécialistes** (Engine 180D/720T, Dialogues 810D/90T...). Équipe max 7. 700 pts Design → R&D Lab ; 700 pts Tech → Hardware Lab. Burnout si >120 % charge prolongée.

### 7. Bureaux

Garage (solo) → Bureau 1 (1M$, embauche) → Bureau 2 (R&D Lab) → Siège (Hardware Lab, MMO). Charges mensuelles croissantes (loyer + salaires).

### 8. Bugs

Générés pendant le dev (selon taille, qualité de l'engine, compétences Tech). Phase Bug Fixing avant lancement. Bugs non résolus → Bug_Ratio dégradé (10 % restants peut faire passer un 9 à 7).

### 9. Ventes dans le temps

Courbe décroissante : pic semaines 1-2 (hype + note), plateau 3-8, long-tail. `Ventes_initiales = 5 × (marché_console × capture_qualité) × hype`. MMO = exception (revenus récurrents).

---

## Équilibrage & difficulté

**Formule cachée des bonnes notes** (cumul de 9 critères) : bon combo + ratio D/T correct + sliders calibrés + zéro bug + score > précédent + nouveau combo + taille adaptée + engine récent + trend positif. Les mauvaises runs échouent sur 2-3 critères.

**Anti-pattern de la suite** : délai min 1 an, attentes amplifiées, ne faire une suite que si l'original a dépassé 500 000 ventes ; même combo consécutif = pénalité.

**Piratage** : à la sortie, 93,6 % des copies étaient piratées. Greenheart a seedé une version crackée modifiée où les jeux du joueur sont massivement piratés → faillite. **Pirate Mode** officiel : piraterie dès le départ (~50 % de revenus perdus), survivre jusqu'au DRM (qui protège mais réduit la satisfaction des fans).

---

## Pourquoi ça marche

1. **Feedback loop ultra-lisible** : chaque jeu sort → note + revenus + rapport.
2. **Méta-jeu comme thème** : gérer un studio de jeux en jouant à un jeu.
3. **Connaissance préalable** récompensée (culture vidéoludique = avantage).
4. **Complexité cachée, interface simple** (9 facteurs derrière "la note").
5. **Progression historique** comme contexte émotionnel.
6. **Anti-piratage** comme dispositif narratif brillant (couverture média à coût nul).

---

## Forces & faiblesses

**Forces** : accessibilité immédiate, depth réelle (9 facteurs), thème auto-référentiel, rejouabilité, leçon éthique intégrée, coût de prod minimal.

**Faiblesses** : formule non documentée in-game, endgame limité, courbe irrégulière (pic an 12-15), peu d'agentivité narrative, scaling linéaire, monotonie des contrats, pas de multijoueur.

---

## Leçons transférables pour Mine Tycoon

1. **Boucle de feedback** comme colonne vertébrale (chaque action → chiffre + raison + piste).
2. **Multiplicateurs cachés** = profondeur sans complexifier l'UI.
3. **Combos ressource/marché** : minerai rare + forge niv. 3 + marché en tendance = multiplicateur.
4. **Anti-pattern de répétition** : rendements décroissants si on extrait la même ressource sans rotation.
5. **Spécialisations d'équipe** : Géologue (+découverte), Métallurgiste (+qualité fonte), Négociant (+prix).
6. **Courbe de ventes temporelle** : prix qui montent post-découverte puis s'effondrent si surproduction.
7. **Progression d'offices** = progression d'infrastructure minière (déblocage graduel).
8. **Contrainte comme feature** (cooldowns, ressources partagées MC → tension).
9. **Méta-connaissance Minecraft** comme onboarding gratuit (diamant = rare, exploité tel quel).
10. **Modes de défi** (économie hostile, marché volatile) = rejouabilité à coût marginal.

---

*Sources : Game Dev Tycoon Wiki (review/sales algorithm, R&D tree), Steam Community Guides, Greenheart Games Forum, Gamedeveloper.com (anti-piracy), PCGamesN (Pirate Mode).*
