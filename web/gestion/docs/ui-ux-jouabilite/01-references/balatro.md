# Balatro — étude de cas UI/UX & game feel

| Champ | Détail |
|---|---|
| **Studio / Sortie** | LocalThunk (solo) / 20 fév. 2024 ; mobile sept. 2024 |
| **Genre** | Roguelite deck-building poker |
| **Moteur** | LÖVE (Lua 2D) |
| **Réputation** | « possiblement la chose la plus addictive jamais créée » — interface culte malgré un minimalisme total |

## Pourquoi son UI est devenue culte
Densité mécanique extrême (150+ Jokers aux interactions croisées) **sans aucun tutoriel**, rendue lisible par des **langages visuels imbriqués** :
1. **La couleur comme syntaxe** : bleu `#009DFF` = Chips (valeur brute), rouge `#FE5F55` = Multiplicateur, or = économie, vert = ressources positives. Aucun label texte nécessaire — la couleur EST le type de donnée. Le joueur comprend « bleu × rouge = score » sans lire une règle.
2. **Progressive disclosure par survol** : interface épurée au repos, tooltip complet et instantané au survol, jamais de popup modale. Apprentissage *pull*, pas *push*.
3. **Minimalisme amplifié par le juice** : apparence humble, feedback sensoriel intense → mémorabilité.
4. **Esthétique CRT cohérente** : scanlines, distorsion de bord, phosphore-glow ne sont pas un skin mais la fondation — chaque élément s'y intègre.

> **Mantra de LocalThunk** : « votre math peut être ennuyeuse à condition que votre feedback ne le soit pas. » Le jeu tourne sur de l'arithmétique basique mais génère des sensations de jackpot.

## Layout
Trois zones non superposées : **info à gauche** (score cible, ante, mains restantes), **Jokers en haut** (5 emplacements, contexte permanent), **interaction en bas** (main + boutons + score en cours). Les yeux ne cherchent jamais. L'ordre des Jokers est **stratégiquement signifiant** (activation gauche→droite) et **réorganisable par drag** — un repositionnement = micro-décision tactile à impact mécanique réel.

## Le "Juice Stack" à 5 couches simultanées (au scoring)
1. **Physique des cartes** : glissement courbe, rotation ±3° à l'atterrissage, flip avec spring-easing (rebond).
2. **Compteur de score** : chiffres qui « roulent » comme une machine à sous, vitesse ∝ magnitude, taille dynamique qui grandit aux seuils.
3. **Effets d'écran** : screen shake ∝ score (intuition de magnitude *viscérale* avant même de lire le chiffre), pulse des scanlines, flammes sur les Jokers puissants.
4. **Particules** : éjection de jetons dorés, traçantes colorées par type (bleu Chips / rouge Mult), gravité simulée.
5. **Audio** : clic métallique par carte ; les cartes montent une **gamme musicale** (do-ré-mi…) ; son grave distinct par Joker ; bass-drop à la victoire ; musique en 7/4 ralentie à 70 % (transe).

**Activation séquentielle** : les Jokers pulsent un par un de gauche à droite avec halo → le joueur *voit la causalité mécanique en temps réel*, apprend l'ordre des opérations sans texte. **Curseur de vitesse** global (les experts compressent le feedback sans le supprimer).

## Lisibilité de la complexité
Zéro tutoriel + tooltip universel ; la démonstration animée remplace l'explication ; la couleur élimine l'ambiguïté de type. **Limite** : pour les builds avancés, le mod communautaire *JokerDisplay* (valeurs numériques permanentes sous chaque Joker) prouve que le vanilla ne suffit pas toujours.

## Boucle addictive
Run de **20-40 min** (assez pour s'attacher, assez court pour recommencer). **Escalade exponentielle** du score cible (300 → 300 000) : le moment où une synergie « clique » fait *exploser* les chiffres à l'écran (pic de surprise = cœur de l'addiction). Décisions denses et contraintes (5 Jokers max). Cycle de tension par Blind (petit → grand → boss à règle pénalisante) = renforcement à ratio variable.

## Ergonomie & mobile
Port mobile quasi-exemplaire : **drag-and-drop par zones** (tirer vers « vendre/jouer/défausser ») remplace les onglets ; **haptics** ; option **High Contrast Cards** (daltonisme + vitesse de lecture) ; zéro microtransaction. Faiblesses : pas de tutoriel = barrière d'entrée réelle ; synergies avancées opaques ; lisibilité du texte pixel limite sur petit écran.

## Leçons pour Mine Tycoon
1. **« Math ennuyeuse, feedback jamais »** : un tap minier = particules de minerai + son de pioche + compteur animé. La même pioche minant 10 vs 10 000 doit sonner/vibrer différemment.
2. **Codage couleur sémantique des ressources** (chaque ressource sa couleur-signature partout).
3. **Le « chiffre qui monte »** comme core loop visible (drops `+N` flottants colorés par rareté ; compteur qui s'accélère après un upgrade).
4. **Activation séquentielle des multiplicateurs** (« marteau → bonus guilde → multiplicateur VIP » qui pulsent un par un → le joueur comprend pourquoi son revenu double).
5. **Esthétique cohérente** (UI en blocs/bois MC, sons de blocs pour les clics d'UI) → « l'interface fait partie du monde ».
6. **Feedback de victoire ritualisé** (compléter un contrat / palier = mini-cérémonie distincte du grind).

*Sources : [Balatro Design Analysis (Medium)](https://medium.com/@yyh19971004/balatro-design-analysis-visual-packaging-and-interactive-feedback-cc6fa6a65370), [Juicy Feedback — Blake Crosley](https://blakecrosley.com/guides/design/balatro), [Engadget — mobile port](https://www.engadget.com/gaming/balatro-is-an-almost-perfect-mobile-port-163050971.html), [Game UI Database](https://www.gameuidatabase.com/gameData.php?id=1935).*
