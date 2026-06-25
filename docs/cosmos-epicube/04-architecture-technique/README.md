# 🔧 Architecture technique — le réel derrière la fiction

> *« Sous chaque mythe du Cosmos, un câble, un port, un service. Voici la machine. »*

Ce dossier est la **vérité technique** d'Epicube. Là où le reste de la bible raconte
Genesis, Nova, le Vide et les convois, **ici on nomme les choses par leur vrai nom** :
des services systemd, des ports TCP/UDP, des endpoints HTTP, un schéma PostgreSQL et un
modèle de sécurité. Aucune métaphore qui ne soit reliée à un mécanisme réel.

> ⚠️ **Avertissement.** Ce dossier décrit l'état du système au moment de sa rédaction
> (2026-06-23). Les détails d'infrastructure **évoluent** : ports, versions de mods,
> nombre de mods, secrets et chemins peuvent changer. **Avant toute opération, vérifiez
> l'état réel** sur la machine (`ssh louis@192.168.0.230`) et dans les fichiers de
> référence cités. En cas de doute, la machine fait foi, pas ce document.

---

## 🪐 Table de correspondance — fiction ↔ technique

C'est la clé de lecture de toute la bible. À gauche le mot qu'on dit aux joueurs, à
droite ce que c'est réellement.

| Fiction (canon) | Réalité technique |
|---|---|
| 🌍 **Genesis** | Serveur Minecraft **vanilla** « survie » — `server-survie`, port `25567` |
| 🚀 **Nova** | Serveur Minecraft **modded** « aventure » — `minecraft-server`, port `25566` |
| 🛰️ **Orbita** | **Application web** « Epicube Orbita » (nom de code `minetycoon`), port `8100` |
| **Le Sas** | Le proxy **Velocity** (port public `25565`), atteint via `genesis.epicube.ch` / `nova.epicube.ch` (alias hérité : `mc.epicube.ch`) |
| **Balise / fréquence d'arrivée d'un monde** | L'**adresse de connexion** du monde (forced-host Velocity) : `genesis.epicube.ch` / `nova.epicube.ch` |
| **La Déchirure** | **L'absence de lien réseau direct** entre les deux backends Minecraft |
| **Couloir / Fenêtre de transfert** | Le délai d'un convoi — `transitSec`, colonne `arrive_at` |
| **Droit de passage** | La taxe en or — constante `GOLD_PER_CONVOY` (1 lingot/convoi) |
| **Dépôt** 📦 | Le bloc `cargo:depot` du mod Fabric `ch.epicube.cargo` |
| **Convoi** | Une ligne de la table `deliveries` |
| **Expédition** | Une ligne de la table `shipments` en statut `transit` |
| **Balise allumée / éteinte** | État `LIT` du Dépôt (énergie Aegis / charbon) |

---

## 📂 Les fichiers de ce dossier

| Fichier | Contenu |
|---|---|
| [`01-topologie-serveurs.md`](01-topologie-serveurs.md) | Machine `.230`, VPS edge, WireGuard, nftables, **tableau complet des ports**, schéma réseau |
| [`02-proxy-et-server.md`](02-proxy-et-server.md) | Velocity en détail, `[servers]`, **forced-hosts** (une adresse par monde), DNS Infomaniak, FabricProxy-Lite |
| [`03-pont-cargo-api.md`](03-pont-cargo-api.md) | Le pont Cargo↔Orbita : **tous les endpoints**, flux, séquence, **schéma DB** |
| [`04-mapping-good-item.md`](04-mapping-good-item.md) | `ItemMapping` : règle `good_id` → item, **tableau des alias**, good inconnu |
| [`05-securite-et-secrets.md`](05-securite-et-secrets.md) | Modèle de sécurité, anti-bypass, **liste des secrets et où ils vivent** |

---

## 🧭 Vue à 10 000 m

```mermaid
graph TD
    NET["🌐 Internet"] --> VPS["VPS OVH 51.178.51.40\nnftables DNAT"]
    VPS -->|"WireGuard wg0"| VEL["🛰️ Velocity :25565\n(le Sas)"]
    VEL -->|"forced-host genesis.epicube.ch\n(+ try par défaut)"| GEN["🌍 Genesis :25567\n(vanilla)"]
    VEL -->|"forced-host nova.epicube.ch"| NOV["🚀 Nova :25566\n(modded)"]
    GEN -. "mod cargo (POST sortant)" .-> ORB["🛰️ Orbita :8100\n(app web, loopback)"]
    NOV -. "mod cargo (POST sortant)" .-> ORB
    GEN -.->|"PAS de lien direct\n(la Déchirure)"| NOV
```

Tout ce qui suit détaille chacun de ces nœuds. Pour les définitions narratives, voir
[`../00-canon/04-glossaire.md`](../00-canon/04-glossaire.md). Pour les fiches de monde,
voir [`../01-mondes/`](../01-mondes/).

---

## 🔗 Fichiers de référence (hors bible)

Quand un détail compte, c'est **ces sources** qui font foi (pas ce dossier) :

- `/home/minecraft/velocity/velocity.toml` — config du proxy (dont `forced-hosts`)
- Zone DNS **Infomaniak** de `epicube.ch` — enregistrements A `genesis.epicube.ch` / `nova.epicube.ch` / `mc.epicube.ch` → `51.178.51.40`
- `/home/minecraft/server-survie/` et `/home/minecraft/minecraft-server/` — les deux backends
- `~/dev/minetycoon/` (déployé `/opt/minetycoon`) — l'app Orbita
- `/etc/systemd/system/minetycoon-api.service.d/cargo.conf` — `CARGO_KEY`
- `../../mods/cargo/` — doc du mod Cargo
- `../../web/` — doc technique de l'app web

*Dossier rédigé le 2026-06-23. Maintenu dans le monorepo `epicube`.*
