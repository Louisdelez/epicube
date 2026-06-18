# UI/UX des sims cozy & gestion accessible

Exemples : **Stardew Valley, Animal Crossing, Two Point Hospital, Spiritfarer**. Philosophie : **réduire l'anxiété cognitive pour maximiser le plaisir de gestion**.

## Les 3 piliers de la « coziness » (Daniel Cook, Lostgarden)
**Sécurité** (échec sans destruction) · **Abondance** (ressources suffisantes pour expérimenter) · **Douceur** (stimuli apaisants, engagement calme). En UI : pas de surcharge, feedback positif redondant (visuel + son), progression lisible d'un coup d'œil, **zéro punition brutale**. L'interface est un « outil de contemplation active », pas un cockpit d'avion.

## Inventaire & menus (Stardew Valley)
- **Hotbar** (12 slots en bas, toujours visible) = « zero-click access » aux outils fréquents ; règle des **3 clics max** pour toute action courante.
- **Inventaire** = grille 12 colonnes, extensible (12 → 36) **progressivement** (pas de grille vide intimidante au départ).
- **Tooltips** non-bloquants au survol : nom, description courte, prix de vente, énergie, qualité.
- **Qualité à étoiles** = code de rareté visuel : aucune / argent (+25 %) / or (+50 %) / iridium (+100 %). Valeur relative perçue en **< 200 ms** sans lire un chiffre. (« glance-able information »)
- **Drag & drop** libre, clic droit = diviser la pile. Friction documentée : pas de tri auto inventaire↔coffre.

## Iconographie chaleureuse
- **Stardew** : pixel art 16×16, **silhouette forte** (identifiable sans lire le nom), palette chaude saturée modérément.
- **Animal Crossing** : formes arrondies, pastel désaturé, typo ronde, « chunky icons » qui **rebondissent** à la sélection (spring). Le calme visuel fait ressortir l'important par contraste.
- **Two Point Hospital** : pictogrammes universels (verre d'eau, assiette, WC), **grammaire chromatique unifiée** vert → jaune → orange → rouge appliquée à TOUS les besoins (une seule règle à mémoriser).
- **Spiritfarer** : aquarelle, UI intégrée à la narration (bulles, journal de bord).

## Feedback doux et satisfaisant
- **Stardew** : « pop » de récolte (l'objet jaillit puis est aspiré vers l'inventaire), sons doux et brefs, pop-ups d'XP flottants non-bloquants (« +50 XP Minage », 1,5 s).
- **Animal Crossing** : sons d'interface **diégétiques-adjacents** (clics de bois, clochettes) — chaque action a son son, identifiable à l'oreille seule ; alertes distinctes mais jamais agressives.
- **Two Point Hospital** : chaque événement = **icône flottante + son unique** (redondance visuel+audio = accessible aux daltoniens ET aux sourds).

## Onboarding progressif et non-intrusif
**Zéro écran de tutoriel.** Enseigner en jouant, au moment exact de la pertinence. Stardew : le colis de grand-père enseigne implicitement l'inventaire ; chaque PNJ (Willy = pêche, Robin = construction) introduit sa mécanique dans la fiction (**disclosure diégétique**). Animal Crossing : Tom Nook = tutoriel vivant ; le Nook Phone organise les fonctions comme des apps mobiles (**familiarité empruntée**). Two Point Hospital : difficulté de scénario croissante = **curriculum déguisé** ; conseils des animateurs radio (« vous pourriez agrandir la salle d'attente » > « ASTUCE : … »).

## Gestion de l'info sans surcharge
**Toute l'info de décision immédiate visible sans menu, le reste à un clic.** Stardew : HUD = heure/date (horloge analogique qui s'assombrit vers la nuit) + or + énergie + hotbar. Rien d'autre. Animal Crossing : HUD quasi-invisible (heure + bouton Nook Phone) — UI **entièrement diégétique**. Two Point Hospital : **visualisation modes** (overlay chaleur/propreté/confort en un clic) = radiographie instantanée sans changer d'écran ; **vue dézoomée** où les icônes flottantes restent visibles (localiser les zones rouges) ; **humour fonctionnel** qui dédramatise l'échec (mécanisme anti-stress).

## Confort & faible friction
**Absence de game over définitif** (soft fail) : s'évanouir coûte un peu, ne détruit pas la partie. **Rythme joueur-défini** (pause + vitesses ×1/×2/×3). **Activités optionnelles abondantes sans pénalité** pour les ignorer. **Design anti-FOMO** (pas d'events ultra-limités, pas de ressources qui disparaissent — Animal Crossing a été critiqué quand il a dévié de ce principe).

## Leçons pour Mine Tycoon
1. **Sac/inventaire à icônes expressives** (reconnaissables par silhouette à 32×32) + tooltip floating non-bloquant.
2. **Code couleur de rareté MMO** (gris/vert/bleu/violet/or) sur bordure du slot + nom + particules à la collecte.
3. **Tooltip complet mais compact** (≤ 4 lignes : nom, valeur, utilisations, stock) avec fade-in 100 ms.
4. **HUD « un coup d'œil » en coin** (monnaie, production/s, workers, alerte) — max 5 éléments permanents.
5. **Alertes douces graduées** : badge passif → toast auto-fermé 4 s → vibration visuelle + son court (jamais de modal hors progression). Son doux et court (100-200 ms), thématique minier.
6. **Feedback à chaque collecte** (crack → effondrement → particules par minerai ; pop du slot ; milestone non-bloquant).
7. **Onboarding par PNJ** (« directeur de mine » en 3 dialogues courts, mécaniques avancées au déblocage).
8. **Capitaliser sur l'absence de game over** (message de retour rassurant, achats à ROI affiché avant validation, rythme du joueur).

*Sources : [Stardew UX Case Study (Medium)](https://medium.com/design-bootcamp/stardew-valley-a-ux-case-study-43e348c3fec0), [Animal Crossing Cosy UX (ratpizza)](https://itsratpizza.com/posts/2025-03-15-animal-crossing-delightfully-cosy-gaming/), [TPH Visualisation Modes (wiki)](https://two-point-hospital.fandom.com/wiki/Visualisation_Modes), [Cozy Games Theory — Lostgarden](https://lostgarden.com/2018/01/24/cozy-games/).*
