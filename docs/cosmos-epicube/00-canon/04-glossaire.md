# 📖 Glossaire officiel

Un terme = une définition. **À utiliser tel quel** partout : in-game, sur le web, dans la doc, dans les MOTD. Le but est qu'un joueur entende toujours le même mot pour la même chose.

## Les corps

| Terme | Définition |
|---|---|
| **Cosmos Epicube** | L'univers entier : les trois corps + le Vide. Nom du canon. |
| **Genesis** 🌍 | Le monde-souche. Serveur Minecraft **vanilla**. Foyer, monde par défaut. |
| **Nova** 🚀 | Le monde-laboratoire. Serveur Minecraft **modded**. Aventure, exotisme, danger. |
| **Orbita** 🛰️ | Le spatioport. **Application web** « Epicube Orbita ». Douane, banque, salle de contrôle, fret. On ne l'arpente pas, on l'opère. |
| **Corps** | Un des trois éléments majeurs du Cosmos (Genesis, Nova ou Orbita). |

## L'espace

| Terme | Définition |
|---|---|
| **Le Cube** | Le tissu voxel de l'univers. Tout est cubes. |
| **Le Vide** | L'espace entre les corps. Contemplable, non franchissable à pied. Syn. *l'entre-mondes*. |
| **Balise d'un monde** | La **fréquence d'arrivée** propre à chaque monde = son **adresse de connexion**. Genesis répond sur `genesis.epicube.ch`, Nova sur `nova.epicube.ch`. Le Régisseur **cale son cap** sur la balise du monde où il veut débarquer. **= forced-host Velocity.** *(À ne pas confondre avec la **Balise** du Dépôt, ci-dessous, qui guide le fret.)* |
| **La Déchirure** | La cicatrice d'espace instable au centre du Vide, laissée par la Grande Scission. Détruit tout vol direct. **= l'absence de lien réseau direct entre serveurs.** |
| **Couloir de transfert** | Trajectoire sûre calculée par Orbita à travers la Déchirure. Ne s'ouvre que par fenêtres. |
| **Fenêtre de transfert** | Créneau temporel pendant lequel un couloir est ouvert. **= le délai réel d'un convoi** (`transitSec`). |

## Le commerce

| Terme | Définition |
|---|---|
| **Fret / Marchandise** | Tout bien transporté. Identifié par un **good** (cf. catalogue). |
| **Good** | Un type de marchandise (ex. `iron_ore`, `r_iron`, `wheat`). Correspond à un item Minecraft via le mapping. |
| **Convoi** | Une cargaison en transfert entre un corps et Orbita. Unité de taxe et de risque (1 droit de passage / convoi). **= une ligne `deliveries`.** |
| **Expédition** | Un convoi **en vol** (web → monde), encore dans sa fenêtre de transfert. **= une ligne `shipments` en `transit`.** |
| **Dépôt** 📦 | Le **bloc** posé en jeu qui sert de **quai d'amarrage** : c'est là qu'un convoi se matérialise (descendant) ou qu'on confie du fret (montant). Mod `cargo`. |
| **Quai d'amarrage** | Synonyme narratif du Dépôt. |
| **Balise (du Dépôt) / Dépôt allumé** | Un Dépôt **alimenté** (charbon ou énergie Aegis) : cette balise guide le **convoi** (le fret) → arrivée garantie. État `LIT`. *(Distincte de la **balise d'un monde**, qui guide le **joueur** : cf. « L'espace ».)* |
| **Dépôt éteint** | Dépôt sans énergie : le convoi tente la Déchirure à l'aveugle → **30 % d'arrivée, 70 % de perte** par convoi. |
| **Droit de passage** | La **taxe** prélevée par la Régie d'Orbita : **1 lingot d'or par convoi** (`GOLD_PER_CONVOY`). |
| **Manifeste** | La liste des goods d'un convoi (ce qu'il transporte). |
| **Fret montant** | Sens **monde → Orbita** (on confie ses biens à la station). *(À formaliser, cf. `05-design-et-evolution/01-fret-montant.md`.)* |
| **Fret descendant** | Sens **Orbita → monde** (la station livre un convoi au Dépôt). |

## Les gens

| Terme | Définition |
|---|---|
| **Régie d'Orbita** | L'administration qui tient la station : douane, banque, convois. **= l'app web / le « jeu de gestion ».** |
| **Régisseur** | Le joueur dans son rôle d'opérateur d'Orbita (gère le fret, l'or, la flotte). |
| **Le Contremaître** | La voix/mascotte d'Orbita (mission control). Guide, alerte, plaisante. *(Cf. bible de direction artistique.)* |
| **Pionniers de Genesis** | Les habitants/colons du monde-souche. |
| **Arpenteurs de Nova** | Les explorateurs du monde-laboratoire. |

## Technique (rappel des correspondances)

| Terme narratif | Réalité technique |
|---|---|
| Velocity = « le **Sas** » | Proxy `0.0.0.0:25565`, route les joueurs par **forced-hosts** (défaut Genesis, `try = ["genesis"]`). |
| Balise d'un monde = son **adresse** | Forced-host Velocity : `genesis.epicube.ch → ["genesis"]`, `nova.epicube.ch → ["nova"]`. DNS A → `51.178.51.40` (zone Infomaniak). `mc.epicube.ch` = alias par défaut → Genesis. |
| `/server genesis` / `/server nova` | Commande Velocity encore présente, mais **n'est plus le voyage canon** : un client au mauvais pack crashe sur l'autre monde. On voyage **par la balise** (l'adresse), pas par `/server`. Le mod `EpicubeGuard` (Porte d'Orbita, /spawn, /cimetiere) a été **retiré**. |
| Couloir / API d'Orbita | Endpoints `/api/cargo/*` (`:8100`), clé `CARGO_KEY`. |
| Fenêtre de transfert | `transitSec` → `arrive_at`. |
| Droit de passage | `GOLD_PER_CONVOY = 1`. |

> Tout terme nouveau doit être ajouté ici **avant** d'être employé ailleurs.
