# UI/UX des jeux de gestion complexes (haute densité d'info)

Exemples : **Factorio, Satisfactory, Anno 1800, Cities: Skylines, Victoria 3**. Le défi : afficher une économie/usine complexe de façon lisible.

## Le défi & la charge cognitive
L'UI doit répondre à 3 questions à des granularités différentes : **Que se passe-t-il ?** (état instantané) · **Vers où va-t-on ?** (tendances) · **Où est le problème ?** (goulots/anomalies). 3 piliers : **hiérarchisation** (global → détail), **accès contextuel à la demande** (tooltips, overlays), **codage visuel immédiat** (couleurs, icônes, barres).
> Distinguer charge **intrinsèque** (la complexité = le gameplay, acceptable) de la charge **extrinsèque** (générée par une mauvaise UI, à éliminer). Une UI ratée transforme l'effort d'apprentissage utile en effort de décodage de l'interface.

## Tableaux de bord & vues d'ensemble
- **Victoria 3** : barre de statut permanente (PIB, population, solde, infamie…), chaque KPI cliquable → panneau détaillé. La réserve monétaire = barre dorée qui se **remplit de rouge** à l'approche de la limite de crédit (métaphore visuelle immédiate).
- **Anno 1800** : écran de statistiques de production (offre/demande par île), solde sur fenêtre glissante de 60 s.
- **Factorio** : **panneau P** (statistiques de production) avec courbes production/consommation et **échelle de temps ajustable** (5 s → 1000 h). 5 s = oscillations locales, « all » = tendance d'expansion. Limite : items à ordres de grandeur différents → graphe écrasé (filtrer par clic).

## Tooltips riches & info à la demande
- **Factorio** (refonte 2.0) : un tooltip **identique partout** (inventaire/craft/survol). Vitesse de craft **effective** (modules + beacons + techs), conso, recette, taux réel/min. **ALT-mode** : icône de recette affichée sur **chaque** machine dans le monde → lire toute la fabrique sans ouvrir un panneau.
- **Anno** : survol de la roue de productivité = temps de production modifié ; lignes jaunes = trajets de chariots (overlay de flux).
- **Satisfactory** : taux par cycle (gras) + par minute (orange), overclocking 1-250 %, **Productivity Display 0-100 %** (diagnostic : <100 % = goulot amont OU aval — mais le jeu ne dit pas lequel, limite notable).

## Overlays & cartes de chaleur
- **Cities: Skylines** : ~20 overlays (CS2 : **33 vues**) transformant une donnée invisible (pollution, trafic, crime, valeur foncière) en **donnée spatiale visible**. Code : jaune→rouge (trafic), gradient froid-chaud (pollution), vert/rouge (couverture réseau). Vue Zones colorie les bâtiments selon l'adéquation zonage/conditions.
- **Factorio + mod Bottleneck Lite** : indicateur **3 états** sur chaque machine — **vert** (OK) / **jaune** (manque d'input) / **rouge** (bloqué en output). Identifier le goulot d'un coup d'œil sur des centaines de machines. *Un indicateur discret 3-états bat un indicateur continu pour la détection d'anomalie à grande échelle.*

## Lisibilité des chaînes & ratios
**Factorio** ne donne PAS le ratio (puzzle délibéré → forte demande de calculateurs tiers). **Satisfactory** : ratio visible par machine (30 in / 30 out = évident). **Anno** : taux dans le tooltip mais pas de calcul auto (béquilles wiki). → pour un jeu accessible, **exposer le ratio et le % d'utilisation nativement**.

## Hiérarchie : global → détail (drill-down)
Modèle Victoria 3 : barre globale (1 s) → panneaux thématiques (10 s) → vue province → bâtiment individuel, en **≤ 3 clics**. Outliner = épingler des éléments pour suivi permanent. Factorio : carte (M) → monde + ALT-mode → clic machine → panneau P. Minimap permanente = contexte spatial.

## Graphes & historiques (Victoria 3 et ses limites)
Philosophie « tendances dynamiques, pas instantanés » : la barre de réserve colorée par l'historique (verte = monte). **Exclusion délibérée du rouge/vert sur le marché** (empêcher le réflexe « tout mettre en vert » quand un déséquilibre est voulu). Critique du designer : **« les camemberts sont jolis mais horribles pour transmettre des données »**. **Mais** : l'UI vanilla sacrifie la densité à l'esthétique → mods populaires (Dense Market Details, More Spreadsheets) qui restaurent la « vue tableur ». Leçon : **prévoir un mode analyste dense** pour les joueurs avancés.

## Pièges
- **Surcharge cognitive** (trop d'indicateurs sans hiérarchie, sans valeur de référence, sans contexte temporel, sans agrégation).
- **Opacité causale** (le piège le plus grave) : voir le problème sans comprendre **pourquoi** (Satisfactory : machine à 30 % — amont ou aval ?). → afficher la **cause**, pas seulement le symptôme.
- **Découverte trop tardive** (la touche P de Factorio découverte après des dizaines d'heures).

## Leçons pour Mine Tycoon
1. **Dashboard de bilan en haut** (5-7 KPIs cliquables : solde, revenu/min avec tendance, production totale, machines actives/total, alerte) — répond à « est-ce que ça va ? » en < 2 s.
2. **Compte de résultat structuré** (Revenus/Dépenses, sous-totaux, lignes expandables, sparkline de solde 24 h).
3. **Sparklines + % utilisation par machine** + indicateur **3 états** (scanner 20 machines en 3 s).
4. **Overlays activables** (Production / Flux / Alertes / Rentabilité), un seul à la fois.
5. **Tooltip riche** affichant la **tendance** (▼ 81→73 %) et la **cause** (« Manque d'énergie »), pas que la valeur.
6. **Alertes graduées à 3 niveaux** (rouge critique / orange attention / vert info) avec **bouton d'action directe** vers la source.
7. **Drill-down ≤ 3 clics** + minimap permanente.
8. **Anti-patterns** : ne pas sacrifier la densité à l'esthétique (mode analyste) ; ne jamais laisser deviner la cause d'un goulot ; éviter les camemberts ; progressive disclosure des panneaux avancés ; déficit transitoire en **orange** (pas rouge).

*Sources : Victoria 3 Dev Diary #61 (data viz), [Factorio FFF #318/#426 (tooltips)](https://factorio.com/blog/post/fff-426), Cities: Skylines info-views, [Bottleneck Lite (mod)](https://mods.factorio.com/mod/BottleneckLite).*
