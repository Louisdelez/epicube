# Création du monde neuf

> Une refonte worldgen impose un **monde neuf** (les chunks existants sont figés → couture). Voir
> [`../../worldgen-mods/README.md`](../../worldgen-mods/README.md).

## 1. Ordre IMPÉRATIF
1. Installer **TOUS** les mods worldgen/biomes/structures + libs **AVANT** de créer/générer le monde.
2. Créer le monde neuf (ou supprimer l'ancien après backup).
3. **Pré-générer** avec Chunky **après** que tout soit en place (sinon on grave l'ancien générateur).

## 2. Seed & type de monde
- **Seed** : en choisir une **belle** (tester quelques seeds, screenshot via BlueMap/chunkbase) et la **figer**
  dans `server.properties` (`level-seed=`). Une bonne seed de spawn = identité du serveur.
- **Continents** (datapack) : pour spawn sur une **île/continent** entouré de vastes océans → sensation « monde
  unique » dès le départ. Se superpose à Terralith.
- `level-type` : laisser le générateur du mod (Terralith/Tectonic remplacent le noise generator).

## 3. World border & pré-génération
- **Fixer une world-border** raisonnable (ex. `worldborder set 10000`) → délimite la map, évite une gen infinie.
- **Pré-générer petit** avec **Chunky** (`chunky radius 5000` puis `chunky start`) **hors heures de pointe**.
  Pré-gen petit = on pourra **agrandir** plus tard (nouvelle version/mod) sans régénérer les builds.
- Pré-gen **après** installation complète des mods (sinon couture gravée partout).

## 4. Datapacks (en plus des mods)
- Déposer dans `world/datapacks/` : Continents, recettes liantes custom, et nos datapacks (spawn, etc.).
- `/datapack list` pour vérifier l'activation ; `/reload` pour recharger.

## 5. Spawn
- Le **spawn = la ville-tech déjà construite**, réimportée sur le monde neuf (voir
  [`../04-deploiement/migration-spawn.md`](../04-deploiement/migration-spawn.md)).
- `setworldspawn` + spawn-protection (ou claim Aegis) une fois la ville posée.

## 6. server.properties clés
```
level-seed=<seed figée>
level-name=world
view-distance=10        # + simulation-distance raisonnable
spawn-protection=<rayon ou 0 si Aegis>
max-world-size=<≥ world border>
```
> Perf : coupler **C2ME + Lithium + FerriteCore** pour absorber le coût de gen (voir [`config-worldgen.md`](config-worldgen.md)).
