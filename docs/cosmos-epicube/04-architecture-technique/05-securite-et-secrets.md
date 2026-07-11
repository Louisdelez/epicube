# 🔐 Sécurité & secrets

> Pourquoi on ne peut pas tricher, contourner le proxy, ni se faire passer pour le mod.

Le Cosmos repose sur quelques principes simples mais stricts : **une seule porte
authentifiée** (le proxy), **des backends injoignables en direct**, **des secrets
partagés** pour la confiance interne, et **un serveur autoritaire** côté web. Cette page
décrit le modèle et **liste où vivent les secrets — sans jamais écrire leur valeur**.

> ⚠️ Modèle susceptible d'évoluer. Vérifier l'état réel sur la machine
> (`ssh louis@192.168.0.230`) et dans les fichiers cités.

---

## 🛡️ Le modèle d'authentification Minecraft

### Online-mode : proxy vs backends

| Couche | `online-mode` | Conséquence |
|---|---|---|
| **Velocity** (le Sas) | `true` | **Authentifie chaque joueur auprès de Mojang** |
| **Genesis / Nova** | `false` | Ne re-vérifie pas Mojang (déjà fait par le proxy) |

À première vue, `online-mode=false` sur un backend serait dangereux (on pourrait
usurper un pseudo). Ce qui rend le tout sûr, c'est la combinaison suivante.

### Pas de bypass : `server-ip=127.0.0.1`

Les deux backends ont **`server-ip=127.0.0.1`** : ils **bind sur le loopback**. Ils ne
sont donc **joignables que depuis la machine elle-même** — concrètement, **seulement par
Velocity**. Personne de l'extérieur ne peut atteindre `25566`/`25567` directement.

```mermaid
graph LR
    EXT["🌍 Attaquant externe"] -->|"25565 (seul ouvert)"| VEL["Velocity\nonline-mode=true\n(auth Mojang)"]
    EXT -. "25566 / 25567\nINJOIGNABLES\n(loopback only)" .-x BK["Backends\nonline-mode=false"]
    VEL -->|"loopback + secret"| BK
```

> ✅ **Résultat :** `online-mode=false` sur les backends est **sans danger**, parce que
> la seule façon de les atteindre passe par Velocity, qui **a déjà authentifié** le
> joueur. Pas de porte dérobée.

### Forwarding moderne + secret partagé

Velocity transmet l'identité du joueur aux backends via le **forwarding moderne**
(`player-info-forwarding-mode = "modern"`). Les backends acceptent ce forwarding grâce
au mod **FabricProxy-Lite**, qui détient le **même secret** que le proxy. Sans le bon
secret, un backend **refuse** la connexion forwardée → on ne peut pas se faire passer
pour le proxy.

### Permissions en jeu : LuckPerms

Les droits in-game sont gérés par **LuckPerms** sur les backends. (À noter : on ne
voyage plus entre mondes via une commande — chaque monde a sa propre **adresse**
(`genesis.epicube.ch` / `nova.epicube.ch`) routée par les **forced-hosts** de Velocity.
La commande native `/server` de Velocity reste techniquement utilisable mais n'est plus
le moyen de voyage canon, cf. [`02-proxy-et-server.md`](02-proxy-et-server.md).)

---

## 🌐 La sécurité du pont Cargo ↔ Orbita

Deux mécanismes d'auth **distincts** selon qui appelle :

| Appelant | Mécanisme | Protège |
|---|---|---|
| **Mod Cargo** (le Dépôt) | header **`x-cargo-key`** = `CARGO_KEY` (vérif `cargoAuthed`) | `link-token`, `link`, `pending`, `claim` |
| **Navigateur** (joueur web) | **session cookie** (`currentPlayer`) | `/api/ship`, `/api/buy/*`, `/api/cargo/code`, `unlink`, `link-confirm` |

- Les routes **mod-side** ne sont accessibles **qu'avec la bonne `CARGO_KEY`** : un tiers
  sans la clé ne peut ni lister (`pending`) ni réclamer (`claim`) le fret de quelqu'un.
- Les routes **web** s'appuient sur la **session du joueur** : on n'agit que sur **son
  propre** compte.

### Serveur autoritaire (anti-triche)

Orbita applique le modèle **serveur autoritaire** : toute la logique économique (coûts,
délais `transitSec`, génération des convois, taxe `GOLD_PER_CONVOY`, `claim` atomique)
est **calculée et validée côté serveur**. Le client ne fait que **demander** ; il ne
décide rien. Un client modifié ne peut pas s'octroyer des items ou contourner les délais.
Le `claim` est de plus **atomique et irréversible**
(`UPDATE ... SET status='claimed' RETURNING`) → pas de double-réclamation.

---

## 🗝️ Les secrets — où ils vivent (PAS leur valeur)

> 🚫 **Ne jamais écrire la valeur d'un secret dans cette bible** ni dans le dépôt public.
> Cette table indique uniquement **l'emplacement** de chaque secret.

| Secret | Rôle | Emplacement(s) |
|---|---|---|
| **`forwarding.secret`** | Confiance proxy ↔ backends (forwarding moderne) | `velocity.toml` (Velocity) |
| (le même) côté backends | Acceptation du forwarding | `config/FabricProxy-Lite.toml` (Genesis **et** Nova) |
| **`CARGO_KEY`** côté mod | En-tête `x-cargo-key` envoyé par le Dépôt | `config/cargo.json` (Genesis **et** Nova) |
| **`CARGO_KEY`** côté Orbita | Vérification `cargoAuthed` des routes mod-side | `/etc/systemd/system/minetycoon-api.service.d/cargo.conf` |

> 🔗 Le `forwarding.secret` de Velocity **doit être identique** à celui des deux
> `FabricProxy-Lite.toml`. La `CARGO_KEY` du `cargo.json` (mods) **doit être identique**
> à celle de `cargo.conf` (Orbita). Toute désynchronisation casse, respectivement, la
> connexion au backend ou le pont Cargo.

---

## ✅ Bonnes pratiques

- **Ne jamais committer** un secret dans le monorepo public (`epicube` est en MIT, public).
- **Garder loopback** : ne pas changer `server-ip=127.0.0.1` sur les backends, ni ouvrir
  `25566`/`25567` sur le VPS — ce serait rouvrir le bypass.
- **N'exposer que le strict nécessaire** côté nftables (aujourd'hui : `25565/tcp`,
  `24454-24455/udp`). BlueMap, Aegis, Orbita et PostgreSQL restent internes.
- **Faire tourner les secrets** en cas de fuite, et resynchroniser **les deux côtés** de
  chaque paire.
- **Surveiller les logs** du mod Cargo (warns sur goods inconnus, cf.
  [`04-mapping-good-item.md`](04-mapping-good-item.md)) et les refus de forwarding.
- **Sauvegarder** la DB `minetycoon` : elle est l'unique source de vérité du fret et des
  comptes liés.

---

## 🔗 Voir aussi

- [`01-topologie-serveurs.md`](01-topologie-serveurs.md) — ports & exposition réseau
- [`02-proxy-et-server.md`](02-proxy-et-server.md) — Velocity & FabricProxy-Lite
- [`03-pont-cargo-api.md`](03-pont-cargo-api.md) — endpoints & schéma DB
