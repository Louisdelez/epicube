# Aegis — Prompts de génération de textures

Doc des prompts d'IA pour générer les textures des blocs custom du mod **Aegis**.
Un prompt par **face distincte** ; quand plusieurs faces partagent la même texture, c'est indiqué.

## Spécifications globales (à respecter pour chaque image)

- **Format : carré 1:1, plein cadre, AUCUNE bordure, AUCUN cadre.** La texture doit remplir toute l'image, bord à bord.
- **Vue : face à plat, orthographique** (pas de perspective 3D, pas d'angle).
- **Style : texture de bloc type Minecraft, pixel-art net, formes lisibles, palette saturée.**
- **Faces latérales : seamless / tileable** (les bords gauche/droite et haut/bas doivent se raccorder).
- **Sans texte, sans logo, sans filigrane.** Éclairage uniforme.
- **Génération recommandée : 1024×1024**, puis réduction en **16×16** (ou 32×32) au plus proche voisin (nearest-neighbor) pour le rendu pixel.
- À placer ensuite dans `src/main/resources/assets/aegis/textures/block/<nom>.png` (je câblerai les modèles Polymer une fois les PNG prêts).

**Suffixe de style à coller à la fin de chaque prompt :**
> `flat orthographic block face, seamless tileable Minecraft-style texture, crisp clean pixel art, bold readable shapes, full-bleed square 1:1, no border, no frame, no text, no watermark, even flat lighting`

> ℹ️ Le **panneau solaire** = détecteur de lumière du jour **vanilla** → aucune texture à générer.

---

## 1) 🛡️ Bloc de Protection — pierre runique de lapis

| Face | Texture |
|---|---|
| Dessus | `protection_top.png` |
| 4 côtés + dessous | `protection_side.png` |

**`protection_top.png`** *(dessus)*
> Top-down view of an arcane ward stone: deep polished lapis-lazuli blue stone with a softly glowing cyan magic circle and a stylized protective shield sigil engraved in the center, scattered tiny gold flecks like real lapis, gentle inner cyan light. — *[suffixe de style]*

**`protection_side.png`** *(les 4 côtés + le dessous)*
> Side of an arcane ward stone block: polished sapphire-blue lapis bricks with thin vertically-running glowing cyan energy veins, small golden lapis specks, faint engraved runes, calm magical glow. — *[suffixe de style]*

---

## 2) 🧲 Bloc Champ de Force — projecteur d'énergie diamant

| Face | Texture |
|---|---|
| Dessus | `force_field_top.png` |
| 4 côtés | `force_field_side.png` |
| Dessous | `force_field_bottom.png` |

**`force_field_top.png`** *(dessus — l'émetteur)*
> Top of a force-field emitter block: a glowing white-cyan crystal lens core set into brushed steel, radiating concentric electric-blue energy rings outward, bright humming power glow. — *[suffixe de style]*

**`force_field_side.png`** *(les 4 côtés)*
> Side of a force-field projector block: brushed pale diamond-blue metallic panel with vertical glowing cyan energy conduits, small steel rivets, faint hexagonal force-shield shimmer overlay. — *[suffixe de style]*

**`force_field_bottom.png`** *(dessous — la base)*
> Bottom of a force-field projector block: dark brushed steel anchor plate with corner bolts and a single dim cyan power node glowing in the center. — *[suffixe de style]*

---

## 3) 🔥 Bloc de Dégâts — piège de magma

| Face | Texture |
|---|---|
| Dessus | `damage_top.png` |
| 4 côtés + dessous | `damage_side.png` |

**`damage_top.png`** *(dessus — la surface dangereuse)*
> Top of a hazard damage block: cracked dark obsidian surface split by bright glowing molten orange-red lava veins forming a jagged radial warning pattern, small sharp basalt spikes, intense heat shimmer. — *[suffixe de style]*

**`damage_side.png`** *(les 4 côtés + le dessous)*
> Side of a hazard damage block: charred cracked black basalt with bright glowing lava cracks running through it, glowing embers, smoldering deep-orange light from within. — *[suffixe de style]*

---

## 4) ⚙️ Générateur — fourneau industriel

| Face | Texture |
|---|---|
| Avant (face) | `generator_front.png` |
| 3 côtés (gauche/droite/arrière) | `generator_side.png` |
| Dessus | `generator_top.png` |
| Dessous | `generator_bottom.png` |

**`generator_front.png`** *(face avant)*
> Front face of an industrial generator block: dark riveted gunmetal-iron machine panel with a glowing orange furnace grate showing burning flames inside, a small hinged fuel hatch and heat-vent slots, soot marks. — *[suffixe de style]*

**`generator_side.png`** *(gauche, droite, arrière)*
> Side of an industrial generator block: dark riveted gunmetal-iron panels with bolts, vertical cooling fins and pipes, faint glowing orange heat seams between plates. — *[suffixe de style]*

**`generator_top.png`** *(dessus)*
> Top of an industrial generator block: dark metal plate with a round exhaust chimney vent grate in the center, soot stains, a few glowing orange ember cracks. — *[suffixe de style]*

**`generator_bottom.png`** *(dessous)*
> Bottom of an industrial generator block: plain dark riveted iron plate with four corner bolts, slightly grimy. — *[suffixe de style]*

---

## 5) 🔋 Batterie — cellule d'énergie en cuivre

| Face | Texture |
|---|---|
| Dessus | `battery_top.png` |
| 4 côtés | `battery_side.png` |
| Dessous | `battery_bottom.png` |

**`battery_top.png`** *(dessus — les bornes)*
> Top of an energy battery block: oxidized copper plate with a central glowing terminal showing a plus and minus pole, surrounded by a ring of small glowing green charge LEDs. — *[suffixe de style]*

**`battery_side.png`** *(les 4 côtés)*
> Side of an energy battery block: weathered teal-and-orange copper casing with vertical glowing teal charge-level bars like a battery gauge, rivets, and a subtle embossed lightning-bolt symbol. — *[suffixe de style]*

**`battery_bottom.png`** *(dessous)*
> Bottom of an energy battery block: plain patinated copper base plate with corner bolts and a small metal contact pad in the center. — *[suffixe de style]*

---

## Récap des fichiers à générer (13 textures)

```
protection_top.png        protection_side.png
force_field_top.png       force_field_side.png       force_field_bottom.png
damage_top.png            damage_side.png
generator_front.png       generator_side.png         generator_top.png      generator_bottom.png
battery_top.png           battery_side.png           battery_bottom.png
```

## Activation des textures (le câblage est déjà fait ✅)

Le code est prêt : modèles JSON (`assets/aegis/models/block/*.json`), classe `TexturedAegisBlock`, et le resource pack auto Polymer. Il ne reste que 3 gestes une fois les 13 PNG générés :

1. **Place les PNG** dans `src/main/resources/assets/aegis/textures/block/`
   (noms exacts : voir le « Récap des fichiers » ci-dessus, ex. `protection_top.png`, `generator_front.png`…).
2. **Active l'interrupteur** : dans `src/main/java/ch/epicube/aegis/AegisBlocks.java`,
   passe `USE_CUSTOM_TEXTURES` de `false` à `true`.
3. **Rebuild + déploiement** (je m'en charge) → les vraies textures s'affichent pour les joueurs vanilla (resource pack envoyé automatiquement par Polymer).

Tant que `USE_CUSTOM_TEXTURES = false`, les blocs gardent leur rendu « bloc vanilla support » (lapis, diamant, magma…) — aucun risque sur le serveur live.

### Mapping face → fichier (rappel pour les modèles)
- **Protection** : up=`protection_top`, autres=`protection_side`
- **Champ de force** : up=`force_field_top`, down=`force_field_bottom`, côtés=`force_field_side`
- **Dégâts** : up=`damage_top`, autres=`damage_side`
- **Générateur** : up=`generator_top`, down=`generator_bottom`, **north=`generator_front`**, autres=`generator_side`
- **Batterie** : up=`battery_top`, down=`battery_bottom`, côtés=`battery_side`

> Note : le générateur a une face avant fixe (orientée nord). Si tu veux qu'il s'oriente selon la pose, je pourrai ajouter une propriété `facing` plus tard.
