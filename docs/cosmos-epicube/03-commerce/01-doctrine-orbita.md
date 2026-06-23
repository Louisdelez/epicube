# ⚖️ La doctrine d'Orbita — le passage unique

> **Aucune marchandise ne passe d'un corps à un autre sans transiter par Orbita.**

C'est **la loi cardinale** du commerce Epicube. Tout le reste de ce dossier n'en est que la mécanique. Ce fichier explique **pourquoi** cette loi existe, **comment** elle se traduit dans le code, **ce qu'elle interdit**, et pourquoi elle est un **choix de game design** assumé et non une limitation à corriger.

## 🌌 La justification cosmologique

Genesis et Nova sont les deux moitiés d'un ancien monde déchiré par la **Grande Scission** (cf. [`../02-lore/02-la-grande-scission.md`](../02-lore/02-la-grande-scission.md)). Entre elles s'étend le **Vide**, et au cœur du Vide court la **Déchirure** : une bande d'espace instable où les coordonnées se brouillent et où la matière se désintègre.

> **Tout objet lancé droit à travers la Déchirure est détruit.** La seule façon de faire passer du fret, c'est d'emprunter un **couloir de transfert** : une trajectoire sûre que **seule Orbita** sait calculer, et qui ne s'ouvre que par **fenêtres**.

Orbita n'est pas un intermédiaire administratif qu'on pourrait contourner. C'est la **seule entité capable physiquement** de traverser le Vide sans se perdre. Genesis et Nova, eux, sont littéralement **incapables de se toucher**. La loi du passage unique n'est donc pas une règle : c'est une **conséquence de la physique du Cosmos**.

## 🔌 La traduction technique

La fiction épouse le code à la lettre :

| Élément de fiction | Réalité technique |
|---|---|
| La **Déchirure** détruit tout vol direct | Il n'existe **aucun lien réseau direct** entre le serveur Genesis et le serveur Nova. |
| Seule **Orbita** traverse le Vide | Le seul chemin d'une marchandise est l'**API d'Orbita** (`/api/cargo/*`, port `8100`). |
| Les **couloirs** ne s'ouvrent que par **fenêtres** | Chaque convoi a un `transitSec` → `arrive_at = now + transitSec*1000` (délai réel mur-horloge). |
| **Orbita est l'autorité** | Le **web est autoritaire**. Le mod Minecraft est un simple **client HTTP** : il n'ouvre **aucun port**, tout est sortant depuis MC, authentifié par `x-cargo-key`. |

Autrement dit : même si un joueur le voulait, **il n'existe pas de tuyau** entre les deux mondes. La Déchirure, c'est l'absence de ce tuyau. On ne contourne pas une chose qui n'existe pas.

```
   Serveur Genesis ──╳── (PAS DE LIEN) ──╳── Serveur Nova
         │                                        │
         │  client HTTP sortant                   │ client HTTP sortant
         └──────────▶  🛰️ Orbita web  ◀───────────┘
                       (port 8100, autorité)
```

## 🚫 Ce que la doctrine interdit

La loi du passage unique rend **hors canon ET techniquement inexistants** tous les raccourcis :

- ❌ **Pas d'enderchest inter-mondes.** Un enderchest sur Genesis n'a rien de commun avec un enderchest sur Nova : ce sont deux serveurs distincts.
- ❌ **Pas de coffre partagé magique** entre les deux mondes.
- ❌ **Pas de `/give` cross-server**, pas de plugin de « synchronisation d'inventaire » entre Genesis et Nova.
- ❌ **Pas de joueur qui traverse en portant du fret.** Le joueur change de monde par `/server` (téléportation administrative d'Orbita via le **Sas**, alias Velocity), **mais son inventaire ne suit pas magiquement le fret commercial** — le commerce passe par les convois, pas par les poches.
- ❌ **Pas de transfert direct serveur↔serveur.** Tout bien qui « traverse » est forcément un **convoi** : enregistré, taxé, minuté par la Régie.

> **Règle de fer :** si quelque chose traverse la Déchirure, **c'est un convoi**. S'il n'y a pas de convoi, rien ne traverse. Point.

## 🎮 Conséquence de game design — la friction EST le jeu

On pourrait croire que ces contraintes sont des frottements à éliminer. **C'est l'inverse** : elles *sont* le jeu.

> **Principe :** un Cosmos où l'on téléporte instantanément n'importe quoi n'importe où n'a **aucune économie**. La rareté, la valeur et la stratégie naissent du **coût** et du **délai**.

Ce que la friction crée :

1. **Une économie réelle.** Parce qu'un convoi coûte du **temps** (la fenêtre) et de l'**or** (le droit de passage), une marchandise venue de l'autre monde a une **valeur** justifiée. Le diamant brut de Genesis vaut quelque chose sur Nova *parce qu'il a fait le voyage*.
2. **Des choix stratégiques.** Affréter une Fusée (6 h, cher) ou un Bateau (48 h, gros volume) ? Allumer son Dépôt (sûr mais coûte du carburant + de l'or) ou tenter le **pari 30/70** d'un Dépôt éteint ? Voir [`04-flotte-et-delais.md`](04-flotte-et-delais.md) et [`05-taxes-et-pertes.md`](05-taxes-et-pertes.md).
3. **De l'anticipation.** Les fenêtres réelles obligent à **planifier** : on lance un convoi le soir pour le recevoir le lendemain. Le commerce devient un **rythme**, pas un clic.
4. **Un point de tension narratif.** Orbita est un **point de défaillance unique** assumé : tout le commerce dépend d'elle. C'est fragile *exprès* — c'est dramatiquement intéressant.

> **À retenir :** la doctrine d'Orbita transforme un simple transfert d'items en un **système logistique** avec sa banque, sa douane, ses risques et ses stratégies. La contrainte n'est pas un bug du commerce : c'est **son moteur**.

## 🔗 Voir aussi

- [Règles du canon](../00-canon/03-regles-du-canon.md) — la liste des interdits officiels.
- [Cosmologie](../00-canon/02-cosmologie.md) — la Déchirure, le Vide, les couloirs.
- [Anatomie d'un convoi](02-anatomie-d-un-convoi.md) — le cycle complet d'un transfert.
- [Taxes et pertes](05-taxes-et-pertes.md) — le prix de la Déchirure.
