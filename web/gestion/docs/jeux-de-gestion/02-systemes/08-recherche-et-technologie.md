# Système 8 — Recherche & technologie (tech tree)

## Principe
Investir (argent / temps / points) pour **débloquer** de nouveaux bâtiments, recettes, bonus. La recherche
crée un axe de progression parallèle à la croissance économique et structure le mid/late game.

## Fonctionnement
- Points de recherche générés par labos / population / rapports d'activité.
- Coût croissant ; arbre avec **branches** (idéalement mutuellement exclusives → stratégie).

## Formule type
```
points_recherche/s = Σ(labos × rendement × bonus_pop)
coût_techno(n) = base × growth^n
```

## Comment les références le font
- **Factorio** : science packs hiérarchiques (rouge → vert → bleu → violet → jaune → blanc). Chaque pack
  exige de maîtriser le précédent ; le pack chimique est « le mur ».
- **Capitalism Lab** : R&D Standard (prévisible) vs Radical (risqué : +200 % tech = 50 % succès). Premier
  inventeur = 5 ans d'exclusivité. Sans R&D : -10 %/an d'obsolescence.
- **Game Dev Tycoon** : arbre de RP (Target Audience → Marketing → Sequels → R&D Lab → Hardware Lab).
- **Anno / Victoria 3** : les technologies débloquent des méthodes de production (électricité = ×2).

## Piège
Arbre **linéaire** sans choix → pas de stratégie (le joueur prend tout dans l'ordre). Offrir des branches
exclusives ou des arbitrages (R&D risquée vs sûre).

## Application Mine Tycoon
- ❌ **Absent.** Piste à fort potentiel.
- **Piste** : arbre R&D débloquant de nouvelles machines, recettes de transformation, zones, bonus de
  rendement. Points générés par un « labo » ou par l'activité minière. Branches exclusives (ex.
  automatisation vs qualité vs vitesse) pour créer de la diversité de stratégie.
- → roadmap : [`../06-application-mine-tycoon/03-roadmap-priorisee.md`](../06-application-mine-tycoon/03-roadmap-priorisee.md).
