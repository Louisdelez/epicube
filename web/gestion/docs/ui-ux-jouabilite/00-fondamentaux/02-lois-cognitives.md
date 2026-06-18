# Fondamentaux 2 — Lois cognitives & heuristiques

Les principes scientifiques qui sous-tendent toute bonne UI/UX. Référence : *Laws of UX* (Jon Yablonski), les heuristiques de Nielsen, la psychologie cognitive.

## Loi de Fitts
> Le temps pour atteindre une cible dépend de sa **distance** et de sa **taille** : `T = a + b·log₂(D/W + 1)`.

**Conséquences** : les cibles fréquentes doivent être **grandes** et **proches** (ou sur un bord/coin = cible « infinie » car le curseur s'y bloque). En jeu mobile : actions primaires en zone du pouce, ≥ 44×44 px. → Mine Tycoon : le bouton « miner » et les achats fréquents doivent être grands et bas.

## Loi de Hick
> Le temps de décision augmente avec le **nombre et la complexité** des choix : `T = b·log₂(n+1)`.

**Conséquences** : réduire/grouper les options visibles, **progressive disclosure**, mises en avant (le choix recommandé en premier). Trop d'onglets ou d'upgrades visibles d'emblée = paralysie. → Mine Tycoon : 14 onglets, c'est beaucoup ; les révéler progressivement et regrouper.

## Loi de Miller (7 ± 2)
> La mémoire de travail retient ~**4 à 7 éléments** simultanément.

**Conséquences** : **chunking** (regrouper l'info en blocs), max ~5 KPIs permanents dans une barre de statut, max 3 niveaux d'alerte. → Mine Tycoon : la topbar ne doit pas dépasser ~5 indicateurs.

## Loi de Jakob
> Les joueurs passent l'essentiel de leur temps sur **d'autres** interfaces ; ils s'attendent à ce que la vôtre fonctionne comme celles qu'ils connaissent déjà.

**Conséquences** : réutiliser les conventions (rareté MMO gris→or, icônes Minecraft, panneau d'inventaire en grille, boutons ×1/×10/Max). La **familiarité empruntée** (Animal Crossing imite un smartphone) réduit la friction à zéro.

## Loi de Proximité / Gestalt
Les **principes Gestalt** régissent comment l'œil groupe les éléments :
- **Proximité** : les éléments proches sont perçus comme liés → grouper ce qui va ensemble, espacer ce qui diffère.
- **Similarité** : même forme/couleur = même catégorie (code couleur de rareté, de ressource).
- **Continuité / Closure** : l'œil suit les lignes et complète les formes.
- **Figure/fond** : assurer le contraste entre l'élément actif et le décor (Nintendo, Vampire Survivors).

## Loi de Tesler (conservation de la complexité)
> Toute application a une complexité irréductible ; la question est **qui** l'absorbe — le système ou l'utilisateur.

**Conséquences** : le système doit absorber le maximum (calculer le ROI, le ratio, le payback à la place du joueur) plutôt que de le laisser sortir vers un wiki/calculateur (le piège de Factorio/Anno).

## Loi de Doherty (< 400 ms)
> La productivité monte quand l'ordinateur et l'utilisateur interagissent à un rythme où **aucun n'attend l'autre** (< 400 ms de réponse).

**Conséquences** : feedback < 100 ms pour l'action immédiate (perception causale), transitions 250-400 ms. → Mine Tycoon : optimistic update sur les actions (afficher localement, synchroniser le serveur en coulisse).

## Effet de Zeigarnik
> Les **tâches incomplètes** restent en mémoire plus que les tâches finies.

**Conséquences** : barres à moitié remplies, coffres à 3/4, objectifs à 80 % → « open loops » qui ramènent le joueur. Levier de rétention central des F2P.

## Effet de von Restorff (isolement)
> L'élément qui **diffère** des autres est le plus mémorisé/remarqué.

**Conséquences** : le CTA prioritaire en couleur vive + pulse ; le bloc rare qui scintille ; l'alerte rouge isolée dans un tableau vert (détection instantanée).

## Effet de récence/primauté (Serial Position)
On retient mieux le **premier** et le **dernier** d'une liste → placer les éléments importants en début et fin.

## Les 10 heuristiques de Nielsen (adaptées au jeu)
1. **Visibilité de l'état du système** (le joueur sait toujours ce qui se passe : production/s, alertes).
2. **Correspondance système ↔ monde réel** (vocabulaire et icônes familiers, thématiques MC).
3. **Contrôle et liberté** (annuler, fermer, revenir — pas de cul-de-sac).
4. **Cohérence et standards** (conventions stables, cf. Nintendo).
5. **Prévention des erreurs** (désactiver/griser ce qui n'est pas possible plutôt que punir).
6. **Reconnaître plutôt que se rappeler** (icônes + tooltips, ne pas exiger de mémoriser).
7. **Flexibilité et efficacité** (raccourcis pour experts : ×10/Max, hotkeys).
8. **Design minimaliste** (ne montrer que le pertinent — contextual minimalism).
9. **Aider à reconnaître/diagnostiquer/réparer les erreurs** (message clair + cause + action).
10. **Aide et documentation** (intégrée et contextuelle, pas un mur de texte).

## Synthèse opérationnelle pour Mine Tycoon
| Loi | Action concrète |
|---|---|
| Fitts | bouton miner + achats fréquents grands & bas |
| Hick | révéler les 14 onglets progressivement, grouper |
| Miller | ≤ 5 KPIs en topbar, 3 niveaux d'alerte |
| Jakob | conventions MMO/Minecraft/idle |
| Gestalt | code couleur ressource/rareté, contraste fort |
| Tesler | afficher ROI/ratio/payback (le système calcule) |
| Doherty | optimistic update, feedback < 100 ms |
| Zeigarnik | barres de progression, objectifs partiels visibles |
| von Restorff | CTA et blocs rares qui ressortent |

*Sources : [Laws of UX (Jon Yablonski)](https://lawsofux.com/), [Nielsen — 10 Heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/), Steve Swink « Game Feel » (2008).*
