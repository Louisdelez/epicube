# 01 — Vision & Direction Artistique signature

## Le concept directeur

**« Atelier voxel chaleureux »** — *cozy-industrial isométrique.*

Epicube Gestion est un **vrai jeu de gestion** (dur, profond, server-authoritative) habillé d'une **âme cosy**. La direction artistique doit traduire ce double positionnement : **chaleureuse et accueillante en surface** (mascotte, lumière ambrée, juice gratifiant), mais capable d'un **vrai relief dramatique** en crise (désaturation froide en faillite/grève). On n'est ni dans l'idle « cheater » mièvre, ni dans le simulateur austère : on est dans un **atelier de mineur vivant**.

### Le principe de contraste de registre (la règle n°1)

Les blocs sont déjà du **voxel pixelisé haute-fidélité** (vraies textures MC 26.1.2). Donc **tout l'habillage doit parler une AUTRE langue graphique** que le contenu :

- Le contenu (cube de minage, icônes du Sac) = **le seul élément pixelisé / anguleux** de l'écran.
- L'habillage (fonds, vignettes, mascotte, bannières) = **rond, doux, low-poly, fait-main**.

Ce contraste rond/anguleux fait **respirer** l'écran et garde les blocs comme vedettes. C'est la leçon de Two Point Hospital (rendu « claymation » volontairement artisanal pour ne pas dater) appliquée au voxel.

---

## Les 6 piliers de la DA

### 1. Style — cartoon-claymation arrondi + dioramas isométriques
Rendu **3D low-poly doux**, formes arrondies, biseaux légers, ambient occlusion douce, matériaux mats. Les **entités** (machines, fermes, véhicules, bâtiments) sont des **vignettes-dioramas isométriques** (vue 3/4 top-down) — le langage roi du tycoon (Idle Miner Tycoon). Le pixel-art est **interdit** dans l'habillage (collision avec les textures MC).

### 2. Palette — indigo Discord réchauffé d'ambre-or
On **conserve l'indigo/blurple Discord** comme base froide et structure (déjà en place, lisible, repose l'œil en session longue). On y greffe **un accent chaud signature : l'ambre-or de la mine** (lampe de mineur, filon, pièce d'or, #f0c040) pour **tout ce qui touche à la valeur / récompense / réussite**. Duo chaud-froid = identité immédiate. Sémantique d'état conservée : **vert** prospérité / **orange** tension / **rouge** dette-grève-crise. Tiers de rareté réservés (`· ▪ ◆ ★ ✦`). Voir `02-charte-visuelle.md`.

### 3. Ambiance — cosy mais exigeante
Chaleureuse à la surface, dramatique en crise. La colorimétrie raconte l'état de l'entreprise : ambre prospère ↔ froid désaturé en faillite (leçon Frostpunk). Reflète le positionnement « vrai jeu de gestion ».

### 4. Niveau de détail — moyen, *chunky*, homogène
Vignettes lisibles à **48–64 px**, **micro-détails narratifs** (fumée d'usine, drapeau sur l'entrepôt, caisse qui déborde, lanterne qui brille) plutôt que réalisme. UI « chunky and accessible » (mobile-first, tap) plutôt que petites icônes complexes. **Un seul budget de détail tenu sur tout le set.**

### 5. Fonds — jamais d'aplat
Toujours un **diorama iso de mine/atelier**, **flouté + teinté indigo + vignettage**, faible opacité (8–15 %) derrière le HUD. C'est l'ajout à **plus fort ROI** pour passer de « dashboard » à « jeu ». Le **même hero-diorama** sert l'écran de login (net) et le fond de jeu (flouté) → cohérence et économie de production.

### 6. Le liant identitaire — le « Contremaître » (mascotte)
Un **directeur/contremaître de mine attachant**, présent du login au rapport hors-ligne, avec **5–6 expressions** branchées sur les états de jeu déjà existants (grève, dette, level-up, contrat, boom marché). Il **porte l'onboarding** (comble la lacune U6 identifiée) sans jamais devenir un Navi/Clippy intrusif (opt-out via les toggles `mt_reduce`/`mt_mute` déjà en place). C'est aussi l'**avatar de marque** : login, favicon, écran de chargement, notifications.

---

## L'audio signature — « La Radio de la Mine »

Pendant cosy-industriel de la DA visuelle (détail complet : `03-charte-sonore.md`).

- **Concept** : une *radio de la mine* qui diffuse dans l'atelier — croisement entre la **chaleur acoustique de Stardew/Two Point Hospital** et la **texture industrielle discrète et anti-fatigue de Factorio**, avec un soupçon de **folk minier** et une pointe ludique chiptune (clin d'œil voxel).
- **Contrainte fondatrice** : le jeu tourne **des heures, souvent en fond d'onglet**. Tout l'audio est conçu pour **être présent sans jamais fatiguer** (école Factorio : neutre, sans grands pics ; boucles longues + variations ; pause au blur d'onglet).
- **Famille d'instruments fixe** : guitare acoustique chaude, marimba/kalimba douce, glockenspiel, banjo/mandoline folk léger, contrebasse pizzicato, + **percussions métalliques douces** (rail frappé, enclume feutrée) pour la couleur « atelier ». Tonalité maîtresse **Do majeur / La mineur**.
- **Motif signature** : un **logo sonore de 4 notes** en Do majeur, décliné partout (intro, level-up, jingles, caché en filigrane dans la musique de fond façon Factorio). Sa version descendante = échec/faillite.
- **Le « ka-ching » signature** : pièces (clin d'œil Minecraft) + accord glockenspiel brillant ; **scalable** selon le montant encaissé — le son que le joueur va le plus aimer entendre, gratifiant après 10 000 fois.

---

## Ce que la DA doit accomplir, écran par écran (priorités)

| Priorité | Chantier | Pourquoi |
|---|---|---|
| 🔴 P1 | **Mascotte** (modèle + expressions) | Liant identitaire ; comble l'onboarding ; réutilisée partout à coût marginal |
| 🔴 P1 | **Écran de login + hero-diorama** | Première impression ; image partageable ; sert aussi de fond flouté |
| 🔴 P1 | **Fonds des 7 zones** | Passe de « dashboard » à « monde » ; différencie Mine/Forêt/Nether/End… |
| 🔴 P1 | **Musique principale + couches d'intensité** | Le silence actuel est total ; l'âme sonore du jeu |
| 🟡 P2 | **Vignettes d'entités** (machines, usines, véhicules, entrepôts, logements…) | Le plus gros chantier d'âme ; rend la progression visible/collectionnable |
| 🟡 P2 | **Bannières d'onglets** | Structure l'identité de chaque section |
| 🟡 P2 | **Ambiances sonores par zone + SFX UI complets** | Vivant contextuel ; feedback tactile |
| 🟢 P3 | **Ferme / Ville / Concurrence / Contrats** (illustrations) | Profondeur narrative |
| 🟢 P3 | **Écrans victoire/faillite, jingles, icônes d'events** | Relief dramatique ; ritualisation |

Détail asset par asset dans `02-assets-images/` et `03-assets-audio/`.
