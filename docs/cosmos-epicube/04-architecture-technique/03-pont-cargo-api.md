# 📦 Le pont Cargo ↔ Orbita

> Le seul corridor à travers la Déchirure : un mod Fabric qui parle HTTP à l'app web.

Genesis et Nova **ne se voient pas**. Le seul moyen de faire transiter du fret d'un
monde à l'autre, c'est **Orbita** (l'app web). Le mod **Cargo** (le bloc « Dépôt »)
dialogue avec Orbita par **HTTP sortant**. Cette page liste **tous les endpoints**,
décrit les **flux**, donne une **séquence de bout en bout** et le **schéma DB**.

> ⚠️ Endpoints, payloads et schéma susceptibles d'évoluer. Sources de vérité :
> `~/dev/minetycoon/` (app), `../../mods/cargo/` (mod), `config/cargo.json` (backends).

---

## 🧩 Les deux moitiés du pont

### Le mod Cargo (côté Minecraft)

| Caractéristique | Valeur |
|---|---|
| Identité | Fabric `ch.epicube.cargo` v1.0.0 (Polymer) |
| Présent sur | **les deux** serveurs (Genesis + Nova) |
| Jar | `mods/cargo-1.0.0.jar` |
| Config | `config/cargo.json` → `{ apiBase: "http://127.0.0.1:8100", key: CARGO_KEY }` |
| Bloc | `cargo:depot` (le Dépôt) |
| Réseau | client HTTP **async**, **POST JSON sortant**, header `x-cargo-key` |
| Ports ouverts côté MC | **aucun** (uniquement des appels sortants) |

> 🔒 Le mod n'**écoute** rien : il **appelle** Orbita. Aucune surface d'attaque réseau
> ajoutée côté Minecraft.

### L'app Orbita (côté web)

| Caractéristique | Valeur |
|---|---|
| Nom de code | `minetycoon` |
| Front | `app/` — Vite + React |
| Back | `app-server/` — Fastify (ESM) + `pg` |
| Déploiement | `/opt/minetycoon`, service `minetycoon-api`, port `8100` |
| DB | PostgreSQL `minetycoon` (user `tycoon`) |
| Base publique | `PUBLIC_BASE = https://gestion.epicube.ch` |
| `CARGO_KEY` | dans `/etc/systemd/system/minetycoon-api.service.d/cargo.conf` |
| Modèle | **serveur autoritaire** (anti-triche : la logique vit côté serveur) |

---

## 🔐 Endpoints côté mod (Cargo) — `x-cargo-key`

Ces routes sont appelées **par le Dépôt** (le mod). Elles exigent l'en-tête
`x-cargo-key` valant `CARGO_KEY` ; la vérification interne est `cargoAuthed`.

| Méthode + route | Payload | Réponse | Effet |
|---|---|---|---|
| `POST /api/cargo/link-token` | `{ uuid, name }` | `{ url: PUBLIC_BASE/link/<token>, ttlMs }` | Génère un lien de liaison de compte |
| `POST /api/cargo/link` | `{ code, uuid, name }` | `{ ok, username }` | Lie un compte MC à un compte web via un **code** |
| `POST /api/cargo/pending` | `{ uuid }` | `{ ok, username, items:[{good,qty}], convoys:<count> }` | **Lecture seule** : ce qui attend au Dépôt |
| `POST /api/cargo/claim` | `{ uuid }` | `{ ok, username, items:[{good,qty}], convoys:[{good,qty}], count }` | **Réclame** : marque les livraisons `claimed` (atomique, irréversible) |

> 🧠 **`pending` est non destructif** (on regarde), **`claim` est destructif** (on prend) :
> `claim` fait un `UPDATE deliveries SET status='claimed' ... RETURNING` — atomique et
> **irréversible**. `items` est agrégé par good ; `convoys` détaille good/qty **par convoi**.

---

## 🍪 Endpoints côté session web — cookie joueur

Ces routes sont appelées **depuis le navigateur** (le joueur connecté sur Orbita).
Elles s'appuient sur la **session cookie** (`currentPlayer`), **pas** sur `CARGO_KEY`.

| Méthode + route | Payload | Rôle |
|---|---|---|
| `POST /api/ship` | `{ vehicle, good }` | Lance une **expédition** (web → monde) |
| `POST /api/buy/vehicle` | — | Achète un véhicule (flotte) |
| `POST /api/buy/fuel` | — | Achète du carburant |
| `POST /api/cargo/code` | — | Génère un **code** de liaison |
| `POST /api/cargo/unlink` | — | Délie le compte MC |
| `POST /api/cargo/link-confirm` | `{ token }` | Confirme une liaison via un **token** |

---

## 🔁 Les flux

### Descendant (web → monde) — **opérationnel**

```
/api/ship  →  INSERT shipments(arrive_at = now + transitSec×1000, status='transit')
              ↓ (à chaque accès du joueur)
processShipments  →  shipments passe en 'done'  +  INSERT deliveries(status='pending')
              ↓ (le mod PULL au Dépôt)
POST /api/cargo/pending  →  le joueur voit son fret en attente
POST /api/cargo/claim    →  deliveries → 'claimed', les items se matérialisent en jeu
```

### Montant (monde → web) — **n'existe pas encore**

Aujourd'hui, le sens **monde → Orbita** ne transporte **pas** de fret : seuls la
**liaison de compte** et le **claim** existent côté mod. Le **« fret montant »** (confier
des biens au Dépôt pour qu'ils remontent vers Orbita) est **spécifié mais non
implémenté** : voir [`../05-design-et-evolution/01-fret-montant.md`](../05-design-et-evolution/01-fret-montant.md).

### Séquence complète d'une expédition

```mermaid
sequenceDiagram
    participant W as 🌐 Joueur (web)
    participant O as 🛰️ Orbita :8100
    participant DB as 🗄️ PostgreSQL
    participant M as 📦 Dépôt (mod Cargo)

    W->>O: POST /api/ship {vehicle, good}
    O->>DB: INSERT shipments(arrive_at = now + transitSec×1000, status=transit)
    Note over O,DB: fenêtre de transfert ouverte

    W->>O: (un accès joueur plus tard)
    O->>O: processShipments()
    O->>DB: UPDATE shipments SET status=done
    O->>DB: INSERT deliveries(status=pending)

    M->>O: POST /api/cargo/pending {uuid}  (x-cargo-key)
    O->>DB: SELECT deliveries pending
    O-->>M: {items, convoys}  (lecture seule)

    M->>O: POST /api/cargo/claim {uuid}    (x-cargo-key)
    O->>DB: UPDATE deliveries SET status=claimed RETURNING
    O-->>M: {items, convoys, count}
    Note over M: les items apparaissent au Dépôt
```

---

## 🗄️ Schéma de la base (PostgreSQL `minetycoon`)

### `players` — le compte web

| Colonne | Type | Rôle |
|---|---|---|
| `id` | — | identifiant joueur |
| `vehicles` | JSONB | `{ vehicleId: count }` — la flotte |
| `fuel` | BIGINT | carburant |
| `mc_uuid` | TEXT **unique** | UUID Minecraft lié |
| `mc_name` | TEXT | pseudo MC |
| `cargo_code` | TEXT | code de liaison courant |
| `cargo_code_exp` | BIGINT | expiration du code |

### `inventory` — le **Sac**

| Colonne | Type | Rôle |
|---|---|---|
| `player_id` | — | propriétaire |
| `block_id` | TEXT | **= un `good_id`** |
| `qty` | — | quantité détenue |

### `shipments` — les **expéditions** (en vol)

| Colonne | Type | Rôle |
|---|---|---|
| `id` | — | id de l'expédition |
| `player_id` | — | propriétaire |
| `vehicle` | — | véhicule utilisé |
| `good_id` | TEXT | marchandise |
| `qty` | — | quantité |
| `depart_at` | — | départ |
| `arrive_at` | — | arrivée (`now + transitSec×1000`) |
| `status` | `transit` \| `done` | état |

### `deliveries` — les **convois** (1 ligne = 1 convoi)

| Colonne | Type | Rôle |
|---|---|---|
| `id` | — | id du convoi |
| `player_id` | — | destinataire |
| `good_id` | TEXT | marchandise |
| `qty` | — | quantité |
| `ready_at` | — | prêt à réclamer |
| `status` | `pending` \| `claimed` | état |

> 📦 **Une ligne `deliveries` = un convoi.** C'est l'unité de taxe et de risque
> (1 droit de passage / convoi). `pending` = en attente au Dépôt, `claimed` = réclamé.

### `cargo_links` — liaisons de compte en cours

| Colonne | Type | Rôle |
|---|---|---|
| `token` | TEXT | jeton de liaison |
| `mc_uuid` | TEXT | UUID MC à lier |
| `mc_name` | TEXT | pseudo MC |
| `exp` | — | expiration |

---

## 🔗 Voir aussi

- [`04-mapping-good-item.md`](04-mapping-good-item.md) — comment un `good_id` devient un item
- [`05-securite-et-secrets.md`](05-securite-et-secrets.md) — `CARGO_KEY` et l'auth des routes
- [`../03-commerce/03-le-depot.md`](../03-commerce/03-le-depot.md) — le Dépôt côté lore
- [`../03-commerce/04-flotte-et-delais.md`](../03-commerce/04-flotte-et-delais.md) — flotte & fenêtres
- [`../05-design-et-evolution/01-fret-montant.md`](../05-design-et-evolution/01-fret-montant.md) — le fret montant à construire
