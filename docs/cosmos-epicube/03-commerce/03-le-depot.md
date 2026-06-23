# 📦 Le Dépôt — le quai d'amarrage

> *« Un baril cerclé de fer, planté au bord du monde. Quand il s'allume, le ciel répond. »*

Le **Dépôt** est le seul point de contact physique entre un monde et Orbita. C'est le **bloc** posé en jeu où un convoi se **matérialise** (descendant) et où — à terme — l'on **confie** son fret à la station (montant). Sans Dépôt, pas de commerce : c'est le **quai d'amarrage** du Cosmos.

## 🪵 Lore — un quai au bord du Vide

Là où un Dépôt est planté, la Régie d'Orbita peut **viser**. Le bloc ressemble à un simple **tonneau / baril** cerclé de fer — mais c'est une **antenne**. Quand on l'alimente, une **balise** s'allume : elle guide le couloir de transfert droit sur le quai, et le convoi arrive à coup sûr. Éteint, le quai reste muet : le convoi doit tenter la Déchirure à l'aveugle, et **la plupart se perdent**.

> **Principe :** le Dépôt n'est pas un coffre. C'est un **port**. On n'y range pas des objets, on y fait **accoster** des convois.

## 🔧 Identité technique

| Propriété | Valeur |
|---|---|
| Mod | `ch.epicube.cargo` **v1.0.0** (Fabric, **Polymer**) |
| Jar | `mods/cargo-1.0.0.jar` |
| Config | `config/cargo.json` → `{ apiBase: "http://127.0.0.1:8100", key: CARGO_KEY }` |
| Déploiement | **Les deux serveurs** (Genesis **et** Nova) |
| Bloc | `cargo:depot` — apparence **tonneau/baril**, **block-entity server-side** |
| Auth | header `x-cargo-key` (tout sortant, aucun port ouvert côté MC) |

## 🛠️ Craft

Le Dépôt se fabrique à l'établi :

| Ingrédient | Quantité |
|---|---|
| Coffre | **2** |
| Lingot de fer | **2** |
| Perle d'ender | **1** |
| **→ Résultat** | **1 Dépôt** (`cargo:depot`) |

> Les deux coffres pour le stockage, le fer pour le cerclage, la **perle d'ender** pour « accrocher » l'antenne au Vide. La recette **résonne avec la fiction** : la perle, c'est ce qui sait franchir l'espace.

## 🔥 Alimentation — allumer la balise

Un Dépôt est **allumé** (propriété `LIT`) **tant qu'il est alimenté**. Trois sources possibles :

| Source | Rendement / coût |
|---|---|
| **Charbon** ou **charbon de bois** | **7200 s = 2 h** chacun |
| **Bloc de charbon** | = 9 charbons (≈ 18 h) |
| **Grille d'énergie Aegis** voisine | **0,3 EU/s** consommés, via `AegisBridge` |

> 🔋 **Intégration Aegis :** si un Dépôt est adjacent à une grille d'énergie du mod **Aegis**, il se nourrit en continu (0,3 EU/s) sans qu'on ait à le ravitailler en charbon. Le pont s'appelle `AegisBridge`. C'est la solution « industrielle » pour un quai permanent.

Le **lingot d'or**, lui, **n'est pas du carburant** : c'est la **réserve de taxe**. On en garde dans le Dépôt pour payer le **droit de passage** (1 or / convoi) à la réception. Carburant ≠ taxe : deux choses distinctes (cf. [`05-taxes-et-pertes.md`](05-taxes-et-pertes.md)).

> **Allumé = arrivée garantie.** Tant que la balise brûle **et** qu'il reste assez d'or, chaque convoi réceptionné se matérialise **à 100 %**. Éteint, c'est le **pari 30/70**.

## 📥 Réception et stockage automatique

Quand on réceptionne (descendant), le mod ne se contente pas de poser un tas d'items : il **range**.

- **DepotStorage** place automatiquement des **doubles coffres** dans un **rayon de 6** autour du Dépôt.
- Plafond : **max 24 blocs coffre = 12 doubles coffres**.
- **Débordement** : ce qui ne rentre pas est **droppé au sol**.
- **Pré-vérification** (`freeCapacity`) : avant tout claim, le mod vérifie qu'il y a de la place. **S'il n'y en a pas, le claim est refusé — et rien n'est perdu.** Les convois restent en attente côté Orbita.

```
            rayon 6
      ┌───────────────────┐
      │   [coffre][coffre]│   ← doubles coffres posés auto
      │ [coffre] 📦 [coffre]│   ← le Dépôt au centre
      │   [coffre][coffre]│      max 12 doubles coffres (24 blocs)
      └───────────────────┘
        au-delà → drop au sol
```

> **Principe :** un quai saturé **refuse** d'accoster plutôt que de jeter la cargaison à la mer. La perte par manque de place **n'arrive pas** : le fret reste sagement sur Orbita jusqu'à ce qu'on fasse de la place.

## ⌨️ Les commandes `/cargo`

| Commande | Effet |
|---|---|
| `/cargo` ou `/cargo link` | Affiche un **lien cliquable** pour **lier son compte** Minecraft ↔ Orbita (token one-time via `/api/cargo/link-token`). |
| `/cargo claim` | **Réceptionne** les convois au **Dépôt le plus proche** (boîte de recherche ±6 horizontale / ±4 verticale). Lit `pending` puis appelle `claim` (destructif). |
| `/cargo status` | **Liste** les marchandises en attente côté Orbita (le manifeste des convois prêts). Non destructif. |

> **Lier d'abord.** Sans `/cargo link`, le serveur web ne sait pas quel Régisseur réclame quoi. Le token est **à usage unique** : on clique, c'est lié, le lien expire.

## ⬆️ Le Dépôt sert AUSSI au fret montant

> 🚧 **À implémenter.** À terme, le **même bloc** servira à **déposer** des items pour les **renvoyer vers Le Sac** d'Orbita (sens montant). On placera son fret dans le Dépôt, un convoi montant l'emportera vers la station. **Ce sens n'est pas encore codé.** Spécification : [`../05-design-et-evolution/01-fret-montant.md`](../05-design-et-evolution/01-fret-montant.md).
>
> Aujourd'hui, le Dépôt est **un quai à sens descendant** (on **réceptionne**). Demain, ce sera **un quai à double sens** (on réceptionne **et** on expédie).

## 🔗 Voir aussi

- [Anatomie d'un convoi](02-anatomie-d-un-convoi.md) — le cycle où le Dépôt joue le dernier acte.
- [Taxes et pertes](05-taxes-et-pertes.md) — allumé vs éteint, l'or et le pari 30/70.
- [Pont cargo / API](../04-architecture-technique/03-pont-cargo-api.md) — `pending`, `claim`, `link-token`, l'auth.
- [Glossaire](../00-canon/04-glossaire.md) — Dépôt, balise, quai d'amarrage.
