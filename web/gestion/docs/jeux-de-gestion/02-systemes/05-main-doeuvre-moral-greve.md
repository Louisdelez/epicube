# Système 5 — Main-d'œuvre, moral & grève

## Principe
Les travailleurs **produisent** mais ont des **besoins** (logement, confort, salaire, sécurité). Un
moral/QoL bas → **productivité réduite** puis **grève/révolte** (production nulle, salaires toujours dus).

## Fonctionnement
- Une jauge de moral/QoL par travailleur ou par groupe.
- Sous un premier seuil : malus de productivité.
- Sous un second seuil : événement dramatique (grève, départ, sabotage, crise mentale).
- Le moral remonte via repos, primes/salaires, équipements de qualité, ambiance.

## Formules types
```
QoL = min(1, confort_fourni / nb_travailleurs)
output_mult = onStrike ? 0 : (0.4 + 0.6 × QoL)
onStrike si QoL < seuil (ex. 0.35)
```

## Comment les références le font
- **RimWorld** : Mood 0-100 %, 3 seuils (Minor errance, Major fugue, Extreme berserk). **Risque** (pas
  certitude) croissant avec le temps sous le seuil. Inspirations si mood élevé.
- **Frostpunk** : deux jauges indépendantes — **Espoir** (optimisme) et **Mécontentement** (colère). Game
  over si l'une atteint son extrême. Voie Order : Espoir → Obéissance.
- **Prison Architect** : 18 besoins ; suppression (isolement) réduit la violence court terme mais accumule
  le ressentiment ; mort d'un chef de gang → émeute garantie.
- **Anno / Victoria 3** : insuffisance de main-d'œuvre → baisse **proportionnelle** de tous les bâtiments
  (dégradation graduelle, pas crash).

## Piège
Punir trop vite (grève au moindre manque) frustre ; pas assez = sans enjeu. Préférer la **dégradation
graduelle + avertissement** avant la grève totale.

## Application Mine Tycoon
- ✅ **Déjà en place** : QoL, productivité `0.4+0.6×QoL`, **grève** si QoL < 35 % (production des ouvriers
  à 0), alerte de grève dans le dashboard.
- **Pistes** :
  - **Jauges bifurquées** (Frostpunk) : Moral long terme + Mécontentement immédiat.
  - **Négociation salariale** pour mettre fin à une grève (choix coût vs reprise) en plus du confort.
  - Cascade RimWorld : accident → blessés → production ↓ → moral ↓ → grève → accident.
  - Bilan moral à la Frostpunk (« 847 mineurs en quarts de 12h »).
