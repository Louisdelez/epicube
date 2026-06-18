# UI 2 — Couleur, typographie & iconographie

## La couleur comme syntaxe
La leçon de Balatro : **la couleur EST le type de donnée** (bleu = Chips, rouge = Mult) — aucun label nécessaire. Établir un **système chromatique sémantique** strict et l'appliquer **partout** :

| Couleur | Sens (convention) |
|---|---|
| **Or / jaune** | monnaie, gain, économie positive |
| **Rouge** | coût, danger, alerte critique |
| **Orange** | attention, déficit transitoire, seuil |
| **Vert** | croissance, upgrade, action positive/safe |
| **Bleu** | information, statut neutre |
| **Violet** | rareté épique |

> **Règles** : une couleur = un sens, jamais réutilisée pour autre chose (sinon collision sémantique, cf. Hades qui réserve les couleurs de rareté). **Ne jamais utiliser rouge/vert pour des données neutres** (Victoria 3 : réflexe « tout mettre en vert »). Réserver le rouge aux vrais problèmes.

## Code de rareté (convention MMO universelle)
**Gris (commun) → Vert (peu commun) → Bleu (rare) → Violet (épique) → Or/Rouge (légendaire)**. Compris instantanément (loi de Jakob : Minecraft, WoW, Fortnite). Appliqué à : bordure du slot, couleur du nom dans le tooltip, intensité des particules à la collecte, taille du feedback à l'obtention (Hades : flash + son ∝ rareté).

## Accessibilité couleur (daltonisme)
~8 % des hommes sont daltoniens. Ne **jamais** coder une info uniquement par la teinte :
- **Redonder** par la forme, l'icône, le texte, la position (Two Point Hospital : son + icône ; Splatoon : silhouette + animation).
- Distinguer par la **saturation/luminosité** (pas que la teinte) — Splatoon Colour Lock.
- Prévoir un mode high-contrast (Balatro).

## Typographie
- **Lisibilité d'abord** : contraste fort (texte clair + ombre/outline sur fond coloré), taille ≥ 14-18 px sur mobile (≥ 22 px pour les scores en mouvement).
- **Hiérarchie typographique** : une police display pour les titres/chiffres importants, une police de corps lisible. Balatro : police bitmap (Press Start 2P / Silkscreen) tunée pour le CRT.
- **Chiffres** : largeur fixe (tabular) pour que les compteurs ne « sautent » pas ; taille dynamique sur les gros gains (Balatro).
- Cohérence avec l'univers (Mine Tycoon : esthétique pixel/voxel Minecraft).

## Iconographie
- **Silhouette forte** : chaque icône reconnaissable par son contour seul à 32×32 (Stardew). **Test** : en niveaux de gris, les icônes restent-elles distinctes ? Éviter deux items au contour identique.
- **Cohérence de style** (même grille de pixels, même épaisseur de trait, « chunky icons » d'Animal Crossing).
- **Pictogrammes universels** pour les besoins/états (verre = soif, etc. — Two Point Hospital).
- **Icône + tooltip** : l'icône porte l'identité, le tooltip porte l'information (jamais de texte dans l'icône).

## Application à Mine Tycoon
**État actuel** : Sac à icônes (`/icons/<id>.png`, fallback onError), tiers colorés (TIERS : common gris → legendary or), drops `+N` colorés par rareté, topbar coins rouge si dette. Bonne base.
**Pistes** :
- Formaliser le **système chromatique sémantique** (or/rouge/orange/vert/bleu) et l'appliquer uniformément (déficit transitoire en orange, pas rouge).
- **Redonder la rareté** par autre chose que la couleur (forme de bordure, icône d'étoile) pour les daltoniens.
- Vérifier le **test niveaux de gris** des 133 icônes de blocs + items.
- Bordure de slot colorée par rareté dans le Sac.
