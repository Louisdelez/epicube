# 🛰️ Le Sas — Velocity & le routage entre mondes

> Comment un joueur arrive sur Genesis par défaut, et bascule sur Nova d'une commande.

« Le Sas » du lore, c'est le **proxy Velocity**. Il est le **seul** point d'entrée
public Minecraft. Il authentifie le joueur (Mojang), choisit un backend, et relaie la
connexion. Cette page détaille sa config, ses serveurs déclarés, le plugin de bascule
`serverswitch`, et le côté backend (FabricProxy-Lite + bind loopback).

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

### Les serveurs déclarés — `[servers]`

```toml
[servers]
survie = "127.0.0.1:25567"     # 🌍 Genesis (vanilla)
aventure = "127.0.0.1:25566"   # 🚀 Nova (modded)

try = ["survie"]               # serveur par défaut à la connexion
```

| Nom Velocity | Cible | Corps |
|---|---|---|
| `survie` | `127.0.0.1:25567` | 🌍 **Genesis** |
| `aventure` | `127.0.0.1:25566` | 🚀 **Nova** |

> 🎯 **`try = ["survie"]`** ⇒ tout nouveau joueur atterrit **sur Genesis** par défaut.
> C'est la traduction technique de « Genesis est le foyer / le monde par défaut ».

Les deux cibles sont en **`127.0.0.1`** : Velocity les atteint en loopback, et
**personne d'autre** ne le peut (cf. [`05-securite-et-secrets.md`](05-securite-et-secrets.md)).

---

## 🔀 Le plugin `serverswitch` — la commande `/server`

La bascule entre mondes est assurée par un **plugin maison**.

| Caractéristique | Valeur |
|---|---|
| Jar | `/home/minecraft/velocity/plugins/serverswitch.jar` |
| Package | `ch.epicube` |
| Source | `/tmp/ServerSwitch.java` |
| Compilation | sur `.230` — `javac -cp velocity.jar`, + `velocity-plugin.json` à la racine du jar |
| Autre plugin présent | bStats |

### Comportement

- Enregistre une `SimpleCommand` **`/server`**.
- `hasPermission()` **renvoie toujours `true`** → la commande est **ouverte à TOUS**,
  aucune permission requise.
- **`/server`** sans argument → affiche le **serveur courant** + la **liste** des serveurs.
- **`/server <nom>`** → `player.createConnectionRequest(server).fireAndForget()`
  (bascule immédiate, sans bloquer).
- **Auto-complétion** des noms de serveurs.
- Messages en **français**.

```
/server            → "Tu es sur survie. Serveurs : survie, aventure"
/server aventure   → connexion à Nova
/server survie     → retour sur Genesis
```

> 🧠 Les noms exposés au joueur sont les **clés `[servers]`** : `survie` et `aventure`.
> Le renommage public (Genesis/Nova) côté commande est traité dans
> [`../05-design-et-evolution/04-renommage.md`](../05-design-et-evolution/04-renommage.md).

### Comment changer le défaut / ajouter un serveur

1. **Changer le monde par défaut** : éditer `try = [...]` dans `velocity.toml`
   (ex. `try = ["aventure"]` pour faire de Nova le défaut), puis recharger Velocity.
2. **Ajouter un serveur** :
   - déclarer une entrée sous `[servers]` (`nom = "127.0.0.1:<port>"`),
   - le backend doit écouter sur ce port en **loopback** avec **FabricProxy-Lite** et
     le **même secret**,
   - redémarrer Velocity ; le plugin l'exposera automatiquement dans `/server`
     (liste + auto-complétion), sans recompilation.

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
