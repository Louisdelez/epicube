# 🌌 Cosmologie

La cosmologie décrit **la structure physique du Cosmos Epicube** : de quoi il est fait, comment les corps s'y placent, et pourquoi la loi du passage unique par Orbita est une nécessité physique — pas une convention administrative.

## Le Cube

Le Cosmos tout entier est **bâti de cubes**. La matière, l'espace, la lumière : tout y est voxel. Les anciens disent que l'univers est **« le Cube »** — un réseau infini de blocs dont les mondes ne sont que les régions denses. Le reste, entre les régions, c'est le **Vide**.

## Le Vide et la Déchirure

Le **Vide** (l'entre-mondes) est l'espace noir qui sépare les corps. On peut le contempler ; on ne le traverse pas à pied.

En son centre court la **Déchirure** : la cicatrice laissée par la Grande Scission (voir [`../02-lore/02-la-grande-scission.md`](../02-lore/02-la-grande-scission.md)). C'est une bande d'espace **instable** où les coordonnées se brouillent, où la matière se désintègre. **Tout objet lancé droit à travers la Déchirure est détruit** — sauf s'il emprunte un **couloir de transfert** : une trajectoire calculée par Orbita qui longe les zones calmes entre deux turbulences. Ces couloirs ne s'ouvrent que par **fenêtres** (cf. délais réels des convois).

> **C'est ici que la fiction épouse le code :** il n'existe aucun lien réseau direct entre le serveur Genesis et le serveur Nova. La Déchirure *est* cette absence de lien. Le seul chemin pour une marchandise, c'est l'API d'Orbita — exactement comme le seul chemin à travers le Vide, c'est la station.

## Les trois corps

### 🌍 Genesis — le monde-souche
La moitié de l'ancien monde restée **fidèle aux lois naturelles**. Climat tempéré, biomes vanilla, faune ordinaire. C'est le **foyer** : on y naît au Cosmos, on y revient. Serveur **vanilla**. Détails : [`../01-mondes/01-genesis.md`](../01-mondes/01-genesis.md).

### 🚀 Nova — le monde-laboratoire
La moitié **frappée par la Scission**, dont la matière n'a jamais cessé de muter. Reliefs impossibles, biomes inédits, créatures et cultures que Genesis ignore, vestiges de magie et de technologie mêlées. C'est l'**aventure** et le **danger**. Serveur **modded**. Détails : [`../01-mondes/02-nova.md`](../01-mondes/02-nova.md).

### 🛰️ Orbita — le spatioport
Bâtie **dans le Vide**, en orbite du point d'équilibre entre Genesis et Nova. Ce n'est pas un monde qu'on arpente : c'est une **station** où l'on opère — salle de contrôle, douane, entrepôts, banque. C'est l'**application web** « Epicube Orbita ». Détails : [`../01-mondes/03-orbita.md`](../01-mondes/03-orbita.md).

```
        🌍 GENESIS                  🌑 LE VIDE                  🚀 NOVA
     (monde vanilla)        ~~~~ la Déchirure ~~~~          (monde modded)
            \                       🛰️ ORBITA                      /
             \___________________  (spatioport)  ___________________/
                 convois ◄──────►  douane/banque  ◄──────► convois
                       le seul corridor sûr à travers le Vide
```

## La loi du passage unique

De la cosmologie découle **la loi cardinale** du Cosmos :

> **Aucune marchandise ne passe d'un corps à un autre sans transiter par Orbita.**

Ce n'est pas un choix de game design arbitraire : c'est la **conséquence physique** de la Déchirure. Genesis et Nova sont littéralement incapables de se toucher. Orbita, et elle seule, peut acheminer du fret en programmant des couloirs de transfert.

Conséquences concrètes (développées en [`../03-commerce/`](../03-commerce/README.md)) :
- On ne « donne » pas un objet de Genesis à Nova en jeu. On le **dépose** au spatioport (montant), puis on le **réceptionne** sur l'autre monde (descendant).
- Tout convoi est **enregistré, taxé et minuté** par Orbita.
- Perdre la station, c'est perdre le commerce : Orbita est un **point de défaillance unique** assumé, narrativement comme techniquement.

## Le temps cosmique

Le temps d'Orbita est le **temps réel** (mur-horloge). Les fenêtres de transfert s'ouvrent et se ferment selon l'horloge du monde réel : un convoi-fusée traverse en 6 heures, un convoi-camion en 24. On ne triche pas le ciel : on l'attend. *(Technique : `arrive_at = now + transitSec*1000`.)*

> **À retenir :** la cosmologie n'est pas du décor. C'est la justification *in-fiction* de chaque contrainte technique — pas de lien direct (la Déchirure), délais (les fenêtres), taxe (le droit de passage), autorité centrale (la station).
