# UI/UX des jeux mobiles free-to-play

Exemples : **Candy Crush Saga, Clash Royale, Royal Match, Clash of Clans, Coin Master**. Références absolues d'ergonomie tactile et de rétention.

## Trois piliers universels
1. **Friction zéro à l'entrée** (dans le jeu avant d'avoir réfléchi) · 2. **Feedback permanent et positif** · 3. **Progression toujours visible**. Résultat de milliers d'A/B tests. ~20 % des joueurs abandonnent avant le 1er objectif d'un tutoriel mal conçu ; les références descendent sous 5 %.

## Ergonomie tactile — les thumb zones
75 % des touches se font au pouce ; 49 % des utilisateurs jouent à une main. Modèle à 3 zones :
```
🔴 Difficile  ← haut + coins supérieurs (info passive, JAMAIS d'action critique)
🟡 Étirée     ← milieu + bords (actions secondaires, navigation)
🟢 Confortable← bas + centre (actions PRIMAIRES : Play, valider, ouvrir coffre)
```
- **Cibles tactiles** : min 44×44 px (WCAG/Apple HIG), confort 48 dp (Material), CTA principal 56-72 dp, espacement 8-12 dp.
- **Exemples** : Clash Royale (deck en bas, zones des deux pouces) · Candy Crush (boosters en bas) · Royal Match (power-ups en barre basse) · **Coin Master** (un seul bouton SPIN central-bas — optimisation mono-action radicale).

## Le juice maximal (Candy Crush)
Audio « almost entirely designed to reinforce the good things » — **quasi aucun son négatif**. **Escalade verbale** : 1 cascade → *« Sweet! »* / 2 → *« Tasty! »* / 3 → *« Delicious! »* / 4+ → *« Divine! »* / victoire → *« Sugar Crush! »* (fanfare + confettis). Textes en grand, centrés, scale-in/out, palette chaude. Effets layerisés (particules, rayons de combo, wobble du plateau, jauge animée, background qui « respire »). Catchphrases mémorables → marketing organique. **Renforcement positif uniquement**, screen-shake dosé, squash & stretch, easing partout (rien en linéaire).

| Technique | Implémentation |
|---|---|
| Escalade émotionnelle | plus le combo est grand, plus le feedback est fort |
| Texte animé centré | « Sweet! », « Combo! » qui pulse puis disparaît |
| Particules sur toute action | chaque tap génère ≥ 1 effet |
| Son de confirmation UI | chaque bouton a son propre son de tap |

## FTUE (First-Time User Experience)
Le joueur doit ressentir du fun **dans les 2 premières minutes**. Principes : **zéro création de compte**, **pas de blocs de texte** (tout par l'action), **la main/flèche qui montre où taper**, **premiers niveaux garantis gagnables** (la confiance précède le challenge), **récompenses immédiates**, **une mécanique à la fois**.
- **Clash Royale** : 2 sessions guidées obligatoires puis exploration libre ; **première défaite stratégique** (« on apprend mieux dans la défaite ») immédiatement recadrée en progression (Crown Chest 1/10).
- **Royal Match** : niveau 1 résolu en 3 mouvements (échec impossible) ; King Robert exprime l'état du niveau par son visage (empathie sans un mot).
- **Coin Master** : onboarding de 10 s (mécanique universellement connue de slot machine).

## Boucle de rétention (3 échelles)
**Micro** (« encore un niveau », 2-5 min) · **Méso** (récompense journalière, mission du jour) · **Macro** (event, battle pass, saga map). 
- **Vies/énergie** (Candy Crush, 5 vies, régén 30 min) : rareté artificielle + point d'arrêt douloureux + motif de retour précis + boucle sociale + premier contact monétisation. À double tranchant.
- **Effet Zeigarnik** : les tâches **incomplètes** restent en mémoire (coffre à 3/4, salle à rénover, event à 80 %) → « open loops » qui ramènent.
- **Royal Match** : pas de vies ; le « Butler's Gift » (3 niveaux d'affilée → power-ups offerts) incite à ne pas s'arrêter sur une série positive.

## Lisibilité immédiate
**Un écran = une action principale.** HUD de gameplay réduit : objectif en haut (zone rouge, lecture passive), boosters en bas (zone verte, action). **Feedback < 100 ms**, état « pressed » sur tous les boutons, transitions 250-400 ms. Sur-communiquer le positif (animation), sous-communiquer le négatif (sobre, sans drame).

## Méta-progression : la Saga Map
Remplace « niveau 45/500 » par une **représentation spatiale du voyage** : chemin sinueux, zones thématiques, position du joueur marquée, prochains niveaux visibles mais verrouillés (tension), niveaux passés avec étoiles (accomplissement), boss tous les 10-15 niveaux. Candy Crush : 15 000+ niveaux rendus gérables. **Coin Master** : villages thématiques. **Royal Match** : rénovation du château (narrative hook). **Clash Royale** : double axe (élargir la collection + approfondir les niveaux de cartes).

## Notifications & CTA
71 % des utilisateurs désinstallent à cause de notifs excessives. Règles : contextuelle/pertinente, une par type d'événement, timing personnalisé, copy bénéfice-first (« Tu as gagné X » > « Reviens jouer »), permission demandée **après** valeur reçue, silence pendant le gameplay. **Badges** : ≤ 2-3 simultanés. **Glow/pulse** sur le CTA prioritaire (scale 100→105 % en 1,5 s). Hiérarchie CTA : primaire (grand, vif, pulsant) → secondaire → tertiaire → destructif (rouge, jamais pulsant, confirmation).

## Leçons pour Mine Tycoon (12, par priorité)
1. **Thumb zone d'abord** (actions de clic/achat en bas, même sur web).
2. **One screen, one action core** (cliquer pour miner ; le reste en onglets).
3. **Juice immédiat** sur chaque clic (particules colorées + son par matériau + crack progressif + bounce du chiffre).
4. **Escalade verbale** sur les séries (« Nice! » → « On Fire! » → « JACKPOT! »).
5. **FTUE de 2 min garanti réussi** (1 bloc, flèche, tap, confettis, +10 charbon, 1re upgrade offerte).
6. **Saga Map = profondeur de mine** (Surface → Profonde → Abyssale, couche suivante visible mais verrouillée).
7. **Double session** active/idle (collecte spectaculaire à la reconnexion).
8. **Récompense quotidienne** visible dès l'accueil (badge pulsant + streak).
9. **Events hebdo à FOMO modéré** (« Semaine du Diamant » ×2 drop).
10. **Le pont MC = méta-récompense ultime** (jauge « ressources prêtes à transférer » + animation de portail).
11. **Surbrillances** (upgrade la plus rentable en glow doré, inventaire qui vire au rouge quand plein).
12. **Métriques FTUE** : complétion tutoriel >90 %, 1er tap <15 s, retour J1 >40 %.

*Sources : [Candy Crush audio (Game Developer)](https://www.gamedeveloper.com/audio/why-candy-crush-saga-is-so-engaging---an-audio-breakdown), [Clash Royale FTUE](https://medium.com/@Matthewwspencerr/clash-royale-creating-a-sticky-first-time-user-experience-113e17b18f36), [Royal Match — Naavik](https://naavik.co/deep-dives/royal-match/), [Thumb Zone — Parachute](https://parachutedesign.ca/blog/thumb-zone-ux/), [Kolibri Games lessons — GameAnalytics](https://www.gameanalytics.com/blog/making-a-hit-idle-game-eight-lessons-from-kolibri-games).*
