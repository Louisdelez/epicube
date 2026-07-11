# Principes de design — les lois universelles

> Le fossé pro/amateur **n'est pas le concept**, c'est l'**exécution** : profondeur, palette disciplinée,
> variété de silhouette, lumière en couches, raccord au terrain.

## 1. Échelle & proportion
- **1 bloc = 1 m³** (canon Mojang). Steve ≈ **1,8 bloc** ; ligne d'yeux ~1,6 ; porte 1×2.
- **Échelle humaine** : pièces 4-5 de haut, portes 1×2, pièces 5×5 → maisons crédibles.
- **Monumental** : **exagère volontairement** (halls 6-10+, portes 3×5+, trônes 20×30, tours plus hautes que
  nécessaire) pour signaler le pouvoir/l'importance.
- **Build inside-out** : décide le programme (pièces, tailles) **d'abord**, puis enveloppe la coque. Évite la
  coquille géante vide.

## 2. « Jamais de mur plat »
Le mur d'un seul bloc plat = tell n°1 d'amateur. Antidotes : variation de blocs (jitter), encastrer/saillir
tous les 3-4 blocs, piliers/poutres verticaux tous les 3-5. → cf. [`../03-techniques/profondeur-et-relief.md`](../03-techniques/profondeur-et-relief.md).

## 3. Détail à hauteur d'œil
Concentre le détail **à/sous le niveau des yeux (~0-3 blocs)** où le joueur regarde. Les hauts de murs et toits
peuvent être plus simples. Ne gaspille pas de détail là où on ne le voit pas ; ne laisse pas nu ce qu'on voit.

## 4. Construire en PASSES (le pipeline standard)
1. **Références** — rassemble des refs du thème ; choisis la palette **avant** de poser un bloc.
2. **Masse / block-out** — rough toute la forme en 1 bloc placeholder (ou wool) pour tester silhouette, échelle,
   proportion **avant** de détailler. Vérifie les ratios (Fibonacci) et l'échelle à hauteur d'œil.
3. **Coque** — murs, hauteurs d'étage, forme de toit, ouvertures.
4. **Détail** — palette, profondeur (encastrer/saillir tous les 3-4), trims, greebling, densité à hauteur d'œil.
5. **Lumière** — éclairage (caché sous tapis/dalles pour une ambiance propre ; chaud vs froid selon l'humeur).
6. **Paysage** — chemins (coarse_dirt, podzol, terracotta brun, boutons-cailloux), arbres custom (battent le
   bonemeal), intégration au terrain, cadrage d'avant-plan, espace négatif.

## 5. WorldEdit vs main
| WorldEdit pour | Main pour |
| --- | --- |
| Masse & gros solides (`//set`, `//walls`) | Détaillage, trims, jitter, caractère |
| Terrain / brushes / lissage | Tout ce qui se lit à hauteur d'œil |
| Copier/coller modules répétés (arcades, tours) | Asymétrie, aléatoire « vécu » |
| Schematics & swaps (`//replace`) | Passe finale de polish |

**Sécurité** : travaille d'abord en **monde de staging** ; vérifie deux fois la sélection ; **sauve un schematic
avant le paste final** ; colle les gros builds **par sections** (district/couche).

## 6. Les autres lois
- **Nombres impairs** par défaut (centre vrai) → [`nombres-et-proportions.md`](nombres-et-proportions.md).
- **60-30-10** + palette 5-6 blocs → [`couleurs-et-palettes.md`](couleurs-et-palettes.md).
- **Point focal + lignes de vue + silhouette variée** → [`orientation-composition.md`](orientation-composition.md).
- **Lumière en couches** → [`../03-techniques/lumiere.md`](../03-techniques/lumiere.md).
- **Toujours vérifier visuellement** (BlueMap) après chaque passe.
