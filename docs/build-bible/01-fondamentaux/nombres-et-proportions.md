# Nombres & proportions — pourquoi build en IMPAIR

> Règle n°1 que tout pro applique sans y penser. Ce sont des **défauts forts**, pas des lois du jeu.

## 1. Pourquoi les nombres IMPAIRS par défaut

Un mur de largeur **impaire** a un **vrai bloc central**. Ce seul fait dicte la plupart des dimensions :
- une porte / fenêtre / arche / bannière / pointe de toit unique se place **pile au milieu** ;
- un toit à pignon se résout sur une **arête de 1 bloc** au lieu d'un sommet plat de 2 ;
- la symétrie paraît **voulue**, pas « presque alignée ».

Un mur **pair** (4, 6, 8) a son centre **entre deux blocs** → on est forcé à une double-porte, une fenêtre
de 2 de large, ou un décalage asymétrique.

**Empreintes par défaut** : 5×7, 7×9, 9×11, 11×15. Garde **au moins une dimension impaire** sur chaque
face qui porte un élément centré (porte, fenêtre focale, tour).

## 2. Quand le PAIR est correct (choisi, pas subi)

- **Éléments en paire / miroir** : double-porte, deux tours qui encadrent une entrée, cheminée de 2.
- **Grilles modulaires** : sol carrelé, arcades répétées, curtain-wall (segments qui se répètent).
- **Moderne** : les grilles paires (grandes baies vitrées, dalles de largeur paire) rendent souvent **mieux**
  — le style moderne assume le côté machiné/pair.
- **Cercles / dômes** : diamètre **pair → sommet plat** ; diamètre **impair → sommet pointu**. Choisis selon
  la silhouette voulue.

## 3. Hauteurs de mur — la « règle 4-6 »

| Usage | Hauteur intérieure |
| --- | --- |
| Cosy / cottage 1 étage | **4 blocs** (3 d'air + sol/plafond) |
| Étage standard confortable | **5 blocs** |
| RDC grandiose / monumental | **6+ blocs** |
| Référence joueur | Steve ≈ **1,8 bloc** ; porte = 1×2 |

3 d'intérieur = exigu ; 4 = minimum crédible ; 5 = standard ; **6+ = signal d'importance** (halls, trônes, cathédrales).

## 4. Règle des tiers & nombre d'or (Fibonacci)

- **Règle des tiers** : divise une façade en tiers, place l'élément focal (porte, fenêtre, tour) sur une
  ligne de tiers ou au tiers central — jamais collé en coin, pas toujours pile au centre d'une face plate.
- **Nombre d'or simplifié = suite de Fibonacci (3, 5, 8, 13, 21)** pour les ratios d'empreinte : si le petit
  côté = **5**, fais le grand = **8** ; si un côté = **13**, l'autre = **21**. Ces paires « sonnent » justes
  sans mesurer φ (≈1,618). S'applique aussi en vertical (mur de 5 sous une tour de 8).

## 5. Pente de toit (rise:run)

| Style | Pente | Lecture |
| --- | --- | --- |
| Méditerranéen / désert | **1:3 à 1:4** (douce) ou terrasse plate | climat chaud |
| Médiéval / cottage standard | ~**1:1** (45°, stairs pleines) | défaut |
| Médiéval raide / nordique / gothique | **> 1:1** (1,5–2:1) | évacue la neige, dramatique, climat froid |

## 6. Arches (nombres porteurs)

| Type | Largeur:Hauteur | Portée | Note |
| --- | --- | --- | --- |
| Plein cintre (romain) | **1:1** | 7–21 | largeur = diamètre du cercle |
| Segmentaire (basse) | **3:2 à 2:1** plus large que haute | passages bas | |
| Brisée (gothique) | **2:1** (hauteur ≈ 2× base) | nefs | vertical dramatique |

- **Largeur de pilier ≥ 1/5 de la largeur d'arche** (arche de 15 → piliers ≥ 3).
- **Espacement d'arcade** : une arche de 20 sur des entraxes de ~20–25.
- Petites arches (3–7) : « monter 1, rentrer 1 » répété pour centrer. Grandes : générateur de cercle (Plotz)
  + lissage stairs/slabs. **Superposer 2–3 blocs de profondeur** pour l'ombre.

## 7. Fenêtres, portes, pièces

- **Porte** : 1×2 (échelle humaine). Entrée grandiose : 3×4–5.
- **Rythme de fenêtres** : module régulier (toutes les 3–5 cases de mur), **même espacement** sur toute la
  façade ; opening centré dans sa travée.
- **Pièces** : 5×5 typique ; grande 7×9–11×11 ; grand hall jusqu'à 20×30.

---
**À retenir** : impair = centre vrai ; pair = pour les paires/grilles/moderne ; murs 4-5-6 ;
ratios Fibonacci (5↔8, 13↔21) ; arches superposées en profondeur. Voir [`couleurs-et-palettes.md`](couleurs-et-palettes.md)
et [`../03-techniques/formes-et-courbes.md`](../03-techniques/formes-et-courbes.md).
