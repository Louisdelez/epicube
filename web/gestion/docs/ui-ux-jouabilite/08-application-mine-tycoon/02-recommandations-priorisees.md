# Application 2 — Recommandations priorisées

Classées par **impact × effort**. Impact ✦ (faible) à ✦✦✦ (fort).

> **Statut (2026-06-16)** : ✅ **TOUTES livrées et déployées en prod** — U1 à U13 (+ robustesse WebGL).
> Vérifié en live au navigateur : onglets progressifs, notation K/M/B/T, ×10/Max, statut machines, coach, symboles de rareté, aucun crash. Bundle initial **231→83 kB gzip** (code-splitting).
> **Iconographie (2026-06-16)** : ✅ tous les emojis de l'UI remplacés par des icônes SVG vectorielles (lucide-react) via `app/src/game/icons.jsx` (`<Ico n="…">` statique + `<EmojiIco e="…">` pour les glyphes dynamiques du serveur). Style cohérent, monochrome/`currentColor`, alignées. Seuls les symboles de rareté `·▪◆★✦` restent (intentionnel). Vérifié au navigateur.

## 🟢 Quick wins (fort impact, faible effort)

### U1 — Notation des grands nombres ✦✦✦
`fmt()` → ajouter K/M/B/T (puis scientifique), option dans les paramètres. Distinguer partout flux (`/s`) et réserve. *Risque sinon : illisibilité late game (les 9 features font monter les nombres vite).* Réf. [idle-clickers](../01-references/idle-clickers.md).

### U2 — Optimistic update + tap buffering ✦✦✦
Afficher la casse du bloc + le drop **immédiatement** au tap (avant la réponse `/break`), réconcilier ensuite. Bufferiser les taps 100-150 ms. *Transforme la réactivité ressentie.* Réf. [Celeste](../01-references/celeste.md).

### U3 — Juice du tap complet ✦✦✦
Sur chaque tap minier : craquelures progressives (style MC) + particules du **matériau** + son **par matériau** + chiffre `+N` en arc + micro screen-shake sur les blocs rares + haptique mobile. Réf. [game-feel](../04-game-feel-juice/02-recettes-de-juice.md).

### U4 — Boutons d'action directe sur les alertes ✦✦
Chaque alerte mène à la solution (grève → Gestion ; stock plein → vendre ; dette → emprunter/vendre). Afficher la **cause** des baisses de production.

### U5 — Compteur de coins animé ✦
Roll vers la nouvelle valeur (ease-out), accélère après un gain. Réf. [Balatro](../01-references/balatro.md).

## 🟡 Chantiers moyens

### U6 — Onboarding / FTUE de 2 min ✦✦✦
Kishōtenketsu : bloc qui pulse + flèche → tap → casse + confettis + `+N` → loop établi → bloc rare intrigant → 1re upgrade offerte. PNJ « directeur de mine » (3 dialogues courts). *La lacune n°1.* Réf. [Nintendo](../01-references/nintendo.md), [mobile-f2p](../01-references/mobile-f2p.md).

### U7 — Déverrouillage progressif des onglets ✦✦✦
Départ : Bilan, Pioches, Sac. Puis Machines/Améliorations (1re machine) → Gestion (1er ouvrier) → Usines/Fabrique (1re usine) → R&D/Contrats/Ville/Concurrence/Ferme/Logistique (mid-game), chacun avec une mini-animation d'intro. Griser + tooltip « débloque à … » sur les onglets verrouillés. *Réduit Hick + tab soup.*

### U8 — Feedback de victoire ritualisé ✦✦
Palier / contrat honoré / level-up de Ville / nouvelle zone = animation + son distinct + particules thématiques (pluie de minerais, TNT pixel). Distinct du grind.

### U9 — % d'utilisation + cause par machine ✦✦
Dans les listes (machines/usines/fabrique) : barre de % d'utilisation + indicateur 3 états (vert/orange/rouge) + cause au survol. Réf. [gestion-complexe](../01-references/gestion-complexe.md).

### U10 — Payback/ROI affiché avant achat ✦✦
Sur chaque achat : « rentabilisé en ~Xj » + effet prévu. Le système calcule (Tesler). Boutons ×10/Max étendus à tous les achats.

## 🔵 Améliorations de fond

### U11 — Accessibilité ✦✦
Rareté redondée (forme/icône en plus de la couleur), palette daltonien, « Options de confort » (auto-collecte, réduire animations, grands boutons), cibles ≥ 44×44 px auditées.

### U12 — Gains hors-ligne = rapport de mine ✦
Écran de retour thématisé et animé (« Pendant ton absence : 847 charbon, 1 diamant (!) »). Le diamant rare trouvé = le « Golden Cookie » de Mine Tycoon.

### U13 — Perf : code-splitting ✦
Dynamic import des onglets lourds (R&D, Ville, Concurrence) pour alléger le 1er chargement (~860 kB actuel). Animations en `transform`/`opacity`.

## Ordre recommandé
```
Phase 1 (réactivité + lisibilité)  : U1 (nombres) → U2 (réactivité tap) → U3 (juice tap) → U5 (compteur)
Phase 2 (clarté)                   : U4 (alertes→action) → U9 (% util + cause) → U10 (ROI)
Phase 3 (accroche)                 : U6 (onboarding) → U7 (déverrouillage onglets) → U8 (victoire ritualisée)
Phase 4 (fond)                     : U11 (a11y) → U12 (rapport hors-ligne) → U13 (perf)
```

> Chaque changement front se valide par `npm run build` puis `./deploy.sh` (voir l'infra Mine Tycoon). Mesurer l'impact (métriques FTUE, rétention J1) — [`../07-methodologie/01-playtest-metriques.md`](../07-methodologie/01-playtest-metriques.md).
