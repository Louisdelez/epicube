# 🌐 PLAN MAÎTRE — Refonte totale de Minecraft (A→Z, 100 %)

Plan **ultra-complet** pour transformer Minecraft de base en un **monde full unique** sur **Fabric 26.1.2** :
worldgen, biomes, **grottes**, **Nether**, **End**, structures, agriculture/cuisine, flore — **tout change**.
Couvre les **3 leviers** : **installer** des mods, **configurer** les mods, **créer** des mods/datapacks pour les trous.

> Doc de conception. Rien n'installé tant que tu ne le dis pas. S'appuie et **intègre** toute la recherche faite :
> [`../refaire-mods-26/`](../refaire-mods-26/) (ce qui existe en 26.1.2 + recréation), [`../nouveau-minecraft/`](../nouveau-minecraft/)
> (identité/déploiement), [`../worldgen-mods/`](../worldgen-mods/) (catalogue), [`../build-bible/`](../build-bible/) (outils de build).

## 🗂️ Arborescence du plan
```
plan-refonte-totale/
├── README.md                    ← (ce fichier) vue A→Z + les 6 phases + index
├── 00-vision-decisions.md       scope, version 26.1.2, thème/piliers, ce qui change vs reste
├── 01-stack-mods-complet.md     LA liste finale (install) : mods + versions + deps + load order, TOUTES dimensions+caves
├── 02-config-mods.md            configurer/dé-conflicter : poids biomes, combos, spacing structures, perf
├── 03-creation-mods.md          CRÉER : datapacks (Deep Dark, mineshafts, biomes/structures) + mod Polymer "Epicube Harvest" + recettes
├── 04-monde-worldgen.md         seed, world-border, Continents, pré-génération, datapacks, spawn
├── 05-deploiement.md            instance de test, ordre d'install, validation, go-live, backup/rollback
├── 06-performance.md            C2ME/Lithium/FerriteCore/ModernFix, JVM/RAM, Chunky, server.properties
└── 07-roadmap-checklist.md      la timeline phasée + checklist maître de fin
```

## 🧭 Le plan en 6 PHASES (vue A→Z)

### Phase 0 — Décider & préparer
Version **26.1.2** (confirmée — cf. 00), **thème** (« The Last City » reco), **backup** de la prod, **instance de test** séparée.

### Phase 1 — Installer le stack qui EXISTE (le gros du travail = 80 %)
Worldgen (Tectonic+Terralith), grottes (Worlium+Infinity Cave), Nether (Incendium), End (Nullscape), biomes (BoP),
structures (Towns&Towers+Dungeons and Taverns+Repurposed+Structory), bouffe (Croptopia+Farmer's Delight), flore, libs.
→ [`01-stack-mods-complet.md`](01-stack-mods-complet.md).

### Phase 2 — Configurer & dé-conflicter
Poids des biomes (TerraBlender/Biolith), combo Terralith+Tectonic, conflit Worlium↔Terralith (à tester), spacing des
structures, perf (C2ME/Lithium). → [`02-config-mods.md`](02-config-mods.md) + [`06-performance.md`](06-performance.md).

### Phase 3 — Créer ce qui MANQUE (les trous → « de 0 »)
Datapacks : **Deep Dark / dimension sculk** (Deeper&Darker absent), **overhaul mineshaft** (YUNG's absent), biomes/structures
maison. Mod **Polymer « Epicube Harvest »** (crops/food custom, clients vanilla). Datapack **recettes/loot liantes** (cohésion).
→ [`03-creation-mods.md`](03-creation-mods.md).

### Phase 4 — Monde & identité
Seed figée, world-border, **Continents** (spawn-île), pré-génération (Chunky), spawn/hub, **resource pack + MOTD + branding**
(FancyMenu/Polymer). → [`04-monde-worldgen.md`](04-monde-worldgen.md).

### Phase 5 — Déployer & basculer
Valider sur l'instance de test (exploration, caves, structures, craft, perf), **go-live** (bascule systemd), surveiller,
**rollback** prêt. → [`05-deploiement.md`](05-deploiement.md).

### Phase 6 — Polir & itérer
Quêtes/onboarding léger, équilibrage, contenu maison ajouté au fil de l'eau, sauvegardes auto.

## ⚖️ Les 3 leviers (résumé)
| Levier | Pour | Effort |
| --- | --- | --- |
| **Installer** (Phase 1-2) | ~80 % du contenu existe déjà en 26.1.2 | moyen (download + config + test) |
| **Configurer** (Phase 2) | dé-conflicter, équilibrer, optimiser | moyen (fichiers config + pré-gen) |
| **Créer** (Phase 3) | les ~3 trous (Deep Dark, mineshafts, contenu 100 % maison) | élevé mais ciblé (datapack + Polymer, on a le pipeline) |

## 🎯 Principe directeur
1. **Installer d'abord** ce qui existe (le maximum) — ne pas réinventer.
2. **Configurer** pour que ça forme un tout cohérent (1 famille, poids équilibrés, perf OK).
3. **Créer** seulement les trous réels + la **colle** (recettes/loot/identité) qui fait « nouveau jeu ».
4. **Monde neuf**, pré-gen, **tester avant prod**, **toujours un rollback**.
