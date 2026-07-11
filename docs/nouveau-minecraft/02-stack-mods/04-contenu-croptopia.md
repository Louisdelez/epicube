# Contenu : Croptopia + farming/cuisine

Détail complet : [`../../worldgen-mods/04-nourriture-plantes.md`](../../worldgen-mods/04-nourriture-plantes.md).
C'est le **cœur « nourriture & plantes »** de la refonte (demande initiale).

## Le pick
| Mod | Apport | Note |
| --- | --- | --- |
| **Croptopia (Refabricated)** ⭐ | **58 cultures + 26 arbres fruitiers + 250+ aliments**, génère dans la nature | Fabric API + **Epherolib** (+ Patchouli pour le guide) |
| **Croptopia Delight** | pont Croptopia ↔ marmite Farmer's Delight | nécessite les deux |
| **Farmer's Delight (Refabricated)** | marmite/plancha/planche + plats + sol riche | gameplay cuisine |
| ↳ add-ons FD | Delightful, Miner's Delight, Farmer's Respite, **Brewin' And Chewin'** (fromage/bière/vins) | via Bundled Delight |
| **Aquaculture 2** (+ Delight) | 30+ poissons par biome → pêche/cuisine | — |
| **Série Let's Do** (option) | Vinery, Bakery, Meadow, Candlelight, Farm & Charm | API Let's Do + Architectury |

## Combo de référence
**Farmer's Delight + Croptopia + Croptopia Delight + Aquaculture 2** = cuisine (FD) + énorme bibliothèque de
cultures/aliments (Croptopia) + pêche, tout relié à la marmite.

## ⚠️ Client requis
Tous ces mods ajoutent des **blocs/items** → **modpack côté joueur** obligatoire (un client vanilla ne peut pas).
**Seule voie sans modpack** : **Polymania** (Polymer, server-side, livre des plantes/aliments style FD aux clients
vanilla) + **Reg's More Foods** (datapack/mod, le seul food déjà dispo même sur 26.1.x).

## Monde neuf ?
- Cultures **craftées** (FD, recettes Let's Do) → **utilisables de suite**.
- Cultures/plantes qui **poussent dans la nature** (les 58+26 de Croptopia, poissons Aquaculture) → **chunks neufs**.

## Recettes liantes (identité)
Ajouter un **datapack de recettes custom** qui relie Croptopia ↔ structures ↔ Epicube (ex. plats spéciaux,
ingrédients de quêtes) → cohérence « nouveau jeu ». Cf. [`../03-monde/identite-unique.md`](../03-monde/identite-unique.md).
