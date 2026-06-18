# Méthodologie 3 — Playtest, télémétrie & tuning

## Principe
Un jeu de gestion ne s'équilibre pas sur le papier : il se **mesure** et se **rééquilibre par les
constantes**. L'intuition pose les bases ; la donnée corrige.

## Mesurer (télémétrie)
Instrumenter le jeu pour tracer :
- **Courbe de trésorerie** moyenne dans le temps (repérer runaway ou mort prématurée).
- **Temps par palier** (combien de temps pour passer de N à N+1 mines ?).
- **Points de blocage** (où les joueurs stagnent/abandonnent).
- **Taux de grève / faillite / dette** (les systèmes de tension se déclenchent-ils ?).
- **Mix de production** (les joueurs diversifient-ils, ou exploitent-ils un seul faucet ?).

## Tester sans humains (headless)
Pour Mine Tycoon (web, server-authoritative), on peut **simuler des parties** :
- Scripter un « joueur optimal » qui mine/vend/investit et tracer sa trésorerie sur N jours.
- Faire le **test du runaway** (la courbe diverge-t-elle ?).
- Vérifier le **payback de chaque palier** (croît-il ?).
- Tester via curl/psql les endpoints (déjà la pratique du projet) + headless chromium pour l'UI.

## Tuning par constantes
**Centraliser tous les nombres** dans un seul endroit (`app-server/data.js` + miroir
`app/src/game/gameData.js`) : coûts, growth, débits, charges, taux, poids, seuils. Ainsi on itère
l'équilibrage **sans réécrire la logique**.

Constantes clés actuelles : `MACHINE_UPKEEP`, `WORKER_WAGE` (180), `REFINERY_UPKEEP`, `MARKET{scale,
floor, halfLifeMs}`, `STORAGE_BASE`/`WAREHOUSES`, `STRIKE_QOL` (0.35), `DEBT_INTEREST` (0.04),
`LOAN_INTEREST` (0.015), `LOANS`, `creditLimit`, `TIERS`, `weight` des blocs.

## La boucle de tuning
```
1. Définir une cible (ex. « la 1re mine se rembourse en ~2 jours réels »)
2. Mesurer la valeur actuelle
3. Ajuster la constante
4. Re-mesurer (headless)
5. Répéter jusqu'à la cible
```

## Documenter l'équilibrage
Tenir `docs/BALANCE.md` à jour avec les cibles, les valeurs actuelles, et le raisonnement. Un changement
de constante non documenté est une dette technique d'équilibrage.

## Application Mine Tycoon
- ✅ Constantes déjà centralisées dans `data.js`. Tests curl/psql/headless déjà pratiqués.
- **Pistes** : scripter un « joueur optimal » headless pour le test du runaway ; instrumenter un journal
  de trésorerie (réutiliser le modèle `events_log`) ; formaliser les cibles dans `BALANCE.md`.
