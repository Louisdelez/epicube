# UI/UX des jeux idle / clicker / incrémentaux

Exemples : **Cookie Clicker, AdVenture Capitalist, Universal Paperclips, Vampire Survivors, Melvor Idle, Antimatter Dimensions**. Le genre le plus proche de Mine Tycoon.

## La contrainte fondatrice
Le joueur **n'a pas besoin d'être là pour jouer**. L'interface n'est pas un outil pour jouer — **elle EST le jeu**. Chaque chiffre, sa taille, sa couleur, son animation sont des mécaniques, pas du décor.

**Boucles temporelles imbriquées** à rendre toutes lisibles : secondes (tick de prod) · minutes (acheter l'upgrade) · heures (palier de prestige) · jours (retour pour les gains hors-ligne). Un joueur avec 30 s doit avoir une action ; un joueur revenant après 8 h doit trouver une récompense proportionnelle.

## Le juice du clic (Cookie Clicker)
5 feedbacks simultanés par clic : (1) **squash/stretch** du cookie (matière physique), (2) **particules de miettes** (destruction productive), (3) **chiffres flottants** dorés à position légèrement aléatoire (anti-superposition en mashing), (4) **son** mat satisfaisant, (5) **compteur temps réel** qui monte en continu. **Golden Cookies** = jackpot aléatoire (variabilité de récompense = machine à sous) ; les rater crée une frustration qui renforce l'attention.

Principes : **réponse < 16 ms**, **hiérarchie des feedbacks** (clic < Golden < Prestige), **audio-visuel synchronisé**, **escalade** (cliquer pour +1 doit sonner différemment de +1 milliard).

## Affichage des grands nombres
- **Notation lettres** K/M/B/T puis Qa/Qi/Sx… : intuitive mais s'arrête vite (devient `AA`, `AB`… arbitraire).
- **Scientifique** `1.57e12` : précise, gère l'arbitrairement grand (Antimatter Dimensions) ; l'exposant devient lui-même une progression visible.
- **Recommandations** : séparateurs de milliers, taille de police prévue dès le design (les nombres ne débordent jamais), **couleur ∝ vitesse de croissance**, **laisser le joueur choisir la notation**, afficher **gains/s distinct du total** (ne jamais confondre flux et réserve).
- **Lisibilité de l'exponentiel** : barres de progression **logarithmiques**, graphe d'historique (la pente exponentielle se lit visuellement), annonces de milestone humoristiques qui donnent l'échelle.

## Progressive disclosure (la technique-clé du genre)
Interface initiale presque vide. Les bâtiments n'apparaissent qu'à l'approche de leur coût. **Silhouette verrouillée** (cadenas + coût flou → curiosité). **L'onglet qui apparaît** (Antimatter Dimensions : Infinity → Eternity → Reality) = pic de dopamine architecturé. Universal Paperclips : disclosure par **substitution** (l'UI se remplace au lieu de s'accumuler → pas de surcharge). Règles : ne montrer un système que quand il devient pertinent · toujours indiquer qu'il y a plus · une variable à la fois · griser plutôt que cacher.

## Rétention & dopamine
- **« Numbers go up »** : le compteur visible, grand, temps réel.
- **Prestige** (le reset volontaire) : résout la « fin de jeu » sans fin. Sémantique **cruciale** : jamais « Reset » (perte) mais « Ascension », « Big Crunch », « Angel Round » (élévation/puissance).
- **Gains hors-ligne** : l'écran de retour est une **cérémonie** (durée d'absence + ressources animées + CTA « Collecter »). **Ne jamais punir l'absence, récompenser le retour.** Plafond = décision stratégique.
- **Ratio variable** (Galante, créateur de Vampire Survivors, vient du gambling) : récompenses imprévisibles (power-ups de level-up semi-aléatoires, Golden Cookies). **Near-miss** : mourir à 28/30 min maximise l'envie de retry.

## Lisibilité des achats/upgrades
Bon bouton : **icône > nom > coût (le plus contrasté, rouge/grisé si inabordable, lumineux/pulsant si achetable) > production actuelle > quantité possédée**. **Affordance binaire** instantanée (grisé = pas les moyens). Tooltip = effet brut + effet contextuel (« +X/s actuellement ») + condition de déblocage. **ROI/Payback** affiché (« Rentabilisé en 3m42s »). **Boutons Acheter ×1 / ×10 / Max** (couvre débutant → optimiseur).

## Notifications & « quelque chose à faire »
Hiérarchie : surbrillance de bouton → badge numérique → animation d'onglet → push système. **Point rouge = actionnable maintenant** (sinon « badge blindness »). Objectif : que le joueur **ne soit jamais bloqué à ne rien faire** (toujours 2-3 choses proches d'être débloquées).

## Pièges du genre
Mur de chiffres (hiérarchiser/animer/contextualiser) · Tab Soup (regrouper, onglets temporaires) · Plateau d'ennui (micro-objectifs, mini-jeux) · Prestige Hell (indicateurs inter-prestige fiers) · Onboarding invisible (premier run guidé non-intrusif) · monétisation agressive (accélération optionnelle, jamais déblocage obligatoire).

## Vampire Survivors (lisibilité du chaos)
Minimalisme radical (1 seul input : le mouvement). HUD spartiate. Lisibilité par **silhouette + couleur + contraste** (pas par réduction du nombre d'éléments). **Personnage = ancre centrale**. Cristaux d'XP brillants = flux de récompense continu. Audio compense la lisibilité visuelle. Arc de puissance ressenti sur 30 min (« le jeu se joue presque tout seul » à la fin).

## Leçons pour Mine Tycoon
1. **Juice du clic irréprochable** (craquelures MC + particules de matériau + son contextuel + chiffres flottants).
2. **Notation K/M/B/T** (choix dans les settings) + **gains/s distinct du total**.
3. **Progressive disclosure** : la mine s'agrandit (couches Surface → Nether → End comme « onglets qui apparaissent »).
4. **Gains hors-ligne = rapport de mine** thématisé (« 847 charbon, 1 diamant (!) »). Le diamant trouvé pendant l'absence = le Golden Cookie de Mine Tycoon.
5. **Prestige thématisé** (« Remonter à la surface » / « Nouvelle expédition »).
6. **Boutons ×1/×10/Max** + payback affiché.
7. **Achievements = tutoriel déguisé** (« Miner 100 fois », « Acheter ton 1er mineur »).

*Sources : InnoGames Engineering (big numbers), IdleFramework (prestige math), Cookie Clicker Wiki, [Top 7 Idle Mechanics](https://mobilefreetoplay.com/top-7-idle-game-mechanics/), University of Portsmouth (Vampire Survivors gambling psychology).*
