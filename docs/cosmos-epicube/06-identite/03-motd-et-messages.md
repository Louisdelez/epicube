# 📡 MOTD & messages en jeu

Tous les textes ci-dessous sont **prêts à coller**. Pour chaque bloc, une étiquette indique s'il s'agit d'un **🟢 texte déjà en place** (à remplacer) ou d'une **🟡 proposition** (à brancher). Respectez la voix du [Contremaître](02-voix-et-ton.md) et le [nommage canon](01-charte-de-nommage.md).

> ⚠️ **Velocity 3.4.0** : la MOTD est en **MiniMessage**, **PAS** en codes `§`. Un `§` ou un `&` lève « *Can't parse your MOTD* ». Balises utiles : `<bold>`, `<gradient:#a:#b>`, `<color:#ff0>`, `<gray>`, `<newline>`, `<light_purple>`.

---

## 🛰️ MOTD du Sas (Velocity — MiniMessage)

🟢 **Actuelle** (à remplacer) :
```
<bold><light_purple>EPICUBE</light_purple></bold> <gray>| Survie & Aventure</gray>
```
> Problème d'identité : « Survie & Aventure » sont des noms de code déguisés. On passe au canon spatial.

🟡 **Variante A — « Trois corps »** (recommandée, 2 lignes) :
```
<bold><gradient:#7f5af0:#2cb1ff>COSMOS EPICUBE</gradient></bold><newline><gray>🌍 Genesis</gray> <dark_gray>·</dark_gray> <gray>🚀 Nova</gray> <dark_gray>·</dark_gray> <gray>🛰️ Orbita</gray>
```

🟡 **Variante B — « Station à l'écoute »** (accroche Contremaître) :
```
<bold><gradient:#a86bff:#36d1ff>COSMOS EPICUBE</gradient></bold><newline><gray>Station Orbita à l'écoute — </gray><color:#ffd166>le quai est dégagé.</color>
```

🟡 **Variante C — sobre, une ligne** :
```
<bold><light_purple>EPICUBE</light_purple></bold> <gray>|</gray> <gradient:#7f5af0:#2cb1ff>Cosmos</gradient> <gray>· Genesis · Nova · Orbita</gray>
```

🟡 **Variante D — « Deux balises »** (rappelle les deux adresses, 2 lignes) :
```
<bold><gradient:#7f5af0:#2cb1ff>COSMOS EPICUBE</gradient></bold><newline><gray>🌍 genesis.epicube.ch <dark_gray>(léger)</dark_gray> · 🚀 nova.epicube.ch <dark_gray>(complet)</dark_gray></gray>
```
> Chaque monde a sa **balise** = son adresse. On se connecte directement à celle du monde voulu, **avec le pack assorti** (Léger → Genesis, Complet → Nova).

> 💡 La MOTD ne doit contenir **que** des balises MiniMessage. Aucun `§`, aucun `&`. Testez après collage : si le proxy log « Can't parse your MOTD », une balise est mal fermée.

---

## 🛰️ Messages d'accueil & balises (à la connexion, FR)

> 🔁 **Changement d'architecture.** On ne **bascule plus** de monde en jeu : chaque monde a sa **balise** = son adresse (`genesis.epicube.ch`, `nova.epicube.ch`), avec son pack (Léger / Complet). La commande `/server` subsiste côté Velocity (legacy) mais **n'est plus présentée au joueur** : un client au mauvais pack crashe sur l'autre monde. Le mod `EpicubeGuard` (Porte d'Orbita, /spawn, /cimetiere) a été **retiré**. Les chaînes ci-dessous accueillent le joueur et **rappellent l'autre balise** sans l'inviter à `/server`.

🟡 **Propositions** thématisées Sas/balise.

**Accueil — arrivée sur Genesis** :
```
🌍 Balise de <bold>Genesis</bold> calée. Bienvenue au foyer, pilote.
Pour l'ailleurs : cale ton cap sur 🚀 nova.epicube.ch (pack Complet).
```

**Accueil — arrivée sur Nova** :
```
🚀 Balise de <bold>Nova</bold> calée. Le laboratoire t'attend, pilote — l'œil ouvert.
Retour au foyer : 🌍 genesis.epicube.ch (pack Léger).
```

**Rappel des balises** (info, ex. au login ou sur demande) :
```
🛰️ Deux balises, deux mondes — chacune sa fréquence :
  🌍 genesis.epicube.ch — le monde-souche  (pack Léger)
  🚀 nova.epicube.ch    — le monde-laboratoire  (pack Complet)
→ On voyage par la balise, pas en jeu. Le fret, lui, passe toujours par Orbita.
```

> ⚠️ Ne pas inviter le joueur à `/server <monde>` : il arriverait au mauvais pack et **crasherait**. La balise et le pack vont par paire.

---

## 📦 Messages de `/cargo` (mod cargo, FR)

🟡 **Propositions.** Thème : quai, manifeste, droit de passage, Balise. Garder la voix du Contremaître.

**`/cargo` — liaison de compte** :
```
🔗 Liaison à la station…
Relie ton compte à Orbita pour gérer tes convois : {lien}
Une fois lié, /cargo claim réceptionne ton fret au Dépôt le plus proche.
```
> En cas de joueur déjà lié :
```
🔗 Déjà dans mes registres, pilote. /cargo status pour ton manifeste, /cargo claim pour réceptionner.
```

**`/cargo claim` — réception au Dépôt** (cas nominal, Balise allumée) :
```
📦 Couloir bouclé au quai le plus proche.
   Convois reçus : {n}
   Droit de passage acquitté : {gold} or  (1 / convoi)
   Manifeste au complet. Beau vol, pilote.
```

**`/cargo claim` — Balise éteinte (pertes)** :
```
⚠️ Ta Balise était éteinte : les convois ont tenté la Déchirure à l'aveugle.
   Arrivés au quai : {received}
   Perdus dans la Déchirure : {lost}
   Rallume ton Dépôt (charbon ou énergie) avant la prochaine fenêtre.
```

**`/cargo status` — manifeste en attente** :
```
🛰️ Manifeste en attente, pilote :
   Convois en fenêtre : {transit}
   Prêts à réceptionner : {ready}
   /cargo claim au Dépôt pour les faire descendre.
```
> Aucun convoi :
```
🛰️ Manifeste vide. Aucun convoi en fenêtre. Repasse quand la station bipe.
```

**Erreur — compte non lié** :
```
🔗 Je ne te trouve pas dans mes registres. Tape /cargo pour relier ton compte à la station.
```

**Erreur — Dépôt plein** :
```
⚠️ Quai saturé : pas la place de poser le manifeste. Vide ton Dépôt et rappelle un couloir.
```

**Erreur — droit de passage impayé** :
```
⚠️ Pas assez d'or au comptoir. Le droit de passage : 1 lingot par convoi. Règle-le et je rouvre le couloir.
```

---

## 🖥️ Branding web — app Orbita

🟢 **Actuel** (à remplacer partout) : « **EPICUBE GESTION** » (topbar, page de login, `<title>`).

🟡 **Cible** : passer au nom canon **Epicube Orbita** + sous-titre « Régie du fret », mascotte le Contremaître. À répercuter dans les 5 langues i18n (FR/EN/DE/ES/IT).

**Topbar** :
```
🛰️ Epicube Orbita
Régie du fret
```

**Page de login — titre + sous-titre** :
```
Titre    : 🛰️ Epicube Orbita
Sous-titre : Régie du fret — Station à l'écoute.
Bouton   : Amarrer le compte
Lien      : Première liaison ? Tape /cargo en jeu.
```

**`<title>` de l'onglet** :
```
Epicube Orbita — Régie du fret
```

**Bandeau d'accueil (post-login, voix Contremaître)** :
```
🛰️ Station Orbita à l'écoute. Content de te revoir, pilote — tes convois t'attendent au quai.
```

| Clé i18n indicative | Valeur FR cible |
|---|---|
| `app.title` | Epicube Orbita |
| `app.subtitle` | Régie du fret |
| `login.cta` | Amarrer le compte |
| `home.welcome` | Station Orbita à l'écoute. |

---

Nommage des termes employés ici : [`01-charte-de-nommage.md`](01-charte-de-nommage.md) · Voix et registres : [`02-voix-et-ton.md`](02-voix-et-ton.md) · Détails du Dépôt : [`../03-commerce/03-le-depot.md`](../03-commerce/03-le-depot.md) · Réalité du Sas : [`../04-architecture-technique/02-proxy-et-server.md`](../04-architecture-technique/02-proxy-et-server.md)
