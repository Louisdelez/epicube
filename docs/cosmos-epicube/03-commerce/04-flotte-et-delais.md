# 🚀 La flotte et les délais

> *« On n'achète pas la vitesse. On achète une fenêtre. Le ciel décide du reste. »*

Pour acheminer un convoi, il faut un **véhicule** : c'est lui qui ouvre le **couloir de transfert** et qui détermine la **fenêtre** — le délai réel, mur-horloge, avant que la cargaison ne mûrisse. Ce fichier décrit la flotte, les délais, le carburant et la **stratégie d'affrètement**.

## 🛣️ Lore — les couloirs et les fenêtres

Chaque mode de transport longe la Déchirure différemment. Le **Camion** rampe le long des berges calmes (lent, sûr, bon marché). Le **Bateau** charge gros et prend tout son temps. L'**Avion** coupe par les hauteurs. La **Fusée** plonge dans une trouée étroite et file — vite, mais l'instant ne dure pas.

> **Principe :** une **fenêtre de transfert** est un créneau réel pendant lequel un couloir reste ouvert. On ne la triche pas : on l'attend. *(Technique : `arrive_at = now + transitSec*1000`.)*

## 🚛 Tableau de la flotte

**4 modes × 2 tailles.** Chaque véhicule possède : une **capacité par convoi**, une **fenêtre** (`transitSec`), un **carburant par expédition**, un **coût** d'achat et une **croissance** (le coût grimpe à chaque exemplaire racheté).

| Mode | Fenêtre (`transitSec`) | Délai réel | Profil |
|---|---|---|---|
| 🚀 **Fusée** | 21 600 s | **6 h** | Le plus rapide. Petite capacité, cher. Pour l'urgence / le précieux. |
| ✈️ **Avion** | 43 200 s | **12 h** | Rapide. Capacité moyenne. Le bon compromis temps/volume. |
| 🚛 **Camion** | 86 400 s | **24 h** | Lent. Bon marché. Le cheval de trait du quotidien. |
| 🚢 **Bateau** | 172 800 s | **48 h** | Le plus lent. **Grosse** capacité. Pour le volume en masse. |

> **Deux tailles par mode :** chaque mode existe en version **petite** et **grande**. La grande augmente la **capacité par convoi** (et le coût/carburant) sans changer la fenêtre : un grand Bateau transporte plus qu'un petit Bateau, mais met **toujours 48 h**. La fenêtre dépend du **mode**, la capacité dépend de la **taille**. *(Chiffres exacts de capacité/coût/carburant dans `data.js` ; valeurs de référence côté code.)*

### Lecture rapide : vitesse vs volume

```
   rapide  🚀 Fusée (6h)
     ▲      ✈️ Avion (12h)
     │      🚛 Camion (24h)
     ▼      🚢 Bateau (48h)
   lent                         petit ◄──── capacité ────► grand
```

## ⛽ Le carburant

Affréter une Expédition **consomme du carburant** (différent du carburant du Dépôt, qui est du charbon ; ici c'est une ressource de la Régie).

| Action | Endpoint | Règle |
|---|---|---|
| Acheter du carburant | `POST /api/buy/fuel` | prix unitaire **`FUEL_PRICE = 10`** |
| Acheter un véhicule | `POST /api/buy/vehicle` | coût selon mode/taille + **croissance** |
| Expédier | `POST /api/ship {vehicle, good}` | consomme le **carburant/expédition** du véhicule |

`/api/ship` **refuse** l'affrètement si le carburant est insuffisant. Il faut donc **maintenir une réserve** proportionnelle au rythme de ses convois.

## 🧮 La règle d'or de la flotte

> **Posséder N exemplaires d'un véhicule = N expéditions simultanées avec ce véhicule.**

`/api/ship` vérifie que **tous les véhicules ne sont pas occupés** : concrètement, **nb d'Expéditions en transit < nb possédés**. Si vos 2 Camions sont déjà en vol, vous ne pouvez pas en lancer un troisième tant qu'un n'est pas arrivé.

> Conséquence : la **capacité logistique** d'un Régisseur n'est pas qu'une question de vitesse, c'est aussi un **parc**. Trois Avions valent mieux qu'un seul pour un flux continu — chacun ouvre sa propre fenêtre.

Et la **quantité par expédition** est plafonnée :
- `qty = min(capacité du véhicule, stock disponible)`.

Un grand Bateau à demi-vide n'expédie que ce qu'on a en stock ; un petit Camion ne prendra jamais plus que sa capacité, même si le stock déborde. Pour vider un gros stock, il faut **plusieurs convois** (ou une grande taille).

## ♟️ Stratégie d'affrètement

| Situation | Choix conseillé | Pourquoi |
|---|---|---|
| Urgence / objet rare et léger | 🚀 **Fusée** | 6 h, on récupère vite ; capacité faible peu gênante. |
| Flux régulier équilibré | ✈️ **Avion** (×2-3) | 12 h, plusieurs en parallèle = livraisons étalées. |
| Approvisionnement quotidien | 🚛 **Camion** | bon marché, 24 h colle au cycle « je lance le soir, je reçois demain ». |
| Vider un énorme stock | 🚢 **Bateau (grand)** | grosse capacité, on accepte les 48 h. |
| Pipeline continu | **plusieurs véhicules d'un même mode** | N véhicules = N fenêtres ouvertes en même temps. |

> **Astuce de Régisseur :** combinez les modes. Un **Bateau** pour le gros tonnage de fond, une **Fusée** en réserve pour les urgences. Et surveillez toujours deux jauges : le **carburant** (sinon `/api/ship` refuse) et l'**or** au Dépôt (sinon la réception échoue — cf. [`05-taxes-et-pertes.md`](05-taxes-et-pertes.md)).

## 🔗 Voir aussi

- [Anatomie d'un convoi](02-anatomie-d-un-convoi.md) — Expédition (en vol) vs Convoi (prêt).
- [Taxes et pertes](05-taxes-et-pertes.md) — le droit de passage et le pari du Dépôt éteint.
- [Le Dépôt](03-le-depot.md) — où le convoi accoste.
- [Cosmologie — le temps cosmique](../00-canon/02-cosmologie.md) — pourquoi les fenêtres sont en temps réel.
