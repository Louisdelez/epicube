# Jouabilité 2 — Lisibilité, affordances & flow

## Affordances & signifiants (Nintendo)
Un élément interactif doit **dire sa fonction** par sa forme et sa couleur **avant** d'être touché :
- Couleur hors-palette du décor + légère animation/hover = « interagis avec moi ».
- **Règle stricte** : *si ça ne réagit pas au hover, ce n'est pas interactif* (et inversement, ne jamais imiter l'affordance interactive sur du décor).
- Cohérence inviolable du code visuel (un bloc « ? » contient toujours du positif — la confiance repose sur la fiabilité du code).

## Lisibilité (séparer ami / ennemi / décor)
- **Contraste figure/fond** (Gestalt) : l'élément actif tranche sur le décor (Nintendo, Vampire Survivors).
- **Silhouettes distinctes** (reconnaître à la forme, même dans le chaos).
- **Couleur sémantique** cohérente (cf. [`../02-ui-design/02-couleur-typo-iconographie.md`](../02-ui-design/02-couleur-typo-iconographie.md)).
- **Niveau de détail dynamique** : sous accumulation, simplifier les effets pour préserver l'info critique (le piège de Hades).

## Le flow (Csíkszentmihályi)
L'état optimal d'engagement : **défi ≈ compétence**. Trop dur → anxiété ; trop facile → ennui. Maintenir le joueur dans le **« canal de flow »** par une difficulté qui monte avec la compétence (Nintendo : 3 tuyaux ; Hades : God Mode adaptatif). Le **respawn/feedback instantané** (Celeste) maintient le flow en supprimant les interruptions (pas de menu, pas d'attente).

## Le rythme (pacing)
Alterner tension et repos. Les pics de feedback sensoriel concentrés sur les **moments actifs de décision** (5-15 min) entrecoupés de progression passive (idle). Éviter le **plateau d'ennui** (toujours quelque chose à faire / à viser).

## Contrôles : input minimal
Réduire la charge (Vampire Survivors : 1 seul input). Plus l'action atomique est simple et satisfaisante, plus elle supporte la répétition. Pour Mine Tycoon, le tap est l'action atomique → elle doit être **parfaite** (réactivité + juice).

## Application à Mine Tycoon
**État actuel** : tap pour miner (action atomique simple ✓), cube 3D fixe, zonebar, drops colorés.
**Pistes** :
- **Affordances** : le cube/bloc minable doit clairement « inviter au tap » (lueur/hover), distinct du décor.
- **Cohérence du code visuel** (formaliser : or=gain, rouge=coût, vert=upgrade, bleu=info — voir UI).
- **Flow** : difficulté qui monte avec la compétence (les 9 features économiques le permettent : marché, dette, concurrence). Maintenir une « to-do list implicite ».
- **Niveau de détail dynamique** si beaucoup d'éléments animés (drops + crises + alertes) → ne pas noyer l'info.
- **Réactivité du tap** = priorité (voir [`01-input-forgiveness-et-reactivite.md`](01-input-forgiveness-et-reactivite.md)).
