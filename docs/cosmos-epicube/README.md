# 🌌 Cosmos Epicube — Bible de l'univers & de l'architecture inter-serveurs

> *« Deux mondes que le Vide sépare. Une seule station les relie. Rien ne traverse sans passer par Orbita. »*

Cette documentation est la **source de vérité unique** de l'univers Epicube : son lore, ses trois mondes, ses règles de commerce inter-serveurs et l'architecture technique réelle qui les fait tenir. Elle réconcilie **la fiction** (l'histoire qu'on raconte aux joueurs) et **le réel** (Velocity, le mod Cargo, l'API Orbita) en un seul corpus cohérent.

---

## 🪐 Les trois corps du Cosmos

| Corps | Rôle | Nature | Accès |
|---|---|---|---|
| 🌍 **Genesis** | Le monde-souche | Serveur Minecraft **vanilla** (worldgen naturel, mobs normaux) | Connexion sur **`genesis.epicube.ch`** (alias par défaut : `mc.epicube.ch`) |
| 🚀 **Nova** | Le monde-laboratoire | Serveur Minecraft **modded** (Terralith, mobs, nourriture, magie+tech) | Connexion sur **`nova.epicube.ch`** |
| 🛰️ **Orbita** | Le spatioport | **Application web** « Epicube Orbita » (gestion + banque + fret) | Navigateur → `gestion.epicube.ch` |

> **Loi cardinale :** Genesis et Nova ne communiquent **jamais** en direct. Toute marchandise qui passe d'un monde à l'autre **transite obligatoirement par Orbita**. La station est le seul corridor sûr à travers le Vide.

> 🛰️ **Deux balises, deux adresses.** On ne bascule plus entre mondes en jeu : chaque
> monde a sa **balise** (sa fréquence d'arrivée = son adresse de connexion). Le Régisseur
> « cale son cap » sur la balise voulue. `genesis.epicube.ch` ⇒ Genesis (vanilla),
> `nova.epicube.ch` ⇒ Nova (modded). Le client doit charger le **modpack du monde visé**
> (un client modded ne peut pas rejoindre le vanilla, et inversement). Seul le voyage du
> **joueur** change ; le **fret**, lui, continue toujours de transiter par Orbita.

---

## 🗺️ Carte du Cosmos

```mermaid
graph LR
    subgraph Vide["🌑 Le Vide — la Déchirure infranchissable en direct"]
        direction LR
        GEN["🌍 GENESIS\nserveur vanilla\n:25567 (interne)"]
        NOV["🚀 NOVA\nserveur modded\n:25566 (interne)"]
        ORB["🛰️ ORBITA\napp web — :8100\nspatioport & douane"]
        GEN <-->|"convois\n(Dépôt ↔ /api/cargo)"| ORB
        NOV <-->|"convois\n(Dépôt ↔ /api/cargo)"| ORB
    end
    PLAYER["🧑‍🚀 Joueur\n(pack Léger)"] -->|"genesis.epicube.ch\n→ Velocity :25565 (le Sas)\nforced-host = genesis"| GEN
    PLAYER2["🧑‍🚀 Joueur\n(pack Complet)"] -->|"nova.epicube.ch\n→ Velocity :25565 (le Sas)\nforced-host = nova"| NOV
    PLAYER -->|"navigateur"| ORB
    GEN -. "PAS de lien direct" .- NOV
```

---

## 🧭 Comment lire cette bible

Lis dans l'ordre des numéros. Le **canon** (`00-canon/`) prime sur tout : en cas de contradiction ailleurs, c'est lui qui fait foi.

```
cosmos-epicube/
├── README.md                       ← tu es ici (vue d'ensemble + carte)
├── 00-canon/        🏛️  La constitution : pitch, cosmologie, règles immuables, glossaire
├── 01-mondes/       🪐  Une fiche complète par corps (Genesis, Nova, Orbita)
├── 02-lore/         📖  Histoire, timeline, factions, figures, mythes
├── 03-commerce/     📦  Le système de fret inter-mondes (convois, Dépôt, taxes, catalogue)
├── 04-architecture-technique/  🔧  Le réel : Velocity, ports, API Cargo, DB, sécurité
├── 05-design-et-evolution/     🛠️  Le delta à construire + roadmap + plan de renommage
└── 06-identite/     🎙️  Charte de nommage, voix & ton, MOTD et messages en jeu
```

---

## 🎯 Les 3 piliers (résumé exécutif)

1. **Deux planètes, une station.** Genesis (vanilla) est le foyer ; Nova (modded) est l'aventure ; Orbita (web) est le nœud logistique et économique qui les relie.
2. **Le commerce ne passe que par Orbita.** On confie ses biens au spatioport via un **Dépôt** ; Orbita les achemine en **convois** soumis à des **fenêtres de transfert** (délais réels) et à un **droit de passage** (taxe en or). C'est la traduction narrative d'une contrainte technique : aucun lien direct serveur↔serveur.
3. **Fiction et technique sont une seule chose.** Chaque élément de lore correspond à un mécanisme réel (cf. `04-architecture-technique/`). On ne raconte rien qui ne soit branché sur du code.

---

## 🔗 Documents liés (hors de cette bible)

- `../nouveau-minecraft/` — refonte du monde Minecraft (s'applique à Nova et/ou Genesis).
- `../build-bible/` — bible de construction (utile pour bâtir les hubs de chaque monde).
- `../../web/` — doc technique de l'app web (Orbita = nom de code `minetycoon`).
- `../mods/cargo/` — doc technique du mod Cargo (le bloc Dépôt).

---

*Univers défini le 2026-06-23. Canon : « Cosmos Epicube ». Maintenu dans le monorepo `epicube`.*
