# 📦 Commerce — le fret inter-mondes

Bienvenue à la **Régie d'Orbita**, bureau des convois.

Ce dossier décrit **le seul commerce possible** dans le Cosmos Epicube : l'acheminement de marchandises entre 🌍 **Genesis**, 🚀 **Nova** et 🛰️ **Orbita**, à travers le **Vide** et la **Déchirure**. Tout ici découle d'une seule loi, posée par la [cosmologie](../00-canon/02-cosmologie.md) :

> **Aucune marchandise ne passe d'un corps à un autre sans transiter par Orbita.**

Genesis et Nova ne se touchent **jamais**. Pas d'enderchest partagé, pas de coffre magique, pas de `/give` cross-monde. Le seul chemin, c'est un **convoi** programmé par la station, qui longe un **couloir de transfert** ouvert par une **fenêtre** — un délai réel, mur-horloge.

## 🗺️ Schéma global du commerce

```
   🌍 GENESIS                         🛰️ ORBITA (web)                       🚀 NOVA
   (vanilla)                      app « Régie d'Orbita »                   (modded)
       │                                                                       │
       │  ① fret MONTANT                                          ① fret MONTANT
       │  (déposer au Dépôt)                                  (déposer au Dépôt)│
       ▼                                                                       ▼
   ┌────────┐        couloir de transfert         ┌──────────┐        ┌────────┐
   │ Dépôt  │ ─────────  (montant) ────────────▶  │  Le Sac  │  ◀──── │ Dépôt  │
   │ (bloc) │                                     │   web    │        │ (bloc) │
   └────────┘  ◀──────── (descendant) ──────────  └──────────┘ ─────▶ └────────┘
       ▲          ② affréter une Expédition            │  ② affréter           ▲
       │          ③ fenêtre (délai réel)               │  ③ fenêtre            │
       │          ④ maturation → Convoi prêt           │  ④ maturation         │
       └── ⑤ réception au Dépôt allumé ────────────────┴── ⑤ réception ────────┘
                    (taxe : 1 lingot d'or / convoi)
```

> **Loi cardinale en une image :** le fret remonte d'un monde vers **Le Sac** d'Orbita (montant), on l'**affrète** vers l'autre monde (Expédition), il **mûrit** pendant sa fenêtre, devient un **Convoi prêt**, puis se **matérialise** dans un **Dépôt** allumé (descendant). Jamais de raccourci.

## 🧱 Les deux piliers

| Pilier | Ce que c'est | Où ça vit |
|---|---|---|
| **Le Dépôt** 📦 | Le **bloc** `cargo:depot` posé en jeu : quai d'amarrage des convois. Mod Fabric `ch.epicube.cargo` v1.0.0 (Polymer), déployé sur **les deux serveurs**. | Dans Minecraft (Genesis + Nova) |
| **La Régie** 🛰️ | L'**app web** (`minetycoon`, port `8100`, [gestion.epicube.ch](https://gestion.epicube.ch)), onglet **Logistique**. Achat de carburant/véhicules, affrètement, suivi des convois. | Dans le navigateur (Orbita) |

Le pont entre les deux : l'API `/api/cargo/*`, clé `CARGO_KEY`, header `x-cargo-key`. **Tout est sortant depuis Minecraft** (le mod est un client HTTP, aucun port ouvert côté MC ; le web est l'autorité). Détail du pont : [`../04-architecture-technique/03-pont-cargo-api.md`](../04-architecture-technique/03-pont-cargo-api.md).

## 📚 Les fichiers de ce dossier

| Fichier | Contenu |
|---|---|
| [`01-doctrine-orbita.md`](01-doctrine-orbita.md) | La loi du passage unique : justification cosmologique, traduction technique, ce que ça interdit, pourquoi **la friction EST le jeu**. |
| [`02-anatomie-d-un-convoi.md`](02-anatomie-d-un-convoi.md) | Cycle de vie complet d'un convoi (montant **et** descendant). Expédition vs Convoi. Diagramme mermaid. |
| [`03-le-depot.md`](03-le-depot.md) | Le bloc Dépôt : lore, craft, alimentation (charbon/Aegis), balise allumée, stockage auto, commandes `/cargo`. |
| [`04-flotte-et-delais.md`](04-flotte-et-delais.md) | La flotte : 4 modes × 2 tailles, fenêtres/délais réels, carburant, coût, stratégie d'affrètement. |
| [`05-taxes-et-pertes.md`](05-taxes-et-pertes.md) | L'économie du risque : droit de passage, pari du Dépôt éteint (30/70), pré-vérification de capacité, conseils au Régisseur. |
| [`06-catalogue-marchandises.md`](06-catalogue-marchandises.md) | Catalogue des goods par famille + correspondance item Minecraft + d'où vient quoi (Genesis vs Nova). |

> **Note de sens :** aujourd'hui le **fret descendant** (Orbita → monde) fonctionne de bout en bout. Le **fret montant** (monde → Orbita) est la **cible** : il est conçu, documenté ici comme la vision complète du Dépôt, mais son implémentation est spécifiée dans [`../05-design-et-evolution/01-fret-montant.md`](../05-design-et-evolution/01-fret-montant.md). Les encadrés « 🚧 À implémenter » le signalent partout.

## 🔗 Voir aussi

- [Cosmologie](../00-canon/02-cosmologie.md) — pourquoi tout passe par Orbita.
- [Glossaire officiel](../00-canon/04-glossaire.md) — le vocabulaire figé (Convoi, Expédition, Dépôt, Manifeste…).
- [Orbita, le spatioport](../01-mondes/03-orbita.md) — la station en tant que corps.
- [Mapping good → item](../04-architecture-technique/04-mapping-good-item.md) — la table technique complète.
