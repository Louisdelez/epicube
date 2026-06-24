# 🔧 Porter / recréer les mods pour 26.1.2

On **reste sur 26.1.2**. Doc de recherche/conception. Rien n'est codé/installé tant que tu ne le dis pas.

## 🚨 CORRECTION (recherche CurseForge approfondie)
La 1ʳᵉ recherche (Modrinth-only) était **trompeuse** : **26.1.2 est en réalité très bien fourni**. La plupart du
contenu voulu **existe déjà** et **s'installe direct** — voir **[`07-disponible-26x.md`](07-disponible-26x.md)** ⭐.
- **Croptopia EXISTE en 26.1.2** (`croptopia-fabric-26.1.2-4.3.1.jar`, CurseForge) → **on l'installe, c'est tout.**
  *(CurseForge affiche « MIT » à tort ; l'upstream est ARR — mais **pour USER un mod, la licence n'importe pas**.)*
- **Biomes O' Plenty** aussi (CF, 26.1.2). + **Tectonic (MIT)**, Terralith, Continents, Towns & Towers, Dungeons and
  Taverns, Farmer's Delight Refab, etc. — **tous sur 26.1.2**.
- **Réellement absents** (→ substituts dans 07) : **Regions Unexplored, BYG, When Dungeons Arise, CTOV, Nature's
  Spirit, suite YUNG's**.

→ **Conclusion : porter/recréer n'est PLUS la voie principale.** On **installe** ce qui existe (07), et on **recrée**
(ce doc, 03-06) **seulement** pour du contenu 100 % maison ou pour remplacer un manquant précis sans bon substitut.

Voies de secours (pour les ~6 manquants) : **(1) forker+bump** un mod open-source, ou **(2) recréer** (datapack/Polymer).

## 🧠 Idée-force : la majorité du contenu est faisable SANS porter de mod
Beaucoup de ce contenu est **du datapack** (tolérant aux versions) ou **du Polymer** (qu'on maîtrise déjà) :

| Contenu | Voie sur 26.1.2 | Portage d'un mod nécessaire ? |
| --- | --- | --- |
| **Biomes** (terrain, flore vanilla) | **datapack** `worldgen/biome` + features + injection | souvent **non** (datapack pur) ; framework Java seulement si injection avancée |
| **Structures** (villages, donjons, ruines) | **datapack** `worldgen/structure` + jigsaw + `.nbt` | **non** (Towns & Towers, Dungeons and Taverns SONT des datapacks) |
| **Cultures + aliments + plantes** (Croptopia-like) | **mod Polymer** (blocs/items custom servis aux clients vanilla) + recettes/loot datapack | **oui** mais **on le code nous-mêmes** (on fait déjà cargo/aegis en Polymer) |
| **Recettes / loot / tags** | **datapack** pur | non |

→ Conclusion : on **n'a pas besoin de porter Croptopia** ; on **recrée** un pack « Epicube Harvest » en **Polymer**
(crops/food, clients vanilla OK) + des **datapacks** pour biomes/structures. C'est **plus propre, sous notre contrôle,
et nativement 26.1.2**.

## 🗂️ Arborescence
```
refaire-mods-26/
├── README.md                       ← (ce fichier) stratégie : porter vs recréer, datapack-first, Polymer
├── 01-statut-opensource.md         licences/repos/activité des mods + libs ; ce qu'on a le DROIT de forker
├── 02-strategie-portage.md         par mod : fork-and-bump vs recréer vs bloqué (licence) ; API 1.21.1→26.x
├── 03-recreer-biomes.md            biomes en datapack (JSON worldgen, features, injection, surface rules)
├── 04-recreer-structures.md        structures en datapack (jigsaw, template_pool, .nbt, processors)
├── 05-recreer-contenu-polymer.md   mod Polymer "Epicube Harvest" : crops/food/plantes pour clients vanilla
├── 06-plan-build.md                plan phasé concret pour tout recréer sur 26.1.2 + outillage
└── 07-disponible-26x.md            ⭐ CE QUI EXISTE DÉJÀ en 26.1.2 (à installer) + substituts + stack prêt
```

> **Lire d'abord [`07-disponible-26x.md`](07-disponible-26x.md)** — il liste ce qui s'installe direct (la plupart).
> Les fichiers 03-06 (recréation) ne servent que pour les ~6 mods réellement absents ou du contenu maison.

## ⚖️ Les 3 verdicts possibles par mod (cf. 02)
- **Fork-and-bump** : open-source + licence permissive/copyleft-OK + framework déjà sur 26.x → recompiler contre les
  mappings 26.1.2. Le plus rapide si dispo.
- **Recréer** : licence non-redistribuable, ou code trop lié à une version, ou pas de source → on rebuild un
  équivalent (datapack + Polymer). Plus de travail mais **100 % à nous** et natif 26.1.2.
- **Bloqué** : licence interdit la redistribution **et** recréer n'a pas de sens (rare).

## 🏗️ Nos atouts (on part pas de zéro)
- On **code déjà des mods Polymer** (cargo/aegis/revenant, `eu.pb4`) sur 26.1.2 → recréer crops/food en Polymer est dans nos cordes.
- On a un **pipeline de build headless** (datapack `/function`, `schem2func`, `mcbuild`) + **BlueMap** pour voir.
- On peut **générer les `.nbt`** de structures via nos outils (capture/headless), et émettre les JSON worldgen par script.

→ Voir aussi : [`../nouveau-minecraft/`](../nouveau-minecraft/) (le plan global) et [`../worldgen-mods/`](../worldgen-mods/) (le catalogue).
