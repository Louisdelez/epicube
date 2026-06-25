# 🌍 Genesis — le monde-souche

> **Genesis est le foyer.** C'est la moitié de l'ancien monde restée fidèle aux lois naturelles après la Grande Scission. On y naît au Cosmos, on y revient. C'est le sol, le familier, le commencement.

## 🌱 Identité narrative

Avant la Grande Scission (voir [`../02-lore/02-la-grande-scission.md`](../02-lore/02-la-grande-scission.md)), il n'existait qu'**un seul monde**. La Scission l'a fendu en deux. La part qui n'a **pas** muté — celle où la pierre reste de la pierre, où l'eau coule vers le bas, où le blé pousse en été — c'est **Genesis**, le **monde-souche**.

Genesis n'est pas spectaculaire, et c'est précisément sa force. Là où Nova exhibe ses reliefs impossibles et ses créatures inédites, Genesis offre la **fiabilité**. Les biomes y sont ceux que tout le monde connaît : plaines, forêts, océans, montagnes ordinaires. La faune est ordinaire. Le ciel est calme. C'est **un monde sur lequel on peut compter** — et donc le monde où l'on pose ses fondations.

> **Le monde-souche, c'est le contrat de confiance :** ce que tu construis ici ne te surprendra pas. Pas de gravité tordue, pas de magie sauvage. Juste la terre, et ce que tu en fais.

### L'ambiance

- **Tempéré et lumineux.** Cycles jour/nuit normaux, climat reconnaissable, pas de zones « cassées ».
- **Rassurant.** C'est le port d'attache : on y revient pour souffler, ranger ses coffres, dormir en sécurité.
- **Communautaire.** Genesis étant le monde par défaut, c'est là que se croisent **tous** les joueurs à leur arrivée. Le hub social naturel du Cosmos.
- **Patient.** Rien n'y est exotique, donc tout s'y mérite par le travail honnête : miner, fermer, bâtir, échanger.

## 🧭 Pourquoi c'est le monde par défaut

Quand un joueur se connecte à `genesis.epicube.ch` — ou à `mc.epicube.ch`, l'**alias hérité** qui pointe toujours vers Genesis par défaut — il franchit **le Sas** (le proxy Velocity) qui, sur cette adresse, le **route directement vers Genesis**. C'est un choix de canon *et* de technique :

- **Narratif :** on ne commence pas son histoire dans le danger ni dans une station d'acier. On commence **chez soi**, sur le sol-souche, là où les lois sont sûres. La **balise** de Genesis, c'est son adresse : `genesis.epicube.ch`. Le Régisseur cale son cap dessus, et le joueur arrive au foyer.
- **Technique :** chaque monde a sa propre adresse via les **forced-hosts** du proxy. `genesis.epicube.ch` (et `mc.epicube.ch` par héritage) est associé au backend `server-survie` ; `try` retombe sur Genesis par défaut. On **ne bascule plus** de monde en jeu : pour aller sur Nova, on se connecte à **`nova.epicube.ch`** avec le pack adéquat — voir [`../04-architecture-technique/02-proxy-et-server.md`](../04-architecture-technique/02-proxy-et-server.md).

> Genesis est le **point d'entrée** du Cosmos. C'est la première impression, le tutoriel implicite, le sol sous les pieds avant les étoiles.

## 👷 Les Pionniers de Genesis

Les habitants du monde-souche sont les **Pionniers de Genesis**. Ce ne sont pas des aventuriers casse-cou : ce sont des **bâtisseurs**. Leur identité :

| Trait | Description |
|---|---|
| **Vocation** | S'installer, durer, bâtir des villes et des fermes pérennes. |
| **Rapport au risque** | Prudent. Genesis est sûr ; on y prend son temps. |
| **Fierté** | Une base bien rangée, une ferme automatisée, un réseau de routes. |
| **Lien au commerce** | Producteurs de **fret montant vanilla** : minerais, récoltes, ressources brutes confiées à Orbita. |

Les Pionniers s'opposent en miroir aux **Arpenteurs de Nova** (voir [`02-nova.md`](02-nova.md)) : les uns enracinent, les autres explorent. Le Cosmos a besoin des deux. Détails de factions : [`../02-lore/03-factions-et-guildes.md`](../02-lore/03-factions-et-guildes.md).

## 🌾 Ce qu'on y fait

Tout le **cœur de boucle Minecraft vanilla**, sans surprise mécanique :

- **S'installer** — choisir un coin de plaine ou de forêt, claim, construire son chez-soi.
- **Cultiver** — fermes vanilla (blé, carottes, bétail), élevage, autosuffisance.
- **Miner** — extraction de minerais **100 % vanilla** : ce que tu trouves est ce que la table vanilla donne, ni plus ni moins.
- **Bâtir** — projets de ville, infrastructures, monuments. Voir la bible de build du serveur.
- **Échanger** — c'est ici qu'on **prépare le fret montant** vers Orbita pour le faire descendre ensuite sur Nova (et inversement).

## 📦 Le Dépôt local : l'antenne d'Orbita au sol

Genesis ne peut pas envoyer un coffre directement à Nova : **la Déchirure détruirait tout vol direct**. Le seul lien possible avec le reste du Cosmos passe par **un Dépôt** — le bloc-quai d'amarrage posé en jeu (mod `cargo`).

```mermaid
flowchart LR
    P["Pionnier de Genesis"] -->|confie son fret| D["📦 Dépôt local<br/>(quai d'amarrage)"]
    D -->|"Balise allumée → convoi monte"| O["🛰️ ORBITA<br/>(la Régie)"]
    O -.->|"fret descendant via convoi"| D
```

- Un **Dépôt** est l'**antenne physique d'Orbita posée sur le sol de Genesis**. C'est là qu'un convoi se matérialise (descendant) ou qu'on confie du fret (montant).
- **Dépôt allumé (Balise, état `LIT`)** : alimenté en charbon → il guide le convoi → **arrivée garantie**.
- **Dépôt éteint** : le convoi tente la Déchirure à l'aveugle → **30 % d'arrivée, 70 % de perte**.
- Chaque convoi coûte **un droit de passage : 1 lingot d'or** prélevé par la Régie d'Orbita.

> **Règle d'or de Genesis comme de Nova :** ce que tu veux envoyer ailleurs, tu le **déposes** au quai. Tu ne le « donnes » jamais directement. La station fait le reste.

Mécanique complète du Dépôt : [`../03-commerce/03-le-depot.md`](../03-commerce/03-le-depot.md). Anatomie d'un convoi : [`../03-commerce/02-anatomie-d-un-convoi.md`](../03-commerce/02-anatomie-d-un-convoi.md).

---

## 🛠️ Encadré technique — Genesis

| Élément | Valeur |
|---|---|
| **Nature** | Serveur Minecraft **vanilla** (worldgen et mobs 100 % vanilla pour le joueur) |
| **Répertoire** | `/home/minecraft/server-survie/` |
| **Service systemd** | `minecraft-survie.service` |
| **Port interne** | `25567` (derrière le proxy, jamais exposé directement) |
| **Mémoire** | `Xmx2G` |
| **Mods** | ~21, **server-side uniquement** (invisibles au client) |
| **Carte web (BlueMap)** | port `8123` |
| **Vocal de proximité** | UDP `24454` |
| **Accès joueur** | `genesis.epicube.ch` → le Sas (Velocity, forced-host) → Genesis, avec le modpack **Léger** (≈8 mods client). `mc.epicube.ch` reste un **alias par défaut → Genesis**. Aucun client modded ne peut s'y connecter : monde vanilla strict. |

### Les ~21 mods server-side (invisibles au client)

Genesis reste **vanilla pour le joueur** : aucun mod n'altère la génération du monde, les mobs ou les recettes. Les mods sont purement côté serveur (perf, admin, ponts de lore) :

- **Plateforme** : `polymer`, `fabric-api`, `FabricProxy-Lite` (le pont vers le Sas).
- **Administration** : `luckperms` (permissions).
- **Performance** : `lithium`, `c2me`, `vmp` (et apparentés).
- **Carte & social** : `bluemap` (carte web :8123), `voicechat` (vocal de proximité :24454).
- **Édition** : `worldedit`.
- **Lore / commerce Epicube** : `aegis` (claims + énergie), `cargo` (les Dépôts), `revenant`, `echoes`.

> **Pourquoi vanilla ?** Genesis est le **socle de confiance** : tout client Minecraft vanilla peut s'y connecter sans installer le moindre mod. C'est ce qui en fait le foyer accessible à tous — l'exotisme et les 54 mods, c'est l'affaire de [Nova](02-nova.md).

### À bâtir (chantiers ouverts)

- **Spawn / hub d'arrivée** : la première chose qu'un joueur voit en franchissant le Sas. Doit incarner « le foyer » : accueillant, lisible, orienté communauté. Devra exposer un **Dépôt de démonstration** (l'antenne d'Orbita) et un panneau vers `gestion.epicube.ch`.
- **Panneaux de canon** au spawn : rappeler en jeu les trois corps, la loi du passage unique (le fret transite toujours par Orbita), et comment rejoindre Nova — **sa balise est `nova.epicube.ch`**, à rejoindre avec le modpack **Complet** (un client au pack Léger crasherait sur le monde modded).

---

## 🔗 Liens croisés

- Le corps voisin : [`02-nova.md`](02-nova.md) — Nova, le monde-laboratoire.
- La Régie qui relie tout : [`03-orbita.md`](03-orbita.md) — Orbita, le spatioport.
- La structure de l'univers : [`../00-canon/02-cosmologie.md`](../00-canon/02-cosmologie.md).
- Le commerce depuis Genesis : [`../03-commerce/README.md`](../03-commerce/README.md).
- La topologie serveur : [`../04-architecture-technique/01-topologie-serveurs.md`](../04-architecture-technique/01-topologie-serveurs.md).
