# Celeste — game feel, contrôles & accessibilité

| Champ | Détail |
|---|---|
| **Studio / Sortie** | Maddy Makes Games / 25 jan. 2018 |
| **Genre** | Platformer de précision 2D (320×180, 60 FPS) |
| **Réputation** | Difficulté exigeante + **sentiment de contrôle absolu** : la mort est toujours la faute du joueur, jamais du jeu |

> **Principe directeur (Maddy Thorson)** : *« everything is fudged a tiny bit in the player's favor »*. Le jeu triche systématiquement en faveur du joueur, de façon imperceptible.

## Les « triches invisibles » (input forgiveness)
| Mécanique | Valeur | Effet |
|---|---|---|
| **Coyote time** | 5 frames (~83 ms) | sauter encore valide peu après avoir quitté le sol → tue les morts « je croyais être encore dessus » |
| **Jump buffering** | quelques frames avant l'atterrissage | un saut anticipé s'exécute pile au contact → enchaînements fluides, le jeu « répond avant qu'on appuie » |
| **Demi-gravité au sommet** | -50 % si bouton maintenu | apex plus long, hauteur de saut variable avec un seul bouton |
| **Corner correction (jump/dash)** | quelques pixels | nudge latéral pour contourner un coin raclé → « j'ai raté » devient « réussi » |
| **Wall jump tolerance** | 2 px (normal), 5 px (super) | saut mural valide même légèrement décollé du mur |
| **Lift momentum storage** | quelques frames | l'élan d'une plateforme mobile est conservé après le départ |

## Feedback multi-couches (≥ 3 par action)
- **Dash** : cheveux **rouge → bleu** (HUD intégré au personnage — on lit son état en regardant le perso, pas une icône), trainée de particules directionnelle, screen shake léger, squash & stretch, son « whoosh » directionnel.
- **Stamina d'escalade** : gouttes de sueur qui **grossissent**, sprite qui **flashe rouge** à l'épuisement.
- **Mort** : « poof » de particules style Mega Man (instantané, non violent), son bref non punitif, **pas d'écran de game over**.

## Le respawn instantané comme principe anti-frustration
3 règles : **checkpoint = l'écran entier** (10-60 s par salle) · **zéro friction** (pas de menu/chargement) · **la mort n'inflige aucun coût** (pas de ressource perdue). Résultat : les joueurs finissent avec **500 à 3000 morts** sans souffrance psychologique. **Paradoxe** : plus difficile que la moyenne mais ressenti comme **moins frustrant** — *quand mourir ne coûte que 2 secondes, on peut mourir 1000 fois*. Le game feel du respawn **EST** le système de difficulté.

## Assist Mode (accessibilité sans honte)
Options indépendantes et **combinables** : vitesse de jeu (50-100 % par 10 %), dashs en l'air (1/2/∞), stamina infinie, invincibilité, dash assist, skip de chapitre, remapping (8 inputs/action). 
**La leçon du langage** : le texte initial (« we're proud of the difficulty… if you're able to ») a fait se sentir des joueurs handicapés **exclus**. Révisé en 2019 : « modify the game's rules to fit your **specific needs** ». 
> *« La rampe ne ruine pas les escaliers. »* — Clint Lexa. L'accessibilité offre des options pour atteindre l'expérience *visée*, pas pour la réduire.

## Lisibilité du level design
Chaque mécanique est d'abord montrée en **contexte sûr** avant le contexte dangereux. Langage visuel : cheveux rouge vif (silhouette toujours lisible), pics triangulaires = danger (convention des années 80), poutres cassées **télégraphient** le pont qui cède, cristaux de dash brillants = « dashe ici ». Shape language : arrondi = sûr, pointu = danger, rectangulaire solide = interactif non létal. **Règle d'or** : *le joueur se souvient de l'histoire de l'écran, pas de la séquence exacte d'inputs.*

## Règles universelles d'input forgiveness
1. **Jamais visible** (si le joueur remarque qu'il triche, la magie disparaît). 2. **Asymétrique** (toujours en faveur du joueur). 3. **Le buffering élimine le lag ressenti**. 4. **Marges spatiales ∝ résolution** (petits éléments → tolérances plus grandes). 5. **Action rare → fenêtre plus large**. 6. **Chaque mort doit être méritée.**

## Leçons pour Mine Tycoon
| Prio | Leçon Celeste | Implémentation |
|---|---|---|
| P0 | Feedback < 16 ms | **optimistic update** sur tout input (clic affiché localement, sync serveur en coulisse) |
| P0 | Input buffer | taps bufferisés 100-150 ms (un tap pendant l'anim de destruction s'applique au bloc suivant) |
| P1 | HUD intégré | état du bloc visible **sur le bloc** (lueur = prêt, sombre = cooldown, texture distincte = épuisé) |
| P1 | Feedback multi-couches | son + particule + chiffre `+N` sur chaque collecte |
| P1 | Hitboxes généreuses | +20-30 % sur les éléments tappables mobiles (coyote time spatial) |
| P2 | Accessibilité granulaire | « Options de confort » (auto-collecte, ralenti, grands boutons) — jamais « Mode facile » |
| P2 | Télégraphie | timers qui passent orange→rouge dans leurs derniers 20 %, alertes à formes/couleurs distinctes |
| P3 | Corner correction | règle de priorité claire sur les clics ambigus de bord de grille |

*Sources : Maddy Thorson « Celeste & Forgiveness » (maddymakesgames.com), Celeste Wiki (Assist Mode), Vice (révision du texte 2019), Casey Jarmes (level design case study).*
