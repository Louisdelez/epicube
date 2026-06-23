# 🛰️ Orbita — le spatioport

> **Orbita n'est pas un monde que l'on foule. C'est une station que l'on opère.** Bâtie dans le Vide, en orbite du point d'équilibre entre Genesis et Nova, elle est l'unique corridor du Cosmos. On ne marche pas dans Orbita : on s'y connecte, depuis un navigateur, et on **gère**.

## 🌑 Identité narrative

Au centre du Vide court la **Déchirure**, cette cicatrice d'espace instable où tout vol direct est détruit (voir [`../00-canon/02-cosmologie.md`](../00-canon/02-cosmologie.md)). Genesis et Nova sont, littéralement, **incapables de se toucher**. Entre eux, une seule chose tient : **Orbita**, le spatioport.

Orbita est une **station** — salle de contrôle, douane, banque, entrepôts, quais de fret. Elle flotte dans le noir, à équidistance des deux mondes, et son unique raison d'être est de **faire passer le fret** d'un corps à l'autre en calculant des **couloirs de transfert** sûrs à travers la Déchirure. C'est la tour de contrôle du Cosmos.

> **Orbita est le seul corridor.** Pas par convention administrative, mais par **nécessité physique** : elle est la seule à pouvoir ouvrir une fenêtre de transfert dans la Déchirure. Perdre Orbita, c'est perdre tout le commerce du Cosmos.

### Pourquoi on ne la foule jamais

C'est l'invariant le plus important de cette fiche : **Orbita n'est PAS un monde Minecraft**. Il n'existe aucun serveur Minecraft « Orbita ». On n'y marche pas, on n'y pose pas de blocs, on n'y meurt pas.

| Genesis / Nova | Orbita |
|---|---|
| Serveur Minecraft | **Application web** |
| On y incarne un personnage | On y est un **Régisseur** (opérateur) |
| On explore, on bâtit, on mine | On **gère, on banque, on affrète** |
| On y est **physiquement** | On l'**opère à distance**, depuis un navigateur |
| Accès via le Sas / `/server` | Accès via `https://gestion.epicube.ch` |

> Si quelqu'un te demande « comment on va à Orbita ? », la réponse n'est pas une commande in-game. C'est **une URL**. On ne s'y rend pas : on s'y **connecte**.

## 🎛️ Ce qu'on y fait

Orbita est un **jeu de gestion** doublé d'un **pont logistique** vers les serveurs Minecraft. Concrètement, le Régisseur y :

- **Mine** — un mini-jeu de **minage clicker en 3D** (extraction de blocs façon Minecraft) qui alimente la station en ressources.
- **Gère** — du **personnel**, des **usines**, du **raffinage** : on transforme le brut en raffiné, on optimise sa chaîne de production.
- **Banque** — la station tient les comptes : or, soldes, droits de passage. C'est la **trésorerie** du Cosmos.
- **Affrète des convois** — on charge un **manifeste**, on choisit un véhicule, on ouvre une **fenêtre de transfert**, et on envoie le fret **vers Genesis ou Nova** (fret descendant) ou on **réceptionne** ce qui monte des mondes (fret montant).

```mermaid
flowchart TB
    subgraph ORBITA["🛰️ ORBITA — la Régie (app web :8100)"]
        MINE["⛏️ minage clicker 3D"]
        GEST["🏭 gestion : personnel / usines / raffinage"]
        BANQUE["🏦 banque / trésorerie"]
        FRET["🚚 affrètement de convois"]
    end
    MINE --> GEST --> BANQUE
    BANQUE --> FRET
    FRET <-->|"le Pont MC<br/>(couloirs de transfert)"| DEPOTS["📦 Dépôts<br/>sur Genesis & Nova"]
```

## 🏛️ La Régie d'Orbita

L'administration qui tient la station s'appelle la **Régie d'Orbita** — c'est l'**app web incarnée**, le « jeu de gestion ». La Régie :

- tient la **douane** (tout convoi est enregistré, taxé, minuté) ;
- tient la **banque** (or, soldes, droit de passage de **1 lingot d'or par convoi**) ;
- ouvre et ferme les **fenêtres de transfert** (les délais réels) ;
- arbitre les **pertes** (Dépôt éteint = la Déchirure à l'aveugle).

Le joueur, dans son rôle d'opérateur de la Régie, est le **Régisseur**. Voir le glossaire : [`../00-canon/04-glossaire.md`](../00-canon/04-glossaire.md).

## 🗣️ Le Contremaître

La Régie a une **voix** : **le Contremaître**, mascotte et mission control d'Orbita. C'est lui qui :

- **guide** le Régisseur dans la salle de contrôle ;
- **alerte** quand un convoi part, arrive, ou se perd dans la Déchirure ;
- **plaisante**, donne du caractère à la station, incarne « l'esprit » d'Orbita.

> Le Contremaître est à Orbita ce que le contrôle au sol est à une fusée : la voix dans le casque. Sa direction artistique (ton, répliques, MOTD) est définie dans [`../06-identite/02-voix-et-ton.md`](../06-identite/02-voix-et-ton.md) et [`../06-identite/03-motd-et-messages.md`](../06-identite/03-motd-et-messages.md).

## 🌉 Pourquoi Orbita est le SEUL corridor

C'est la **loi cardinale** du Cosmos, et elle vient directement de la cosmologie :

> **Aucune marchandise ne passe d'un corps à l'autre sans transiter par Orbita.**

- Genesis et Nova sont séparés par la **Déchirure** → tout vol direct est **mortel**.
- Seule Orbita peut calculer un **couloir de transfert** qui longe les zones calmes.
- Ces couloirs ne s'ouvrent que par **fenêtres** = les **délais réels** des convois (un convoi-fusée en 6 h, un convoi-camion en 24 h).
- Au plan technique, **il n'existe aucun lien réseau direct** entre le serveur Genesis et le serveur Nova. La Déchirure *est* cette absence de lien. Le seul chemin, c'est l'**API d'Orbita**.

> **Fiction = technique.** Orbita comme point de défaillance unique n'est pas un défaut : c'est le cœur du design. Toute la logistique du Cosmos transite par une station, donc par une app, donc par une API.

---

## 🛠️ Encadré technique — Orbita

| Élément | Valeur |
|---|---|
| **Nature** | **Application web** « Epicube Orbita » — un **jeu de gestion**. **Pas** un serveur Minecraft. |
| **Nom de code** | `minetycoon` (alias « Epicube Gestion ») |
| **URL publique** | `https://gestion.epicube.ch` |
| **Port interne** | `8100` (HTTP) |
| **Contenu** | Minage clicker 3D + gestion (personnel / usines / raffinage) + **Pont logistique** vers les serveurs MC. Multijoueur. |
| **Mascotte** | **le Contremaître** (voix / mission control) |
| **Le Pont MC** | véhicules + **délais réels** + **Dépôt** : c'est le lien qui matérialise les convois côté Minecraft. |
| **Lien aux Dépôts** | Les Dépôts (mod `cargo`) posés sur Genesis et Nova sont les **quais d'amarrage** de la station au sol. |
| **Taxe** | droit de passage = **1 lingot d'or / convoi** (`GOLD_PER_CONVOY = 1`). |
| **Fenêtres** | `transitSec` → `arrive_at = now + transitSec*1000` (le temps réel commande). |

### Le Pont MC, en clair

Orbita parle aux serveurs Minecraft via une **API** (les couloirs de transfert) :

```mermaid
sequenceDiagram
    participant R as Régisseur (web)
    participant O as Orbita (:8100)
    participant D as Dépôt (mod cargo, en jeu)
    R->>O: affrète un convoi (manifeste + véhicule)
    O->>O: ouvre une fenêtre (transitSec → arrive_at)
    Note over O,D: la fenêtre s'écoule en temps réel
    O->>D: à l'échéance, livre le convoi au Dépôt allumé
    D-->>R: le fret se matérialise en jeu (descendant)
```

Détails de l'API et du mapping good→item : [`../04-architecture-technique/03-pont-cargo-api.md`](../04-architecture-technique/03-pont-cargo-api.md) et [`../04-architecture-technique/04-mapping-good-item.md`](../04-architecture-technique/04-mapping-good-item.md).

> **À ne jamais confondre :** Orbita n'a **ni port Minecraft, ni BlueMap, ni vocal de proximité**. Ce sont des attributs des **mondes foulables** (Genesis :8123/:24454, Nova :8124/:24455). Orbita, elle, **est** son interface : son « monde » est l'écran du navigateur.

---

## 🔗 Liens croisés

- Les corps qu'Orbita relie : [`01-genesis.md`](01-genesis.md) et [`02-nova.md`](02-nova.md).
- La cosmologie qui fonde le corridor unique : [`../00-canon/02-cosmologie.md`](../00-canon/02-cosmologie.md).
- La doctrine commerciale d'Orbita : [`../03-commerce/01-doctrine-orbita.md`](../03-commerce/01-doctrine-orbita.md).
- La flotte et les délais : [`../03-commerce/04-flotte-et-delais.md`](../03-commerce/04-flotte-et-delais.md).
- La voix du Contremaître : [`../06-identite/02-voix-et-ton.md`](../06-identite/02-voix-et-ton.md).
