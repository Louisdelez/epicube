# Fondamentaux 1 — Définitions : UI, UX, ergonomie, jouabilité, game feel

Cinq notions souvent confondues. Les distinguer permet de savoir **sur quel levier on agit**.

## UI (User Interface — interface utilisateur)
Ce que le joueur **voit et touche** : boutons, panneaux, HUD, icônes, typographie, couleurs, layout. C'est la **couche de présentation**. Question : *« est-ce beau, lisible, hiérarchisé ? »*

## UX (User Experience — expérience utilisateur)
Le **ressenti global** du joueur à travers tout son parcours : facilité d'apprentissage, fluidité, satisfaction, frustration, sentiment de progression. L'UX **englobe** l'UI mais aussi l'onboarding, le rythme, les feedbacks, l'architecture de l'information. Question : *« le joueur comprend-il, progresse-t-il, a-t-il envie de revenir ? »*

> Une UI peut être jolie et l'UX mauvaise (Victoria 3 : esthétique soignée mais densité d'info insuffisante pour les experts). L'inverse existe aussi (Balatro : graphismes humbles, UX magistrale).

## Ergonomie
La science de l'**adaptation de l'outil à l'humain** : effort physique et cognitif, confort, prévention des erreurs et de la fatigue. En jeu : taille des cibles tactiles, zones du pouce (thumb zones), portée, lisibilité à distance, réduction du nombre d'actions. Question : *« est-ce confortable et efficace pour le corps et l'attention ? »*

## Jouabilité (Playability / Game Feel au sens large)
La **qualité de l'interaction moment-à-moment** : réactivité des contrôles, précision, tolérances d'entrée (input forgiveness), lisibilité de l'action, flow. C'est ce qui fait qu'une action « répond bien » ou « patine ». Question : *« est-ce agréable et juste à manipuler ? »*

## Game feel / Juice
La **couche sensorielle** qui amplifie chaque action : animation, particules, screen shake, son, vibration, chiffres flottants. Le « juice » rend une action **satisfaisante par répétition**. Steve Swink (*Game Feel*, 2008) le définit comme « le contrôle en temps réel d'un objet virtuel dans un espace simulé, avec interactions polies par du feedback ». Question : *« chaque action déclenche-t-elle une petite fête sensorielle ? »*

## Comment elles s'articulent
```
                    UX (ressenti global)
   ┌───────────────────┼────────────────────────────┐
   │                   │                            │
  UI            JOUABILITÉ                    ERGONOMIE
(présentation)  (interaction              (confort corps
   │            moment-à-moment)             + attention)
   │                   │
   └──── GAME FEEL / JUICE (couche sensorielle qui amplifie tout) ────┘
```

## Pour Mine Tycoon
- **UI** : les 14 onglets, le Bilan, le Sac à icônes, la sparkline, la topbar.
- **UX** : l'onboarding (absent → à créer), la lisibilité du Bilan, la progression, le rythme.
- **Ergonomie** : layout « téléphone » (tap à gauche), taille des boutons, mobile-first.
- **Jouabilité** : réactivité du tap minier, tolérance des clics, feedback instantané.
- **Game feel** : combat-text au tap, drop `+N` coloré, particules de bloc, sons.

> Chacun des dossiers suivants traite un de ces leviers : [`02-ui-design`](../02-ui-design/), [`03-ux-design`](../03-ux-design/), [`04-game-feel-juice`](../04-game-feel-juice/), [`05-jouabilite`](../05-jouabilite/), [`06-ergonomie-mobile`](../06-ergonomie-mobile/).
