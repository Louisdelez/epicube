# 05 — Déploiement & bascule

> Procédure complète : [`../nouveau-minecraft/04-deploiement/`](../nouveau-minecraft/04-deploiement/)
> (plan-installation, migration-spawn, sauvegarde-rollback). Ici = la version intégrée du plan total.

## 0. Préparation
1. **Backup complet** de la prod (`world/`, `mods/`, `config/`, JSON des mods Epicube). Hors machine (NAS .220 / VPS).
2. **Instance de test** séparée (autre dossier + autre port) sur .230 — **tout** valider avant la prod. La prod continue de tourner.

## 1. Serveur & loader (instance de test)
Serveur **Fabric 26.1.2** (déjà notre version) + `jvm.options`, `server.properties` adaptés (seed, border, port).

## 2. Mods — ordre par dépendances
1. **Libs** : Fabric API, Lithostitched, TerraBlender, Biolith, Cristel Lib.
2. **Worldgen** : Tectonic, Terralith, Worlium, Infinity Cave.
3. **Dimensions** : Incendium (+MNS), Nullscape (+MES).
4. **Biomes** : BoP (1 base + 1-2 max).
5. **Structures** : Towns&Towers, Dungeons and Taverns, Repurposed Structures, Structory, Explorify…
6. **Contenu** : Croptopia, Farmer's Delight Refab, Reg's More Foods, flore.
7. **Perf** : C2ME, Lithium, FerriteCore, ModernFix, Chunky, spark.
8. **Datapacks maison** (Phase 3) : mineshafts, Deep Dark, recettes/loot.
9. **Mods Epicube** : cargo, aegis, revenant, /ah, voicechat, BlueMap, Polymer.
10. **Lancer** → log : **0 missing dependency, 0 crash, 0 conflit worldgen**. Corriger versions de libs au besoin.

## 3. Monde
1. Générer le **monde neuf** (seed figée, configs en place).
2. Spawn/hub (Phase 4), `setworldspawn`, protection.
3. **Pré-générer** (Chunky, rayon modéré, hors pointe). Vérifier via BlueMap.

## 4. Validation (sur l'instance de test)
- [ ] Terrain Tectonic + biomes Terralith/BoP visibles · [ ] **grottes** refondues (Worlium/Terralith cave-biomes)
- [ ] **Nether** Incendium · [ ] **End** Nullscape · [ ] structures apparaissent · [ ] **Croptopia craftable** + pousse
- [ ] datapacks maison actifs (mineshafts/Deep Dark/recettes) · [ ] mods Epicube fonctionnels · [ ] **TPS stable** sous charge

## 5. Identité (Phase 4)
Resource pack poussé (`server-resource-pack`), MOTD, server-icon, branding (FancyMenu/Polymer autohost).

## 6. Go-live (bascule réversible)
1. Re-valider l'instance de test (exploration, caves, structures, craft, perf).
2. **Backup final** de l'ancienne prod (la garder intacte, renommée).
3. Basculer le **service systemd `minecraft`** vers la nouvelle instance (retour = repointer).
4. **Surveiller** J+1 (TPS, crashs, retours joueurs). **Rollback** prêt.

## 7. Rollback
`systemctl stop minecraft` → repointer vers l'ancienne instance (ou restaurer le `.tgz`) → `start`. Diagnostiquer
hors-ligne (missing dep / version de lib / conflit worldgen) sur l'instance de test.
