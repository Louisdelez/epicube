# 🌐 Topologie des serveurs

> Où vivent les corps du Cosmos, et par quels câbles ils se touchent (ou pas).

Tout Epicube tient sur **une seule machine de jeu** en LAN, exposée au monde par **un
VPS edge** via un tunnel WireGuard. Cette page décrit la machine, l'edge, le filtrage,
**tous les ports** et le chemin complet d'un paquet depuis Internet.

> ⚠️ Détails susceptibles d'évoluer (ports, IP, versions). Vérifier sur la machine
> (`ssh louis@192.168.0.230`) et dans les configs citées avant toute opération.

---

## 🖥️ La machine de jeu — `.230`

| Caractéristique | Valeur |
|---|---|
| Adresse LAN | `192.168.0.230` |
| OS | Debian 13 |
| RAM | 8 Go |
| Java | Java 25 |
| Rôle | Héberge **tout** : Velocity, Genesis, Nova, Orbita, PostgreSQL |
| Accès admin | `ssh louis@192.168.0.230` (sudo `NOPASSWD`) |

Sur cette unique machine cohabitent : le **proxy** Velocity, les **deux backends**
Minecraft, l'**app web** Orbita et sa base **PostgreSQL**. La séparation entre Genesis
et Nova est purement **logique** (deux JVM, deux ports loopback) — pas physique.

---

## 🛰️ L'edge — VPS OVH + WireGuard

La machine `.230` n'est **pas** exposée directement. Le point d'entrée public est un
**VPS OVH** relié à `.230` par un tunnel **WireGuard** (`wg0`).

| Élément | Valeur |
|---|---|
| IP publique du VPS | `51.178.51.40` |
| Interface tunnel | `wg0` |
| IP de la game-server dans le tunnel | `10.0.0.3` |
| DNS | `genesis.epicube.ch`, `nova.epicube.ch` et `mc.epicube.ch` → `51.178.51.40` (VPS:25565) |
| État du tunnel | **réparé / fonctionnel** (accès externe vérifié) |

### DNS — zone Infomaniak

Les adresses de connexion sont des enregistrements **A** dans la zone DNS **Infomaniak**
de `epicube.ch`, tous pointés sur l'IP publique du VPS :

| Enregistrement A | Cible | Monde routé (via forced-host Velocity) |
|---|---|---|
| `genesis.epicube.ch` | `51.178.51.40` | 🌍 Genesis (vanilla) |
| `nova.epicube.ch` | `51.178.51.40` | 🚀 Nova (modded) |
| `mc.epicube.ch` | `51.178.51.40` | Alias hérité → Genesis par défaut (toujours valide) |

C'est **l'adresse choisie par le client** qui détermine le monde, via les `forced-hosts`
de Velocity (cf. [`02-proxy-et-server.md`](02-proxy-et-server.md)). On ne bascule **plus**
entre mondes en jeu.

### Filtrage `nftables` sur le VPS

Le VPS fait du **DNAT** (redirection) vers `.230` à travers `wg0` :

| Règle | Effet |
|---|---|
| DNAT TCP `25565` → `10.0.0.3` | Minecraft (Velocity) |
| DNAT UDP `24454` → `10.0.0.3` | Vocal Genesis |
| DNAT UDP `24455` → `10.0.0.3` | Vocal Nova |
| `accept forward ens3 → wg0` | Autorise le routage de l'interface publique vers le tunnel |

Tout le reste (BlueMap, Aegis, Orbita, ports loopback des backends) **n'est pas exposé**
publiquement : ce sont des services internes ou servis via d'autres reverse-proxies.

---

## 🔌 Tableau complet des ports

| Service | Port | Proto | Portée | Exposé public ? |
|---|---|---|---|---|
| **Velocity** (le Sas) | `25565` | TCP | `0.0.0.0` | ✅ via VPS DNAT |
| **Genesis** (vanilla) | `25567` | TCP | `127.0.0.1` | ❌ loopback |
| **Nova** (modded) | `25566` | TCP | `127.0.0.1` | ❌ loopback |
| BlueMap Genesis | `8123` | TCP | local | ❌ |
| BlueMap Nova | `8124` | TCP | local | ❌ |
| Vocal Genesis | `24454` | UDP | — | ✅ via VPS DNAT |
| Vocal Nova | `24455` | UDP | — | ✅ via VPS DNAT |
| Aegis HTTP API Genesis | `8200` | TCP | `127.0.0.1` | ❌ loopback |
| Aegis HTTP API Nova | `8201` | TCP | `127.0.0.1` | ❌ loopback |
| **Orbita** (`minetycoon-api`) | `8100` | TCP | local | ❌ (servi via `gestion.epicube.ch`) |
| PostgreSQL | (défaut local) | TCP | local | ❌ |

> 🧠 **Mnémotechnique des ports backends.** Velocity écoute le public sur **25565**.
> Genesis = **25567**, Nova = **25566**. (Attention : la carte du README global de la
> bible présente ces deux ports inversés — **la source de vérité, ce sont
> `velocity.toml` et les `server.properties` des backends.**)

---

## 🗺️ Schéma réseau

```mermaid
graph TD
    subgraph Internet["🌐 Internet"]
        PLAYER["🧑‍🚀 Joueur Genesis\ngenesis.epicube.ch\n(pack Léger)"]
        PLAYER2["🧑‍🚀 Joueur Nova\nnova.epicube.ch\n(pack Complet)"]
        WEBUSER["🌐 Navigateur\ngestion.epicube.ch"]
    end

    subgraph VPS["VPS OVH — 51.178.51.40"]
        NFT["nftables\nDNAT 25565/tcp\nDNAT 24454-24455/udp\nforward ens3→wg0"]
    end

    subgraph LAN[".230 — Debian 13 / Java 25"]
        VEL["🛰️ Velocity\n0.0.0.0:25565\n(online-mode=true)"]
        GEN["🌍 Genesis\n127.0.0.1:25567\n(vanilla)"]
        NOV["🚀 Nova\n127.0.0.1:25566\n(modded)"]
        ORB["🛰️ Orbita\n:8100 (loopback)"]
        DB[("PostgreSQL\ndb minetycoon")]
    end

    PLAYER -->|"TCP 25565"| NFT
    PLAYER2 -->|"TCP 25565"| NFT
    NFT -->|"WireGuard wg0 → 10.0.0.3"| VEL
    VEL -->|"forced-host genesis.epicube.ch\n(+ try=[genesis] défaut)"| GEN
    VEL -->|"forced-host nova.epicube.ch"| NOV
    WEBUSER -->|"HTTPS (reverse-proxy)"| ORB
    ORB --> DB
    GEN -. "mod cargo\nPOST x-cargo-key" .-> ORB
    NOV -. "mod cargo\nPOST x-cargo-key" .-> ORB
    GEN -. "PAS de lien direct\n(la Déchirure)" .- NOV
```

---

## 🧩 Services systemd (résumé)

| Service | Screen | Rôle | Xmx |
|---|---|---|---|
| `velocity.service` | `velocity` | Proxy Velocity 3.4.0 | 1 Go |
| `minecraft-survie.service` | `survie` | Genesis (Fabric 26.1.2) | 2 Go |
| `minecraft.service` | `minecraft` | Nova (Fabric 26.1.2) | 5 Go |
| `minetycoon-api` | — | Orbita (Fastify + pg) | — |

Détail du proxy et des backends dans [`02-proxy-et-server.md`](02-proxy-et-server.md).
Détail d'Orbita et du pont dans [`03-pont-cargo-api.md`](03-pont-cargo-api.md).

---

## 🔗 Voir aussi

- [`05-securite-et-secrets.md`](05-securite-et-secrets.md) — pourquoi le loopback empêche tout bypass
- Fiches de monde : [`../01-mondes/01-genesis.md`](../01-mondes/01-genesis.md), [`../01-mondes/02-nova.md`](../01-mondes/02-nova.md), [`../01-mondes/03-orbita.md`](../01-mondes/03-orbita.md)
