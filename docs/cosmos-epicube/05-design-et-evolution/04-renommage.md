# 🏷️ Renommage — exposer Genesis / Nova / Orbita sans rien casser

> *« Le code peut s'appeler `survie`. Le joueur, lui, n'entend que **Genesis**. »*

> ✅ **IMPLÉMENTÉ & DÉPLOYÉ (2026-06-23).** Surface joueur passée au canon, infra inchangée : **MOTD** Velocity = « COSMOS EPICUBE » (dégradé) + « 🌍 Genesis · 🚀 Nova · 🛰️ Orbita » (vérifié via server-list ping) ; **alias** `genesis`/`nova` ajoutés dans `velocity.toml` (mêmes backends), `try=["genesis"]` ; plugin **`serverswitch` v2.0.0** recompilé → n'expose que `genesis`/`nova`, messages thématisés Sas/couloir, accepte encore `survie`/`aventure` ; **branding web** → « EPICUBE ORBITA » (5 langues) + `<title>` « Epicube Orbita » ; **messages `/cargo`** → « Orbita » (plus de « Gestion »/« Mine Tycoon »). Services/dossiers/db **non touchés**. Reste optionnel : vhost `orbita.epicube.ch`, labels BlueMap.

Le canon fixe trois noms : 🌍 **Genesis**, 🚀 **Nova**, 🛰️ **Orbita** ([`../00-canon/03-regles-du-canon.md`](../00-canon/03-regles-du-canon.md) §1). Mais l'**infrastructure** porte des noms de **code** hérités (`survie`, `aventure`, `minetycoon`). Les renommer **brutalement** casserait des services, des configs Velocity, une base de données — pour un gain purement cosmétique.

> 🎯 **Principe directeur :** **garder les noms de CODE internes intacts**, et **exposer les noms canon partout où le joueur regarde** (alias `/server`, MOTD, branding web, messages en jeu). On ne renomme pas l'infra ; on **traduit** la surface.

---

## 🗺️ Tableau de renommage

| Élément (surface) | Nom de code actuel | Nom affiché cible | Couche | Risque / effort |
|---|---|---|---|---|
| Serveur vanilla — clé Velocity `[servers]` | `survie` | **genesis** (alias) | Velocity | Faible — ajouter un **alias**, garder `survie` |
| Serveur modded — clé Velocity `[servers]` | `aventure` | **nova** (alias) | Velocity | Faible — idem |
| Commande de bascule | `/server survie` / `/server aventure` | `/server genesis` / `/server nova` | `serverswitch` | Faible — accepter les alias |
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

## 🧩 Comment : Velocity — alias de serveurs

Velocity permet de déclarer **plusieurs clés pointant le même backend**. On **ajoute** `genesis`/`nova` **sans retirer** `survie`/`aventure` (rétro-compat, et `try` reste valide).

```toml
[servers]
# noms de code historiques (conservés — ne rien casser)
survie   = "127.0.0.1:25567"
aventure = "127.0.0.1:25566"

# alias canon, MÊMES backends (nouveau, exposé au joueur)
genesis  = "127.0.0.1:25567"
nova     = "127.0.0.1:25566"

try = ["genesis"]   # le défaut peut viser l'alias canon (même cible que survie)
```

> ⚠️ Deux clés vers la même cible : vérifier que le plugin `serverswitch` n'**affiche pas les doublons** dans `/server` (sinon le joueur voit `survie, aventure, genesis, nova`). Voir ci-dessous.

---

## 🧩 Comment : `serverswitch` — n'exposer que les noms canon

Le plugin `serverswitch` ([`../04-architecture-technique/02-proxy-et-server.md`](../04-architecture-technique/02-proxy-et-server.md)) liste les clés `[servers]` et accepte `/server <nom>`. Trois options, par ordre de propreté :

1. **Filtre d'affichage (recommandé).** Garder les 4 clés dans `velocity.toml`, mais le plugin **n'affiche** et n'auto-complète **que** `genesis`/`nova` (liste blanche). Il **accepte** toujours `survie`/`aventure` en entrée (compat admin), mais ne les montre pas.
2. **Table d'alias dans le plugin.** Le plugin mappe `genesis→survie`, `nova→aventure` en interne ; `velocity.toml` ne déclare que `survie`/`aventure`. Aucune clé en double, mais demande de **recompiler** le plugin.
3. **Tout renommer dans Velocity** (`survie`→`genesis`) : casse `try`, le défaut, et toute habitude — **déconseillé**.

> Décision : **option 1** d'abord (zéro recompilation, juste une liste blanche d'affichage). Option 2 si l'on veut un `velocity.toml` sans doublon. Référence des textes : [`../06-identite/01-charte-de-nommage.md`](../06-identite/01-charte-de-nommage.md).

Résultat visé côté joueur :

```
/server          → "Tu es sur Genesis. Mondes : Genesis, Nova."
/server nova     → connexion à Nova
/server genesis  → retour sur Genesis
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
- ❌ Laisser `serverswitch` afficher les **4** noms → confusion. Filtrer.
- ❌ Changer la clé `block_id`/`good_id` ou le mapping pour « faire joli » : c'est de la **donnée**, pas de la surface.

---

## ✅ Tâches (P3)

- [x] Ajouter alias `genesis`/`nova` dans `velocity.toml` (mêmes backends), `try=["genesis"]`, rechargé.
- [x] `serverswitch` **v2.0.0** : n'affiche/suggère que `{genesis, nova}` (noms canon via `canon()`), messages thématisés ; accepte encore `survie`/`aventure` en entrée.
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
