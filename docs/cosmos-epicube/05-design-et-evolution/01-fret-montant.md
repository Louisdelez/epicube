# ⬆️ Le fret montant — monde → Orbita (spec)

> *« Jusqu'ici, Orbita ne faisait que livrer. Le fret montant, c'est le jour où le quai apprend à expédier. »*

**Chantier P0.** C'est la moitié manquante du pont. Tant qu'elle n'existe pas, **rien ne remonte** d'un monde vers Le Sac web, et donc **rien ne peut traverser** vers l'autre monde (cf. [`README.md`](README.md) et la loi cardinale, [`../00-canon/03-regles-du-canon.md`](../00-canon/03-regles-du-canon.md) §5).

> ✅ **IMPLÉMENTÉ & DÉPLOYÉ (2026-06-23).** L'endpoint `POST /api/cargo/deposit` est en prod sur Orbita (table `cargo_deposits` créée, route transactionnelle/idempotente), et la commande `/cargo send` + le mapping inverse `item → good` sont dans le mod Cargo, redéployés sur **Genesis et Nova**. Pipeline serveur **vérifié e2e** (crédit exact, replay `409` sans double-crédit, cumul, `404`/`400`/`403`). Reste à valider en jeu avec un vrai client (placer un Dépôt, remplir les coffres, `/cargo link` puis `/cargo send`). Détails d'implémentation en bas de page.

Cette page **spécifie** le fret montant côté **joueur**, côté **mod** et côté **Orbita**, avec pseudo-code, format JSON, gestion d'erreurs et garanties d'atomicité — assez pour qu'un dev l'implémente.

---

## 🎯 Objectif

Permettre à un joueur, depuis un monde (Genesis **ou** Nova), de **prendre des items physiques** posés dans un Dépôt et de les faire **remonter** vers son **Sac** web (table `inventory`). Une fois dans Le Sac, ces items deviennent du fret expédiable vers **n'importe quel monde** via `/api/ship` — y compris l'autre monde. **C'est ce qui ferme la boucle « tout passe par Orbita ».**

> 🧠 Le fret montant ne « téléporte » rien d'un serveur à l'autre. Il **consomme** des items en jeu et **crédite** une ligne `inventory` côté web. Le voyage inter-mondes, lui, reste le job du fret descendant (`/api/ship` → claim).

---

## 🕹️ Design d'interaction (côté joueur)

Deux options évaluées. **Recommandation : option A** (commande), parce qu'elle réutilise le pattern `/cargo` existant et reste lisible.

### Option A — `/cargo send` (recommandée)

Le joueur **remplit les coffres** rattachés au Dépôt (le `DepotStorage`, rayon 6) avec ce qu'il veut envoyer, puis lance :

```
/cargo send          → aspire TOUT le contenu mappable des coffres du Dépôt le plus proche,
                        le convertit en goods, et le crédite au Sac web.
```

- Réutilise la **détection de Dépôt le plus proche** déjà codée pour `/cargo claim` (boîte ±6 horizontal / ±4 vertical).
- Le Dépôt doit être **lié** (le joueur a fait `/cargo link`) et — par symétrie avec le descendant — **allumé** (`LIT`) si l'on veut appliquer un coût/garantie (à trancher en P2 ; **par défaut le montant est gratuit**, voir plus bas).
- Confirmation en jeu : *« 384 items renvoyés vers Orbita (5 goods). 12 items non reconnus, laissés sur place. »*

### Option B — shift-clic / slot d'envoi

Un **slot ou coffre « OUT »** dédié dans l'UI du Dépôt : tout ce qu'on y dépose est aspiré vers Le Sac en continu (tick périodique). Plus « magique », mais demande une UI custom et un débit régulé. **Reporté** : plus coûteux à coder, moins explicite. À reconsidérer en P2 si le flux le justifie.

> **Décision de spec :** on implémente **A** en P0. B reste une amélioration ergonomique optionnelle.

---

## 🔁 Le flux

```mermaid
sequenceDiagram
    participant P as 🧑‍🚀 Joueur (en jeu)
    participant M as 📦 Dépôt (mod Cargo)
    participant O as 🛰️ Orbita :8100
    participant DB as 🗄️ PostgreSQL

    P->>M: remplit les coffres du Dépôt
    P->>M: /cargo send
    M->>M: lit DepotStorage (rayon 6)
    M->>M: item → good_id (mapping INVERSE)
    Note over M: items non mappés → laissés dans le coffre
    M->>O: POST /api/cargo/deposit {uuid, items:[{good,qty}], idemKey} (x-cargo-key)
    O->>DB: SELECT player WHERE mc_uuid = uuid
    alt joueur non lié
        O-->>M: 404 {ok:false, error:"not_linked"}
        M->>M: ne consomme RIEN, prévient le joueur
    else joueur lié
        O->>DB: BEGIN
        O->>DB: UPSERT inventory(player_id, block_id=good) qty += qty  (par good)
        O->>DB: INSERT cargo_deposits(idemKey, ...) — anti-rejeu
        O->>DB: COMMIT
        O-->>M: 200 {ok:true, credited:[{good,qty}]}
        M->>M: RETIRE des coffres exactement les items confirmés
        M->>P: "X items renvoyés vers Orbita"
    end
```

> 🔑 **Ordre critique :** le mod **n'enlève les items qu'après** un `200` confirmé par Orbita. Si l'appel échoue (réseau, joueur non lié, 5xx), **rien n'est consommé** — les items restent dans le coffre. On ne détruit jamais de fret sur une promesse.

---

## 🌐 Le nouvel endpoint — `POST /api/cargo/deposit`

À **créer** côté Orbita (Fastify, `app-server/`), dans la famille des routes `x-cargo-key` (auth `cargoAuthed`).

### Requête

```http
POST /api/cargo/deposit
x-cargo-key: <CARGO_KEY>
Content-Type: application/json

{
  "uuid": "0a1b2c3d-...",          // UUID Minecraft du joueur (sert à retrouver player.mc_uuid)
  "items": [                        // déjà converti côté mod en goods
    { "good": "iron_ore", "qty": 192 },
    { "good": "r_iron",   "qty": 64  }
  ],
  "idemKey": "uuid:1718900000:abc"  // clé d'idempotence générée par le mod (anti-double-crédit)
}
```

### Réponse — succès

```json
{ "ok": true, "credited": [ { "good": "iron_ore", "qty": 192 }, { "good": "r_iron", "qty": 64 } ] }
```

### Réponse — erreurs

| HTTP | `error` | Cause | Le mod fait quoi |
|---|---|---|---|
| `401` | `bad_key` | `x-cargo-key` absent/faux | abort, log ; ne consomme rien |
| `404` | `not_linked` | aucun `players.mc_uuid = uuid` | message « lie ton compte d'abord (`/cargo link`) » ; ne consomme rien |
| `409` | `replay` | `idemKey` déjà traité | considère le crédit **déjà fait** ; consomme les items (le crédit a eu lieu au 1er appel) |
| `400` | `empty` / `bad_payload` | `items` vide ou malformé | rien à faire |
| `500` | `server` | erreur interne | ne consomme rien, retente plus tard |

> Note sur `409 replay` : c'est le cas « le 1er appel a réussi mais la réponse s'est perdue, le mod retente ». Le serveur a déjà crédité ; il répond `409` **sans recréditer**, et le mod peut enfin retirer les items en toute sécurité.

---

## 🧩 Côté mod — pseudo-code

```java
// CargoCommands : nouvelle sous-commande "send"
void onSend(ServerPlayer player) {
    DepotBlockEntity depot = findNearestDepot(player);          // réutilise le lookup de /cargo claim
    if (depot == null) { msg(player, "Aucun Dépôt à proximité."); return; }

    // 1) lire l'inventaire des coffres rattachés (rayon 6)
    List<ItemStack> stacks = depot.storage().listAllStacks();

    // 2) item → good_id (mapping INVERSE de l'ItemMapping)
    Map<String,Long> goods = new HashMap<>();
    List<ItemStack> unmapped = new ArrayList<>();
    for (ItemStack s : stacks) {
        String good = ItemMapping.goodFor(s.getItem());          // ⚠️ INVERSE à coder (voir plus bas)
        if (good == null) { unmapped.add(s); continue; }         // non reconnu → on n'y touche pas
        goods.merge(good, (long) s.getCount(), Long::sum);
    }
    if (goods.isEmpty()) { msg(player, "Rien d'envoyable dans ce Dépôt."); return; }

    // 3) idempotence : une clé stable pour CETTE opération
    String idemKey = player.getUUID() + ":" + System.currentTimeMillis() + ":" + shortHash(goods);

    // 4) POST async vers Orbita (n'enlève RIEN avant la réponse)
    CargoClient.post("/api/cargo/deposit",
        json("uuid", player.getUUID(), "items", toGoodList(goods), "idemKey", idemKey),
        resp -> {
            if (resp.ok() || resp.status() == 409) {             // 409 = déjà crédité, sûr de retirer
                depot.storage().removeExactly(goods);            // retire SEULEMENT ce qui a été crédité
                msg(player, sum(goods) + " items renvoyés vers Orbita ("
                          + goods.size() + " goods)."
                          + (unmapped.isEmpty() ? "" : " " + count(unmapped) + " non reconnus, laissés sur place."));
            } else if (resp.status() == 404) {
                msg(player, "Lie d'abord ton compte : /cargo link");
            } else {
                msg(player, "Orbita n'a pas répondu, réessaie. (rien n'a été envoyé)");
            }
        });
}
```

### Le mapping inverse `item → good_id`

L'`ItemMapping` actuel ne va que dans le sens `good_id → item` (cf. [`../04-architecture-technique/04-mapping-good-item.md`](../04-architecture-technique/04-mapping-good-item.md)). Pour le montant, il faut **l'inverse** :

```java
// Construit une fois, à l'init du mod, à partir de la même table d'alias.
static Map<Item, String> INVERSE;   // minecraft:iron_ingot -> "r_iron", etc.

static String goodFor(Item item) {
    String aliased = INVERSE.get(item);                 // alias explicite prioritaire
    if (aliased != null) return aliased;
    Identifier id = Registries.ITEM.getId(item);        // sinon: id vanilla brut
    if ("minecraft".equals(id.getNamespace())) return id.getPath();   // "stone", "iron_ore"...
    return null;                                        // item non mappable → non reconnu
}
```

> ⚠️ **Collisions de l'inverse.** Plusieurs `good_id` peuvent pointer vers le **même** item (ex. `r_stone` et `stone` → `minecraft:stone`). À l'inverse, un item ne peut renvoyer **qu'un seul** good. **Décision de spec :** pour tout item ambigu, l'inverse renvoie le good **canonique** (le brut vanilla par défaut : `stone`, pas `r_stone`), sauf alias explicitement déclaré « réversible ». Documenter chaque cas réversible dans l'`ItemMapping` et dans [`04-mapping-good-item.md`](../04-architecture-technique/04-mapping-good-item.md).

---

## 🧮 Côté Orbita — pseudo-code (Fastify + pg)

```js
// routes/cargo.js — auth x-cargo-key (cargoAuthed)
app.post('/api/cargo/deposit', { preHandler: cargoAuthed }, async (req, reply) => {
  const { uuid, items, idemKey } = req.body || {};
  if (!Array.isArray(items) || items.length === 0) return reply.code(400).send({ ok:false, error:'empty' });

  const player = await db.oneOrNone('SELECT id FROM players WHERE mc_uuid=$1', [uuid]);
  if (!player) return reply.code(404).send({ ok:false, error:'not_linked' });

  return db.tx(async t => {                              // ATOMIQUE
    // 1) anti-rejeu : si idemKey déjà vu, on ne recrédite pas
    if (idemKey) {
      const seen = await t.oneOrNone('SELECT 1 FROM cargo_deposits WHERE idem_key=$1', [idemKey]);
      if (seen) return reply.code(409).send({ ok:false, error:'replay' });
    }

    // 2) crédite le Sac, good par good (UPSERT)
    const credited = [];
    for (const { good, qty } of items) {
      if (!good || !(qty > 0)) continue;                 // ignore les lignes vides
      await t.none(`
        INSERT INTO inventory(player_id, block_id, qty) VALUES($1,$2,$3)
        ON CONFLICT (player_id, block_id) DO UPDATE SET qty = inventory.qty + EXCLUDED.qty`,
        [player.id, good, qty]);
      credited.push({ good, qty });
    }

    // 3) trace l'idempotence DANS la même transaction
    if (idemKey) await t.none(
      'INSERT INTO cargo_deposits(idem_key, player_id, payload, created_at) VALUES($1,$2,$3,now())',
      [idemKey, player.id, JSON.stringify(credited)]);

    return reply.send({ ok:true, credited });
  });
});
```

### Nouvelle table `cargo_deposits` (anti-rejeu)

| Colonne | Type | Rôle |
|---|---|---|
| `idem_key` | TEXT **unique** | clé d'idempotence (1 opération = 1 ligne) |
| `player_id` | — | qui a déposé |
| `payload` | JSONB | ce qui a été crédité (audit) |
| `created_at` | TIMESTAMP | quand |

> Prérequis : `inventory` doit avoir une **contrainte unique `(player_id, block_id)`** pour que l'`ON CONFLICT` fonctionne. Si elle manque, l'ajouter (migration P0).

---

## 🛡️ Garanties

| Propriété | Comment elle est tenue |
|---|---|
| **Atomicité** | Tout le crédit + la trace d'idempotence dans **une transaction** (`db.tx`). En cas d'erreur, rollback total : ni crédit, ni trace. |
| **Idempotence** | `idemKey` unique + table `cargo_deposits`. Un retry du mod ne crédite **jamais** deux fois (réponse `409`). |
| **Pas de perte** | Le mod **ne retire les items qu'après** `200` (ou `409`, où le crédit est garanti d'avoir eu lieu). Échec ⇒ items intacts dans le coffre. |
| **Items non mappés** | Laissés dans le coffre, jamais détruits. Message au joueur. (Symétrique du « good inconnu → AIR » du descendant, mais ici **non destructif**.) |
| **Joueur non lié** | `404 not_linked`, aucun crédit, aucun retrait. Message « `/cargo link` d'abord ». |

---

## 💰 Coût du montant — décision

Le descendant coûte 1 or/convoi (droit de passage). **Pour le montant, par défaut : gratuit en P0** (on veut d'abord que ça marche). L'équilibrage (taxe montante symétrique ? Dépôt `LIT` obligatoire ? plafond/débit ?) est un sujet **P2** — voir [`03-roadmap.md`](03-roadmap.md) et [`../03-commerce/05-taxes-et-pertes.md`](../03-commerce/05-taxes-et-pertes.md).

---

## ✅ Tâches

**Côté mod Cargo** — `~/dev/cargo`, rebuild sur `.230` (`~/build/cargo`, gradle 9.5.1), jar → `mods/` des 2 serveurs

- [x] Construire le mapping **inverse** `item → good_id` à l'init (`ItemMapping.goodFor` + table `INVERSE` dérivée des alias).
- [x] Good canonique pour les items aliasés (alias bijectifs → inverse non ambigu ; tout autre item vanilla → son propre path).
- [x] `DepotStorage.scanForSend()` (lecture seule) et `removeGoods(Map<good,qty>)` (clampé au présent).
- [x] Sous-commande `/cargo send` dans `CargoCommands` (réutilise le lookup de Dépôt de `/cargo claim`).
- [x] `idemKey` stable par opération (`uuid:millis:hash(goods)`).
- [x] POST async `/api/cargo/deposit` (`CargoClient.deposit`) ; **items retirés seulement après `200`/`409`**.
- [x] Messages joueur FR + 5 langues (`cargo.send.empty/ok/ok.partial/fail` dans `Lang`).
- [x] Redéployé sur **les deux** serveurs (Genesis + Nova), chargé sans erreur (logs « Cargo ready »).

**Côté Orbita** — `~/dev/minetycoon/app-server/server.js`, déployé `/opt/minetycoon/server`, service `minetycoon-api`

- [x] Contrainte unique `inventory(player_id, block_id)` : **déjà présente** (PRIMARY KEY) — pas de migration nécessaire.
- [x] Table `cargo_deposits(idem_key PK, player_id, payload jsonb, created_at)` (créée par `initDb`).
- [x] Route `POST /api/cargo/deposit` sous `cargoAuthed`, transactionnelle (client pg dédié, `BEGIN`/`COMMIT`).
- [x] `not_linked` (404), `replay` (409 via `ON CONFLICT DO NOTHING`), `empty` (400), `forbidden` (403), `server` (500).
- [x] Test e2e **API** : crédit exact, replay sans double-crédit, cumul multi-dépôt, 404/400/403, cleanup. *(Reste le test in-game `/cargo send` → ship → claim avec un vrai client MC.)*

---

## 🔗 Voir aussi

- [`02-vanilla-vers-modded.md`](02-vanilla-vers-modded.md) — le parcours complet où le montant est le premier acte.
- [`../04-architecture-technique/03-pont-cargo-api.md`](../04-architecture-technique/03-pont-cargo-api.md) — les endpoints existants à côté desquels `deposit` s'ajoute.
- [`../04-architecture-technique/04-mapping-good-item.md`](../04-architecture-technique/04-mapping-good-item.md) — le mapping qu'il faut inverser.
- [`../03-commerce/03-le-depot.md`](../03-commerce/03-le-depot.md) — le Dépôt qui devient bidirectionnel.
- [`../00-canon/04-glossaire.md`](../00-canon/04-glossaire.md) — « fret montant », « Le Sac ».
