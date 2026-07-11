# 🌍➡️🚀 Genesis → Nova — le parcours bout-en-bout

> *« Il n'y a pas de pont entre les mondes. Il y a une station entre eux. On y monte, on en redescend — jamais on ne saute. »*

Cette page raconte **comment un objet produit sur Genesis arrive sur Nova** (et l'inverse), du double point de vue **joueur** et **technique**. C'est l'assemblage concret de **fret montant** (P0, [`01-fret-montant.md`](01-fret-montant.md)) + **fret descendant** (déjà opérationnel).

> ⚠️ **Il n'y a JAMAIS de saut direct Genesis ↔ Nova.** Tout passe par **deux** demi-trajets qui se rejoignent au **Sac d'Orbita**. C'est la loi cardinale faite mécanique (cf. [`../00-canon/03-regles-du-canon.md`](../00-canon/03-regles-du-canon.md) §5).

---

## 🧭 Vue d'ensemble — deux demi-trajets, un pivot

```
🌍 GENESIS                 🛰️ ORBITA (Le Sac)                 🚀 NOVA
┌─────────┐   ⬆️ montant   ┌──────────────────┐   ⬇️ descendant   ┌─────────┐
│ Dépôt   │ ─────────────► │ inventory (Sac)  │ ───────────────► │ Dépôt   │
│ /cargo  │  deposit       │                  │  ship → claim    │ /cargo  │
│  send   │                │                  │  (taxe 1 or)     │  claim  │
└─────────┘                └──────────────────┘                  └─────────┘
            (P0, à coder)            pivot              (déjà opérationnel)
```

Le **Sac** (`inventory`) est le **point de bascule unique**. Tout ce qui traverse y passe et s'y arrête, le temps qu'on décide de le ré-expédier. Genesis et Nova ne se « voient » jamais.

---

## 🚶 Le parcours, étape par étape

### Étape 1 — Produire sur Genesis

- **Joueur :** mine, farme, craft — du Minecraft vanilla normal. Stocke ce qu'il veut envoyer.
- **Technique :** rien de spécial. Items réels dans des coffres autour d'un **Dépôt** (`cargo:depot`, mod présent sur les deux serveurs).

### Étape 2 — Fret montant : du Dépôt au Sac web 🚧 *(P0)*

- **Joueur :** remplit les coffres du Dépôt, tape **`/cargo send`**. Message : *« 384 items renvoyés vers Orbita. »*
- **Technique :** le mod lit les coffres, convertit **item → good_id** (mapping inverse), `POST /api/cargo/deposit` ; Orbita **upsert** `inventory` du joueur. Items consommés **après** confirmation. Détail complet : [`01-fret-montant.md`](01-fret-montant.md).
- **État :** les biens de Genesis sont maintenant des **goods** dans Le Sac web. Ils ont quitté Genesis ; ils ne sont **pas encore** sur Nova.

### Étape 3 — Depuis Orbita : lancer l'expédition vers Nova ✅

- **Joueur :** se connecte sur `gestion.epicube.ch`, choisit un **véhicule**, choisit le **good**, **(P1)** choisit la **destination = Nova**, et expédie.
- **Technique :** `POST /api/ship {vehicle, good, dest?}` → vérifie carburant + flotte libre → `INSERT shipments(arrive_at = now + transitSec×1000, status='transit')`. La **fenêtre de transfert** est ouverte (6 h Fusée … 48 h Bateau ; cf. [`../03-commerce/04-flotte-et-delais.md`](../03-commerce/04-flotte-et-delais.md)). Consomme le carburant.
- **Contraintes :** N véhicules = N expéditions simultanées ; `qty = min(capacité, stock)`.

### Étape 4 — Maturation : l'Expédition devient un Convoi ✅

- **Joueur :** attend la fenêtre (temps réel, mur-horloge). Il peut suivre l'état sur Orbita.
- **Technique :** au prochain accès joueur, `processShipments()` voit `arrive_at` dépassé → `shipments` passe `done` + `INSERT deliveries(status='pending')`. **Une ligne `deliveries` = un Convoi** = l'unité de taxe.

### Étape 5 — Fret descendant : réceptionner sur Nova ✅

- **Joueur :** sur **Nova**, près d'un **Dépôt allumé** (`LIT`) avec assez d'**or**, tape **`/cargo claim`**. Les items se matérialisent dans les coffres.
- **Technique :** le mod `POST /api/cargo/pending` (lecture), puis `POST /api/cargo/claim` (destructif, atomique) → `deliveries → claimed`, items matérialisés via le mapping `good_id → item`. **Taxe : 1 or / convoi** prélevée. Dépôt éteint = pari 30/70 (cf. [`../03-commerce/05-taxes-et-pertes.md`](../03-commerce/05-taxes-et-pertes.md)).
- **État :** l'objet né sur Genesis est **enfin** sur Nova. Il a transité **par Orbita**, payé sa fenêtre et son or.

> 🔁 **L'inverse (Nova → Genesis)** est strictement symétrique : `/cargo send` sur Nova (montant), `/api/ship` vers Genesis, `/cargo claim` sur Genesis. Même pivot, même règles.

---

## 🧬 Séquence technique complète

```mermaid
sequenceDiagram
    participant PG as 🧑‍🚀 Joueur @Genesis
    participant DG as 📦 Dépôt @Genesis
    participant O as 🛰️ Orbita :8100
    participant DB as 🗄️ PostgreSQL
    participant W as 🌐 Joueur @Orbita (web)
    participant DN as 📦 Dépôt @Nova
    participant PN as 🧑‍🚀 Joueur @Nova

    Note over PG,DG: ÉTAPE 1-2 — fret montant (P0)
    PG->>DG: remplit les coffres + /cargo send
    DG->>O: POST /api/cargo/deposit {uuid, items} (x-cargo-key)
    O->>DB: UPSERT inventory (Le Sac) — crédité
    O-->>DG: 200 → le mod retire les items en jeu

    Note over W,DB: ÉTAPE 3 — expédition vers Nova
    W->>O: POST /api/ship {vehicle, good, dest:Nova}
    O->>DB: INSERT shipments(arrive_at=now+transitSec×1000, status=transit)

    Note over O,DB: ÉTAPE 4 — maturation
    W->>O: (un accès plus tard)
    O->>O: processShipments()
    O->>DB: shipments → done ; INSERT deliveries(pending) [+ dest]

    Note over DN,PN: ÉTAPE 5 — fret descendant @Nova
    PN->>DN: /cargo claim (Dépôt LIT + or)
    DN->>O: POST /api/cargo/pending {uuid}
    O-->>DN: {items, convoys}
    DN->>O: POST /api/cargo/claim {uuid}
    O->>DB: deliveries → claimed (−1 or/convoi)
    O-->>DN: items matérialisés
    Note over PN: l'objet né sur Genesis est sur Nova
```

> Remarque : entre l'étape 2 et l'étape 3, **rien n'oblige à enchaîner**. Le Sac peut garder les goods indéfiniment. On peut produire sur Genesis aujourd'hui et expédier vers Nova dans une semaine. Le Sac est un **entrepôt**, pas un tuyau.

---

## 🧭 « Vers quel monde livrer ? » — la question de destination

Aujourd'hui, le descendant ne **choisit pas** de monde : un convoi `pending` est réclamable depuis **n'importe quel** Dépôt lié au joueur. Tant qu'il n'y a qu'un sens, ça passe. Mais dès qu'on fait remonter du fret, **il faut savoir où il redescend** — sinon un convoi destiné à Nova pourrait être réclamé sur Genesis. Deux options.

### Option 1 — Champ `dest` porté par l'expédition *(recommandée, P1)*

On ajoute une **destination** choisie à l'`/api/ship` et propagée jusqu'au convoi.

```js
// /api/ship {vehicle, good, dest}    dest ∈ {"genesis","nova"}
INSERT shipments(..., dest);
// processShipments → INSERT deliveries(..., dest);
// /api/cargo/pending|claim : ne retourne QUE les deliveries dont dest = monde du Dépôt appelant
```

- **+** Intention explicite, anti-erreur, lisible côté UI (« j'envoie vers Nova »).
- **+** Le claim filtre par monde → un convoi Nova ne se réclame que sur Nova.
- **−** Demande que chaque backend **s'identifie** : le mod doit envoyer **quel monde il est** (ex. `world` dans `config/cargo.json` = `"genesis"` / `"nova"`), et `pending`/`claim` doivent prendre ce paramètre. Petite extension d'API.

**Schéma :** ajouter `dest TEXT` à `shipments` et `deliveries` ; ajouter `world` au payload de `pending`/`claim`.

### Option 2 — Résolution par le Dépôt où l'on réclame

Pas de `dest` : un convoi est « apatride » et **devient** Genesis ou Nova selon **l'endroit où on le réclame**.

- **+** Zéro changement de schéma ; le joueur décide à la réception.
- **+** Flexible : « je récupère où je suis ».
- **−** **Casse l'intention** : on ne peut pas *cibler* un monde, donc on ne peut pas vraiment dire « j'envoie ce fer vers Nova ». Or c'est précisément la promesse Genesis → Nova.
- **−** Difficile à narrer (« le convoi va où ? » → « où tu veux » casse l'idée de couloir visé).

### Verdict

**Option 1 (champ `dest`).** Elle seule rend la phrase *« transporter de Genesis vers Nova »* littéralement vraie et vérifiable. Option 2 reste un **fallback** acceptable si l'effort de l'extension `pending`/`claim` est jugé trop lourd pour un premier jet — mais alors le canon doit dire « on récupère où l'on est », pas « on cible un monde ». **Tranché : on vise l'option 1 en P1** (voir [`03-roadmap.md`](03-roadmap.md)).

> ✅ **IMPLÉMENTÉ & DÉPLOYÉ (2026-06-23).** Option 1 en prod : colonne `dest` sur `shipments`+`deliveries`, validée à `/api/ship` (`genesis`/`nova`, sinon `400 bad_dest`), propagée par `processShipments`. Chaque backend déclare son `world` dans `config/cargo.json` (`genesis` / `nova`) et l'envoie sur `pending`/`claim`, qui ne renvoient que les convois `dest = world` (ou `dest IS NULL` = legacy, réclamables partout). UI Orbita : sélecteur de destination + badge « → Nova » en transit. **Vérifié e2e** : un convoi `nova` est invisible au claim Genesis et réclamable sur Nova.

---

## 🔗 Voir aussi

- [`01-fret-montant.md`](01-fret-montant.md) — l'étape 2 en détail (la pièce manquante).
- [`03-roadmap.md`](03-roadmap.md) — P0 (montant) puis P1 (destinations).
- [`../03-commerce/02-anatomie-d-un-convoi.md`](../03-commerce/02-anatomie-d-un-convoi.md) — Expédition vs Convoi.
- [`../03-commerce/04-flotte-et-delais.md`](../03-commerce/04-flotte-et-delais.md) — fenêtres & véhicules de l'étape 3.
- [`../04-architecture-technique/03-pont-cargo-api.md`](../04-architecture-technique/03-pont-cargo-api.md) — endpoints & schéma DB.
