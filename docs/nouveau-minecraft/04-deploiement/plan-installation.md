# Plan d'installation (le jour J)

> Procédure pas-à-pas. **À exécuter seulement sur ordre.** Tout sur une **instance de test** d'abord.

## Phase 0 — Préparation (sans toucher la prod)
1. **Décider la version cible** (cf. [`../01-decision-version/`](../01-decision-version/)). Probable : 1.21.x stable.
2. **Backup complet** de la prod (cf. [`sauvegarde-rollback.md`](sauvegarde-rollback.md)).
3. Monter une **instance de test** séparée (autre port/dossier) sur .230 pour tout valider avant la prod.

## Phase 1 — Serveur & loader
1. Installer le **serveur Fabric** de la version cible (+ Fabric Loader, fabric-server-launch).
2. Copier `jvm.options`, `server.properties` (adapter `level-seed`, world-border, ports), eula.

## Phase 2 — Mods (ordre par dépendances)
1. **Libs d'abord** : Fabric API, TerraBlender/Biolith/Lithostitched, GlitchCore, Architectury, Cloth Config,
   YUNG's API, Cristel Lib, MidnightLib, Epherolib, Let's Do API, Patchouli (cf. modlist exacte).
2. **Worldgen** : Tectonic + Terralith (+ Continents/Geophilic), YUNG's Better Caves, Incendium/Amplified, Nullscape.
3. **Biomes** : 1-2 injecteurs max (Nature's Spirit / Regions Unexplored / BoP).
4. **Structures** : Towns & Towers, CTOV, When Dungeons Arise, suite YUNG's, Structory, Dungeons and Taverns.
5. **Contenu** : Croptopia (+ Croptopia Delight), Farmer's Delight (+ add-ons), Aquaculture, Let's Do.
6. **Expérience/QoL** : minimap, waystones, ambiance, mobs (cf. 05-experience).
7. **Perf** : C2ME, Lithium, FerriteCore, ModernFix.
8. **Mods Epicube portés** : revenant, cargo, aegis, voicechat… (cf. [`../01-decision-version/portage-epicube.md`](../01-decision-version/portage-epicube.md)).
9. **Lancer** → vérifier le log : **0 missing dependency, 0 crash**. Corriger les versions de libs au besoin.

## Phase 3 — Monde
1. Générer le **monde neuf** (seed figée). Configs worldgen en place **avant**.
2. **Importer la ville-spawn** (cf. [`migration-spawn.md`](migration-spawn.md)), `setworldspawn`, protection.
3. **Pré-générer** (Chunky, rayon modéré) hors pointe. Vérifier via BlueMap.

## Phase 4 — Identité & finitions
1. **Resource pack serveur** (`server-resource-pack`), MOTD, branding.
2. Datapacks (Continents, recettes liantes, spawn).
3. Régler gamerules, claims/permissions, warps.

## Phase 5 — Bascule
1. Re-valider sur l'instance de test (exploration, craft Croptopia, structures, perf).
2. Annoncer la migration, **backup final** de l'ancienne prod.
3. Basculer le service systemd `minecraft` sur la nouvelle instance.
4. **Surveiller** le premier jour (TPS, crashs, retours joueurs). Garder le rollback prêt.

## Checklist go-live
- [ ] 0 missing dep / 0 crash au boot · [ ] terrain+biomes OK en jeu · [ ] structures apparaissent · [ ] Croptopia craftable
- [ ] spawn importé + protégé · [ ] pré-gen fait · [ ] resource pack poussé · [ ] mods Epicube fonctionnels
- [ ] backup ancien monde · [ ] rollback testé · [ ] perf TPS stable
