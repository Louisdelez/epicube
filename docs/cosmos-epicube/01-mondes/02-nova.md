# 🚀 Nova — le monde-laboratoire

> **Nova est l'aventure.** C'est la moitié de l'ancien monde **frappée par la Grande Scission**, dont la matière n'a jamais cessé de muter. Reliefs impossibles, biomes inédits, créatures et cultures que Genesis ignore, vestiges de magie et de technologie mêlées. On n'y vient pas pour se reposer. On y vient pour **chercher**.

## 🌌 Identité narrative

Quand la Grande Scission a fendu le monde unique (voir [`../02-lore/02-la-grande-scission.md`](../02-lore/02-la-grande-scission.md)), une moitié a tenu bon — c'est [Genesis](01-genesis.md). L'autre a été **prise dans la turbulence**. La Déchirure l'a traversée, l'a tordue, et n'en est jamais tout à fait sortie. Cette moitié est **Nova** : un monde où la Scission **continue d'agir**, où la terre elle-même est un laboratoire à ciel ouvert.

Sur Nova, rien n'est garanti. Les montagnes flottent un peu trop haut, les cavernes descendent un peu trop loin, des biomes existent qui n'ont pas de nom à Genesis. La faune y est plus riche et plus hostile. Et partout, des **vestiges** : structures anciennes, restes de magie, machineries oubliées. C'est le **monde-laboratoire** — le terrain de jeu des audacieux.

> **Nova, c'est la promesse inverse de Genesis :** ici, ça *va* te surprendre. Le danger fait partie du décor, et la récompense aussi.

### L'ambiance

- **Exotique.** Biomes et reliefs que le monde-souche n'a jamais connus. On explore sans jamais être tout à fait blasé.
- **Dangereuse.** Mobs variés, plus nombreux, plus durs. La nuit n'y est pas une formalité.
- **Foisonnante.** Nourriture, plantes, créatures, magie, technologie : Nova déborde de systèmes à apprivoiser.
- **Récompensante.** Ce qui n'existe pas à Genesis se trouve ici — et devient du **fret de valeur** une fois confié à Orbita.

## 🗺️ Le terrain : ce qui rend Nova exotique

Nova tourne sur un serveur **modded** (~54 mods). Concrètement, pour le joueur, ça veut dire **un monde profondément différent de Genesis** :

| Domaine | Ce que Nova apporte |
|---|---|
| **Worldgen** | **Terralith** : génération de terrain et biomes étendus, reliefs spectaculaires, paysages introuvables en vanilla. |
| **Structures** | Mods de structures : donjons, ruines, points d'intérêt à explorer et à piller. |
| **Nourriture** | **Croptopia** : cultures, ingrédients et recettes inédits — une cuisine entière à découvrir. |
| **Mobs** | **WilderWild**, **Friends&Foes**, et divers mods de créatures : faune variée, alliés et menaces nouvelles. |
| **Magie + technologie** | Systèmes de magie et de tech mêlés : nouvelles boucles de progression, automatisation, pouvoirs. |

> **Important :** tout cet exotisme est **propre à Nova**. Genesis reste vanilla. C'est cette asymétrie qui donne un sens au commerce : ce qu'on trouve à Nova **n'existe pas** à Genesis, et la seule façon de le faire voyager, c'est Orbita.

## 🧭 Les Arpenteurs de Nova

Les habitants du monde-laboratoire sont les **Arpenteurs de Nova**. Là où les Pionniers de Genesis enracinent, les Arpenteurs **explorent**. Leur identité :

| Trait | Description |
|---|---|
| **Vocation** | Cartographier, fouiller, dompter l'exotique. Repousser la frontière. |
| **Rapport au risque** | Élevé. Nova est dangereux ; c'est le prix de ce qu'on y trouve. |
| **Fierté** | Une découverte rare, un biome dompté, un vestige pillé, une recette Croptopia maîtrisée. |
| **Lien au commerce** | Producteurs de **fret de valeur** : ressources, cultures et matériaux que Genesis ne peut pas produire. |

Miroir des **Pionniers de Genesis** (voir [`01-genesis.md`](01-genesis.md)). Détails de factions : [`../02-lore/03-factions-et-guildes.md`](../02-lore/03-factions-et-guildes.md).

## 🛡️ La protection des zones : Aegis

Nova étant **dangereux** (mobs, autres joueurs, environnement instable), la protection des territoires y est cruciale. Elle est assurée par le mod **Aegis** :

- **Claims** : un Arpenteur délimite et protège sa zone.
- **Énergie** : la protection d'Aegis fonctionne sur un système d'**énergie** (champ de force, protection, dégâts alimentés) — il faut entretenir ses défenses.

> Aegis n'est pas qu'un confort : sur Nova, **un claim mal alimenté est un claim vulnérable**. Le lien avec l'énergie rejoint la logique des Dépôts allumés — sur Nova, **rien ne reste sûr gratuitement**.

## 📦 Le Dépôt local : l'antenne d'Orbita sur Nova

Comme Genesis, Nova **ne peut rien envoyer directement** ailleurs : la Déchirure détruit tout vol direct. Le seul lien est un **Dépôt** (le bloc-quai d'amarrage, mod `cargo`).

```mermaid
flowchart LR
    A["Arpenteur de Nova"] -->|"confie son fret exotique"| D["📦 Dépôt local<br/>(quai d'amarrage)"]
    D -->|"Balise allumée → convoi monte"| O["🛰️ ORBITA<br/>(la Régie)"]
    O -.->|"fret descendant via convoi"| D
```

- **Dépôt allumé (Balise, `LIT`)** → arrivée **garantie**. **Dépôt éteint** → la Déchirure à l'aveugle : **30 % d'arrivée, 70 % de perte**.
- Chaque convoi coûte **1 lingot d'or** de droit de passage à la Régie d'Orbita.
- C'est par ce Dépôt que les trésors de Nova **montent** vers Orbita, et que les ressources vanilla de Genesis **descendent** jusqu'aux Arpenteurs.

Mécanique complète : [`../03-commerce/03-le-depot.md`](../03-commerce/03-le-depot.md). Le catalogue des marchandises échangées : [`../03-commerce/06-catalogue-marchandises.md`](../03-commerce/06-catalogue-marchandises.md).

---

## 🛠️ Encadré technique — Nova

| Élément | Valeur |
|---|---|
| **Nature** | Serveur Minecraft **modded** (worldgen, mobs, nourriture, magie+tech) |
| **Répertoire** | `/home/minecraft/minecraft-server/` |
| **Service systemd** | `minecraft.service` |
| **Port interne** | `25566` (derrière le proxy, jamais exposé directement) |
| **Mémoire** | `Xmx5G` (plus lourd que Genesis : 54 mods à charger) |
| **Mods** | ~54 : worldgen **Terralith**, structures, **Croptopia**, mobs (**WilderWild**, **Friends&Foes**…), magie+tech, **+ tous les server-side de Genesis** |
| **Protection** | mod **Aegis** (claims + énergie) |
| **Carte web (BlueMap)** | port `8124` |
| **Vocal de proximité** | UDP `24455` |
| **Accès joueur** | `nova.epicube.ch` → le Sas (Velocity, forced-host) → Nova, **uniquement** avec le modpack **Complet** (25 mods + zip Croptopia côté client). On **ne bascule plus** en jeu : c'est l'adresse — la **balise** de Nova — qui amène au monde-laboratoire. |

### Note sur les mods

Nova embarque **les mêmes mods server-side que Genesis** (polymer, fabric-api, luckperms, voicechat, perf lithium/c2me/vmp, bluemap, worldedit, aegis/cargo/revenant/echoes, FabricProxy-Lite) **plus** toute la couche contenu (worldgen, structures, nourriture, mobs, magie+tech) qui le rend exotique. C'est cette couche supplémentaire qui justifie le `Xmx5G` contre le `Xmx2G` de Genesis.

> **Conséquence pour le joueur :** côté serveur, les mods de Nova sont fixés ; mais beaucoup exigent leur pendant **côté client**. Le joueur a donc besoin du modpack **Complet** (25 mods + zip Croptopia) pour se connecter — un client au pack **Léger** (celui de Genesis) crasherait sur Nova, et l'inverse est tout aussi vrai. **C'est précisément pour ça que Nova a sa propre adresse**, `nova.epicube.ch` : la séparation par balise garantit qu'on arrive sur le monde avec le bon pack. Contrairement à Genesis, accessible à tous, Nova se mérite. Détails dans [`../04-architecture-technique/01-topologie-serveurs.md`](../04-architecture-technique/01-topologie-serveurs.md).

### À bâtir (chantiers ouverts)

- **Point d'atterrissage Nova** : la zone où arrive un joueur qui se connecte à `nova.epicube.ch` (pack Complet). Doit donner immédiatement le ton « laboratoire » (Terralith en toile de fond) et exposer un **Dépôt** pour amorcer le commerce.
- **Signalétique de danger / claims Aegis** : aider les nouveaux Arpenteurs à comprendre l'énergie et la protection avant de mourir bêtement.

---

## 🔗 Liens croisés

- Le corps voisin : [`01-genesis.md`](01-genesis.md) — Genesis, le monde-souche.
- La Régie qui relie tout : [`03-orbita.md`](03-orbita.md) — Orbita, le spatioport.
- Pourquoi Genesis et Nova ne se touchent jamais : [`../00-canon/02-cosmologie.md`](../00-canon/02-cosmologie.md).
- L'évolution vanilla → modded : [`../05-design-et-evolution/02-vanilla-vers-modded.md`](../05-design-et-evolution/02-vanilla-vers-modded.md).
- Le commerce du fret exotique : [`../03-commerce/README.md`](../03-commerce/README.md).
