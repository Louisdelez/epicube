# Hades — étude de cas UI/UX & lisibilité

| Champ | Détail |
|---|---|
| **Studio / Sortie** | Supergiant Games / 17 sept. 2020 |
| **Genre** | Roguelite action isométrique |
| **Particularité** | La mort est une mécanique de progression — toute l'UX est bâtie autour |

## Lisibilité de l'information sous le chaos
Paradoxe du roguelite action : plus on progresse, plus l'écran se remplit d'effets. Solutions :
- **Telegraphing par overlay blanc** : avant chaque attaque, l'ennemi se fige et **se recouvre d'un overlay blanc lumineux** — uniforme pour tous, indépendant de la couleur du fond. Vocabulaire mémorisable : « blanc qui brille = danger imminent ».
- **Hiérarchie visuelle** : Zagreus toujours central, manteau **rouge vif** unique ; ennemis en teintes sombres contrastant avec les décors ; projectiles joueur colorés par dieu, distincts des projectiles ennemis ; anneaux de spawn dédiés ; barre de vie sous l'ennemi (jamais en HUD déporté).
- **Codage couleur des dieux** strict (Zeus jaune, Poséidon cyan, Arès rouge, Athéna or…) → identifier la mécanique active sans lire.
- **Limite** : sous accumulation de boons à fort impact visuel, les particules joueur peuvent masquer les projectiles ennemis (pire quand la lisibilité est la plus nécessaire).

## UI des boons / raretés
**4 niveaux** calqués sur la convention RPG : **Common (blanc) → Rare (bleu) → Epic (violet) → Heroic (rouge)** + spéciales (Legendary doré, Duo bicolore, Chaos). Sélection : 3 options max, portrait du dieu en fond, icône centrale, nom + description courte, **bordure colorée = rareté**, niveau actuel si déjà possédé. **Pas de timer** pendant les choix (lisibilité à l'arrêt). **Symboles de portes** = information préemptive (lauriers dorés = récompense de run, bleus = permanente ; symbole du dieu) → planification stratégique avant d'entrer.

## Game feel du combat
- **Hit-stop de 3-5 frames** (~0,05-0,08 s) à chaque coup → « poids » des attaques (un freeze de ~0,1 s augmente la force perçue de ~30 %).
- **Screen shake dosé** (minimal sur coups normaux, prononcé sur critiques ; désactivable en Hades 2).
- **Particules signature par arme**, conçues pour amplifier la *direction* de l'attaque (pas une explosion omnidirectionnelle qui brouille).
- **Chiffres de dégâts flottants** (blancs normaux, dorés plus grands sur critiques ; désactivables).
- **Son comme couche UX** : son distinct par type d'attaque ennemie, son de dash universel, 21 000 lignes de voix contextuelle de Zagreus (commentateur diégétique).

## Onboarding diégétique
**Aucun tutoriel séparé.** La Maison d'Hadès (hub atteint à chaque mort) : Hypnos commente la cause de la mort avec humour (légitime l'échec), les PNJ donnent des retours indirects. **La mort = récompense narrative** (révèle du contenu, le dialogue change selon les circonstances de la mort). Introduction progressive (run 1 = mouvement/attaque/dash seulement). **Codex** qui se remplit organiquement (jamais d'info non rencontrée).

## Méta-progression maîtrisée
**Miroir de la Nuit** : liste verticale simple (pas d'arbre complexe), **dualité** (2 versions exclusives par slot, couleurs distinctes), ressource unique (Darkness), **respec gratuit** (supprime l'anxiété de choix irréversible → invite à expérimenter), déblocage progressif des slots.

## Accessibilité — le God Mode
Modèle de référence : **réduction de dégâts de 20 % activable sans justification**, **+2 % à chaque mort** (plafond 80 %). **Adaptatif et auto-régulant** (le joueur qui s'améliore reste sous le plafond), **n'exclut aucun contenu**, pas de « mode facile » stigmatisant. Aussi : remapping complet, aim assist, autofire, sous-titres colorés par personnage, volumes séparés, screen shake/damage numbers désactivables. Faiblesses : texte des menus trop petit (Hades 1), pas de mode daltonien explicite.

## Leçons pour Mine Tycoon
1. **Rareté à 4 niveaux** strictement réservée (Gris → Bleu → Violet → Or/Rouge), jamais réutilisée ailleurs ; feedback renforcé à l'obtention (flash + son + animation ∝ rareté).
2. **Icônes lisibles à 32×32** par leur **silhouette seule** (tester en niveaux de gris).
3. **Tooltips compacts** (Nom gras / rareté colorée / effet chiffré / condition), mots-clés mécaniques en couleur, jamais pendant une animation critique.
4. **Feedback tri-couche** (visuel + son + chiffre flottant) sur les actions importantes.
5. **Information préemptive** (preview de l'effet **avant** l'engagement, façon « symbole sur la porte »).
6. **Méta-upgrade réversible** (explorer un build minier ne doit pas être puni) en liste linéaire claire.
7. **Hub entre sessions** qui récompense la visite (nouveau dialogue, nouveau défi).
8. **Niveau de détail dynamique** : au-delà d'un seuil d'éléments actifs, simplifier les animations pour préserver la lisibilité stratégique.

*Sources : Game Accessibility Nexus (2020), TheGamer (Mirror of Night), DBLTap (Boon Rarity), Inverse (door symbols), hackread « The Juice Factor ».*
