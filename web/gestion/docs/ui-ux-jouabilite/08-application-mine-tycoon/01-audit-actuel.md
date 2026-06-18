# Application 1 — Audit UI/UX de Mine Tycoon (état actuel)

Audit basé sur le code réel (`app/src/App.jsx`, `index.css`, `BlockScene.js`) au 2026-06-16.

## Ce qui est bon ✅
| Élément | Détail |
|---|---|
| **Layout « téléphone »** | zone de tap à gauche (horizontale), gestion à droite, mobile-first conceptuel |
| **Dashboard Bilan par défaut** | trésorerie, production, stockage, personnel, installations, banque, journal — bonne vue d'ensemble |
| **Sparkline de trésorerie** | graphe 30 jours (F-A) — rare et précieux |
| **Sac à icônes** | `/icons/<id>.png` + fallback onError + prix marché inline |
| **Feedback du tap** | combat-text de dégâts + drop `+N` coloré par rareté (`addFloater`) |
| **Code de rareté** | `TIERS` (common gris → legendary or) avec badge « rareté · X% » |
| **Alertes graduées** | grève, dette (stage 1/2/3 F-H), crises temporaires (F-C), bannière offline/événement |
| **Topbar flux vs réserve** | coins (réserve) + `⛏ +N/s` (flux) — distinction correcte |
| **Cohérence visuelle** | design system Discord, pos/neg colorés, finbox/dashcard |
| **Server-authoritative** | anti-triche, mutex par joueur |

## Les lacunes ⚠️ (par sévérité)

### 🔴 Critiques
1. **Aucun onboarding / FTUE** — le joueur arrive sur l'écran de jeu sans guidage. Lacune UX n°1 (cf. mobile F2P, Nintendo). Risque d'abandon précoce élevé.
2. **14 onglets affichés d'emblée** — charge de Hick massive + risque de « tab soup » (Bilan, Pioches, Machines, Améliorations, Gestion, Usines, Fabrique, R&D, Contrats, Ville, Concurrence, Ferme, Logistique, Sac). Aucun n'est déverrouillé progressivement.
3. **Pas de notation des grands nombres** — `fmt()` utilise `toLocaleString` sans K/M/B/T. Avec les 9 nouvelles features économiques, les nombres vont déborder (illisibilité late game).

### 🟠 Importantes
4. **Réactivité du tap** — `/break` attend la réponse serveur avant d'afficher le résultat → latence ressentie. Pas d'optimistic update ni de tap buffering.
5. **Juice du tap perfectible** — combat-text + drop existent, mais manquent : particules du matériau, son par matériau, craquelures progressives, screen-shake sur rare, haptique.
6. **Alertes sans action directe** — les alertes (grève, dette, stock plein) informent mais ne mènent pas directement à la solution.
7. **Cause des baisses non affichée** — production réduite sans dire pourquoi (grève / panne / concurrence).
8. **Pas de feedback de victoire ritualisé** — paliers, contrats honorés, level-up de Ville passent sans cérémonie distincte.

### 🟡 Améliorations
9. **Accessibilité daltonisme** — la rareté repose surtout sur la couleur (pas de redondance forme/icône).
10. **Tooltips/hover sur tactile** — certains panneaux (R&D, Fabrique) reposent sur la lecture ; vérifier l'alternative au hover.
11. **Cibles tactiles** — auditer ≥ 44×44 px + espacement dans les listes denses.
12. **Compteur de coins statique** — pas d'animation « roll » qui accélère après un gain (Balatro/Cookie Clicker).
13. **Bundle ~860 kB** — pas de code-splitting (1er chargement mobile).
14. **Boutons ×10/Max** — seulement sur le carburant ; absents des autres achats (fatigue + Tesler).

## Diagnostic global
Mine Tycoon a une **architecture UI solide et un bon début de juice/feedback**, mais souffre de trois manques structurels : **pas d'onboarding**, **trop d'onglets exposés d'emblée**, **pas de notation des grands nombres**. Le tap (action atomique) manque de réactivité et de juice — or c'est l'action la plus répétée. Ces points sont prioritaires car ils touchent la **première impression** et la **boucle de base**.

→ Plan d'action : [`02-recommandations-priorisees.md`](02-recommandations-priorisees.md).
