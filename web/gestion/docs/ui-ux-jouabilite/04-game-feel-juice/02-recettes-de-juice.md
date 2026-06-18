# Game feel 2 — Recettes de juice (cookbook)

Recettes concrètes, transposables au web (React/Three.js/CSS) de Mine Tycoon.

## Tweening / easing (l'animation qui respire)
**Jamais de linéaire.** Utiliser des courbes d'easing :
- `ease-out` pour les apparitions (rapide puis ralentit — naturel).
- `ease-in` pour les disparitions.
- **Spring / bounce** (`cubic-bezier` overshoot) pour le « pop » d'un élément (Animal Crossing, Balatro).
```css
/* pop d'un slot à la collecte */
@keyframes pop { 0%{transform:scale(1)} 40%{transform:scale(1.18)} 100%{transform:scale(1)} }
.slot.collect { animation: pop .18s ease-out; }
```

## Squash & stretch
Déformer dans la direction du mouvement/impact :
- Bloc tapé : `scale(0.92, 1.08)` bref puis retour (il « encaisse »).
- Bouton pressé : état `:active { transform: scale(0.96) }`.

## Chiffres flottants (`+N`)
```
spawn au point d'impact → monte de ~30px en 0.8s, fade-out, position x ± aléatoire (anti-superposition)
couleur = type/rareté ; taille ∝ valeur ; ease-out
```
(déjà partiellement en place dans Mine Tycoon via `addFloater`).

## Particules
- Éjection radiale au break (8-16 particules), gravité simulée, couleur du matériau, durée 0.4-0.6 s.
- Sur web : pool de `<div>`/sprites Three.js réutilisés (perf), ou canvas dédié.

## Screen shake (dosé)
```
amplitude ∝ ampleur de l'événement, durée courte (100-200ms), décroissance
translate(random(-a,a), random(-a,a)) par frame, a→0
```
Réserver aux blocs rares / gros gains / jalons. **Option de désactivation** (photosensibilité — Hades/Celeste).

## Compteur qui roule
Animer la valeur affichée de l'ancienne vers la nouvelle (`requestAnimationFrame`), vitesse ∝ écart, ease-out. Style « machine à sous » (Balatro). Pour les gros sauts, accélérer le défilement.

## Audio (le plus sous-estimé)
- **Son court et net** par action (attaque rapide, decay court — le « coin sound » de Mario).
- **Variation par matériau/rareté** (pierre ≠ diamant) → lisibilité audio.
- **Escalade** : série de collectes = gamme montante (Candy Crush, Balatro).
- **Synchronisé à la frame** ; volume réglable ; jamais de son agressif sur l'échec.
- **Renforcement positif** : sur-sonoriser les gains, atténuer les pertes.

## Haptique (mobile / web Vibration API)
```js
if (navigator.vibrate) navigator.vibrate(10);      // collecte
if (navigator.vibrate) navigator.vibrate([20,40,20]); // jalon
```

## Le « game juice checklist » par action
Pour chaque action importante, cocher :
- [ ] Animation (easing non-linéaire)
- [ ] Particule
- [ ] Chiffre flottant `+N`
- [ ] Son court synchronisé
- [ ] (gros événement) screen shake + haptique
- [ ] (jalon) cérémonie distincte
- [ ] Latence < 16 ms (optimistic update)

## Anti-patterns
- Juice **partout pareil** → bruit (hiérarchiser).
- Animations **lentes** qui cassent le rythme (garder court : 100-400 ms).
- Feedback **bloquant** (modal) pour une action mineure.
- Sons **longs** qui se superposent en mashing.
- Pas d'**option** de réduction (accessibilité).
