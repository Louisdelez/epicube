# 06 — Ferme : champs, élevage, fermes à mobs

> Vignettes iso 3/4 des entités agricoles de Epicube Gestion. Trois séries : **cultures** (parcelles cultivées), **ranches** (petit bâtiment + animaux cubiques), **fermes à mobs** (structures sombres type donjon voxel). Toutes partagent le même angle iso 3/4 top-down, la même lumière haut-gauche, la même palette cozy-voxel. Vignettes détourées (fond transparent), 1024×1024, sujet centré. Jamais de texte ; mobs **génériques** (jamais « Minecraft » → voxel/blocky/cubic).

---

## Série A — Champs / cultures

`art/farm/crop-<x>.png` · vignette iso 3/4 d'une **parcelle voxel labourée** avec la culture qui pousse en rangées cubiques. Même gabarit de parcelle (terre labourée brun foncé, sillons cubiques réguliers, petit liseré bois optionnel), seul le végétal change. **Un** détail vivant par vignette (une abeille, une goutte de rosée, un brin penché).

### Template commun (corps de prompt)
- **Usage** : vignette d'entité « champ cultivé » dans l'onglet Ferme.
- **Format** : 1024×1024, fond transparent, vue iso 3/4 top-down, sujet centré.
- **Quality** : haute qualité, rendu propre, cohérent avec la série.
- **Asset type** : `isometric 3/4 top-down view, single farm plot centered`.
- **Key details** : square plowed voxel field, neat cubic furrows of dark tilled soil, the crop growing in tidy cubic rows; optional thin timber border frame; one small living detail.

### Variantes

| Fichier | Culture | Détails spécifiques (Key details) |
|---|---|---|
| `art/farm/crop-wheat.png` | Blé | tall golden voxel wheat stalks in rows, amber-gold ripe ears swaying slightly |
| `art/farm/crop-carrot.png` | Carotte | leafy green voxel tops in rows, orange carrot cubes peeking from the soil |
| `art/farm/crop-potato.png` | Pomme de terre | low bushy green voxel foliage, a couple of unearthed beige potato cubes on the soil |
| `art/farm/crop-beetroot.png` | Betterave | deep-red voxel beet roots with green leafy tops in rows |
| `art/farm/crop-sugarcane.png` | Canne à sucre | tall slender pale-green voxel cane stalks in vertical rows beside a thin water channel |
| `art/farm/crop-pumpkin.png` | Citrouille | sprawling green voxel vines with a few chunky orange pumpkin cubes |
| `art/farm/crop-cocoa.png` | Cacao | a small voxel jungle-wood post with brown cocoa pod cubes growing on it |
| `art/farm/crop-netherwart.png` | Verrues du nether | dark crimson-red voxel wart nubs growing on a patch of warm reddish soul-soil, slightly eerie warm glow |

### Prompt exact — `art/farm/crop-wheat.png`
```
STYLE ANCHOR — Epicube Gestion "cozy voxel workshop":
cozy voxel game art, blocky cubic shapes, soft low-poly 3D render with gentle bevels and soft
ambient occlusion, hand-crafted indie tycoon aesthetic. Warm cozy-industrial palette: deep indigo
base (#0a0d3a, #1e2353), miner's-lantern amber-gold key light (#f0c040), with timber brown
(#6b4a2b), copper (#c8772e), iron grey (#5a5f66), cool indigo stone (#3a4060); blurple (#5865f2)
rim/bounce light. Single warm directional light from the upper-left, soft shadows falling
lower-right, gentle ambient occlusion. Rounded soft geometry, chunky readable shapes, matte
materials. NOT photorealistic, NO thick black outlines, NO neon, NO bright saturated red unless a
crisis is requested, NO text, NOT Minecraft (say "voxel/blocky/cubic").

Subject: a small cozy cultivated wheat field, one tidy farm plot.
Asset type: isometric 3/4 top-down view, single farm plot centered.
View: isometric 3/4 top-down, fixed camera height matching the farm series.
Key details: square plowed voxel field with neat cubic furrows of dark tilled soil; tall golden
voxel wheat stalks growing in tidy cubic rows, amber-gold ripe ears swaying slightly; thin timber
border frame; one small living detail (a single bee hovering).
Palette: timber brown soil (#6b4a2b), amber-gold ripe wheat (#f0c040, #f2c14e), with cool indigo
shadow tones (#3a4060); blurple bounce light (#5865f2).
Lighting: single warm amber directional light from the upper-left, soft shadows lower-right, gentle
ambient occlusion in the furrows.
Background: fully transparent, no scenery, subject centered.
Format: 1024x1024 square.
Constraints: NO text, NO thick black outlines, NO neon, NOT Minecraft (voxel/blocky/cubic), matte
materials, chunky readable shapes.
```
*(Pour les 7 autres cultures : reprendre ce prompt à l'identique, remplacer la ligne **Subject** et la clause crop des **Key details** par la colonne « Détails spécifiques » du tableau, adapter la **Palette** à la couleur dominante de la culture. Tout le reste — ancre, vue, lumière, background, format, contraintes — reste inchangé.)*

**Post-traitement** : détourer en transparence ; exporter PNG puis WebP ; vérifier que l'angle iso et la direction d'ombre (bas-droite) sont identiques sur les 8 cultures avant intégration.

---

## Série B — Élevage / ranches

`art/farm/ranch-<x>.png` · petit **bâtiment d'élevage + animaux voxel mignons** dans un enclos en bois. Même gabarit : un petit abri/grange cubique à toit biseauté, une clôture de bois, 2–3 animaux cubiques arrondis. Animaux **mignons**, jamais réalistes ni effrayants. **Un** détail vivant (foin, abreuvoir, plume qui tombe).

### Template commun (corps de prompt)
- **Usage** : vignette d'entité « ranch » dans l'onglet Ferme.
- **Format** : 1024×1024, fond transparent, vue iso 3/4 top-down, sujet centré.
- **Quality** : haute qualité, rendu propre, cohérent avec la série.
- **Asset type** : `isometric 3/4 top-down view, single small ranch building with animals, centered`.
- **Key details** : a small cubic timber barn/shelter with a soft beveled roof, a low wooden fence enclosure, two or three cute rounded voxel animals; one small living detail (hay bale, water trough).

### Variantes

| Fichier | Ranch | Animaux (Key details) |
|---|---|---|
| `art/farm/ranch-chicken.png` | Poulailler | a tiny timber henhouse with a perch, two or three cute white/brown voxel chickens, a few scattered straw cubes |
| `art/farm/ranch-pig.png` | Porcherie | a low timber pigsty, two or three plump pink voxel pigs, a small mud patch |
| `art/farm/ranch-sheep.png` | Bergerie | an open timber sheepfold, two or three fluffy cream voxel sheep, a small grassy patch |
| `art/farm/ranch-cow.png` | Étable | a small timber cowshed, one or two brown-and-white voxel cows, a hay bale and trough |
| `art/farm/ranch-rabbit.png` | Clapier | a stacked timber rabbit hutch, two or three tiny beige voxel rabbits, a few clover cubes |
| `art/farm/ranch-bee.png` | Rucher | a couple of cozy stacked timber-and-amber beehive boxes, several tiny voxel bees, a small flower patch, soft amber glow |

### Prompt exact — `art/farm/ranch-chicken.png`
```
STYLE ANCHOR — Epicube Gestion "cozy voxel workshop":
cozy voxel game art, blocky cubic shapes, soft low-poly 3D render with gentle bevels and soft
ambient occlusion, hand-crafted indie tycoon aesthetic. Warm cozy-industrial palette: deep indigo
base (#0a0d3a, #1e2353), miner's-lantern amber-gold key light (#f0c040), with timber brown
(#6b4a2b), copper (#c8772e), iron grey (#5a5f66), cool indigo stone (#3a4060); blurple (#5865f2)
rim/bounce light. Single warm directional light from the upper-left, soft shadows falling
lower-right, gentle ambient occlusion. Rounded soft geometry, chunky readable shapes, matte
materials. NOT photorealistic, NO thick black outlines, NO neon, NO bright saturated red unless a
crisis is requested, NO text, NOT Minecraft (say "voxel/blocky/cubic").

Subject: a cozy little chicken coop ranch with cute voxel chickens.
Asset type: isometric 3/4 top-down view, single small ranch building with animals, centered.
View: isometric 3/4 top-down, fixed camera height matching the farm series.
Key details: a small cubic timber henhouse with a soft beveled roof and a little perch, a low
wooden fence enclosure; two or three cute rounded white-and-brown voxel chickens; a few scattered
straw cubes; one small living detail (a single feather drifting down).
Palette: timber brown wood (#6b4a2b), warm amber-gold straw and trim (#f0c040), iron grey hinges
(#5a5f66), cool indigo shadow (#3a4060); blurple bounce light (#5865f2).
Lighting: single warm amber directional light from the upper-left, soft shadows lower-right, gentle
ambient occlusion under the roof and fence.
Background: fully transparent, no scenery, subject centered.
Format: 1024x1024 square.
Constraints: NO text, NO thick black outlines, NO neon, NOT Minecraft (voxel/blocky/cubic), cute
not realistic, matte materials, chunky readable shapes.
```
*(Pour les 5 autres ranches : reprendre ce prompt à l'identique, remplacer la ligne **Subject** et la clause animaux des **Key details** par la colonne « Animaux » du tableau. Garder timber brown comme matériau dominant du bâtiment ; ne faire varier que la couleur des animaux. Le rucher ajoute une douce lueur ambre. Tout le reste inchangé.)*

**Post-traitement** : détourer en transparence ; PNG puis WebP ; harmoniser la taille apparente du bâtiment et l'orientation de la clôture entre les 6 ranches.

---

## Série C — Fermes à mobs

`art/farm/mobfarm-<x>.png` · **structure sombre type donjon voxel** (chambre de spawn cubique, étais de pierre froide, grille/trémie de collecte), avec un mob voxel **reconnaissable mais générique**. Ambiance plus sombre / aventure, **mais toujours stylisée cozy** : pas de gore, pas de sang, pas d'horreur — juste un éclairage plus tamisé et une dominante pierre-indigo. Une lueur ambre de lanterne maintient le lien avec la marque. **Un** détail vivant par vignette.

### Template commun (corps de prompt)
- **Usage** : vignette d'entité « ferme à mobs » dans l'onglet Ferme.
- **Format** : 1024×1024, fond transparent, vue iso 3/4 top-down, sujet centré.
- **Quality** : haute qualité, rendu propre, cohérent avec la série.
- **Asset type** : `isometric 3/4 top-down view, single small dungeon-style spawn chamber, centered`.
- **Key details** : a cubic cold-stone spawn chamber with indigo stone walls and timber support beams, a collection grate/hopper at the bottom, a small warm lantern for branding glow; one cute-but-generic voxel creature inside; dim moody but cozy (no gore, no blood).

### Variantes

| Fichier | Mob (générique) | Détails spécifiques (Key details) |
|---|---|---|
| `art/farm/mobfarm-zombie.png` | Mort-vivant générique | a blocky green-skinned humanoid voxel creature, droopy posture, friendly-blocky not gory |
| `art/farm/mobfarm-skeleton.png` | Squelette générique | a blocky bone-white voxel skeletal figure holding a stubby bow, stylized not scary |
| `art/farm/mobfarm-creeper.png` | Créature explosive générique | a tall green mottled voxel creature with a simple frowny face, cute-menacing |
| `art/farm/mobfarm-blaze.png` | Élémentaire de feu générique | a floating voxel fire-spirit of golden-amber rods with a soft warm glow, warmer lighting |
| `art/farm/mobfarm-enderman.png` | Grande créature des ombres générique | a tall slender dark-indigo voxel figure with faint violet glowing eyes, calm |
| `art/farm/mobfarm-shulker.png` | Créature-coffre générique | a cubic shell-box voxel creature in pale teal-purple that peeks open, sits on a stone ledge |
| `art/farm/mobfarm-spider.png` | Araignée générique | a blocky charcoal-purple eight-legged voxel critter with two soft dim reddish eyes, friendly-chunky, not scary |
| `art/farm/mobfarm-slime.png` | Slime générique | a translucent lime-green cubic jelly voxel blob, soft and bouncy with a gentle wobble, a tiny cute face |
| `art/farm/mobfarm-magma.png` | Cube de lave générique | a cubic basalt voxel creature, dark stone blocks cracked with warm amber-orange glowing seams (warmer lighting, like the blaze) |
| `art/farm/mobfarm-guardian.png` | Gardien aquatique générique | a floating spiky cubic voxel sea-creature in teal-cyan with one big calm eye and a faint cyan glow, aquatic |
| `art/farm/mobfarm-phantom.png` | Phantom générique | a flat membranous pale blue-grey voxel flyer with thin cubic wings, ghostly but soft, faint glow, calm |
| `art/farm/mobfarm-drowned.png` | Noyé générique | a blocky teal-tinted waterlogged voxel humanoid with a few seaweed bits, damp look (NOT gory, NO blood), stylized |
| `art/farm/mobfarm-ghast.png` | Ghast générique | a large soft white cubic floating voxel creature with droopy cube-tentacles underneath and a sleepy calm face, gentle |
| `art/farm/mobfarm-wither.png` | Mini-boss squelette générique | a darker three-headed blocky charcoal voxel skeletal figure with a faint blue-grey glow, slightly imposing but stylized cozy, NO gore, NO red |

### Prompt exact — `art/farm/mobfarm-zombie.png`
```
STYLE ANCHOR — Epicube Gestion "cozy voxel workshop":
cozy voxel game art, blocky cubic shapes, soft low-poly 3D render with gentle bevels and soft
ambient occlusion, hand-crafted indie tycoon aesthetic. Warm cozy-industrial palette: deep indigo
base (#0a0d3a, #1e2353), miner's-lantern amber-gold key light (#f0c040), with timber brown
(#6b4a2b), copper (#c8772e), iron grey (#5a5f66), cool indigo stone (#3a4060); blurple (#5865f2)
rim/bounce light. Single warm directional light from the upper-left, soft shadows falling
lower-right, gentle ambient occlusion. Rounded soft geometry, chunky readable shapes, matte
materials. NOT photorealistic, NO thick black outlines, NO neon, NO bright saturated red unless a
crisis is requested, NO text, NOT Minecraft (say "voxel/blocky/cubic").

Subject: a cozy-dungeon mob farm with a friendly generic undead voxel creature.
Asset type: isometric 3/4 top-down view, single small dungeon-style spawn chamber, centered.
View: isometric 3/4 top-down, fixed camera height matching the farm series.
Key details: a cubic cold-stone spawn chamber with cool indigo stone walls and timber support
beams, a collection grate/hopper at the bottom; inside, one blocky green-skinned humanoid voxel
creature with a droopy friendly posture (blocky, NOT gory, NO blood); a small warm miner's lantern
hanging for branding glow; one small living detail (a falling dust mote in the lantern light).
Palette: cool indigo stone (#3a4060), timber brown beams (#6b4a2b), iron grey grate (#5a5f66),
warm amber lantern glow (#f0c040); blurple ambient bounce (#5865f2).
Lighting: dim moody but cozy; the single warm amber lantern from the upper-left is the key light,
soft shadows lower-right, gentle ambient occlusion in the chamber corners.
Background: fully transparent, no scenery, subject centered.
Format: 1024x1024 square.
Constraints: NO text, NO thick black outlines, NO neon, NO gore, NO blood, NOT Minecraft
(voxel/blocky/cubic), stylized cozy not horror, matte materials, chunky readable shapes.
```
*(Pour les 13 autres fermes à mobs : reprendre ce prompt à l'identique, remplacer la ligne **Subject** et la clause créature des **Key details** par la colonne « Détails spécifiques » du tableau. Garder la chambre de pierre-indigo + lanterne ambre identique partout ; ne faire varier que le mob. Le « blaze » et le « magma » justifient un éclairage plus chaud (ambre-orangé), le « guardian » un accent cyan, le « ghast » un blanc doux, l'« enderman » des yeux violets discrets. Conserver « no gore, no blood, cozy not horror » sur toutes — y compris le « wither » (charcoal/bleu-gris, jamais rouge).)*

**Post-traitement** : détourer en transparence ; PNG puis WebP ; vérifier que la dominante pierre-indigo et la lueur ambre de lanterne sont cohérentes sur les 6, et que le rendu reste « aventure cozy », jamais gore.

---

### Récap fichier 06
- **8** cultures (`crop-*`) + **6** ranches (`ranch-*`) + **6** fermes à mobs (`mobfarm-*`) = **20 assets**, tous dans `art/farm/`.
