# UX 4 — Accessibilité

> *« La rampe ne ruine pas les escaliers. »* — l'accessibilité offre des options pour atteindre l'expérience **visée**, pas pour la réduire.

## Le principe : options sans honte
Le modèle Celeste/Hades : des options granulaires, **combinables**, **sans langage stigmatisant**. Éviter « Mode facile » → préférer « Options de confort ». Le texte compte autant que la fonctionnalité (Celeste a dû réviser son texte qui faisait se sentir des joueurs *exclus*).

Le **God Mode de Hades** = référence : réduction de dégâts **adaptative et auto-régulante** (+2 %/mort, plafond), activable sans justification, n'exclut aucun contenu.

## Les axes d'accessibilité
- **Visuel** : daltonisme (ne jamais coder par la teinte seule — redonder forme/icône/texte/saturation), contraste fort, taille de texte ajustable, réduction des animations (photosensibilité).
- **Auditif** : sous-titres, redondance visuelle des indices sonores (Two Point Hospital : icône + son).
- **Moteur** : remapping, cibles tactiles généreuses, tolérances d'entrée (input forgiveness — Celeste), auto-actions (auto-collecte), pas de timing serré obligatoire.
- **Cognitif** : une règle à la fois, vitesse de jeu réglable, langage clair, pas de jargon.

## La difficulté adaptative comme accessibilité
Réduire automatiquement la friction si le joueur stagne (Hades God Mode ; Nintendo Super Guide après 8 échecs) **sans label négatif**. La progression perçue ne doit jamais s'arrêter complètement.

## Accessibilité = bon design pour tous
Les options d'accessibilité bénéficient à **tous** : les grandes cibles tactiles aident tout le monde sur mobile ; le high-contrast accélère la lecture pour tous ; les tolérances d'entrée rendent le jeu plus agréable universellement (Celeste).

## Application à Mine Tycoon
**État actuel** : drops colorés par rareté (risque daltonisme si la couleur est le seul code), pas d'options d'accessibilité explicites.
**Pistes** :
- **Daltonisme** : redonder la rareté par une forme/icône (bordure de slot + étoile/symbole), proposer une palette alternative.
- **Cibles tactiles** : option « grands boutons » (mobile) + audit des tailles (≥ 44×44 px).
- **Confort** : auto-collecte (toggle), réduction des animations, vitesse d'animation.
- **Tolérances** : taps bufferisés + hitboxes généreuses (Celeste — voir [`../05-jouabilite/01-input-forgiveness-et-reactivite.md`](../05-jouabilite/01-input-forgiveness-et-reactivite.md)).
- **Difficulté adaptative** : déjà amorcée (F-H faillite progressive offre un rebond) ; envisager une aide si le joueur stagne longtemps.
- **Langage** : framer toute option comme « confort », jamais « facile ».
