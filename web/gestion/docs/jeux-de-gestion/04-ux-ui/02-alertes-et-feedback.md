# UX/UI 2 — Alertes & feedback émergent

## Principe
Le joueur ne peut pas tout suivre en permanence. De **bonnes alertes** + un **feedback émergent lisible**
gèrent son attention et lui permettent de réagir avant la catastrophe.

## Les bonnes alertes
- **Stock plein** (débordement imminent → vente perdue).
- **Solde négatif / dette** (changement de couleur, icône).
- **Grève / moral critique**.
- **Échéance proche** (facture, contrat à honorer).
- **Événement** (aubaine ou coup dur, dans un journal).

## Feedback émergent plutôt que punition explicite
Les meilleurs jeux **montrent la conséquence** au lieu d'afficher un message d'erreur :
- Cities: Skylines : une machine surchargée fume, un convoyeur saturé ralentit, des cims protestent.
- Factorio : les machines en aval s'arrêtent (goulot visible), ALT-mode montre ce que chaque machine fait.
- Two Point Hospital : files d'attente visibles, patients en détresse iconifiés.

> **Règle** : chaque déclin doit avoir une **cause visible**. Le joueur tolère mal l'échec inexpliqué
> (piège n°4 — voir [`../00-introduction/04-pourquoi-cest-difficile.md`](../00-introduction/04-pourquoi-cest-difficile.md)).

## Télégraphier les crises
Frostpunk affiche les chutes de température et événements à venir sur une **ligne temporelle** → anxiété
par anticipation, jamais d'injustice. Les grosses crises doivent être **annoncées**.

## Le feedback de récompense
Le feedback positif est aussi important : combat-text (dégâts au tap), drop « +N » coloré par rareté,
animation des machines actives, flux visibles. La satisfaction sensorielle EST une partie du gameplay
(Factorio, Satisfactory, Transport Tycoon).

## Application Mine Tycoon
- ✅ **Déjà en place** : topbar coins rouge + 🏦 si dette ; bannière offline (blocs minés + facture) ;
  bannière d'événement (vert/rouge) ; alerte de grève ; combat-text de dégâts au tap ; drop « +N » coloré
  par rareté.
- **Pistes** : alerte **stockage plein** explicite (vente perdue), alerte **échéance proche**, animation
  d'usure d'une machine en panne, **télégraphier** les crises majeures (ligne temporelle).
