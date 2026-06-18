# Système 10 — Population & besoins (Anno-style)

## Principe
La population monte par **tiers**, chaque tier ayant des **besoins de base** (obligatoires pour grandir) et
des **besoins de luxe** (optionnels, bonheur/revenu). Les besoins non servis → départ. La population crée
une **demande endogène** qui croît avec la prospérité.

## Fonctionnement
- Tiers résidentiels successifs (fermiers → ouvriers → artisans → ingénieurs → investisseurs).
- Besoins de base remplissent les résidences ; besoins de luxe augmentent le revenu par habitant.
- **Boucle saine** : plus de population = plus de besoins à servir = plus de chaînes à entretenir.

## Formules types
```
revenu_total = habitants × revenu_base × multiplicateur_bonheur
montée_de_tier si (tous_besoins_base_satisfaits ET seuil_population_atteint)
consommation_bien = Σ(résidences × taux_conso_par_tier)
```

## Comment les références le font
- **Anno 1800** : 5 tiers, besoins base vs luxe, ratios de consommation chiffrés. Double rôle
  habitant/travailleur. Le coton (besoin Artisan) force l'expansion au Nouveau Monde.
- **Victoria 3** : POPs consomment selon leur SoL (subsistance → base → confort → luxe) → demande endogène.
- **Cities: Skylines / Tropico** : population à niveaux d'éducation, besoins croissants, départ si insatisfait.

## Piège
Sans besoins croissants, la population est un simple multiplicateur de revenu (snowball). Avec, elle
**génère ses propres contraintes** (rétroaction négative saine — voir [système 12](12-boucles-de-retroaction.md)).

## Application Mine Tycoon
- ⚠️ **Embryonnaire** : housing/amenities pour la main-d'œuvre, mais pas de tiers de population à besoins.
- **Pistes** :
  - **Profils de mineurs évolutifs** (basique → qualifié → ingénieur) avec besoins spécifiques.
  - **Débouché à besoins croissants** : un village/serveur MC qui consomme tes biens et monte en niveau
    → nouveau marché pour des biens avancés (lié au pont Minecraft).
  - Double rôle : les mineurs consomment (nourriture, outils) ET fournissent la capacité.
