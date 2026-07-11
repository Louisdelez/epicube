# 🛠️ Design & évolution — le delta à construire

> *« Le canon décrit l'univers tel qu'il doit être. Ce dossier décrit le travail qui reste pour qu'il le soit. »*

Les autres dossiers de cette bible (`00` → `04`) décrivent **ce qui existe** et **ce qui fait foi**. Celui-ci est différent : c'est le **carnet de chantier**. Il liste ce qui **manque encore** pour tenir la promesse du canon, le **spécifie** assez précisément pour qu'un dev l'implémente, et le **priorise** dans une roadmap.

> ⚠️ Tout ce qui est marqué 🚧 ici n'est **pas encore vrai en jeu**. Le lore peut déjà en parler (le canon l'autorise — règle 8 : « fiction adossée au réel, *ou planifié dans `05-design-et-evolution/`* »), mais le code ne le fait pas encore.

---

## 🎯 La pierre angulaire : fermer la boucle

Le canon pose une **loi cardinale** ([`../00-canon/03-regles-du-canon.md`](../00-canon/03-regles-du-canon.md), règle 5) :

> **Aucune marchandise ne va de Genesis à Nova (ou l'inverse) autrement que par Orbita.**

Or aujourd'hui, **un seul sens fonctionne** :

- ✅ **Descendant** (Orbita → monde) : on achète/produit côté web, on **expédie** (`/api/ship`), le convoi mûrit, on le **réceptionne** au Dépôt (`/api/cargo/claim`). De bout en bout, ça marche.
- 🚧 **Montant** (monde → Orbita) : **il n'existe aucun moyen** de prendre des items **physiques** dans un monde et de les renvoyer vers Le Sac web (table `inventory`). Le mod ne sait aujourd'hui que **lier un compte** et **réceptionner**.

**Conséquence directe :** tant que le fret montant n'existe pas, la promesse *« on peut transporter de Genesis vers Nova, en passant par Orbita »* est **irréalisable**. On ne peut rien faire **remonter** d'un monde. La boucle est ouverte.

👉 **Le fret montant est donc le chantier prioritaire (P0).** C'est lui qui transforme « Orbita livre » en « Orbita relie ». Tout le reste (destinations multi-mondes, équilibrage, renommage, events) vient après.

---

## 📊 État des lieux

| Capacité | Sens | État | Référence |
|---|---|---|---|
| Liaison de compte MC ↔ web | — | ✅ opérationnel | [`../04-architecture-technique/03-pont-cargo-api.md`](../04-architecture-technique/03-pont-cargo-api.md) |
| Expédition (achat de fenêtre) | — | ✅ opérationnel | [`../03-commerce/04-flotte-et-delais.md`](../03-commerce/04-flotte-et-delais.md) |
| **Fret descendant** (Orbita → monde) | ⬇️ | ✅ **opérationnel** | [`02-vanilla-vers-modded.md`](02-vanilla-vers-modded.md) |
| **Fret montant** (monde → Orbita) | ⬆️ | 🚧 **à construire (P0)** | [`01-fret-montant.md`](01-fret-montant.md) |
| Choix de la destination (vers quel monde livrer) | ⬇️ | 🚧 à construire (P1) | [`02-vanilla-vers-modded.md`](02-vanilla-vers-modded.md) |
| Équilibrage taxes / délais / pertes | — | 🟡 à régler (P2) | [`03-roadmap.md`](03-roadmap.md) |
| Noms canon (Genesis/Nova/Orbita) côté joueur | — | 🚧 cosmétique (P3) | [`04-renommage.md`](04-renommage.md) |
| Events & lore branchés sur le moteur | — | 🟡 futur (P4) | [`03-roadmap.md`](03-roadmap.md) |

> Légende : ✅ fait · 🟡 partiel / à régler · 🚧 à construire.

---

## 📁 Les fichiers de ce dossier

| Fichier | Contenu |
|---|---|
| [`README.md`](README.md) | Tu es ici — ce qui existe vs ce qui reste à construire. |
| [`01-fret-montant.md`](01-fret-montant.md) | **La spec** du fret montant (monde → Orbita) : design d'interaction, endpoint `POST /api/cargo/deposit`, pseudo-code mod + web, erreurs, atomicité. **Le chantier P0.** |
| [`02-vanilla-vers-modded.md`](02-vanilla-vers-modded.md) | Le parcours **bout-en-bout** Genesis → Nova (joueur + technique), et la question « vers quel monde livrer ? ». |
| [`03-roadmap.md`](03-roadmap.md) | Les **jalons priorisés** (P0 → P4) : objectifs, tâches, dépendances, définitions de terminé. |
| [`04-renommage.md`](04-renommage.md) | Le plan pour exposer **Genesis/Nova/Orbita** côté joueur **sans casser** les noms de code. |

---

## 🔗 Voir aussi

- [`../00-canon/03-regles-du-canon.md`](../00-canon/03-regles-du-canon.md) — la loi cardinale que ce dossier sert.
- [`../00-canon/04-glossaire.md`](../00-canon/04-glossaire.md) — fret montant/descendant, Convoi, Dépôt, Le Sac.
- [`../04-architecture-technique/`](../04-architecture-technique/) — le réel sur lequel on bâtit.
- [`../06-identite/`](../06-identite/) — les textes joueur (MOTD, messages) impactés par le renommage.
