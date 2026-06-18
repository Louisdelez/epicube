# UI 1 — Hiérarchie visuelle & layout

## Le principe : guider l'œil
Une bonne UI dit à l'œil **où regarder en premier**. Outils de hiérarchie : **taille**, **couleur/contraste**, **espace (whitespace)**, **position**, **mouvement** (animation/pulse). L'élément le plus important est le plus gros, le plus contrasté, le plus isolé, en haut/centre, éventuellement animé.

## Les niveaux de lecture
Concevoir pour **plusieurs niveaux de lecture simultanés** (Cities: Skylines, Balatro) :
- **Glance (< 1 s)** : état global (ça va / ça ne va pas) — la topbar, les couleurs d'alerte.
- **Scan (quelques s)** : trouver l'élément pertinent — la liste, les icônes.
- **Read (à la demande)** : le détail — tooltip, panneau.

## Layout : zones fonctionnelles non superposées
Balatro = modèle : **info à gauche / contexte permanent en haut / action en bas**. Les yeux ne cherchent jamais. Règles :
- Une **action principale par écran** (mobile F2P).
- **Actions fréquentes en bas** (loi de Fitts + thumb zone).
- **Info passive en haut** (zone difficile d'accès, lecture seule).
- **Grouper** par proximité (Gestalt), **espacer** ce qui diffère.

## Densité d'information
Trouver l'équilibre entre **vide intimidant** et **mur de chiffres**. Techniques :
- **Progressive disclosure** (ne montrer que le pertinent maintenant).
- **Chunking** (regrouper en blocs de ≤ 5).
- **Drill-down** (global → détail en ≤ 3 clics).
- **Agrégation** (un résumé par catégorie plutôt que 47 lignes).

## Grille & alignement
Tout aligner sur une **grille** (cohérence, calme visuel). Marges et gouttières régulières. Les cartes/lignes de même type partagent la même structure (le joueur apprend le format une fois — cf. tooltip identique partout de Factorio).

## Mobile-first & responsive
Concevoir d'abord pour le petit écran (contrainte la plus dure), puis enrichir. Panneau principal en plein écran sur mobile (pas de sidebar invisible). Onglets en `flex-wrap` (jamais coupés). Tester en portrait.

## Application à Mine Tycoon
**État actuel** : layout « téléphone » (tap à gauche, gestion à droite), onglet Bilan par défaut, topbar coins + production. C'est un bon socle.
**Pistes** :
- Réduire la charge des **14 onglets** : les grouper (Production / Économie / Social) ou les révéler progressivement (loi de Hick).
- Hiérarchiser la topbar à ≤ 5 KPIs (Miller).
- Renforcer le niveau « glance » : couleur d'alerte globale visible sans ouvrir le Bilan.
- Vérifier l'alignement sur grille et la cohérence des lignes (machines, usines, fermes ont des structures de ligne similaires → bien).
