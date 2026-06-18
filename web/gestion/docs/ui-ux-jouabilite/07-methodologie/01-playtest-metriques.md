# Méthodologie — Playtest, heuristiques & métriques UX

## Évaluer une UI/UX : 3 méthodes complémentaires

### 1. Évaluation heuristique (rapide, sans joueurs)
Passer l'interface au crible des **10 heuristiques de Nielsen** (voir [`../00-fondamentaux/02-lois-cognitives.md`](../00-fondamentaux/02-lois-cognitives.md)) + d'une checklist game-spécifique :
- [ ] L'action principale est-elle évidente dès l'arrivée ?
- [ ] Chaque action a-t-elle un feedback < 100 ms ?
- [ ] Les états (production, alertes) sont-ils toujours visibles ?
- [ ] Les couleurs sont-elles sémantiquement cohérentes ?
- [ ] La rareté est-elle lisible sans la couleur (daltonisme) ?
- [ ] Les cibles tactiles font-elles ≥ 44×44 px ?
- [ ] La complexité est-elle révélée progressivement ?
- [ ] Le ROI/coût/effet est-il affiché avant l'achat ?
- [ ] Y a-t-il toujours « quelque chose à faire » de visible ?

### 2. Test d'utilisabilité (avec joueurs)
Observer **5 joueurs** découvrir le jeu (5 suffisent à trouver ~85 % des problèmes — Nielsen). Tâches : « mine ton premier bloc », « vends », « achète une machine », « comprends pourquoi tu perds de l'argent ». **Penser à voix haute.** Noter chaque hésitation, erreur, abandon. Ne pas aider (l'observateur silencieux).

### 3. Télémétrie (à grande échelle)
Instrumenter et mesurer les **métriques UX clés** :

| Métrique | Cible | Ce qu'elle révèle |
|---|---|---|
| Complétion FTUE | > 90 % | onboarding efficace ? |
| Temps jusqu'à la 1re action core | < 15 s | friction d'entrée ? |
| Rétention J1 / J7 | J1 > 40 % | accroche ? |
| Sessions/semaine, durée moyenne | — | rythme |
| Point d'abandon du funnel | — | où ça décroche |
| Taux d'usage de chaque onglet | — | features mortes / tab soup |
| Clics avant la 1re vente / 1er upgrade | — | clarté de la boucle |

## La boucle d'amélioration
```
1. Heuristique (repérer les défauts évidents) →
2. Test utilisateur (valider les vrais points de friction) →
3. Corriger →
4. Télémétrie (mesurer l'impact) →
5. Itérer
```

## Outils pour Mine Tycoon (web)
- **Heuristique** : audit manuel + cette checklist.
- **Test** : faire jouer 3-5 personnes (dont une non-joueuse) en observant, sans expliquer.
- **Télémétrie** : logguer côté serveur les événements clés (1er tap, 1re vente, 1er achat, onglet ouvert, déconnexion) — réutiliser le journal/`events_log` et une table d'analytics légère.
- **A11y** : tester avec un simulateur de daltonisme + au clavier + sur mobile une main.
- **Perf** : Lighthouse (déjà disponible via chrome-devtools), viser un bon score mobile.

## Principe directeur
> *Ne pas deviner — mesurer.* L'intuition pose les hypothèses ; le test et la télémétrie tranchent. Les 5 joueurs qui hésitent au même endroit révèlent un vrai problème ; un débat d'opinion ne le fait pas.

*Sources : [Nielsen — 10 Heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/), [Nielsen — Why 5 users](https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/), GameAnalytics (FTUE metrics).*
