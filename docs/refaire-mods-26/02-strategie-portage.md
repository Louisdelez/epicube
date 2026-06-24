# Stratégie par mod + changements d'API 1.21.1 → 26.x

## Verdicts

### ✅ Forker + bumper soi-même (licence OK + framework déjà sur 26.x)
- **Nature's Spirit** — **code MIT**, sa lib **Biolith est déjà sur 26.1.2/26.2** (ils ont même une branche `biolith`).
  Recompiler le code contre les **Mojang mappings 26.x** ; garder textures/modèles **tels quels** (assets ARR mais
  redistribuables as-shipped). **Effort S-M.** → **le port le plus rentable/sûr.**
- **Suite YUNG's Better X** (Dungeons/Strongholds/Mineshafts/Desert Temples/Witch Huts/Ocean Monuments) — **LGPL-3.0**.
  Le blocage = **YUNG's API** (LGPL aussi), qui a des **branches 26.1.2 actives** (PRs mergées le 18/06). Soit attendre
  sa release, soit builder la branche soi-même, puis recompiler chaque Better-X. **Fork reste LGPL + source publiée. Effort M.**

### ❌ Bloqués par licence → **recréer** des équivalents clean-room (cf. 03/04/05)
- **Biomes O' Plenty** (ARR) — ironie : sa lib TerraBlender est LGPL+26.x, mais le **code/assets BOP sont ARR**.
  → recréer nos biomes **par-dessus** TerraBlender/Biolith 26.x.
- **BYG** (ARR) — pareil → recréer.
- **Croptopia** (ARR) — recréer crops/foods (+ EpheroLib sans 26.x) → **mod Polymer « Epicube Harvest »** ([`05`](05-recreer-contenu-polymer.md)).
- **Regions Unexplored** (ARR) — bloqué malgré l'auteur commun avec Lithostitched → recréer **ou attendre** la release 26.x.
- **CTOV** (CC-BY-NC-**ND**) — la clause ND interdit les dérivés ; ses deps (Cristel Lib, Lithostitched) **déjà sur 26.x**
  → **attendre l'upstream** (porter le système de villages serait gros et illégal à redistribuer).
- **When Dungeons Arise** (ARR, closed-source) — pas de source → **recréer** des donjons en **datapack jigsaw** ([`04`](04-recreer-structures.md)) ou attendre.

### ⚙️ Dépendances drop-in (ne pas forker, juste déclarer)
Cristel Lib, TerraBlender, Biolith, Lithostitched, Architectury, Cloth Config, Kambrik, GlitchCore — **builds 26.1.2/26.2 publiés**, utiliser tels quels.

## Reco pratique
1. **Port le plus rentable** : **Nature's Spirit** (MIT + Biolith 26.x).
2. **Biomes en général** : construire **notre propre set de biomes** sur **Biolith/Lithostitched/TerraBlender déjà portés**
   → contourne tous les blocages ARR/ND.
3. **Donjons/structures** : la **suite YUNG's (LGPL)** est la seule famille forkable, son API 26.x est quasi prête. Sinon **datapack jigsaw maison**.
4. **Contenu Croptopia** : **recréer en Polymer** (bloqué par licence de toute façon).

## Changements d'API 1.21.1 → 26.1.x (worldgen/biome/structure/item)
Saut **mécaniquement plus gros qu'un `.x` normal mais conceptuellement peu profond**, **si le framework est déjà porté** :

1. **Désobfuscation + Mojang mappings obligatoires (le gros morceau)** : 26.1 = 1ʳᵉ release désobfusquée, **Yarn n'est
   plus officiellement supporté**. Recompilation contre les mappings officiels. **Build-script change beaucoup** : plugin
   Loom no-remap, `modImplementation`→`implementation`, ligne `mappings` supprimée, `remapJar`→`jar`, access-wideners du
   namespace `named`→`official`. Toolchain : **Java 25**, Loom 1.15, Gradle 9.4.
2. **Renommages Fabric API** (suivent les noms vanilla désormais publics) : ex. `ItemGroupEvents`→`CreativeModeTabEvents`.
   Les mods qui enregistrent features / biome-modifications / onglets créatifs doivent mettre à jour ces symboles.
3. **Le JSON worldgen datapack est STABLE** sur cette fenêtre : layout `worldgen/{biome,configured_feature,placed_feature,
   structure,structure_set,…}` inchangé. → **la moitié datapack/JSON d'un mod worldgen porte quasi sans changement** ;
   le travail est dans la **colle Java**, pas dans les données.
4. **Items / composants / recettes** : 26.1 introduit **`ItemStackTemplate`** (remplace la création directe d'`ItemStack`
   en bien des endroits), serializers de recettes simplifiés (codecs). Les **trades villageois sont data-driven** (suppression
   du `TradeOfferHelper` Fabric) → impacte les mods de villages (CTOV) et tout ajout de trade.
5. **Dérive des cibles Mixin** : noms officiels désormais → **`@At`/`@Shadow` à re-pointer** ; IntelliJ 2025.3+ requis.
   Les mods à gros mixins worldgen (injection de structures YUNG's, patches de biome-source) le sentent le plus.

**Effort (framework déjà porté)** : **S-M** — réécriture build-script (Mojang mappings/Java 25/Loom 1.15), passe de
renommages Fabric API + cibles mixin, updates `ItemStack`→`ItemStackTemplate`, recompile. Plus lourd qu'un point-bump
**à cause de la migration unique mappings/désobfuscation**, mais la **logique/données worldgen restent intactes**.
→ **L seulement si la lib sous-jacente n'est pas portée** (YUNG's API, EpheroLib, Patchouli) car il faut porter la lib d'abord.

> Note : **EpheroLib** affiche `LGPL-3.0-only` sur Modrinth mais **pas de LICENSE in-repo** → confirmer avec l'auteur avant de s'appuyer dessus.
