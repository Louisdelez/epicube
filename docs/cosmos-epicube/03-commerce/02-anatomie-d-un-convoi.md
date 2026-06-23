# 🚚 Anatomie d'un convoi

Un **convoi** est l'unité de base du commerce Epicube : **une cargaison en transfert entre un corps et Orbita**. C'est l'unité de **taxe** (1 droit de passage / convoi) et l'unité de **risque** (un convoi arrive ou se perd). Ce fichier suit un convoi de sa naissance à sa matérialisation, dans **les deux sens** : montant et descendant.

## 📐 Les deux sens, un seul vocabulaire

| Sens | Trajet | Nom | État |
|---|---|---|---|
| **Montant** ⬆️ | monde → Orbita | « fret montant » | on **confie** ses biens à la station (ils rejoignent **Le Sac** web). |
| **Descendant** ⬇️ | Orbita → monde | « fret descendant » | la station **livre** un convoi au Dépôt. |

Et deux mots à ne **jamais** confondre :

> - **Expédition** = un convoi **en vol**, encore dans sa fenêtre de transfert. *(= une ligne `shipments` en `transit`.)*
> - **Convoi** = la cargaison une fois **mûre et réclamable** au Dépôt. *(= une ligne `deliveries` prête.)*

Une Expédition **devient** un Convoi quand sa fenêtre se ferme (à maturité). Côté web : l'onglet **« En transit »** liste les Expéditions ; l'onglet **« Livraisons en attente »** liste les Convois prêts.

## 🔄 Cycle de vie complet

```mermaid
flowchart TD
    A["🌍/🚀 Produire la marchandise<br/>(miner, cuisiner, crafter…)"] --> B

    subgraph MONTANT["⬆️ FRET MONTANT (monde → Orbita) — 🚧 à implémenter"]
        B["📦 Déposer le fret dans un Dépôt<br/>(le bloc cargo:depot)"] --> C["Convoi montant<br/>vers Orbita"]
        C --> D["🎒 Le Sac web<br/>(stock du Régisseur sur Orbita)"]
    end

    D --> E["🛰️ Onglet Logistique :<br/>affréter une Expédition<br/>POST /api/ship {vehicle, good}"]

    subgraph DESCENDANT["⬇️ FRET DESCENDANT (Orbita → monde) — ✅ implémenté"]
        E --> F{"Véhicule libre ?<br/>Carburant OK ?"}
        F -- non --> E
        F -- oui --> G["🚀 EXPÉDITION en vol<br/>arrive_at = now + transitSec×1000<br/>(shipments / transit)"]
        G --> H["⏳ Fenêtre de transfert<br/>(délai réel mur-horloge)"]
        H --> I["📨 CONVOI prêt<br/>(deliveries pending)"]
        I --> J{"Dépôt allumé ?<br/>Or ≥ nb convois ?<br/>Place libre ?"}
        J -- "allumé + or + place" --> K["✅ Matérialisation garantie<br/>dans les coffres du Dépôt"]
        J -- "éteint + claim" --> L["🎲 30% arrive / 70% perdu<br/>par convoi"]
        J -- "pas de place" --> M["⛔ Refus (rien n'est perdu)"]
    end
```

## ⬆️ Le fret montant, étape par étape

> 🚧 **À implémenter.** Le sens montant est la **cible** du système : le Dépôt sert aux **deux** sens. Aujourd'hui, déposer des items d'un monde *dans* un Dépôt pour les renvoyer vers Le Sac web **n'est pas encore codé**. La spécification complète vit dans [`../05-design-et-evolution/01-fret-montant.md`](../05-design-et-evolution/01-fret-montant.md).

1. **Produire.** Le joueur mine, cultive, cuisine, crafte sur son monde (Genesis ou Nova).
2. **Déposer.** Il place ses items dans un **Dépôt** (le bloc) — le quai d'amarrage. Le mod construit un **manifeste** (la liste des goods).
3. **Remonter.** Un convoi montant emporte le fret vers Orbita à travers un couloir de transfert.
4. **Le Sac.** Le fret arrive dans **Le Sac** du Régisseur : son stock côté web, disponible pour être ré-expédié vers l'autre monde, vendu, ou transformé.

## ⬇️ Le fret descendant, étape par étape (implémenté)

Tout part d'Orbita, dans l'onglet **Logistique** de la Régie ([gestion.epicube.ch](https://gestion.epicube.ch)) :

1. **Affréter.** `POST /api/ship {vehicle, good}`. Le web vérifie :
   - le **véhicule est possédé** ;
   - **tous les véhicules ne sont pas occupés** (nb d'Expéditions en transit < nb possédés) ;
   - le **carburant est suffisant**.
   La quantité expédiée = `min(capacité du véhicule, stock disponible)`.
2. **Voler.** L'Expédition reçoit `arrive_at = now + transitSec*1000`. C'est un **délai réel** : on attend l'horloge du monde réel (cf. [`04-flotte-et-delais.md`](04-flotte-et-delais.md)).
3. **Mûrir.** À maturité (`now ≥ arrive_at`), l'Expédition devient un **Convoi** réclamable (passe de `shipments` à `deliveries pending`).
4. **Réceptionner.** Dans le monde, au **Dépôt** :
   - le mod lit `/api/cargo/pending` (compte les convois, **non destructif**) ;
   - puis `/api/cargo/claim` (**destructif, irréversible**) — typiquement via `/cargo claim`.
5. **Matérialiser.** Selon l'état du Dépôt :
   - **allumé** (balise `LIT`) **+ or ≥ nb convois** → **arrivée garantie**, tout se matérialise ;
   - **éteint** + claim explicite → **30 % arrive / 70 % perdu** par convoi (`ARRIVE_CHANCE_WHEN_OFF = 0.30`).
   - Avant tout, une **pré-vérification de capacité** (`freeCapacity`) : s'il n'y a pas de place, le claim est **refusé** et **rien n'est perdu**.

> **Le sens du flux est strict :** côté Minecraft, **tout est sortant**. Le mod appelle Orbita ; Orbita ne « pousse » jamais vers le monde. C'est le joueur qui réclame, au Dépôt, ce qu'Orbita tient à sa disposition.

## 🧾 La carte d'identité d'un convoi

| Champ | Sens narratif | Réalité technique |
|---|---|---|
| **Manifeste** | Ce que transporte le convoi | la liste des goods + quantités |
| **Fenêtre** | Durée du couloir ouvert | `transitSec` du véhicule |
| **Échéance** | Quand le couloir se referme | `arrive_at` |
| **Droit de passage** | La taxe douanière | 1 lingot d'or (`GOLD_PER_CONVOY = 1`) |
| **Risque** | Le pari de la Déchirure | 100 % si allumé, 30 % si éteint |

## 🔗 Voir aussi

- [Le Dépôt](03-le-depot.md) — le bloc où tout se matérialise.
- [Flotte et délais](04-flotte-et-delais.md) — les fenêtres et les véhicules.
- [Taxes et pertes](05-taxes-et-pertes.md) — droit de passage et pari 30/70.
- [Fret montant (spec)](../05-design-et-evolution/01-fret-montant.md) — le sens montant à venir.
- [Glossaire](../00-canon/04-glossaire.md) — Convoi vs Expédition.
