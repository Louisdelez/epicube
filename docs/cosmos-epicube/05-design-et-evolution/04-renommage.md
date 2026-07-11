# 🏷️ Renommage — exposer Genesis / Nova / Orbita sans rien casser

> *« Le code peut s'appeler `survie`. Le joueur, lui, n'entend que **Genesis**. »*

> ✅ **IMPLÉMENTÉ & DÉPLOYÉ (2026-06-23).** Surface joueur passée au canon, infra inchangée : **MOTD** Velocity = « COSMOS EPICUBE » (dégradé) + « 🌍 Genesis · 🚀 Nova · 🛰️ Orbita » (vérifié via server-list ping) ; **alias** `genesis`/`nova` ajoutés dans `velocity.toml` (mêmes backends), `try=["genesis"]` ; **branding web** → « EPICUBE ORBITA » (5 langues) + `<title>` « Epicube Orbita » ; **messages `/cargo`** → « Orbita » (plus de « Gestion »/« Mine Tycoon »). Services/dossiers/db **non touchés**. Reste optionnel : vhost `orbita.epicube.ch`, labels BlueMap.

> 🔁 **MISE À JOUR ARCHITECTURE — voyage par balise (en place & fonctionnel).** On ne **bascule plus** de monde en jeu. Chaque monde a sa **balise** = son **adresse de connexion**, via **forced-hosts Velocity** : `genesis.epicube.ch → ["genesis"]`, `nova.epicube.ch → ["nova"]`, `try=["genesis"]`, bind `0.0.0.0:25565`. **DNS** (zone **Infomaniak**) : A `genesis.epicube.ch` / `nova.epicube.ch` → `51.178.51.40` ; `mc.epicube.ch` reste un alias par défaut → Genesis. **Deux modpacks séparés**, un par monde : **Léger** (≈8 mods) → `genesis.epicube.ch`, **Complet** (25 mods + zip Croptopia) → `nova.epicube.ch` ; séparation stricte (le mauvais pack sur la mauvaise balise **crashe** le client). La commande `/server` **subsiste** côté Velocity mais **n'est plus le voyage canon**. Le mod **`EpicubeGuard`** (Porte d'Orbita, zones spawn/cimetière, `/spawn` `/cimetiere`) a été **RETIRÉ**. **Lore :** la « Porte d'Orbita » est remplacée par la **balise** — le Régisseur cale son cap sur la balise du monde. **Le fret (marchandise) continue de transiter par Orbita — loi cardinale inchangée** ; seul le voyage du **joueur** change (balise directe, plus de `/server`/Porte).

Le canon fixe trois noms : 🌍 **Genesis**, 🚀 **Nova**, 🛰️ **Orbita** ([`../00-canon/03-regles-du-canon.md`](../00-canon/03-regles-du-canon.md) §1). Mais l'**infrastructure** porte des noms de **code** hérités (`survie`, `aventure`, `minetycoon`). Les renommer **brutalement** casserait des services, des configs Velocity, une base de données — pour un gain purement cosmétique.

> 🎯 **Principe directeur :** **garder les noms de CODE internes intacts**, et **exposer les noms canon partout où le joueur regarde** (alias `/server`, MOTD, branding web, messages en jeu). On ne renomme pas l'infra ; on **traduit** la surface.

---

## 🗺️ Tableau de renommage

| Élément (surface) | Nom de code actuel | Nom affiché cible | Couche | Risque / effort |
|---|---|---|---|---|
| Serveur vanilla — clé Velocity `[servers]` | `survie` | **genesis** (alias) | Velocity | Faible — ajouter un **alias**, garder `survie` |
| Serveur modded — clé Velocity `[servers]` | `aventure` | **nova** (alias) | Velocity | Faible — idem |
| Voyage joueur | `/server <clé>` (bascule en jeu) | **balise / adresse** : `genesis.epicube.ch`, `nova.epicube.ch` (forced-hosts) | Velocity + DNS | Fait — forced-hosts + DNS Infomaniak ; `/server` n'est plus le voyage canon |
| MOTD du proxy | (générique) | « 🌍 Genesis · 🚀 Nova · 🛰️ Orbita » | Velocity MOTD | Faible — texte MiniMessage |
| Titre / branding app web | « Mine Tycoon » / « gestion » | **Epicube Orbita** | Front React | Faible — chaîne d'UI |
| Domaine web | `gestion.epicube.ch` | (garder ; option `orbita.epicube.ch` en redirection) | DNS/Proxy | Moyen — DNS + vhost, **non bloquant** |
| Messages `/cargo` en jeu | « renvoyé au serveur web » | « renvoyé vers **Orbita** » | mod Cargo | Faible — chaînes FR |
| Labels carte BlueMap | — / techniques | **Genesis** / **Nova** | BlueMap config | Faible — labels |
| **Service systemd** vanilla | `minecraft-survie.service` | **inchangé** | OS | — **ne pas toucher** |
| **Service systemd** modded | `minecraft.service` | **inchangé** | OS | — **ne pas toucher** |
| **Service systemd** web | `minetycoon-api` | **inchangé** | OS | — **ne pas toucher** |
| **Dossiers** serveurs | `/home/minecraft/server-survie`, `/.../minecraft-server` | **inchangés** | OS | — **ne pas toucher** |
| **Screens** | `survie`, `minecraft` | **inchangés** | OS | — **ne pas toucher** |
| **Base de données** | `minetycoon` (user `tycoon`) | **inchangée** | PostgreSQL | — **ne pas toucher** |

> 🔒 **Tout ce qui est « inchangé » reste tel quel.** Renommer un service, un dossier ou une base = migration risquée pour zéro bénéfice joueur. La traduction se fait **uniquement** sur la surface visible.

---

## 🧩 Comment : Velocity — une balise (forced-host) par monde

Le voyage du joueur se fait par **l'adresse de connexion**. Velocity route chaque adresse vers un backend via `forced-hosts`. On garde les clés de code historiques ; on **expose une balise par monde**.

```toml
bind = "0.0.0.0:25565"

[servers]
# noms de code historiques (conservés — ne rien casser)
survie   = "127.0.0.1:25567"
aventure = "127.0.0.1:25566"

# alias canon, MÊMES backends
genesis  = "127.0.0.1:25567"
nova     = "127.0.0.1:25566"

try = ["genesis"]   # défaut = Genesis (alias = survie)

[forced-hosts]
"genesis.epicube.ch" = ["genesis"]   # balise de Genesis (pack Léger)
"nova.epicube.ch"    = ["nova"]      # balise de Nova    (pack Complet)
```

**DNS (zone Infomaniak)** : enregistrements A `genesis.epicube.ch` et `nova.epicube.ch` → `51.178.51.40`. `mc.epicube.ch` reste un **alias par défaut** → Genesis (forced-host non défini ⇒ `try` ⇒ Genesis).

> Le joueur se connecte **directement** à la balise du monde voulu, **avec le pack assorti** : `genesis.epicube.ch` (Léger) ou `nova.epicube.ch` (Complet). Pas de bascule en jeu.

---

## 🧩 Comment : `/server` — n'est plus le voyage canon

La commande Velocity `/server` **existe encore** mais **ne doit plus être présentée** comme moyen de voyage : un client au **mauvais pack** routé vers l'autre monde **crashe** (Léger sur Nova, ou Complet sur Genesis). On voyage donc **par la balise** (l'adresse + le pack), jamais par `/server`.

Le mod **`EpicubeGuard`** (Porte d'Orbita, zones spawn/cimetière, commandes `/spawn` `/cimetiere`) a été **RETIRÉ** : il n'est plus nécessaire, le routage par adresse remplaçant la Porte. Le plugin `serverswitch` n'est plus le canal de voyage du joueur.

Résultat côté joueur :

```
genesis.epicube.ch (pack Léger)   → Genesis
nova.epicube.ch    (pack Complet) → Nova
mc.epicube.ch                     → Genesis (défaut)
```

---

## 🧩 Comment : MOTD, branding web, messages

- **MOTD Velocity** (MiniMessage, [`02-proxy-et-server.md`](../04-architecture-technique/02-proxy-et-server.md)) : afficher les **noms canon** et la baseline. Textes exacts → [`../06-identite/03-motd-et-messages.md`](../06-identite/03-motd-et-messages.md).
- **Branding web** : remplacer « Mine Tycoon »/« gestion » par **« Epicube Orbita »** dans les titres, l'onglet, l'en-tête. La **db reste `minetycoon`**, le **service reste `minetycoon-api`** — invisible au joueur.
- **Domaine** : garder `gestion.epicube.ch` (fonctionnel). En option, créer `orbita.epicube.ch` en **redirection/alias** vhost — confort, **non bloquant**.
- **Messages `/cargo`** : toute mention du « serveur web » devient « **Orbita** » ; les confirmations parlent de **convois**, **Le Sac**, **fret montant/descendant** (glossaire, [`../00-canon/04-glossaire.md`](../00-canon/04-glossaire.md)).

---

## ⚠️ Pièges à éviter

- ❌ Renommer `minecraft.service`, `minecraft-survie.service`, `minetycoon-api`, la db `minetycoon`, ou les dossiers serveurs. **Zéro gain joueur, gros risque.**
- ❌ Supprimer les clés `survie`/`aventure` de `velocity.toml` (casse `try`, scripts admin, habitudes).
- ❌ Présenter `/server <monde>` au joueur comme moyen de voyage → un client au mauvais pack **crashe** sur l'autre monde. Le voyage canon = **la balise** (adresse + pack).
- ❌ Réintroduire `EpicubeGuard` / la « Porte d'Orbita » : retiré, remplacé par le routage par balise.
- ❌ Changer la clé `block_id`/`good_id` ou le mapping pour « faire joli » : c'est de la **donnée**, pas de la surface.

---

## ✅ Tâches (P3)

- [x] Ajouter alias `genesis`/`nova` dans `velocity.toml` (mêmes backends), `try=["genesis"]`, rechargé.
- [x] **Forced-hosts Velocity** : `genesis.epicube.ch → ["genesis"]`, `nova.epicube.ch → ["nova"]`, bind `0.0.0.0:25565`.
- [x] **DNS Infomaniak** : A `genesis.epicube.ch` / `nova.epicube.ch` → `51.178.51.40` ; `mc.epicube.ch` = alias par défaut → Genesis.
- [x] **Deux modpacks** séparés livrés : **Léger** (≈8 mods) pour `genesis.epicube.ch`, **Complet** (25 mods + zip Croptopia) pour `nova.epicube.ch` ; séparation stricte.
- [x] Mod **`EpicubeGuard`** (Porte d'Orbita, /spawn, /cimetiere) **retiré** ; `/server` n'est plus le voyage canon (legacy).
- [x] **MOTD** canon déployé (variante A « COSMOS EPICUBE » + Genesis · Nova · Orbita), vérifié au ping.
- [x] Web : `<title>` + en-tête (`brand.sub`) → « Epicube Orbita » dans les 5 langues.
- [ ] (Option) vhost `orbita.epicube.ch` → redirection vers `gestion.epicube.ch`.
- [x] Mod : messages `/cargo` → « Orbita » (remplacement de « Epicube Gestion »/« Mine Tycoon »), redéployé sur les 2 serveurs.
- [ ] (Option) labels BlueMap → Genesis / Nova.
- [x] Relecture : plus aucun `survie`/`aventure`/`gestion`/`Mine Tycoon` dans la surface visible (MOTD, /server, /cargo, branding web). *(Le code interne — services, dossiers, db — garde ses noms, par design.)*

---

## 🔗 Voir aussi

- [`../06-identite/01-charte-de-nommage.md`](../06-identite/01-charte-de-nommage.md) — la charte de nommage (qui décide quel mot où).
- [`../06-identite/03-motd-et-messages.md`](../06-identite/03-motd-et-messages.md) — les **textes** exacts (MOTD, messages en jeu).
- [`../04-architecture-technique/02-proxy-et-server.md`](../04-architecture-technique/02-proxy-et-server.md) — `velocity.toml`, `serverswitch`, l'état actuel.
- [`../00-canon/04-glossaire.md`](../00-canon/04-glossaire.md) — le vocabulaire canon à exposer.
- [`03-roadmap.md`](03-roadmap.md) — le renommage comme jalon P3.
