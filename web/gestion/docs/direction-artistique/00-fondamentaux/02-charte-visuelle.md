# 02 — Charte visuelle

> La grammaire visuelle commune à TOUS les assets image. Tout prompt doit s'y conformer. Source palette : `app/src/index.css` (existant) + accent signature ajouté.

---

## 1. Palette

### 1.1 Base structurelle (Discord — existant, NE PAS toucher)
Ces couleurs pilotent la structure de l'UI (nav, panneaux, texte). L'illustration vit **autour**, pas dessus.

| Rôle | Token CSS | Hex | Usage |
|---|---|---|---|
| Fond profond | `--canvas` | `#0a0d3a` | Arrière-plan le plus sombre (ombres des illus) |
| Surface panneau | `--surface-indigo` | `#1e2353` | Cartes, modales |
| Surface onyx | `--surface-onyx` | `#23272a` | Surfaces d'UI secondaires |
| **Primaire blurple** | `--primary` | `#5865f2` | Navigation, sélection, lueur froide d'appoint |
| Vert | `--green` | `#35ed7e` | Prospérité, succès, gain |
| Magenta | `--magenta` | `#ec48bd` | Accents gradients (à doser) |
| Lien cyan | `--link` | `#00b0f4` | Liens |
| Texte | `--ink` | `#ffffff` | — |
| Secondaire | `--muted` | `#9aa0d4` | Labels désaturés |
| Filet | `--hairline` | `#2a2f63` | Bordures |

### 1.2 Accent chaud SIGNATURE (ajout DA)
La couleur d'âme du jeu. **Tout ce qui touche valeur / récompense / réussite / lumière de mine.**

| Rôle | Hex | Usage |
|---|---|---|
| **Ambre-or « lampe de mineur »** | `#f0c040` | Pièces, lueur de lanterne, filon, jingle visuel de gain. Déjà la couleur `coins` des icônes. |
| Or clair (highlight) | `#f2c14e` | Reflets, étincelles |

### 1.3 Matériaux (pour les illustrations 3D/iso)
Palette « atelier » des dioramas — cohérente sur toutes les vignettes.

| Matériau | Hex | Pour |
|---|---|---|
| Bois / charpente | `#6b4a2b` | Étais de mine, caisses, fermes |
| Cuivre | `#c8772e` | Tuyaux, cheminées, machines |
| Fer / acier | `#5a5f66` | Structures, rails, véhicules |
| Pierre froide | `#3a4060` | Roche, cavernes (teintée indigo) |

### 1.4 Sémantique d'état (conservée)
- **Vert `#35ed7e`** = prospérité, production OK, succès.
- **Orange `#ffb86b`** = tension, avertissement, goulot.
- **Rouge `#ff6b6b`** = dette, grève, crise, échec.

### 1.5 Tiers de rareté (réservés — déjà en place, `TIER_SYMBOL`)
`· common` · `▪ uncommon` · `◆ rare` · `★ epic` · `✦ legendary`. Couleurs de tier réservées à la rareté — **jamais** comme accent décoratif ailleurs.

> **Discipline de palette** : blurple = structure/sélection (froid) · ambre = valeur/récompense (chaud) · vert/orange/rouge = états. **Aucun asset n'introduit une couleur hors de ce vocabulaire.** Duo chaud-froid indigo+ambre = la signature.

---

## 2. Formes & matière

- **Un seul rayon d'arrondi** de famille (12–28 px côté UI ; biseaux doux côté 3D).
- **Géométrie molle** : tout est arrondi/biseauté, jamais d'arête vive (sauf les blocs MC = contenu).
- **Skeuomorphisme dosé** : flat structurel + **accents de matière ponctuels** (un liseré « pierre taillée » sur un en-tête, un biseau/ombre interne sur un cartouche). **Jamais** de texture bois/métal pleine sur un panneau entier (jurerait avec le Discord et nuirait à la lisibilité mobile). 0 % de matière = froid ; 100 % = kitsch → viser **~15 %**, ponctuel.
- **Cartouches *chunky*** (épais, lisibles) plutôt que fins et complexes (leçon Two Point, mobile-first).

---

## 3. Lumière (le facteur de cohérence n°1)

> **Toutes les illustrations partagent la MÊME lumière.** C'est ce qui fait qu'un set « tient ».

- **Une seule source directionnelle**, chaude, venant du **haut-gauche** ; ombres douces portées **en bas-droite**.
- **Lumière chaude ambre** (`#f0c040`) en clé + **lueur froide blurple** (`#5865f2`) d'appoint/rebond (matche l'ambiance indigo de l'UI).
- **Ambient occlusion douce** dans les creux ; pas d'ombres dures.
- **Angle isométrique unique** pour toutes les vignettes d'entités : **vue 3/4 top-down** (même hauteur de caméra). Un bâtiment iso de travers casse tout le set.

---

## 4. Profondeur (architecture en 4 couches)

1. **Base profonde** : indigo `#0a0d3a` — l'arrière-plan.
2. **Couche panneau** : `#1e2353` — cartes/modales.
3. **Couche info sourde** : labels/stats désaturés (`#9aa0d4`).
4. **Couche action vive** : boutons/alertes/accents (blurple + ambre).

**Fonds ambiants** = jamais d'aplat. Empiler : **vignettage** (assombrir les coins) + **dégradé radial** indigo (déjà en place) + **illustration floutée/désaturée teintée indigo** à 8–15 % d'opacité.

---

## 5. Cohérence d'un set de dizaines d'écrans

| Levier | Règle |
|---|---|
| Palette | Verrouillée (§1). Aucune couleur hors-charte. |
| Formes | Un rayon, un style d'ombre, cartouches chunky partout. |
| Lumière | Une source, un angle iso, ombres du même côté (§3). |
| Détail | Budget homogène : pas un bâtiment ultra-détaillé à côté d'un minimaliste. |
| Grille | Mêmes espacements, mêmes hauteurs de bannière, même gabarit de carte d'entité réutilisé (machines/raffineries/véhicules partagent le composant). |
| Micro-récit | Chaque vignette a **un** détail vivant (fumée, drapeau, lanterne) — pas zéro, pas dix. |

---

## 6. Habiller AUTOUR du Discord sans casser la lisibilité

- Le **Discord reste pour la structure fonctionnelle** (nav, panneaux, formulaires, texte) : lisible, éprouvé, on n'y touche pas.
- La **couche « jeu »** s'ajoute **par-dessus/derrière** : fonds illustrés floutés teintés indigo, bannières d'onglets, vignettes d'entités, mascotte, juice.
- L'**illustration vit dans les zones NON-textuelles** (en-têtes, fonds, cartes). Le **texte reste sur surfaces Discord sobres**.
- L'accent ambre **ne remplace pas** le blurple : il le **complète** (chaud/valeur vs froid/structure).
