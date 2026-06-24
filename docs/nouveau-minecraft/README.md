# 🌐 Nouveau Minecraft — refonte totale (worldgen + biomes + Croptopia + structures)

Plan **complet** et hiérarchisé pour transformer Minecraft de base en un **monde full unique** : génération
du monde refondue, biomes neufs, **Croptopia** (nourriture/plantes), structures, identité visuelle et de
contenu cohérente. **Doc de recherche/conception uniquement** — rien n'est installé tant que tu ne le dis pas.

> Cible serveur actuelle : **Minecraft 26.1.2 / Fabric**. ⚠️ Voir d'abord la **décision de version** ci-dessous —
> c'est LE choix fondateur de tout le projet.

## ⚠️ Le verrou n°1 : la VERSION (à trancher avant tout)

Le stack complet d'overhaul (**Croptopia, Terralith, Tectonic, biomes, structures, Sodium/Iris…**) **n'existe
PAS encore pour 26.1.2** (version trop récente — 0 build). Deux voies :

| Voie | Avantage | Coût |
| --- | --- | --- |
| **Rester en 26.1.2** | garde tes mods custom (revenant/cargo/aegis) + le monde actuel | **quasi aucun mod d'overhaul dispo** → projet impossible aujourd'hui |
| **Cibler 1.21.x stable (ex. 1.21.1)** ⭐ | **tout le stack existe** (Croptopia + biomes + worldgen + structures + shaders) | **porter** les mods Epicube + repartir d'un **monde neuf** |

→ Détail et recommandation chiffrée dans [`01-decision-version/`](01-decision-version/). **Sans ce choix, le reste ne sert à rien.**

## 🗂️ Arborescence

```
nouveau-minecraft/
├── README.md                         ← (ce fichier) vision + décision de version + index
├── 01-decision-version/
│   ├── version-cible.md              26.1.2 vs 1.21.x : matrice de dispo des mods, reco chiffrée
│   └── portage-epicube.md            porter revenant/cargo/aegis + réimporter le spawn sur la cible
├── 02-stack-mods/
│   ├── 00-modlist-complete.md        LA liste finale : mod + version exacte + dépendances + load order
│   ├── 01-worldgen-terrain.md        générateur de terrain (1 par dimension) + caves + Nether/End
│   ├── 02-biomes.md                  biomes (équilibrage TerraBlender/Biolith, include/exclude)
│   ├── 03-structures.md              villages/donjons/ruines (toutes server-side)
│   ├── 04-contenu-croptopia.md       Croptopia + farming/cuisine + recettes liantes
│   ├── 05-experience-ambiance.md     mobs, dimensions, QoL, ambiance (ce qui fait « nouveau jeu »)
│   └── 06-visuel-rendu.md            Sodium/Iris/shaders/DH + resource pack serveur
├── 03-monde/
│   ├── creation-monde.md             seed, world border, Continents, pré-génération (Chunky), datapacks
│   ├── config-worldgen.md            poids des biomes, surface rules, équilibrage
│   └── identite-unique.md            thème/piliers, curation include/exclude, branding, le spawn comme hub
└── 04-deploiement/
    ├── plan-installation.md          procédure pas-à-pas (le jour J)
    ├── migration-spawn.md            porter la ville-spawn via schematic / mcbuild
    └── sauvegarde-rollback.md        backups, instance de test, plan de retour arrière
```

## 🎯 Vision (résumé)
Un serveur où **dès le spawn**, tout est différent du Minecraft vanilla : terrain spectaculaire (montagnes
géantes, océans profonds), **biomes inédits**, **structures partout** (villages thématiques, donjons, ruines),
une **agriculture/cuisine riche** (Croptopia + farming), une **identité visuelle** (resource pack + shaders),
le tout **cohérent autour d'un thème** — pas un fourre-tout de mods. La **ville-spawn moderne déjà construite**
sert de **hub central** réimporté sur le monde neuf.

## 🧭 Principe directeur
1. **Trancher la version** (01) — sinon rien n'est possible.
2. **Figer le stack** (02) — 1 générateur de terrain/dimension, libs appariées, server-side au max (clients vanilla).
3. **Concevoir l'identité** (03) — thème + curation + seed + spawn-hub → « nouveau jeu », pas vanilla+mods.
4. **Déployer proprement** (04) — monde neuf, pré-gen, backups, rollback.

*(Cette doc s'appuie sur la recherche d'origine dans [`../worldgen-mods/`](../worldgen-mods/) — terrain, biomes,
structures, beauté, nourriture/plantes — qu'elle organise en un plan de refonte totale.)*
