# 🔄 Mapping `good_id` → item Minecraft

> Comment une marchandise du catalogue Orbita devient un vrai item dans le Dépôt.

Côté Orbita, une marchandise est un **`good_id`** (texte, ex. `iron_ore`, `r_iron`,
`wheat`). Quand un convoi se matérialise au **Dépôt**, le mod Cargo doit transformer ce
`good_id` en **item Minecraft** réel. C'est le rôle de l'`ItemMapping`.

> ⚠️ Le tableau d'alias évolue avec le catalogue. Source de vérité : l'`ItemMapping`
> du mod Cargo (`../../mods/cargo/`). Tenir cette page à jour à chaque nouveau good.

---

## 📏 La règle par défaut

Par défaut, un `good_id` est interprété comme un identifiant d'item vanilla :

```
good_id  →  minecraft:<good_id>
```

Exemples :

| `good_id` | Item résolu |
|---|---|
| `stone` | `minecraft:stone` |
| `iron_ore` | `minecraft:iron_ore` |
| `wheat` | `minecraft:wheat` |
| `diamond_block` | `minecraft:diamond_block` |

Tant que le `good_id` **est** un id d'item vanilla valide, **aucun alias n'est
nécessaire**.

---

## 🏷️ Les alias

Certains goods (notamment les **goods de raffinage `r_*`** et quelques aliments) ne
correspondent **pas** directement à un id vanilla. Ils sont redirigés via un **alias**.

| `good_id` (alias) | Item Minecraft cible |
|---|---|
| `r_stone` | `minecraft:stone` |
| `r_iron` | `minecraft:iron_ingot` |
| `r_gold` | `minecraft:gold_ingot` |
| `r_copper` | `minecraft:copper_ingot` |
| `r_diamond` | `minecraft:diamond` |
| `chicken_raw` | `minecraft:chicken` |
| `rabbit_raw` | `minecraft:rabbit` |
| `milk` | `minecraft:milk_bucket` |

> 🧠 Logique des `r_*` : ce sont des **ressources raffinées** côté économie web
> (lingots, gemmes) dont l'id ne calque pas l'id vanilla — d'où l'alias explicite.
> Les aliments « bruts » (`chicken_raw`, `rabbit_raw`) pointent vers la viande crue
> vanilla, et `milk` vers le **seau de lait** (le lait n'existe pas comme item nu).

*(Liste indicative : se référer à l'`ItemMapping` réel du mod pour l'ensemble exact.)*

---

## 🕳️ Good inconnu → AIR → ignoré

Si un `good_id` n'est **ni** un id vanilla valide **ni** présent dans la table d'alias :

```
good inconnu  →  minecraft:air  →  ignoré (rien n'est donné)  +  warn dans les logs
```

| Cas | Résolution | Conséquence |
|---|---|---|
| good vanilla valide | `minecraft:<good_id>` | item donné |
| good aliasé | item de l'alias | item donné |
| **good inconnu** | `AIR` | **ignoré**, avertissement loggé |

> ⚠️ **Conséquence pratique.** Un convoi qui transporte un good non mappé **ne livre
> rien** pour ce good (il devient de l'air, ignoré). Le joueur a payé le transport mais
> ne reçoit pas l'item.

---

## ✅ Consigne : tout nouveau good non-vanilla DOIT être ajouté ici

> 🚨 **Règle d'or.** Tout `good_id` ajouté au catalogue Orbita qui **n'est pas** un id
> d'item Minecraft vanilla valide **DOIT** recevoir un alias dans l'`ItemMapping` du
> mod Cargo. Sinon il se résout en `AIR` et **les livraisons sont silencieusement
> perdues**.

Checklist à l'ajout d'un good :

1. Le `good_id` est-il un id vanilla valide ? → rien à faire.
2. Sinon → ajouter un **alias** `good_id → minecraft:<item>` dans l'`ItemMapping`.
3. Recompiler / redéployer le mod Cargo sur **les deux** serveurs.
4. Vérifier en jeu qu'un convoi de ce good livre bien l'item attendu.

---

## 🔗 Voir aussi

- [`03-pont-cargo-api.md`](03-pont-cargo-api.md) — où les goods circulent (endpoints, DB)
- [`../03-commerce/`](../03-commerce/) — le catalogue des marchandises côté lore
- `../../mods/cargo/` — doc technique du mod (source de l'`ItemMapping`)
