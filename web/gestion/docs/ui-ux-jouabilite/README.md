# 🎮 UI / UX / Ergonomie / Jouabilité / Game Feel — Bible de référence

> Recherche complète et hiérarchisée sur l'**interface, l'expérience, l'ergonomie, la jouabilité et le
> game feel** des jeux, avec études de cas réelles, et application concrète à **Mine Tycoon**.
> Recherche menée via le web (sources citées dans chaque fiche) par une flotte d'agents + synthèse.

## 🗂️ Arborescence

```
ui-ux-jouabilite/
├── README.md                         ← vous êtes ici
├── 00-fondamentaux/                  définitions + lois cognitives
│   ├── 01-definitions.md             UI vs UX vs ergonomie vs jouabilité vs game feel
│   └── 02-lois-cognitives.md         Fitts, Hick, Miller, Jakob, Gestalt, Tesler, Doherty, Zeigarnik, Nielsen
├── 01-references/                    ★ 8 ÉTUDES DE CAS (recherche web)
│   ├── README.md                     tableau comparatif
│   ├── balatro.md                    juice + lisibilité du complexe
│   ├── idle-clickers.md              le genre le plus proche (grands nombres, prestige, hors-ligne)
│   ├── mobile-f2p.md                 thumb zones, FTUE, rétention, juice de Candy Crush
│   ├── hades.md                      lisibilité sous chaos, raretés, tooltips
│   ├── celeste.md                    game feel, input forgiveness, accessibilité
│   ├── cozy-sims.md                  UX accueillante, inventaire, alertes douces
│   ├── gestion-complexe.md           densité d'info (Factorio, Anno, Cities, Victoria 3)
│   └── nintendo.md                   affordances + onboarding sans texte
├── 02-ui-design/                     hiérarchie/layout · couleur/typo/icônes · grands nombres/HUD
├── 03-ux-design/                     onboarding/FTUE · feedback/clarté · charge cognitive · accessibilité
├── 04-game-feel-juice/               fondamentaux du juice · cookbook de recettes
├── 05-jouabilite/                    réactivité/tolérances · lisibilité/affordances/flow
├── 06-ergonomie-mobile/              thumb zones/cibles tactiles · responsive/confort
├── 07-methodologie/                  playtest, heuristiques, métriques UX
└── 08-application-mine-tycoon/       audit · recommandations priorisées · checklist
```

## 🎯 Comment lire cette doc

- **Tu conçois une feature d'interface ?** → le dossier thématique concerné (`02` à `06`) + 2-3 études de cas (`01`).
- **Tu veux rendre une action satisfaisante ?** → [`04-game-feel-juice/`](04-game-feel-juice/02-recettes-de-juice.md) (cookbook).
- **Tu veux savoir quoi améliorer sur Mine Tycoon ?** → [`08-application-mine-tycoon/02-recommandations-priorisees.md`](08-application-mine-tycoon/02-recommandations-priorisees.md).
- **Tu veux les principes scientifiques ?** → [`00-fondamentaux/02-lois-cognitives.md`](00-fondamentaux/02-lois-cognitives.md).

## 🧭 Les 7 principes fondateurs (à retenir)

1. **« Math ennuyeuse, feedback jamais »** (Balatro) — le juice *est* le gameplay ressenti d'un idle/tycoon.
2. **Enseigner sans texte** (Nintendo) — affordances + level design + progressive disclosure, jamais un mur de texte.
3. **Tricher en faveur du joueur, de façon invisible** (Celeste) — réactivité < 16 ms, tolérances d'entrée.
4. **La couleur comme syntaxe** (Balatro/Hades) — un système chromatique sémantique strict, redondé pour les daltoniens.
5. **Révéler la complexité progressivement** (idle games) — démarrer vide, « l'onglet qui apparaît ».
6. **Le pouce est roi** (mobile F2P) — actions primaires en zone basse, cibles ≥ 44×44 px.
7. **Montrer la cause, pas le symptôme** (gestion complexe) — chaque alerte mène à la solution.

## 📊 État de Mine Tycoon (résumé)

Bon socle (dashboard, sparkline, raretés colorées, alertes graduées, layout mobile) mais **3 lacunes structurelles** :
**pas d'onboarding** · **14 onglets exposés d'emblée** · **pas de notation des grands nombres** ; + le **tap** (action la plus répétée) manque de réactivité et de juice. Détail : [`08-application-mine-tycoon/`](08-application-mine-tycoon/01-audit-actuel.md).

## 🔗 Doc sœur
La bible des mécaniques de gestion : [`../jeux-de-gestion/`](../jeux-de-gestion/README.md). Cette doc-ci traite la **forme** (UI/UX/feel) ; l'autre traite le **fond** (systèmes/économie).
