# Ergonomie mobile 2 — Responsive & confort

## Mobile-first
Concevoir pour la contrainte la plus dure (petit écran tactile), puis enrichir sur desktop. Le panneau principal en **plein écran** sur mobile (pas de sidebar invisible qui cache du contenu). Le layout « téléphone » de Mine Tycoon va dans ce sens.

## Portrait vs paysage
La plupart des sessions mobiles sont en **portrait** (une main). Optimiser ce mode : zone de tap en haut/centre, panneaux de gestion en scroll vertical dessous. Ne pas dépendre du paysage.

## Lisibilité sur petit écran
- Texte ≥ 14 px (≥ 18-22 px pour les chiffres en mouvement).
- Contraste fort (texte clair + ombre/outline sur fond texturé/coloré — pixel art voxel).
- Icônes ≥ 32 px, reconnaissables à la silhouette.
- Éviter les tableaux denses illisibles → cartes/lignes empilées.

## Confort & fatigue
- **Sessions courtes possibles** (mobile = sessions de 2-5 min) : toujours une action satisfaisante rapide.
- **Réduire le nombre d'actions** (loi de Tesler : le système calcule ; boutons ×10/Max évitent le tap répétitif d'achat).
- **Réduire la fatigue du pouce** : pas d'action critique exigeant de viser le haut de l'écran ; auto-collecte en option (accessibilité + confort).
- **Réduction des animations** en option (perf sur appareils lents + photosensibilité + batterie).

## Performance (UX invisible mais critique)
- Bundle léger, lazy-loading (le build actuel fait ~860 kB / 230 kB gzip — un code-split réduirait le temps de 1er chargement).
- 60 FPS sur les animations (utiliser `transform`/`opacity`, pas `top`/`left`).
- Optimistic update pour masquer la latence réseau (server-authoritative).
- Images/icônes optimisées (pixel art = petit poids, mais nombreuses → spritesheet ?).

## Application à Mine Tycoon
**État actuel** : responsive, layout téléphone, onglets flex-wrap, no-cache sur l'HTML, assets immutables. Build ~860 kB.
**Pistes** :
- **Tester en portrait une main** sur plusieurs tailles.
- **Code-splitting** (dynamic import des onglets lourds : R&D, Ville, Concurrence) pour alléger le 1er chargement.
- **`touch-action: manipulation`** + tailles de cibles auditées.
- **Boutons ×10/Max** sur les achats (réduit la fatigue + loi de Tesler) — déjà présent pour le carburant (+10/+100), à étendre.
- **Option « réduire les animations »** (perf + accessibilité).
- Animations via `transform`/`opacity` uniquement (vérifier les keyframes existants : `.spark`, `.pop`, floaters).
