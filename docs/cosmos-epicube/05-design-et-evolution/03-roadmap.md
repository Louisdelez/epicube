# 🗺️ Roadmap — du pont à sens unique au Cosmos vivant

> *« On finit le pont avant de le décorer. »*

Cette roadmap **priorise** le travail restant en phases `P0` → `P4`. La règle de tri est simple : **ce qui débloque le canon d'abord, le confort et l'ambiance ensuite.** Le fret montant (P0) est en tête parce que **sans lui, la promesse centrale est fausse** (cf. [`README.md`](README.md)).

> Chaque jalon donne : **objectif**, **tâches** (cases à cocher), **dépendances**, et **définition de terminé** (DoD).

---

## 📊 Synthèse

| Phase | Jalon | Débloque | Dépend de | Effort |
|---|---|---|---|---|
| **P0** | ⬆️ Fret montant (monde → Sac) | La loi cardinale réalisable | — | Moyen |
| **P1** ✅ | 🧭 Destinations multi-mondes | « cibler Nova » vrai et sûr | P0 | Moyen |
| **P2** | ⚖️ Équilibrage taxes / délais / pertes | Économie juste & fun | P0, P1 | Faible-moyen |
| **P3** ✅ | 🏷️ Renommage cosmétique (Genesis/Nova/Orbita) | Cohérence canon côté joueur | indép. (idéal après P1) | Faible |
| **P4** | 🎭 Events & lore branchés | Univers vivant | P0-P3 | Élevé |

---

## 🚀 P0 — Fret montant *(prioritaire)*

**Objectif :** rendre possible de renvoyer des **items physiques** d'un monde vers Le Sac web, fermant la boucle « tout passe par Orbita ». Spec complète : [`01-fret-montant.md`](01-fret-montant.md).

**Tâches**

- [ ] Mod : mapping **inverse** `item → good_id` (+ règle de collision = good canonique).
- [ ] Mod : `DepotStorage.listAllStacks()` / `removeExactly()`.
- [ ] Mod : sous-commande `/cargo send` + `idemKey` + retrait **post-confirmation**.
- [ ] Web : migration `inventory` unique `(player_id, block_id)` + table `cargo_deposits`.
- [ ] Web : `POST /api/cargo/deposit` (auth `x-cargo-key`, transactionnel, anti-rejeu).
- [ ] Web : erreurs `not_linked` / `replay` / `empty`.
- [ ] Déploiement mod sur **les deux** serveurs.

**Dépendances :** aucune (tout existe pour bâtir dessus).

**✅ Définition de terminé :** un joueur dépose du fer dans un Dépôt sur Genesis, fait `/cargo send`, et **voit la quantité créditée dans Le Sac** sur `gestion.epicube.ch`. Un retry réseau ne double **jamais** le crédit. Les items non mappés restent dans le coffre.

---

## 🧭 P1 — Destinations multi-mondes ✅ *(IMPLÉMENTÉ & DÉPLOYÉ 2026-06-23)*

**Objectif :** un convoi peut **cibler** Genesis **ou** Nova, et n'est réclamable **que** sur le bon monde. Analyse : [`02-vanilla-vers-modded.md`](02-vanilla-vers-modded.md) (option `dest`).

**Tâches**

- [x] Web : `dest` sur `/api/ship` (`"genesis"` / `"nova"`), validé (`bad_dest` → 400).
- [x] Web : colonne `dest` sur `shipments` **et** `deliveries` (propagée par `processShipments`).
- [x] Mod : `world` dans `config/cargo.json` (identité du backend : `genesis` sur Genesis, `nova` sur Nova), envoyé sur `pending`/`claim`.
- [x] Web : `pending`/`claim` prennent `world` → ne retournent que les convois `dest = world` (ou `dest IS NULL`).
- [x] UI Orbita : sélecteur de destination à l'expédition (`SHIP_DESTS`) + destination affichée dans « en transit ».
- [x] Rétro-compat : convois `dest = NULL` (legacy) réclamables partout.

**Dépendances :** P0 (sinon rien à cibler depuis un monde).

**✅ Définition de terminé :** une expédition `dest = nova` est **invisible** à `/cargo claim` sur Genesis et **réclamable** sur Nova. L'UI montre clairement la destination choisie. — **Vérifié e2e** (filtrage pending/claim par monde, propagation ship→delivery, validation `bad_dest`). Reste le test manette-en-main avec un vrai client MC sur les deux mondes.

---

## ⚖️ P2 — Équilibrage taxes / délais / pertes

**Objectif :** rendre l'économie **juste et lisible** une fois le double sens en place. Réf. [`../03-commerce/05-taxes-et-pertes.md`](../03-commerce/05-taxes-et-pertes.md), [`../03-commerce/04-flotte-et-delais.md`](../03-commerce/04-flotte-et-delais.md).

**Tâches**

- [ ] Trancher le **coût du fret montant** (gratuit ? taxe symétrique ? Dépôt `LIT` requis ?).
- [ ] Revoir l'échelle des **fenêtres** (6h/12h/24h/48h) selon le ressenti réel.
- [ ] Calibrer **capacités/coûts/carburant** par véhicule (`data.js`).
- [ ] Réexaminer le **pari 30/70** du Dépôt éteint (toujours équilibré avec le montant ?).
- [ ] Éventuel **plafond/débit** sur `/cargo send` (anti-dump massif instantané).

**Dépendances :** P0, P1 (équilibrer un système incomplet n'a pas de sens).

**✅ Définition de terminé :** une session de test montre des cycles de jeu **ni triviaux ni punitifs** ; les valeurs sont consignées dans `03-commerce/` et `data.js` cohérents.

---

## 🏷️ P3 — Renommage cosmétique ✅ *(IMPLÉMENTÉ & DÉPLOYÉ 2026-06-23)*

**Objectif :** exposer **Genesis / Nova / Orbita** partout où le joueur regarde, **sans casser** les noms de code (`survie`/`aventure`/`minetycoon`). Plan détaillé : [`04-renommage.md`](04-renommage.md).

**Tâches**

- [x] Alias serveurs `genesis`/`nova` dans `velocity.toml` (mêmes backends), `try=["genesis"]`.
- [x] `serverswitch` **v2.0.0** : affiche/suggère `genesis`/`nova`, accepte aussi `survie`/`aventure`, messages thématisés.
- [x] MOTD Velocity en noms canon (« COSMOS EPICUBE » + Genesis · Nova · Orbita), vérifié au ping.
- [x] Branding web : « EPICUBE ORBITA » + `<title>` « Epicube Orbita » (5 langues).
- [x] Messages en jeu `/cargo` : « Orbita » partout (plus de « Gestion »/« Mine Tycoon »).
- [ ] (Option) labels BlueMap, vhost `orbita.epicube.ch`.

**Dépendances :** indépendant techniquement ; **idéalement après P1** pour ne pas renommer une mécanique qui change encore.

**✅ Définition de terminé :** un joueur ne voit **jamais** `survie`/`aventure`/`minetycoon` ; il lit **Genesis/Nova/Orbita**. Les noms de code internes restent intacts (services, db, clés Velocity).

---

## 🎭 P4 — Events & lore branchés

**Objectif :** brancher l'**ambiance** sur le **moteur** : événements qui modulent réellement le commerce, voix du Contremaître, etc. (Le canon §8 exige qu'un event ait un mécanisme technique.)

**Tâches**

- [ ] Définir 2-3 events « moteur » (ex. *tempête de la Déchirure* → délais ×2 temporaires ; *fenêtre exceptionnelle* → carburant réduit).
- [ ] Hook côté Orbita pour moduler `transitSec` / `FUEL_PRICE` / taxe sur une période.
- [ ] Messages du **Contremaître** (cf. [`../06-identite/03-motd-et-messages.md`](../06-identite/03-motd-et-messages.md)).
- [ ] Annonces in-game + web synchronisées.

**Dépendances :** P0-P3 (un event module un système **complet**, nommé et équilibré).

**✅ Définition de terminé :** un event déclenchable change **réellement** un paramètre du fret (mesurable en DB) et s'accompagne d'un message cohérent avec la voix d'Orbita.

---

## 🧱 Vue Gantt (ordre, pas dates)

```mermaid
graph LR
    P0["P0 · Fret montant"] --> P1["P1 · Destinations"]
    P1 --> P2["P2 · Équilibrage"]
    P1 -.recommandé.-> P3["P3 · Renommage"]
    P2 --> P4["P4 · Events & lore"]
    P3 --> P4
```

---

## 🔗 Voir aussi

- [`01-fret-montant.md`](01-fret-montant.md) — le détail de P0.
- [`02-vanilla-vers-modded.md`](02-vanilla-vers-modded.md) — la base de P1.
- [`04-renommage.md`](04-renommage.md) — le détail de P3.
- [`../03-commerce/05-taxes-et-pertes.md`](../03-commerce/05-taxes-et-pertes.md) — la matière de P2.
