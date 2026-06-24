# Portage des mods Epicube (26.1.2 → 1.21.1)

> Nécessaire si on choisit l'**Option A** (refonte totale sur 1.21.1). Les mods custom **revenant, cargo, aegis,
> auction-house (/ah)** sont buildés pour 26.1.2 → il faut les **backporter** vers 1.21.1.
> Bonne nouvelle : **backporter** (descendre) est généralement **plus simple** que forward-porter (APIs 1.21.1 stables/documentées).

## Ce qu'il faut faire par mod
1. **Changer la cible de build** dans `gradle.properties` / `build.gradle` :
   - `minecraft_version=1.21.1`, `yarn_mappings`/mojmap correspondants, `loader_version`, `fabric_version=0.116.12+1.21.1`.
   - Versions des libs Polymer pour 1.21.1 (vérifier `eu.pb4:polymer-*` compatible 1.21.1 ; Polymer a des builds 1.21.x).
2. **Compiler** → corriger les erreurs de mappings/registres :
   - Renommages d'API entre 26.x et 1.21.1 (registres, `Identifier`/`ResourceLocation`, composants d'items, blockstates).
   - Mixins : vérifier que les cibles existent encore (refractor si une méthode a changé de signature).
3. **Tester** sur l'instance de test 1.21.1 (chargement sans crash, fonctionnalités OK).

## Points d'attention connus (vu sur ces mods)
- **Cargo** : le `block_entity_type` doit être exclu du registry-sync (`PolymerBlockUtils.registerBlockEntity`) — déjà
  corrigé en 26.1.2, à reporter en 1.21.1 (même API Polymer).
- **Aegis / Revenant** : data persistée en JSON (`world/revenant/state.json`, claims aegis) → format stable, devrait
  migrer tel quel ; vérifier la (dé)sérialisation GSON après changement de version.
- **Auction House (/ah)** : vérifier les composants d'items / NBT (le format de données a pu changer entre versions).
- **Polymer** : c'est la dépendance critique — confirmer la version Polymer 1.21.1 et adapter les imports.

## Alternative au portage
- **Option B (rester 26.1.2, overhaul-light)** : pas de portage, mais pas de refonte totale (cf.
  [`version-cible.md`](version-cible.md)).
- **Réécrire en datapack/Polymer server-side** une partie des features simples plutôt que porter le mod Java —
  cas par cas, parfois plus rapide.

## Données joueurs / monde
- Monde **neuf** de toute façon (refonte) → pas de migration de terrain.
- Décider : **reset** des données mods (deaths revenant, claims aegis, /ah) ou **migration** (si formats compatibles 1.21.1).
- **Sauvegarder** tout l'existant avant (cf. [`../04-deploiement/sauvegarde-rollback.md`](../04-deploiement/sauvegarde-rollback.md)).

## Effort estimé
Backport de **4 mods** dont la logique est déjà écrite : surtout de l'**ajustement de versions/mappings + compilation**,
pas de la réécriture fonctionnelle. Gérable. Le plus gros risque = une API Polymer qui a bougé entre 1.21.1 et 26.x.
