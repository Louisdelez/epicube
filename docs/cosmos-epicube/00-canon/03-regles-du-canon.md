# 📏 Règles du canon

Ces règles sont les **garde-fous de cohérence**. Toute addition future (event, build, mod, feature web, message en jeu) doit les respecter. Si une idée les enfreint, soit on l'abandonne, soit on **amende le canon explicitement** (et on met à jour cette bible).

## ✅ Canon — vrai et immuable

1. **Les noms sont fixes.** 🌍 **Genesis** = vanilla, 🚀 **Nova** = modded, 🛰️ **Orbita** = app web. Jamais d'autre nom pour ces trois corps. (Le nom de code technique `survie`/`aventure`/`minetycoon` reste interne — voir [`04-renommage`](../05-design-et-evolution/04-renommage.md).)
2. **Genesis est le foyer et le défaut.** Tout nouveau venu atterrit sur Genesis. Genesis est vanilla : pas de contenu modded visible côté joueur.
3. **Nova est l'ailleurs modded.** Tout ce qui est exotique (biomes Terralith, mobs, nourriture, magie-tech) vit sur Nova, jamais sur Genesis.
4. **Orbita n'est pas un monde foulable.** On ne s'y promène pas en Minecraft. C'est une station qu'on **opère depuis un navigateur**. Toute représentation in-game d'Orbita (ex. un build « ambassade ») n'est qu'une **antenne**, pas la station elle-même.
5. **Le passage unique est absolu.** Aucune marchandise ne va de Genesis à Nova (ou l'inverse) autrement que **par Orbita**. Pas d'enderchest inter-mondes, pas de `/give` cross-server, pas de coffre partagé magique. Si ça traverse, ça passe par un convoi.
6. **Les convois coûtent du temps et de l'or.** Un transfert prend un délai réel (fenêtre) et un droit de passage en or. C'est non négociable : c'est le prix de la Déchirure.
7. **Orbita est l'autorité.** Elle valide, facture, achemine. Le serveur web est autoritaire ; on ne lui fait pas confiance pour rien (anti-triche). Narrativement : la Régie d'Orbita a le dernier mot.
8. **Fiction adossée au réel.** On n'invente aucun mécanisme de lore sans un mécanisme technique correspondant (ou planifié dans `05-design-et-evolution/`). Le lore *explique* le code, il ne le contredit pas.

## 🚫 Interdits — hors canon

- ❌ Faire voyager un **joueur** physiquement de Genesis à Nova « dans l'espace ». Le joueur change de monde par `/server` (téléportation administrative d'Orbita), pas par un vaisseau qu'il pilote.
- ❌ Du contenu modded (mobs, blocs exotiques) **visible sur Genesis**. Genesis reste vanilla.
- ❌ Un **troisième monde Minecraft** non déclaré. S'il en faut un, il doit entrer au canon (nouveau corps, justifié par la cosmologie).
- ❌ Contourner Orbita pour le commerce. Tout raccourci direct serveur↔serveur est **hors canon** (et techniquement inexistant).
- ❌ Donner à Orbita une **présence terrestre principale** : la station est dans le Vide. Pas de « capitale d'Orbita » au sol.
- ❌ Réécrire la Grande Scission. L'événement fondateur est figé (voir [`../02-lore/02-la-grande-scission.md`](../02-lore/02-la-grande-scission.md)).

## 🟡 Zones grises — à trancher au cas par cas (et à consigner ici)

- **Dimensions Minecraft (Nether/End)** de chaque monde : sont-elles des « sous-régions » du corps, ou des annexes du Vide ? → Par défaut : **sous-régions du corps** (le Nether de Nova appartient à Nova). À préciser dans les fiches mondes si besoin.
- **Antennes d'Orbita au sol** (un petit build « ambassade/spatioport local » sur chaque monde) : autorisé comme **décor narratif** autour des Dépôts, tant que la station « vraie » reste le web.
- **Voyageurs/PNJ traversant** : seuls les **agents d'Orbita** (drones, convois) traversent. Un PNJ vivant ne franchit pas la Déchirure.

> **Procédure d'amendement :** pour changer une règle du canon, modifier ce fichier **et** propager dans les fichiers impactés (cosmologie, mondes, commerce). Dater l'amendement.
