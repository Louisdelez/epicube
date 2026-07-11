# 🏷️ Charte de nommage

Cette charte fixe **comment on appelle chaque chose**, dans quel registre, et où le nom apparaît. Elle distingue deux mondes qui ne doivent jamais se croiser sous les yeux du joueur :

- **Le nom canon** 🪪 — ce que lit le joueur. Spatial, habité, défini au [glossaire](../00-canon/04-glossaire.md).
- **Le nom de code** 🔧 — ce que tape l'admin et ce qui vit dans la config (`survie`, `aventure`, clés JSON…).

> Principe : **le joueur n'apprend jamais le nom de code.** Si un texte destiné au joueur contient `survie`, `shipments` ou `GOLD_PER_CONVOY`, c'est un bug d'identité.

## 📒 Table de correspondance concept → canon → code → visibilité

| Concept | Nom canon (joueur) | Nom de code interne | Où c'est visible |
|---|---|---|---|
| Monde vanilla | **Genesis** 🌍 | `survie` | MOTD, balise `genesis.epicube.ch`, app Orbita |
| Monde modded | **Nova** 🚀 | `aventure` | MOTD, balise `nova.epicube.ch`, app Orbita |
| App web / station | **Orbita** 🛰️ (« Epicube Orbita ») | `orbita`, `minetycoon` | Topbar, login, `<title>`, liens |
| L'univers entier | **Cosmos Epicube** | — | MOTD, docs, branding |
| Le proxy | **le Sas** | Velocity `0.0.0.0:25565` | Jamais nommé « Velocity » au joueur |
| Adresse d'un monde | **balise** (du monde) | forced-host (`genesis.epicube.ch`, `nova.epicube.ch`) | Site, MOTD, page de connexion |
| Délai de convoi | **fenêtre de transfert** | `transitSec` | Messages Orbita |
| Bloc de quai | **Dépôt** 📦 / **quai d'amarrage** | bloc `Dépôt`, mod `cargo` | In-game, `/cargo` |
| Dépôt alimenté | **Balise** (Dépôt **allumé**) | état `LIT` | `/cargo claim`, app |
| Taxe | **droit de passage** (1 or/convoi) | `GOLD_PER_CONVOY = 1` | `/cargo claim`, app |
| Cargaison | **convoi** | ligne `deliveries` | `/cargo`, app |
| Convoi en vol | **expédition** | ligne `shipments` en `transit` | app Orbita |
| Liste des biens | **manifeste** | catalogue `goods` | `/cargo status`, app |
| Type de bien | **good / marchandise** | `iron_ore`, `wheat`… | catalogue (interne), app |
| Sens monde→station | **fret montant** | upload `/api/cargo/*` | app, `/cargo` |
| Sens station→monde | **fret descendant** | download `/api/cargo/*` | app, `/cargo claim` |
| Voix de la station | **le Contremaître** | mascotte UI | app Orbita, messages |
| Habitants Genesis | **Pionniers de Genesis** | — | textes, events |
| Explorateurs Nova | **Arpenteurs de Nova** | — | textes, events |

## 🔤 Conventions de casse et de typographie

| Règle | Bon | Mauvais |
|---|---|---|
| Noms de corps : capitale initiale, jamais d'article collé | **Genesis**, **Nova**, **Orbita** | genesis, le-Nova |
| « le Sas », « le Dépôt », « le Contremaître » : article minuscule + nom capitalisé | le Dépôt | Le dépot, le DEPOT |
| Concepts communs en minuscule sauf en tête de phrase | un droit de passage, une expédition | un Droit De Passage |
| Code/commandes en `monospace` | `nova.epicube.ch`, `/cargo claim` | nova.epicube.ch en texte normal |
| Branding produit | **Epicube Orbita**, **Cosmos Epicube** | EpiCube, epicube orbita |
| Pas de SHOUT, sauf branding court en MOTD | EPICUBE (logo) | TOUT EN MAJUSCULES PARTOUT |

### 🎨 Emojis canon (un par corps, jamais d'autre)

| Emoji | Réservé à | Usage |
|---|---|---|
| 🌍 | **Genesis** | titres, MOTD, listes de serveurs |
| 🚀 | **Nova** | idem |
| 🛰️ | **Orbita** | idem |
| 📦 | **Dépôt / fret** | messages `/cargo`, quai |

> Un emoji = un sens. On ne met pas 🌍 devant Nova « pour faire joli ». Hors de ces quatre, rester sobre (✅ ⚠️ ❌ tolérés pour les statuts de message).

## 🧭 Nommer les balises (adresses de connexion)

On ne voyage **pas** d'un monde à l'autre en jeu : chaque monde a sa **balise** = son adresse. On **cale son cap** sur la balise du monde voulu, **avec le bon pack**.

| Balise (adresse) | Monde | Pack client requis |
|---|---|---|
| `genesis.epicube.ch` | **Genesis** 🌍 (vanilla) | **Léger** (≈8 mods) |
| `nova.epicube.ch` | **Nova** 🚀 (modded) | **Complet** (25 mods + zip Croptopia) |
| `mc.epicube.ch` | alias par défaut → **Genesis** | **Léger** |

> ⚠️ **Séparation stricte des packs.** Un client **Léger** ne peut pas rejoindre Nova, un client **Complet** ne peut pas rejoindre Genesis : se brancher sur la mauvaise balise avec le mauvais pack **crashe** le client. La balise et le pack vont par paire.

| Commande | Canon affiché | Note |
|---|---|---|
| `/cargo` | lien de liaison de compte | Relie le joueur à Orbita |
| `/cargo claim` | réception au Dépôt le plus proche | Fret descendant |
| `/cargo status` | manifeste en attente | Consultation |

> 🎯 **Le voyage canon = la balise, pas `/server`.** La commande Velocity `/server` existe encore (legacy admin) mais **n'est plus présentée au joueur** : elle enverrait un client au mauvais pack sur l'autre monde et le ferait crasher. Le mod `EpicubeGuard` (Porte d'Orbita, /spawn, /cimetiere) a été **retiré**. Cf. [`../04-architecture-technique/02-proxy-et-server.md`](../04-architecture-technique/02-proxy-et-server.md).

## 🏛️ Nommer les lieux, objets, events

- **Lieux** : on parle de **quai d'amarrage**, de **Dépôt**, de **couloir**, de **fenêtre**. Jamais de « zone de spawn cargo » ou de « point de téléport ».
- **Objets** : le bloc est **le Dépôt** (avec capitale). Une cargaison est **un convoi**. Sa liste de biens, **le manifeste**.
- **Events** : nommer dans l'univers. *« Fenêtre exceptionnelle »* (créneau de transfert bonus), *« Convoi prioritaire »*, *« Tempête de Déchirure »* (incident). Jamais « event double XP » brut.

## ✅ Do / ❌ Don't

| ❌ Ne dites pas (joueur) | ✅ Dites |
|---|---|
| « Connecte-toi au serveur survie » | « Genesis t'attend sur `genesis.epicube.ch` » |
| « Tape /server nova » | « Cale ton cap sur la balise de Nova : `nova.epicube.ch` (pack Complet) » |
| « Téléportation Velocity réussie » | « Balise calée. Bon vol. » |
| « Tu as payé la taxe GOLD_PER_CONVOY » | « Droit de passage acquitté : 1 or. » |
| « Le bloc cargo est éteint » | « Ta Balise est éteinte au Dépôt. » |
| « Item iron_ore livré » | « Manifeste reçu au quai. » |
| « EpiCube Gestion » | « Epicube Orbita » |

---

Voix et formulations : [`02-voix-et-ton.md`](02-voix-et-ton.md) · Textes prêts à coller : [`03-motd-et-messages.md`](03-motd-et-messages.md)
