# Game feel 1 — Fondamentaux du juice

## Définition
Le **juice** (ou « juiciness ») = l'ensemble des retours sensoriels **non essentiels** qui amplifient les actions du joueur et rendent le jeu vivant. Référence fondatrice : la conférence **« Juice it or lose it »** (Martin Jonasson & Petri Purho, 2012) qui transforme un casse-briques fade en jeu jubilatoire **sans changer une seule règle**, uniquement en empilant du feedback.

> **Le mantra de Balatro** : « votre math peut être ennuyeuse à condition que votre feedback ne le soit pas. » Pour un idle/tycoon (où le gameplay est de l'arithmétique), **le juice EST le gameplay ressenti**.

## Pourquoi ça marche
Le juice exploite la **boucle action → feedback → satisfaction**. Un feedback riche :
- confirme que l'action a été prise en compte (clarté),
- récompense la répétition (un clic répété des milliers de fois doit rester agréable),
- communique l'ampleur (un gros gain *sonne* et *secoue* plus qu'un petit),
- crée de la mémorabilité et de l'identité.

## Les couches du juice (le « juice stack »)
Empiler **plusieurs couches simultanées** (Balatro en cumule 5 au scoring) :
1. **Animation** : squash & stretch, tweening (easing, jamais linéaire), rebond (spring), rotation légère.
2. **Particules** : éjection, traînées colorées par type, gravité simulée.
3. **Effets d'écran** : screen shake **∝ ampleur** (intuition de magnitude viscérale), flash, pulse, vignette.
4. **Chiffres flottants** : `+N` qui monte et s'estompe, position légèrement aléatoire (anti-superposition en mashing), couleur = type.
5. **Audio** : son court et net par action, **escalade** (gamme montante, son grave aux gros gains), synchronisé à la frame.
6. **Haptique** (mobile) : vibration légère sur l'action, forte sur les jalons.

## Les principes de calibrage
- **Latence < 16 ms** (1 frame à 60 FPS) entre input et feedback — la latence tue le game feel.
- **Audio-visuel synchronisé** (un décalage de 30 ms brise la causalité).
- **Hiérarchie** : action banale (subtil) < action importante (spectaculaire) < jalon (cérémonie). Chaque niveau distinctement plus satisfaisant.
- **Escalade** : le feedback grandit avec la puissance du joueur (cliquer pour +1 vs +1 milliard).
- **Asymétrie positive** : célébrer le succès, atténuer l'échec.
- **Ne pas saturer** : trop de juice partout = bruit. Réserver l'intensité aux moments qui comptent ; les actions ultra-répétitives peuvent se contenter d'une couche.

## Le feedback de victoire ritualisé
Les jalons (palier, contrat honoré, nouvelle zone) méritent une **mini-cérémonie** distincte du grind : animation, son unique, particules thématiques, transition d'état. Ces marqueurs séparent le « moment mémorable » du « grind banal » (Balatro : battre un Blind ; Nintendo : « Course Clear! »).

## Application à Mine Tycoon
**État actuel** : combat-text de dégâts au tap, drop `+N` coloré par rareté, marché animé. Socle correct mais **perfectible**.
**Pistes (fort impact ressenti)** :
- **Juice stack complet sur le tap minier** : craquelures progressives (style MC) → explosion de particules du **matériau** → son de pioche **par matériau** → chiffre `+N` en arc vers le compteur → micro screen-shake sur les blocs rares.
- **Compteur de coins animé** (roll vers la valeur, accélère après un upgrade).
- **Escalade** : pioche/machine plus puissante → particules plus grandes, son plus profond.
- **Cérémonie de jalon** : nouvelle zone / contrat honoré / level-up de Ville = animation + son distinct + particules (TNT pixel, pluie de minerais).
- **Haptique mobile** sur la collecte + jalons.
- Voir les recettes concrètes : [`02-recettes-de-juice.md`](02-recettes-de-juice.md).

*Sources : « Juice it or lose it » (Jonasson & Purho, 2012), Steve Swink « Game Feel » (2008), [Squeezing Juice — GameAnalytics](https://www.gameanalytics.com/blog/squeezing-more-juice-out-of-your-game-design).*
