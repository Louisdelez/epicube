# Pipeline IA actuel — comment je build aujourd'hui (Epicube, headless, A→Z)

Description exacte et reproductible du système qui me permet de **concevoir et construire sur le serveur
de prod sans aucun joueur en jeu**, et de **voir** le résultat. C'est la base sur laquelle s'appuie tout
le reste (cf. [`lacunes-et-roadmap.md`](lacunes-et-roadmap.md) et [`outil-cli-propose.md`](outil-cli-propose.md)).

## Vue d'ensemble (boucle de build)

```
  CONCEVOIR (Python génère des commandes)         VOIR (BlueMap + Chromium CDP)
        │                                                  ▲
        ▼                                                  │
  DÉPLOYER (scp + datapack sur .230)  ──►  EXÉCUTER (/function via console screen)  ──►  RENDRE
```

5 briques : **génération** (Python) → **datapack** → **injection console** → **vérification log** → **rendu BlueMap**.

---

## 1. Cible & accès

- Le serveur Minecraft (Fabric 26.1.2, DataVersion 4790) tourne sur **192.168.0.230** (PAS la machine de
  dev .68). Accès : `ssh louis@192.168.0.230` puis `sudo -n` (le user `minecraft` possède les fichiers).
- Racine serveur : `/home/minecraft/minecraft-server/`. Monde : `world/`. Logs : `logs/latest.log`.

## 2. Injection console (le canal de commandes headless)

Le serveur tourne dans un **screen** nommé `minecraft`. On injecte une commande comme si on la tapait :

```bash
ssh louis@192.168.0.230 "sudo -n -u minecraft screen -S minecraft -p 0 -X stuff \"\$(printf 'CMD\r')\""
```

Helper utilisé : `/tmp/mc.sh "<commande>"`. Les retours se lisent dans `logs/latest.log` :

```bash
ssh louis@192.168.0.230 "sudo -n grep -E 'pattern' /home/minecraft/minecraft-server/logs/latest.log | tail"
```

> Vérifier un bloc : `data get block X Y Z` ne marche QUE sur les block-entities. Pour un bloc normal :
> `execute if block X Y Z <bloc> run say OK` (ou `unless ... air` pour « il y a quelque chose »).

## 3. Datapack `/function` (le moteur de pose en masse)

Pour poser des milliers de blocs en un tick, on génère des `.mcfunction` et on les lance via `/function`.

- Emplacement : `world/datapacks/epicube_city/data/epicube/function/<nom>.mcfunction`
  (dossier **`function`** au singulier — convention 1.21+).
- `pack.mcmeta` : `pack_format: 101`, `min_format/max_format: [101,0]` pour 26.1.2.
- Déploiement : `scp` le fichier sur .230 puis `sudo cp` dans le datapack + `chown minecraft:minecraft`.
- Recharger : commande `reload`. Lancer : `function epicube:<nom>`.
- Chaîner : une fonction `build_all` qui appelle `function epicube:clear`, `…:a_structure`, etc.

### ⚠️ Pièges critiques (appris à la dure)

| Piège | Conséquence | Solution |
| --- | --- | --- |
| **Limite `/fill` = 32 768 blocs/commande** | gros `fill` échoue **en silence** (terrain non nettoyé) | découper en couches (le générateur split par Y / par bandes < 30 000) |
| **forceload + fill dans le même tick** | les chunks ne sont pas chargés → fills perdus | lancer `forceload add x1 z1 x2 z2` **séparément**, attendre, PUIS la fonction |
| **Pas de joueur en ligne** | ServerCore/VMP déchargent les chunks → entités (displays) perdues, `data get` « not loaded » | `forceload` la zone de build |
| **Panneaux 26.1.2** | il faut **exactement 4 lignes** de message | padder à 4 lignes |
| **`setworldspawn` angle** | rotation = 2 valeurs | `setworldspawn x y z 180 0` |

## 4. Génération (Python → commandes)

Les builds sont produits par des générateurs Python qui émettent des listes de `setblock`/`fill`
(`dev/epicube/tools/`). Helpers récurrents : `F()` (fill avec **auto-split** > 30 000), `S()` (setblock),
`ring()`/`disc()` (cercles via cos/sin, dédupliqués en points entiers), hash déterministe `H(x,y,z)` pour
la **nuance** (variation de blocs sans `Math.random`, interdit dans les datapacks/cron).

Générateurs existants :
- `gencity.py` (+`_e`) — la ville : clear, structure (routes/plaza/monument/portes), bâtiments, vie, polish, terrasses.
- `gen_towers.py` — refonte tours v2 (5 familles de silhouettes, setbacks, curtain-wall, néon).
- `gen_southpark.py`, `gen_landscape.py` — parc + ceinture verte + dégradés sol + éboulis.
- `gen_detail.py` — plaza en gradins, bases de tours, mobilier, bandeaux néon.
- `gen_signs.py` — lettres pixel-art 3D (relief + mélange de blocs) aux 4 portes.

## 5. Import de VRAIS builds (`.schem` → datapack, headless)

**Contrainte clé** : WorldEdit `//paste` exige un **joueur** → inutilisable en console. Solution maison :
`dev/epicube/tools/schem2func.py` **parse le `.schem` Sponge v3** (NBT gzip : `Blocks.Palette` +
`Data` varint, ordre **YZX**) et **émet les blocs en `setblock`/`fill`** (RLE sur l'axe X) → rebuild
**bloc par bloc, de n'importe quelle taille, sans joueur**. (venv `/tmp/schemenv` avec `nbtlib`.)
Source gratuite testée : `buildingguide.app/schematics/<nom>.schem` (download direct).

## 6. Voir le résultat (BlueMap + CDP)

Pas de client Minecraft → **BlueMap 5.22** (mod serveur) rend le monde en carte 3D web sur
`http://192.168.0.230:8123`. Je l'ouvre dans **Chromium piloté en CDP** (`/tmp/drv.py`, `DISPLAY=:0`)
et je **screenshote**.

- Rendu **borné** rapide : `bluemap force-update world <x> <z> <rayon>` (pas de rendu monde entier de 7 h).
- v5 : pas de commande `render` (utiliser `update`/`force-update`/`tasks cancel`/`purge`).
- **Vider le cache** navigateur avant capture (`Storage.clearDataForOrigin`) sinon tuiles périmées.
- Caméra : `#world:x:y:z:distance:yaw:pitch:0:0:perspective` (pitch ~0.7-0.9 = aérien ; ~1.4 = horizontal).
  Limite connue : les **éléments flottants très hauts** (lettres au-dessus des portes) sont durs à cadrer
  → on **vérifie par sondage `execute if block`** en complément.

## 7. Boucle type d'une passe de build

```bash
python3 gen_X.py            # génère X.mcfunction (+ auto-split des gros fills)
scp + sudo cp + chown       # déploie dans le datapack sur .230
mc.sh 'reload'              # recharge le datapack
mc.sh 'forceload add …'     # (séparé, puis attendre) charge les chunks
mc.sh 'function epicube:X'  # pose les blocs
mc.sh 'execute if block …'  # vérifie quelques blocs clés
mc.sh 'save-all flush' ; mc.sh 'bluemap force-update world …'   # rend
drv.py → screenshot         # voit le résultat
```

C'est **complet et autonome** : je conçois, construis, vérifie et visualise sans intervention humaine.
Ce qui manque pour industrialiser (primitives, transforms, palette, preview unifié) est traité dans
[`lacunes-et-roadmap.md`](lacunes-et-roadmap.md) et [`outil-cli-propose.md`](outil-cli-propose.md).
