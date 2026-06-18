# 00 — Index des assets image

> Récapitulatif **exhaustif** de tous les assets image de la bible. Noms/chemins selon `00-fondamentaux/04-style-anchors-et-conventions.md §C`.
> Colonnes : **Nom lisible** · **Fichier cible** (`art/…`, livré en `.webp` + maître `.png`) · **Format** · **Source prompt** (fichier `02-assets-images/0x`) · **Priorité** (P1/P2/P3, cf. `04-integration/03-checklist.md`).
> Médium par catégorie (cf. ancre §A) : mascotte/persos = low-poly 3D ; entités = isométrique 3/4 ; fonds/écrans = painterly large ; events/badges = icône centrée.

## Récap par catégorie

| Catégorie | Nb | Source prompt |
|---|---:|---|
| Marque / Mascotte | 12 | `01-marque-mascotte.md` |
| Écrans | 6 | `02-ecrans.md` |
| Zones (fonds) | 7 | `03-zones.md` |
| Bannières d'onglets | 14 | `04-bannieres.md` |
| Vignettes d'entités | 41 | `05-entites.md` |
| Ferme | 28 | `06-ferme.md` |
| Ville / Concurrence / Contrats | 12 | `07-ville-concurrence-contrats.md` |
| Icônes d'events | 12 | `08-events.md` |
| **TOTAL** | **132** | |

---

## Marque / Mascotte — `art/brand/`, `art/mascot/`

| Nom lisible | Fichier cible | Format | Prompt | Prio |
|---|---|---|---|---|
| Contremaître — neutre (ancre) | `art/mascot/foreman-neutral.png` | PNG α | 01 | P1 |
| Contremaître — content | `art/mascot/foreman-happy.png` | PNG α | 01 | P1 |
| Contremaître — fier | `art/mascot/foreman-proud.png` | PNG α | 01 | P1 |
| Contremaître — fête | `art/mascot/foreman-party.png` | PNG α | 01 | P1 |
| Contremaître — grève | `art/mascot/foreman-strike.png` | PNG α | 01 | P2 |
| Contremaître — dette | `art/mascot/foreman-debt.png` | PNG α | 01 | P2 |
| Contremaître — avatar mini | `art/mascot/foreman-avatar.png` | PNG α | 01 | P2 |
| Contremaître — pensif | `art/mascot/foreman-think.png` | PNG α | 01 | P3 |
| Contremaître — salut | `art/mascot/foreman-wave.png` | PNG α | 01 | P3 |
| Logo | `art/brand/logo.png` | PNG α | 01 | P2 |
| Wordmark | `art/brand/wordmark.png` | PNG α | 01 | P2 |
| Favicon | `art/brand/favicon.png` | PNG | 01 | P2 |

## Écrans — `art/screens/`

| Nom lisible | Fichier cible | Format | Prompt | Prio |
|---|---|---|---|---|
| Hero de connexion | `art/screens/login-hero.webp` | WebP 16:9 | 02 | P1 |
| Splash de chargement | `art/screens/loading-splash.webp` | WebP 16:9 | 02 | P1 |
| Rapport hors-ligne | `art/screens/offline-report.webp` | WebP 16:9 | 02 | P2 |
| Victoire | `art/screens/victory.webp` | WebP 16:9 | 02 | P2 |
| Faillite | `art/screens/bankruptcy.webp` | WebP 16:9 | 02 | P2 |
| Panneau vide (fond générique) | `art/screens/empty-state.webp` | WebP | 02 | P3 |

## Zones (fonds) — `art/zones/`

| Nom lisible | Fichier cible | Format | Prompt | Prio |
|---|---|---|---|---|
| Mine | `art/zones/zone-mine.webp` | WebP 16:9 | 03 | P1 |
| Forêt | `art/zones/zone-foret.webp` | WebP 16:9 | 03 | P1 |
| Désert | `art/zones/zone-desert.webp` | WebP 16:9 | 03 | P1 |
| Océan | `art/zones/zone-ocean.webp` | WebP 16:9 | 03 | P1 |
| Montagne | `art/zones/zone-montagne.webp` | WebP 16:9 | 03 | P1 |
| Nether | `art/zones/zone-nether.webp` | WebP 16:9 | 03 | P1 |
| End | `art/zones/zone-end.webp` | WebP 16:9 | 03 | P1 |

## Bannières d'onglets — `art/banners/`

| Nom lisible | Fichier cible | Format | Prompt | Prio |
|---|---|---|---|---|
| Bilan | `art/banners/tab-dash.webp` | WebP 16:5 | 04 | P2 |
| Pioches | `art/banners/tab-mine.webp` | WebP 16:5 | 04 | P2 |
| Machines | `art/banners/tab-mach.webp` | WebP 16:5 | 04 | P2 |
| Améliorations | `art/banners/tab-up.webp` | WebP 16:5 | 04 | P2 |
| Gestion | `art/banners/tab-gest.webp` | WebP 16:5 | 04 | P2 |
| Usines | `art/banners/tab-fact.webp` | WebP 16:5 | 04 | P2 |
| Fabrique | `art/banners/tab-manu.webp` | WebP 16:5 | 04 | P2 |
| R&D | `art/banners/tab-rd.webp` | WebP 16:5 | 04 | P2 |
| Contrats | `art/banners/tab-contr.webp` | WebP 16:5 | 04 | P2 |
| Ville | `art/banners/tab-ville.webp` | WebP 16:5 | 04 | P2 |
| Concurrence | `art/banners/tab-conc.webp` | WebP 16:5 | 04 | P3 |
| Ferme | `art/banners/tab-ferme.webp` | WebP 16:5 | 04 | P3 |
| Logistique | `art/banners/tab-logi.webp` | WebP 16:5 | 04 | P3 |
| Sac | `art/banners/tab-inv.webp` | WebP 16:5 | 04 | P3 |

## Vignettes d'entités — `art/entities/` (iso 3/4, détourées)

| Nom lisible | Fichier cible | Format | Prompt | Prio |
|---|---|---|---|---|
| Pioche en bois | `art/entities/pickaxe-wood.webp` | WebP α | 05 | P2 |
| Pioche en pierre | `art/entities/pickaxe-stone.webp` | WebP α | 05 | P2 |
| Pioche en fer | `art/entities/pickaxe-iron.webp` | WebP α | 05 | P2 |
| Pioche en or | `art/entities/pickaxe-gold.webp` | WebP α | 05 | P3 |
| Pioche en diamant | `art/entities/pickaxe-diamond.webp` | WebP α | 05 | P3 |
| Pioche en netherite | `art/entities/pickaxe-netherite.webp` | WebP α | 05 | P3 |
| Foreuse à main | `art/entities/machine-hand.webp` | WebP α | 05 | P2 |
| Foreuse électrique | `art/entities/machine-electric.webp` | WebP α | 05 | P2 |
| Excavatrice | `art/entities/machine-excavator.webp` | WebP α | 05 | P2 |
| Carrière (Quarry) | `art/entities/machine-quarry.webp` | WebP α | 05 | P3 |
| Foreuse laser | `art/entities/machine-laser.webp` | WebP α | 05 | P3 |
| Four | `art/entities/factory-furnace.webp` | WebP α | 05 | P2 |
| Haut-fourneau | `art/entities/factory-blast.webp` | WebP α | 05 | P2 |
| Usine | `art/entities/factory-factory.webp` | WebP α | 05 | P3 |
| Établi | `art/entities/assembler-workbench.webp` | WebP α | 05 | P2 |
| Presse hydraulique | `art/entities/assembler-press.webp` | WebP α | 05 | P3 |
| Chaîne d'assemblage | `art/entities/assembler-assembler.webp` | WebP α | 05 | P3 |
| Caisses | `art/entities/warehouse-crate.webp` | WebP α | 05 | P2 |
| Hangar | `art/entities/warehouse-depot.webp` | WebP α | 05 | P2 |
| Silo industriel | `art/entities/warehouse-silo.webp` | WebP α | 05 | P3 |
| Centre logistique | `art/entities/warehouse-hub.webp` | WebP α | 05 | P3 |
| Tente | `art/entities/housing-tent.webp` | WebP α | 05 | P2 |
| Maison | `art/entities/housing-house.webp` | WebP α | 05 | P2 |
| Appartement | `art/entities/housing-apartment.webp` | WebP α | 05 | P3 |
| Tour | `art/entities/housing-tower.webp` | WebP α | 05 | P3 |
| Cantine | `art/entities/amenity-canteen.webp` | WebP α | 05 | P2 |
| Parc | `art/entities/amenity-park.webp` | WebP α | 05 | P3 |
| Clinique | `art/entities/amenity-clinic.webp` | WebP α | 05 | P3 |
| Camion | `art/entities/vehicle-truck.webp` | WebP α | 05 | P2 |
| Cargo | `art/entities/vehicle-ship.webp` | WebP α | 05 | P2 |
| Avion | `art/entities/vehicle-plane.webp` | WebP α | 05 | P3 |
| Vaisseau | `art/entities/vehicle-rocket.webp` | WebP α | 05 | P3 |
| Laboratoire de R&D | `art/entities/lab-lab.webp` | WebP α | 05 | P2 |
| Branche Automatisation | `art/entities/lab-branch-auto.webp` | WebP α | 05 | P3 |
| Branche Marché | `art/entities/lab-branch-market.webp` | WebP α | 05 | P3 |
| Branche Ingénierie | `art/entities/lab-branch-eng.webp` | WebP α | 05 | P3 |
| Branche Science | `art/entities/lab-branch-science.webp` | WebP α | 05 | P3 |
| Amélioration — Efficacité | `art/entities/upgrade-efficiency.webp` | WebP α | 05 | P2 |
| Amélioration — Fortune | `art/entities/upgrade-fortune.webp` | WebP α | 05 | P2 |
| Amélioration — Vitesse | `art/entities/upgrade-speed.webp` | WebP α | 05 | P3 |
| Bidon de carburant | `art/entities/fuel-can.webp` | WebP α | 05 | P3 |

## Ferme — `art/farm/` (iso 3/4, détourées)

| Nom lisible | Fichier cible | Format | Prompt | Prio |
|---|---|---|---|---|
| Champ de blé | `art/farm/crop-wheat_field.webp` | WebP α | 06 | P2 |
| Champ de carottes | `art/farm/crop-carrot_field.webp` | WebP α | 06 | P2 |
| Champ de patates | `art/farm/crop-potato_field.webp` | WebP α | 06 | P2 |
| Champ de betteraves | `art/farm/crop-beet_field.webp` | WebP α | 06 | P3 |
| Plantation de canne | `art/farm/crop-cane_farm.webp` | WebP α | 06 | P3 |
| Champ de citrouilles | `art/farm/crop-pumpkin_field.webp` | WebP α | 06 | P3 |
| Plantation de cacao | `art/farm/crop-cocoa_farm.webp` | WebP α | 06 | P3 |
| Ferme de verrues | `art/farm/crop-wart_farm.webp` | WebP α | 06 | P3 |
| Poulailler | `art/farm/ranch-henhouse.webp` | WebP α | 06 | P2 |
| Porcherie | `art/farm/ranch-piggery.webp` | WebP α | 06 | P2 |
| Bergerie | `art/farm/ranch-sheepfold.webp` | WebP α | 06 | P2 |
| Étable | `art/farm/ranch-cowshed.webp` | WebP α | 06 | P2 |
| Clapier | `art/farm/ranch-hutch.webp` | WebP α | 06 | P3 |
| Rucher | `art/farm/ranch-apiary.webp` | WebP α | 06 | P3 |
| Ferme à zombies | `art/farm/mobfarm-zombie_farm.webp` | WebP α | 06 | P3 |
| Ferme à squelettes | `art/farm/mobfarm-skeleton_farm.webp` | WebP α | 06 | P3 |
| Ferme à araignées | `art/farm/mobfarm-spider_farm.webp` | WebP α | 06 | P3 |
| Ferme à creepers | `art/farm/mobfarm-creeper_farm.webp` | WebP α | 06 | P3 |
| Ferme à slimes | `art/farm/mobfarm-slime_farm.webp` | WebP α | 06 | P3 |
| Ferme à cubes de magma | `art/farm/mobfarm-magma_farm.webp` | WebP α | 06 | P3 |
| Ferme à guardians | `art/farm/mobfarm-guardian_farm.webp` | WebP α | 06 | P3 |
| Ferme à phantoms | `art/farm/mobfarm-phantom_farm.webp` | WebP α | 06 | P3 |
| Ferme à endermen | `art/farm/mobfarm-enderman_farm.webp` | WebP α | 06 | P3 |
| Ferme à blazes | `art/farm/mobfarm-blaze_farm.webp` | WebP α | 06 | P3 |
| Ferme à noyés | `art/farm/mobfarm-drowned_farm.webp` | WebP α | 06 | P3 |
| Ferme à Ghasts | `art/farm/mobfarm-ghast_farm.webp` | WebP α | 06 | P3 |
| Ferme à Wither-squelettes | `art/farm/mobfarm-wither_farm.webp` | WebP α | 06 | P3 |
| Ferme à Shulkers | `art/farm/mobfarm-shulker_farm.webp` | WebP α | 06 | P3 |

## Ville / Concurrence / Contrats — `art/city/`, `art/competitors/`, `art/screens/`

| Nom lisible | Fichier cible | Format | Prompt | Prio |
|---|---|---|---|---|
| Ville niveau 1 | `art/city/city-lvl1.webp` | WebP | 07 | P2 |
| Ville niveau 2 | `art/city/city-lvl2.webp` | WebP | 07 | P2 |
| Ville niveau 3 | `art/city/city-lvl3.webp` | WebP | 07 | P2 |
| Ville niveau 4 | `art/city/city-lvl4.webp` | WebP | 07 | P3 |
| Ville niveau 5 | `art/city/city-lvl5.webp` | WebP | 07 | P3 |
| Rival 1 (écusson) | `art/competitors/rival-1.webp` | WebP α | 07 | P2 |
| Rival 2 (écusson) | `art/competitors/rival-2.webp` | WebP α | 07 | P2 |
| Rival 3 (écusson) | `art/competitors/rival-3.webp` | WebP α | 07 | P3 |
| Rival 4 (écusson) | `art/competitors/rival-4.webp` | WebP α | 07 | P3 |
| Fond carte de contrat | `art/screens/contract-scroll.webp` | WebP | 07 | P2 |
| Sceau « honoré » | `art/screens/contract-seal.webp` | WebP α | 07 | P2 |
| Campagne marketing | `art/screens/campaign-pub.webp` | WebP | 07 | P3 |

## Icônes d'events — `art/events/` (icône centrée, détourée)

| Nom lisible | Fichier cible | Emoji legacy | Prompt | Prio |
|---|---|---|---|---|
| Filon | `art/events/event-vein.webp` | 💎 | 08 | P2 |
| Krach | `art/events/event-crash.webp` | 📉 | 08 | P2 |
| Subvention | `art/events/event-grant.webp` | 🏦 | 08 | P2 |
| Accident | `art/events/event-accident.webp` | ⛑️ | 08 | P2 |
| Grève | `art/events/event-strike.webp` | ✊ | 08 | P2 |
| Incendie | `art/events/event-fire.webp` | 🔥 | 08 | P2 |
| Panne de courant | `art/events/event-power.webp` | ⚡ | 08 | P2 |
| Pic de demande | `art/events/event-demand.webp` | 📦 | 08 | P2 |
| Éruption | `art/events/event-eruption.webp` | 🌋 | 08 | P3 |
| Bonus | `art/events/event-bonus.webp` | 🎁 | 08 | P3 |
| Coup logistique | `art/events/event-logistics.webp` | 🚚 | 08 | P3 |
| Tempête | `art/events/event-storm.webp` | 🌧️ | 08 | P3 |

---

**TOTAL IMAGES : 132** (Marque/Mascotte 12 · Écrans 6 · Zones 7 · Bannières 14 · Entités 41 · Ferme 28 · Ville/Conc/Contrats 12 · Events 12).
Tous livrés en **WebP** (+ maître **PNG**), `α` = transparence requise (détourage). Intégration : `04-integration/01-plan-technique.md`.
