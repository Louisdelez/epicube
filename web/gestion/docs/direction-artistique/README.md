# 🎨🎵 Bible de Direction Artistique — Epicube Gestion

> **Objet** : tout l'habillage **visuel, sonore et musical** de l'application web Epicube Gestion — **PAS** les textures de blocs/items Minecraft (déjà embarquées), mais **TOUT LE RESTE** : fonds, illustrations d'écrans, bannières d'onglets, vignettes de bâtiments (fermes/usines/véhicules/entrepôts…), portraits de mascotte, écrans spéciaux, musiques de fond, ambiances, jingles et sons d'interface. But : **rendre le jeu vivant, cohérent et habité**.
>
> **Chaque asset a son prompt prêt-à-l'emploi** : images générées avec **ChatGPT / GPT-image (DALL·E)**, musiques avec **Suno**. Copier-coller, générer, post-traiter, intégrer.

---

## Comment utiliser cette bible

1. **Lis d'abord le socle** (`00-fondamentaux/`) : la vision « Atelier voxel chaleureux », la charte visuelle, la charte sonore « Radio de la Mine », et surtout **`04-style-anchors-et-conventions.md`** — l'**ancre de style** et la **persona Suno** à coller devant chaque prompt, plus les conventions de nommage de fichiers.
2. **Génère les assets** en suivant les fichiers de prompts (`02-assets-images/`, `03-assets-audio/`). Chaque prompt est autonome : il rappelle l'ancre + donne le corps spécifique.
3. **Post-traite** (détourage transparence, trim des boucles) et **intègre** en suivant `04-integration/`.

> ⚠️ **Règle d'or de cohérence** : ne jamais générer un asset sans coller l'**ANCRE DE STYLE** correspondante en tête du prompt. C'est ce qui fait qu'un set de 100 images « tient » au lieu de paraître bricolé.

---

## Arborescence

```
docs/direction-artistique/
├── README.md                          ← vous êtes ici
│
├── 00-fondamentaux/                    ← LE SOCLE (à lire en premier)
│   ├── 01-vision-da-signature.md       Vision « Atelier voxel chaleureux » + audio « Radio de la Mine »
│   ├── 02-charte-visuelle.md           Palette, formes, lumière, profondeur, registres, cohérence
│   ├── 03-charte-sonore.md             Palette d'instruments, mix/loudness, formats web, WebAudio
│   └── 04-style-anchors-et-conventions.md  ★ ANCRE image + PERSONA Suno + nommage de fichiers
│
├── 01-references/                      ← la recherche (le « pourquoi »)
│   ├── 01-direction-visuelle.md        Synthèse DA visuelle (Two Point, Balatro, Anno, Frostpunk…)
│   ├── 02-sound-design-musique.md      Synthèse audio (Factorio, Two Point, Frostpunk, idle…)
│   └── 03-prompting-ia.md              Méthodologie DALL·E / GPT-image + Suno
│
├── 02-assets-images/                   ← PROMPTS IMAGE (ChatGPT/DALL·E), un par asset
│   ├── 00-index-assets-images.md       Table de TOUS les assets image + chemins + statut
│   ├── 01-identite-mascotte.md         Le « Contremaître » + 6 expressions, logo, favicon
│   ├── 02-ecrans-speciaux.md           Login, chargement, rapport hors-ligne, victoire, faillite
│   ├── 03-fonds-zones.md               Fonds ambiants des 7 zones de minage
│   ├── 04-bannieres-onglets.md         En-tête illustré pour chaque onglet
│   ├── 05-vignettes-entites.md         Machines, usines, fabrique, entrepôts, logements, confort, véhicules, R&D, pioches
│   ├── 06-ferme.md                     Champs, élevage, fermes à mobs
│   ├── 07-ville-concurrence-contrats.md  Ville par niveau, écussons concurrents, clients
│   └── 08-evenements-icones.md         Icônes illustrées des événements majeurs
│
├── 03-assets-audio/                    ← PROMPTS AUDIO (Suno) + spec SFX
│   ├── 00-index-assets-audio.md        Table de TOUS les assets audio + chemins + statut
│   ├── 01-musiques-suno.md             Thème principal + couches d'intensité + ambiances de zones + écrans
│   ├── 02-jingles-stingers-suno.md     Victoire, jalon, nouveau jour, event +/-, faillite
│   └── 03-sfx-ui.md                    Table action→son (tap, vente, achat, alerte…) + spec
│
└── 04-integration/                     ← intégrer dans l'app
    ├── 01-plan-technique.md            Bus WebAudio, ducking, Page Visibility, formats, points d'ancrage code
    ├── 02-pipeline-production.md       Ordre de prod, post-traitement, nommage, versionning
    └── 03-checklist.md                 Checklist d'avancement asset par asset
```

---

## En une phrase

> **Un atelier de mineur chaleureux vu en diorama isométrique, indigo profond réchauffé d'ambre-or, où les seuls pixels durs sont les blocs eux-mêmes — animé d'un juice qui pétille à chaque trouvaille, bercé par la « Radio de la Mine », et guidé par un contremaître attachant.**

---

*Statut : v1 — 2026-06-16. Bible de référence ; les prompts sont prêts à générer. Voir `04-integration/03-checklist.md` pour le suivi de production.*
