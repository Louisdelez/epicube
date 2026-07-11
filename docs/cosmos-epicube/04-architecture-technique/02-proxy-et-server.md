# 🛰️ Le Sas — Velocity & le routage par adresse

> Comment un joueur arrive directement sur **le monde de son adresse** :
> `genesis.epicube.ch` ⇒ Genesis, `nova.epicube.ch` ⇒ Nova.

« Le Sas » du lore, c'est le **proxy Velocity**. Il est le **seul** point d'entrée
public Minecraft. Il authentifie le joueur (Mojang), choisit un backend selon **l'adresse
utilisée pour se connecter** (forced-host), et relaie la connexion. Cette page détaille sa
config, ses serveurs déclarés, le routage par **forced-hosts**, le DNS Infomaniak, et le
côté backend (FabricProxy-Lite + bind loopback).

> 🧭 **On ne bascule plus entre mondes en jeu.** Chaque monde a sa **balise** = son adresse.
> Le client charge le **modpack du monde visé** (pack **Léger** → `genesis.epicube.ch`,
> pack **Complet** → `nova.epicube.ch`) et se connecte à cette adresse. Un client modded
> **crashe** sur le monde vanilla (et inversement) à cause des registres custom : d'où la
> **séparation stricte par adresse**.

> ⚠️ Configs susceptibles d'évoluer. Source de vérité : `/home/minecraft/velocity/velocity.toml`
> et les `server.properties` des backends. Vérifier avant toute modif.

---

## ⚙️ Velocity 3.4.0 — config

| Paramètre | Valeur |
|---|---|
| Dossier | `/home/minecraft/velocity/` |
| Service / screen | `velocity.service` / screen `velocity` |
| `Xmx` | 1 Go |
| `bind` | `0.0.0.0:25565` (public) |
| `online-mode` | `true` (auth Mojang assurée **ici**) |
| `force-key-authentication` | `true` |
| `player-info-forwarding-mode` | `"modern"` |
| `forwarding-secret` | secret partagé avec les backends (cf. sécurité) |
| MOTD | en **MiniMessage** |

C'est Velocity — et **lui seul** — qui parle à Mojang. Les backends ne font pas
d'authentification (cf. plus bas) ; ils font confiance au proxy via le **forwarding
moderne** et le **secret partagé**.

### Les serveurs déclarés — `[servers]` + `forced-hosts`

```toml
[servers]
genesis = "127.0.0.1:25567"    # 🌍 Genesis (vanilla)
nova = "127.0.0.1:25566"       # 🚀 Nova (modded)

try = ["genesis"]              # backend de repli / défaut

[forced-hosts]
"genesis.epicube.ch" = ["genesis"]
"nova.epicube.ch" = ["nova"]
```

| Nom Velocity | Cible | Corps | Adresse de connexion (forced-host) |
|---|---|---|---|
| `genesis` | `127.0.0.1:25567` | 🌍 **Genesis** | `genesis.epicube.ch` |
| `nova` | `127.0.0.1:25566` | 🚀 **Nova** | `nova.epicube.ch` |

> 🎯 **Routage par `forced-hosts`.** Velocity lit le **hostname utilisé par le client**
> (le handshake porte l'adresse saisie) et envoie le joueur sur le serveur associé :
> `genesis.epicube.ch` ⇒ `genesis`, `nova.epicube.ch` ⇒ `nova`. C'est **l'adresse** qui
> décide du monde — pas une commande en jeu.

> 🛟 **`try = ["genesis"]`** ⇒ filet de sécurité : une connexion sans forced-host reconnu
> (ex. l'alias hérité **`mc.epicube.ch`**) atterrit sur **Genesis** par défaut. C'est la
> traduction technique de « Genesis est le foyer / le monde par défaut ».

Les deux cibles sont en **`127.0.0.1`** : Velocity les atteint en loopback, et
**personne d'autre** ne le peut (cf. [`05-securite-et-secrets.md`](05-securite-et-secrets.md)).

---

## 🔀 Le voyage du joueur — une adresse par monde (plus de bascule en jeu)

**Il n'y a plus de bascule entre mondes en cours de partie.** L'ancien plugin maison
`serverswitch` (commande `/server`) **n'est plus le moyen de voyage** : on choisit son
monde **à la connexion**, par l'adresse.

| Pour aller sur… | …on se connecte à | …avec le modpack |
|---|---|---|
| 🌍 Genesis (vanilla) | `genesis.epicube.ch` | pack **Léger** (≈8 mods) |
| 🚀 Nova (modded) | `nova.epicube.ch` | pack **Complet** (25 mods + zip Croptopia) |

Chaque **`.mrpack` Modrinth pré-ajoute son serveur** : le joueur installe le pack du monde
voulu et le bon serveur est déjà dans sa liste. **Séparation stricte par adresse**, car un
client au mauvais pack **crashe** sur l'autre monde (registres custom WilderWild /
Friends&Foes / Illager Invasion / Promenade côté Nova ; vanilla strict côté Genesis).

> ⚠️ La commande Velocity **`/server` existe encore techniquement** mais **ne doit plus
> être présentée comme un moyen de voyage** : l'utiliser pour passer vanilla↔modded fait
> **crasher** le client. Le voyage se fait **uniquement** par l'adresse de connexion.

> 🧭 **Mod `EpicubeGuard` retiré.** Le mod qui gérait les zones de paix (spawn/cimetière),
> la « Porte d'Orbita » et les commandes `/spawn` `/cimetiere` a été **retiré des deux
> serveurs**. La « Porte d'Orbita » comme structure de voyage in-game n'existe plus : elle
> est remplacée par la notion de **balise** (chaque monde = sa fréquence/adresse d'arrivée,
> sur laquelle le Régisseur « cale son cap »).

> 📦 **Le fret ne change pas.** Seul le **voyage du joueur** est revu. Toute marchandise
> continue de transiter **par Orbita** (loi cardinale inchangée — cf.
> [`03-pont-cargo-api.md`](03-pont-cargo-api.md)).

### Comment changer le défaut / ajouter un monde

1. **Changer le monde par défaut** (repli sans forced-host) : éditer `try = [...]` dans
   `velocity.toml` (ex. `try = ["nova"]`), puis recharger Velocity.
2. **Ajouter un monde** :
   - déclarer une entrée sous `[servers]` (`nom = "127.0.0.1:<port>"`),
   - ajouter son **forced-host** sous `[forced-hosts]` (`"<adr>.epicube.ch" = ["nom"]`),
   - créer l'enregistrement DNS **A** `<adr>.epicube.ch` → `51.178.51.40` dans la zone
     **Infomaniak** de `epicube.ch`,
   - le backend doit écouter sur ce port en **loopback** avec **FabricProxy-Lite** et le
     **même secret**,
   - redémarrer Velocity.

---

## 🧱 Côté backends — FabricProxy-Lite & bind loopback

Pour accepter le forwarding moderne de Velocity, **chaque backend** embarque le mod
**FabricProxy-Lite 2.12.0** et partage le secret.

| Backend | Dossier | `server.properties` | Mod proxy |
|---|---|---|---|
| 🌍 Genesis | `/home/minecraft/server-survie/` | `online-mode=false`, `server-ip=127.0.0.1`, port `25567`, `level-name=world` | FabricProxy-Lite 2.12.0 |
| 🚀 Nova | `/home/minecraft/minecraft-server/` | `online-mode=false`, `server-ip=127.0.0.1`, port `25566` | FabricProxy-Lite 2.12.0 |

Config du mod sur chaque backend :

```toml
# config/FabricProxy-Lite.toml
secret = "<= forwarding.secret de Velocity>"
```

Deux propriétés clés, ensemble, ferment la porte :

- **`online-mode=false`** : le backend ne re-vérifie pas Mojang (déjà fait par le proxy).
- **`server-ip=127.0.0.1`** : le backend **bind sur le loopback** → impossible de s'y
  connecter en direct depuis l'extérieur ⇒ **pas de bypass** du proxy malgré
  `online-mode=false`.

Détail complet du modèle de sécurité (et pourquoi c'est sûr) dans
[`05-securite-et-secrets.md`](05-securite-et-secrets.md).

---

## 🔗 Voir aussi

- [`01-topologie-serveurs.md`](01-topologie-serveurs.md) — ports & réseau
- [`03-pont-cargo-api.md`](03-pont-cargo-api.md) — le commerce entre les deux mondes
- [`../01-mondes/`](../01-mondes/) — fiches Genesis / Nova / Orbita
