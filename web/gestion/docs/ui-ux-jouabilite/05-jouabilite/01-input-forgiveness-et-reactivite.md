# Jouabilité 1 — Réactivité & tolérances d'entrée (input forgiveness)

## Le principe (Celeste)
> *« Tout est légèrement faussé en faveur du joueur. »* Le jeu triche de façon **imperceptible** pour que chaque échec soit mérité et chaque succès satisfaisant.

## Réactivité : feedback immédiat
- **< 16 ms** entre input et premier feedback visuel (1 frame).
- **Optimistic update** : afficher le résultat **localement** dès le clic, synchroniser le serveur en coulisse. Un lag réseau de 200 ms devient invisible (le joueur a déjà son feedback). Crucial pour un jeu web server-authoritative comme Mine Tycoon.
- **État `pressed`** sur tout bouton (compression, changement de teinte).

## Les tolérances d'entrée
Deux familles :
- **Temporelles** : élargir la fenêtre de temps. **Input buffering** (accepter une action un peu en avance → exécutée pile au bon moment → élimine le lag ressenti). Coyote time (accepter un peu en retard).
- **Spatiales** : élargir la zone de déclenchement. **Hitboxes généreuses** (+20-30 % sur les éléments tappables), correction de coin/bord.

## Règles universelles
1. **Jamais visible** (si le joueur remarque qu'il triche, la magie disparaît).
2. **Asymétrique** (toujours en faveur du joueur).
3. **Le buffering rend 100 % réactif en perception**, même si techniquement retardé d'une frame.
4. **Marges ∝ résolution / taille** (petits éléments mobiles → tolérances plus grandes).
5. **Action rare → fenêtre plus large** ; action fréquente → plus serrée.
6. **Chaque échec doit être mérité** (jamais une « erreur de l'interface »).

## Application à Mine Tycoon (tap minier)
**État actuel** : le tap mine ; cooldown anti-triche serveur (`minMs`), pointer events. Pas de buffering ni de hitbox élargie documentés.
**Pistes (P0/P1)** :
- **Optimistic update** : afficher la casse du bloc + le drop `+N` **immédiatement** au tap (avant la réponse serveur), réconcilier ensuite. Le `/break` actuel attend la réponse → latence ressentie.
- **Tap buffering 100-150 ms** : un tap arrivant pendant l'animation de destruction s'applique au bloc suivant dès qu'il apparaît (pas de tap perdu en mashing).
- **Hitbox de tap élargie** (+20-30 %) autour du bloc/cube sur mobile (coyote time spatial).
- **État pressed** + micro squash sur le bloc à chaque tap.

| Prio | Tolérance | Implémentation |
|---|---|---|
| P0 | Réactivité | optimistic update sur le tap (casse + drop affichés avant la réponse serveur) |
| P0 | Buffering | taps mémorisés 100-150 ms, appliqués au bloc suivant |
| P1 | Hitbox | zone de tap +20-30 % sur mobile |
| P1 | Pressed state | compression + son à chaque tap |
