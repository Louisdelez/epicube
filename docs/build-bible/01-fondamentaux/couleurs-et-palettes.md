# Couleurs & palettes — la théorie qui sépare pro/amateur

## 1. La règle 60-30-10 (l'épine dorsale)

Répartis la palette en **% de surface visible** :
- **60 % bloc dominant / « de masse »** — le matériau principal, donne l'ambiance.
- **30 % bloc secondaire** — trims, cadres, accents structurels, contraste.
- **10 % bloc « pop » / détail** — l'accent qui attire l'œil (lumière chaude, cuivre, couleur vive).

> Exemple pro : `gray_concrete` 70 % + `black_concrete` 20 % (ancre) + `orange_concrete` 10 % (« fait vibrer »).
> Méditerranéen : ~90 % primaire (sandstone/quartz) + 10 % accent (dark_oak).

**Cohésion** : 5-6 familles de blocs compatibles = intentionnel ; **15 bois différents = chaos**. Choisis la
palette **AVANT** de poser un bloc.

## 2. Blocs de « masse » vs blocs de « détail »

- **Masse (les 60 %)** : peu texturés, utilisés en volume (concrete, stone_bricks, planks, deepslate). Ils
  définissent la masse et l'ombre.
- **Détail** : stairs, slabs, walls, trapdoors, chains, lanterns, copper, glass — à hauteur d'œil, parcimonie.
  C'est **là que vit le pop 10 %**.

## 3. Chaud vs froid

| | Chaud | Froid |
| --- | --- | --- |
| Ambiance | cosy, rustique, désert, feu | magie, tech, glace, mystère, End |
| Blocs | oak, jungle, acacia, terracotta (rouge/orange/jaune), bricks, sandstone, copper | deepslate, andesite, blue/cyan concrete, prismarine, quartz, ice, purpur, warped |

> **Contraste classique** : bois chauds (oak/jungle) **contre** pierres froides (deepslate/andesite).

## 4. Contraste de TEXTURE vs contraste de COULEUR

Deux leviers indépendants :
- **Couleur** = teinte/valeur différente (blanc vs noir, oak vs deepslate).
- **Texture** = même couleur, surface différente (smooth_concrete vs cobblestone vs bricks).

Les pros gardent un build monochrome/moderne intéressant via le **contraste de texture** (smooth_sandstone →
cut_sandstone → chiseled_sandstone) sans ajouter de couleur. Le **concrete** est lisse/peinture (moderne,
accents) ; la **wool** est texturée tissu (intérieurs cosy).

## 5. Dégradés ordonnés (valeur claire → foncée)

**Niveaux de gris (concrete)** : white → light_gray → gray → black

**Pierre → deepslate « base mouillée »** : stone_bricks → stone → cobblestone → tuff → basalt →
smooth_basalt → cobbled_deepslate *(parfait pour un pied de mur qui touche l'eau)*

**Famille deepslate (jitter de texture, même ambiance)** : deepslate · cobbled_deepslate · polished_deepslate ·
deepslate_bricks · cracked_deepslate_bricks · deepslate_tiles · cracked_deepslate_tiles · chiseled_deepslate

**16 teintes** (concrete/wool/terracotta, ordre des teintures) : white, light_gray, gray, black, brown, red,
orange, yellow, lime, green, cyan, light_blue, blue, purple, magenta, pink.
→ concrete = saturé/vif ; terracotta = mat/terreux (dégradés chauds) ; wool = texture douce.

## 6. À ÉVITER (ça clashe)

- Trop de **bois différents** (surtout en moderne) → chaotique.
- **Concrete vif + terracotta mat** de teintes qui se battent, sans neutre médiateur.
- **Monochrome pur** sans variation → tue la profondeur (ajoute au moins du texture-jitter).
- **Cobblestone partout** sans secondaire = le look débutant gris-plat.

> Palettes prêtes par ambiance (block IDs) : [`../07-reference/bibliotheque-palettes.md`](../07-reference/bibliotheque-palettes.md).
> Notre thème Epicube (tech indigo #5865f2) y figure.
