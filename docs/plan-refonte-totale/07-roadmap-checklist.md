# 07 — Roadmap phasée & checklist maître

> Le déroulé A→Z, étape par étape, avec la checklist de fin. Estimations indicatives.

## Roadmap (6 phases)

### Phase 0 — Décider & préparer *(½ journée)*
- [ ] Version **26.1.2** confirmée · thème/piliers choisis ([`00`](00-vision-decisions.md))
- [ ] **Backup complet** de la prod (hors machine)
- [ ] **Instance de test** montée (autre port/dossier) — la prod tourne en parallèle

### Phase 1 — Installer le stack *(1-2 jours)* — ~80 % du résultat
- [ ] Libs (Fabric API, Lithostitched, TerraBlender, Biolith, Cristel Lib)
- [ ] Worldgen (Tectonic, Terralith, Worlium, Infinity Cave) · Dimensions (Incendium+MNS, Nullscape+MES)
- [ ] Biomes (BoP) · Structures (T&T, D&T, Repurposed, Structory, Explorify…) · Contenu (Croptopia, FD Refab, Reg's, flore)
- [ ] Perf (C2ME, Lithium, FerriteCore, ModernFix, Chunky, spark)
- [ ] **Boot test : 0 missing dep, 0 crash** ([`01`](01-stack-mods-complet.md), [`05`](05-deploiement.md))

### Phase 2 — Configurer & dé-conflicter *(1-2 jours)*
- [ ] **Tester Worlium ↔ Terralith** sur monde jetable (conflit `final_density` ?) → fallback si KO
- [ ] Trancher exclusivités : Nether (Incendium), End (Nullscape), 1 driver terrain
- [ ] Équilibrer **poids des biomes** (1 base + 1-2 max ; éviter micro-biomes)
- [ ] **Spacing des structures** (anti-surpopulation) · Perf (C2ME/JVM/view-distance) ([`02`](02-config-mods.md), [`06`](06-performance.md))

### Phase 3 — Créer les trous + la colle *(variable, par incréments)*
- [ ] **Datapack mineshafts/donjons souterrains** (jigsaw + .nbt) — comble le trou + peuple le souterrain
- [ ] **Datapack colle** : recettes Croptopia↔structures, loot, tags FD↔Croptopia, poids signature
- [ ] **Datapack Deep Dark** (dimension/biome sculk, blocs vanilla)
- [ ] *(option)* **Mod Polymer « Epicube Harvest »** (contenu signature) ([`03`](03-creation-mods.md))

### Phase 4 — Monde & identité *(1 jour + pré-gen en tâche de fond)*
- [ ] Seed testée & **figée** · world-border · **Continents** (option) · spawn/hub + protection
- [ ] **Pré-génération** Chunky (rayon modéré, hors pointe), vérif BlueMap
- [ ] **Resource pack** poussé + **MOTD** + branding (FancyMenu/Polymer) ([`04`](04-monde-worldgen.md))

### Phase 5 — Déployer & basculer *(½ journée + surveillance J+1)*
- [ ] Validation finale sur l'instance de test (exploration/caves/structures/craft/perf)
- [ ] **Backup final** de l'ancienne prod (gardée intacte)
- [ ] **Bascule systemd** vers la nouvelle instance · **surveiller** J+1 · **rollback prêt** ([`05`](05-deploiement.md))

### Phase 6 — Polir & itérer *(continu)*
- [ ] Quêtes/onboarding léger · équilibrage · contenu maison ajouté au fil · **sauvegardes auto** (cron)

## ✅ Checklist maître « refonte 100 % »
**Couverture totale**
- [ ] Terrain refondu (Tectonic) · [ ] Biomes refondus (Terralith + BoP) · [ ] **Grottes refondues** (Worlium/Terralith/Infinity)
- [ ] **Nether** refondu (Incendium) · [ ] **End** refondu (Nullscape) · [ ] **Deep Dark** (datapack maison)
- [ ] Structures partout (T&T/D&T/Repurposed/Structory + **mineshafts/donjons maison**)
- [ ] **Agriculture/cuisine** (Croptopia + Farmer's Delight) · [ ] Flore (Wilder Flowers, Dynamic Trees)
- [ ] **Colle** recettes/loot/tags (exploration↔farming) · [ ] Identité (resource pack + branding)

**Qualité / robustesse**
- [ ] 0 missing dep / 0 crash / 0 conflit worldgen au boot · [ ] perf TPS stable sous charge + pré-gen fait
- [ ] **monde neuf** · [ ] mods Epicube fonctionnels · [ ] backup ancien monde · [ ] **rollback testé**
- [ ] 1 famille cohérente (anti-fourre-tout) · [ ] **soustraction/remplacement** présent (pas que de l'ajout)

> Si toutes les cases sont cochées : **le Minecraft de base a disparu** — terrain, grottes, dimensions, structures,
> agriculture et identité sont neufs, sur **26.1.2**, en **installant** le maximum et en **créant** juste les trous + la colle.

## Effort global (indicatif)
- **Installer + configurer (Phases 1-2)** : ~3-4 jours → déjà un monde **totalement transformé**.
- **Créer (Phase 3)** : par incréments (mineshafts/colle d'abord = gros impact rapide ; Deep Dark/Polymer ensuite).
- **Monde + déploiement (Phases 4-5)** : ~1-2 jours + pré-gen + surveillance.
