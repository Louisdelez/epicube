# Ergonomie mobile 1 — Thumb zones & cibles tactiles

## Le pouce est roi
75 % des touches mobiles se font au **pouce** ; 49 % des utilisateurs jouent **à une main**. Concevoir d'abord pour ce cas.

## La carte des 3 zones
```
🔴 Difficile   ← haut + coins supérieurs : info passive, timers, compteurs — JAMAIS d'action critique
🟡 Étirée      ← milieu + bords latéraux : actions secondaires, navigation, réglages
🟢 Confortable ← bas (30-40 %) + centre : ACTIONS PRIMAIRES (miner, acheter, valider, collecter)
```

## Tailles de cibles
| Référence | Taille |
|---|---|
| Minimum absolu (WCAG / Apple HIG) | **44×44 px** |
| Confort (Material Design) | 48 dp |
| CTA principal (F2P) | 56-72 dp de hauteur |
| Espacement min entre cibles | 8-12 dp |
| Sticky CTA | 100-150 px au-dessus du bord inférieur |

## Exemples de référence
- **Clash Royale** : deck en bas (zones des deux pouces).
- **Candy Crush / Royal Match** : boosters et power-ups en barre basse.
- **Coin Master** : un seul bouton SPIN central-bas (mono-action radicale).

## Gestes
- Zones de **swipe** démarrant près des bords inférieurs.
- Contrôles **symétriques/centrés** (ne pas pénaliser gauchers/droitiers).
- Sur grands écrans (6"+), la zone rouge s'étend → proposer un mode une main ou adapter dynamiquement.

## Web mobile (cas de Mine Tycoon)
Même sur navigateur, les mêmes règles s'appliquent. Attention :
- **Pas de hover fiable** sur tactile → les tooltips au survol doivent avoir une alternative (tap long, ou panneau).
- **Viewport** : gérer les barres système, le notch, le `safe-area-inset`.
- **300 ms tap delay** historique → `touch-action: manipulation` / pas de double-tap zoom sur les boutons.

## Application à Mine Tycoon
**État actuel** : layout « téléphone » (zone de tap à gauche horizontale, gestion à droite), responsive, onglets `flex-wrap`. Bon socle conceptuel.
**Pistes** :
- Vérifier que **toutes** les cibles d'achat/action font ≥ 44×44 px et ont ≥ 8 px d'espacement (éviter les frappes accidentelles dans les listes denses de machines/usines/fermes).
- Placer les actions fréquentes (miner, vendre/sell-all, acheter) en **zone basse** accessible au pouce ; l'info (coins, production) en haut.
- **Tooltips** : prévoir une alternative au hover sur tactile (le Sac affiche déjà icône + valeur inline — bien ; pour la R&D/Fabrique, un tap doit révéler le détail).
- `touch-action: manipulation` sur les boutons ; tester en mode une main sur grand écran.
- Voir aussi [`02-responsive-confort.md`](02-responsive-confort.md).
