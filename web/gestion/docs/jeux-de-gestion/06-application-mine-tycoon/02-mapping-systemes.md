# Application 2 — Mapping des systèmes

Correspondance entre les **13 systèmes fondamentaux** du genre (dossier `02-systemes/`) et leur état dans
Mine Tycoon. Légende : ✅ implémenté · ⚠️ partiel · ❌ absent.

| # | Système | État | Détail Mine Tycoon | Réf. inspirante |
|---|---|---|---|---|
| 1 | Économie & argent | ✅ | machines/employés minent des **blocs** ; argent **uniquement** par la vente ; `ratePerSec=0` | Factorio, Victoria 3 |
| 2 | Chaînes de production | ⚠️ | raffinage/cuisson (brut→raffiné→cuit) mais pas multi-étapes profondes avec ratios/goulots | Factorio, Anno |
| 3 | Marché, offre & demande | ✅ | prix par bien, `base×max(0.12,1/(1+sat))`, demi-vie 25 min, affichage « marché X% » | Victoria 3, Capitalism Lab |
| 4 | Ressources & stockage | ✅ | capacité finie (4000 + entrepôts), débordement perdu, barre used/cap | Anno, Frostpunk |
| 5 | Main-d'œuvre, moral & grève | ✅ | QoL, `0.4+0.6×QoL`, **grève** si QoL<35 % | RimWorld, Frostpunk |
| 6 | Finance, dette, prêts, faillite | ✅ | dette (+4 %/j), prêts (1.5 %/j, creditLimit) — **faillite pas progressive** | Transport Tycoon, Victoria 3 |
| 7 | Événements & crises | ✅ | ~50 %/j, +/− ∝ coût quotidien, journal 12 | RimWorld, Frostpunk |
| 8 | Recherche & technologie | ❌ | absent | Factorio, Capitalism Lab |
| 9 | Logistique & transport | ⚠️ | véhicules/carburant/expéditions MC, mais pas de goulot de capacité | Factorio, Cities |
| 10 | Population & besoins | ⚠️ | housing/amenities, mais pas de tiers à besoins croissants | Anno, Victoria 3 |
| 11 | Temps & progression | ✅ | charges 1×/jour réel (minuit Paris), coûts géométriques, dureté ×3 | Frostpunk, Anno |
| 12 | Boucles de rétroaction | ✅ | marché qui chute, charges qui scalent, événements ∝ coût | Anno, RimWorld |
| 13 | Concurrence & IA | ❌ | absent (pas de concurrents IA, faillite non progressive) | Capitalism Lab, Transport Tycoon |

## Couverture UX/UI

| Pattern | État | Détail |
|---|---|---|
| Tableau de bord | ✅ | onglet Bilan (trésorerie, production, stock, perso, installations, banque, journal) |
| Alertes & feedback | ✅ | topbar dette, bannières offline/événement, alerte grève, combat-text, drop « +N » |
| Graphes & états financiers | ⚠️ | instant affiché, mais pas d'historique ni de compte de résultat décomposé |

## Synthèse
**11 systèmes sur 13 sont implémentés** (dont 9 ✅ complets et 4 ⚠️ partiels). Les deux absences nettes :
**recherche/technologie** (système 8) et **concurrence/IA** (système 13). Les partiels à approfondir :
**chaînes de production profondes** (2), **population à besoins** (10), **graphes financiers** (UX 3).

→ Priorisation dans [`03-roadmap-priorisee.md`](03-roadmap-priorisee.md).
