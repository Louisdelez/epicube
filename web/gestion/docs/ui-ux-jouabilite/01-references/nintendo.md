# Les principes UX de Nintendo (affordances & onboarding sans texte)

Exemples : Super Mario Bros., Mario Odyssey, Zelda BotW, Splatoon. Référence absolue de l'apprentissage implicite.

## La philosophie
Axiome de Miyamoto : le joueur doit « graduellement et naturellement comprendre ce qu'il fait » **sans qu'on le lui explique**. 3 principes : **Show, don't tell** (jamais par le texte) · **apprendre sans s'en rendre compte** · **fail safely** (les 1res erreurs jamais punies sévèrement). World 1-1 enseigne en 30 s ce que d'autres mettent des minutes de tutoriel à dire.

## Affordances & signifiants
- **Le bloc « ? »** : jaune (tranche sur le décor → « regarde-moi ») + « ? » (signifiant de l'inconnu/récompense) + position flottante (« il faut sauter ») + clignotement. Aucun texte ne dit « frappe-le ».
- **Code couleur cohérent** : rouge = puissance/danger ; palette chaude = feu/lave ; vert = à manipuler.
- **Formes qui parlent** : le champignon rebondissant et passif dit « prends-moi » ; les coins dorés scintillent ; les sanctuaires BotW émettent une lumière orange reconnaissable de loin.
- **Règle du triangle** : des formes pointant vers les zones d'intérêt ; depuis chaque sommet, un nouvel objectif est visible (« la géométrie dit grimpe ici »).

## Onboarding par le level design (World 1-1)
Mario à gauche, regard à droite (direction encodée dans la composition). Premier Goomba à bonne distance (le **dernier ennemi ajouté** car les Koopa étaient trop durs → accessibilité). Progression pédagogique stricte : terrain plat → Goomba (saut offensif) → escalier (saut haut) → fosse (saut de précision, mort = feedback clair) → Koopa (mécanique avancée). **Sans un mot.**

## Kishōtenketsu (structure de niveau en 4 actes)
| Acte | Game design |
|---|---|
| **Ki** (introduction) | présenter la mécanique en lieu sûr |
| **Shō** (développement) | complexifier légèrement |
| **Ten** (twist) | retournement inattendu qui force à penser autrement |
| **Ketsu** (conclusion) | démontrer sa maîtrise |
Moteur = la **surprise**, pas le conflit → appréciable même par les joueurs non-compétitifs. Concept **hakoniwa** (« jardin en boîte ») : espaces denses et lisibles où l'œil fait le tour, objectifs visibles dès l'entrée.

## Télégraphie & lisibilité
Séparation stricte **mortel / décor / interactif** : éléments mortels = chauds saturés + pointus ; terrain sûr = mat désaturé ; interactif = hors-palette + légère animation. Le comportement est codé dans l'apparence (Goomba petit/lent vs Lakitu en hauteur). BotW : météo/éclairage (zones corrompues désaturées), absence de faune = danger, musique adaptative qui change avant que l'ennemi soit visible.

## Feedback & game feel
**Sons emblématiques = information** : le « boing » du saut synchronise l'oreille au sommet de l'arc ; le « ding » de la pièce confirme la collecte et **s'accumule** (10 pièces = son grave, 100 = fanfare). **Squash & stretch** (Mario s'écrase à l'atterrissage → l'atterrissage « pèse »). Haptique variable (Odyssey : vibration ∝ force du lancer de Cappy). Règle de **latence < 100 ms** (au-delà, le lien causal action-réaction se rompt).

## Curiosité & récompense (BotW)
**« Tout ce qui est visible doit être atteignable, et tout ce qui est atteignable doit offrir quelque chose. »** Boucles imbriquées : tour → carte → points d'intérêt → découvertes. **Règle du sommet de colline** : monter procure toujours une vue, la vue génère toujours des questions. **Anti-handholding** : ne pas expliquer pourquoi explorer (sinon ça devient du farming/travail) → exploration **intrinsèquement motivée**. Odyssey : Power Moons **stratifiées** (toujours une accessible + une hors de portée).

## Cohérence & confiance
Nintendo ne brise jamais ses règles sans le signaler : un bloc « ? » contient **toujours** du positif. Si une fois il piégeait, le joueur ne lirait plus les signifiants → devrait tout vérifier. **La clarté repose sur la fiabilité du code visuel.** Cohérence inter-jeux (cœurs rouges depuis 1986) = capital de confiance.

## Accessibilité naturelle (« lisible par un enfant comme un expert »)
**Méthode des 3 tuyaux** (Mark Brown, GMTK) : central (chemin critique), bas (contenu simplifié, skippable), haut (défis experts). **Pas de menu de difficulté** — choisie inconsciemment par les chemins. **Super Guide** (aide après 8 game over, récompense diminuée). **Une seule règle nouvelle par niveau** (charge cognitive). Splatoon : mode Colour Lock (daltonisme) + silhouette/animation indépendantes de la couleur.

## Leçons pour Mine Tycoon
1. **Affordances sans texte** : blocs minables à texture distincte + surbrillance au hover ; **si ça ne réagit pas au hover, ce n'est pas interactif** (règle stricte).
2. **Onboarding kishōtenketsu** : Ki (1 bloc brillant) → Shō (le loop s'établit) → Ten (un bloc rare intrigant) → Ketsu (1re upgrade dispo). Pas de pop-up — une flèche lumineuse qui disparaît après usage.
3. **Feedback du tap < 100 ms** sur 3 couches (son court type « coin », anim 3 phases tremble→craque→explose, particules + pièce en arc, haptique mobile).
4. **Curiosité** : couches profondes **visibles en silhouette désaturée** avant déblocage ; compteur « progression vers la prochaine couche » ; bonus surprise façon Korok.
5. **Cohérence chromatique inviolable** : or = gain, rouge = coût/danger, vert = upgrade, bleu = info ; bordure lumineuse = toujours interactif. **Ne jamais trahir** ces règles.
6. **Lisible novice ET expert** : 3 éléments à l'accueil, systèmes complexes révélés progressivement avec une animation d'intro (pas un texte). Test des « 5 ans / 50 ans ».

*Sources : [Mario UX World 1-1 (Darioristic)](https://www.darioristic.com/2009/super-mario-ux-design-world-1-1), [Kishōtenketsu (Game Developer)](https://www.gamedeveloper.com/design/the-secret-to-i-mario-i-level-design), [GMTK — Mario's Invisible Difficulty](https://gmtk.substack.com/p/super-marios-invisible-difficulty), [BotW exploration (Game Developer)](https://www.gamedeveloper.com/design/zelda-botw-how-to-explore-an-open-world).*
