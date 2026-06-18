# Application 3 — Checklist UI/UX/jouabilité

État de Mine Tycoon vis-à-vis des bonnes pratiques. ✅ en place · ⚠️ partiel · ❌ absent.

## Première impression & onboarding
- [ ] ❌ FTUE de 2 min garanti réussi (*U6*)
- [ ] ❌ Onboarding sans texte (flèche/PNJ, kishōtenketsu) (*U6*)
- [ ] ❌ Déverrouillage progressif des onglets (*U7*)
- [ ] ⚠️ Achievements comme objectifs implicites
- [ ] ❌ Métriques FTUE instrumentées (1er tap, complétion, rétention J1)

## UI & lisibilité
- [x] ✅ Dashboard d'état (Bilan) + sparkline trésorerie
- [x] ✅ Sac à icônes + code de rareté coloré
- [x] ✅ Distinction flux (`/s`) vs réserve
- [ ] ❌ Notation des grands nombres K/M/B/T (*U1*)
- [ ] ⚠️ Topbar ≤ 5 KPIs (loi de Miller)
- [ ] ⚠️ Système chromatique sémantique formalisé (or/rouge/orange/vert/bleu)
- [ ] ❌ % d'utilisation + indicateur 3 états par machine (*U9*)
- [ ] ❌ ROI/payback affiché avant achat (*U10*)

## Jouabilité & réactivité
- [ ] ❌ Optimistic update sur le tap (*U2*)
- [ ] ❌ Tap buffering 100-150 ms (*U2*)
- [ ] ⚠️ Hitbox de tap généreuse sur mobile
- [ ] ⚠️ État `pressed` + micro-squash au tap

## Game feel / juice
- [x] ✅ Combat-text au tap + drop `+N` coloré
- [ ] ⚠️ Particules du matériau + son par matériau (*U3*)
- [ ] ❌ Craquelures progressives sur le bloc (*U3*)
- [ ] ❌ Screen-shake sur blocs rares / gros gains (*U3*)
- [ ] ❌ Compteur de coins animé (roll) (*U5*)
- [ ] ❌ Feedback de victoire ritualisé (paliers/contrats) (*U8*)
- [ ] ❌ Haptique mobile

## Feedback & clarté
- [x] ✅ Alertes graduées (grève, dette stage 1/2/3, crises)
- [x] ✅ Bannière offline / événement / crises télégraphiées
- [ ] ❌ Bouton d'action directe sur chaque alerte (*U4*)
- [ ] ❌ Cause affichée des baisses de production (*U4*)
- [ ] ⚠️ Alerte stockage plein explicite
- [ ] ⚠️ Surbrillance du meilleur achat disponible

## Ergonomie mobile
- [x] ✅ Layout « téléphone » mobile-first
- [x] ✅ Onglets `flex-wrap`
- [ ] ⚠️ Cibles tactiles ≥ 44×44 px auditées
- [ ] ⚠️ Actions primaires en zone du pouce (bas)
- [ ] ❌ `touch-action: manipulation` / alternative au hover tactile
- [ ] ❌ Boutons ×10/Max généralisés (*U10*)
- [ ] ❌ Code-splitting (*U13*)

## Accessibilité
- [ ] ❌ Rareté redondée (forme/icône, pas que couleur) (*U11*)
- [ ] ❌ Palette daltonien
- [ ] ❌ « Options de confort » (auto-collecte, réduire animations) (*U11*)
- [ ] ⚠️ Difficulté adaptative (F-H amorce un rebond)

## Score global
| Dimension | Note |
|---|---|
| UI & lisibilité | ★★★☆☆ (bon socle, manque nombres + déverrouillage) |
| Onboarding | ☆☆☆☆☆ (absent — priorité) |
| Jouabilité/réactivité | ★★☆☆☆ (tap à fluidifier) |
| Game feel / juice | ★★★☆☆ (bon début, à compléter) |
| Feedback & clarté | ★★★★☆ (alertes graduées solides) |
| Ergonomie mobile | ★★★☆☆ (layout bon, détails à auditer) |
| Accessibilité | ★☆☆☆☆ (à construire) |

> **Trois priorités absolues** : onboarding (U6/U7), réactivité+juice du tap (U2/U3), notation des grands nombres (U1). Elles touchent la première impression et la boucle la plus répétée.
