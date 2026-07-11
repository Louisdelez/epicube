# 🎮 Projection / simulation — ce que le stack va changer exactement (26.1.2)

> Projection basée sur le **stack installable aujourd'hui** sur 26.1.2 (cf. [`07-disponible-26x.md`](07-disponible-26x.md)).
> Hypothèse : **monde neuf** (sinon ça ne touche que les chunks neufs). Rien n'est installé — c'est une simulation.

## 0. Le stack final retenu
| Domaine | Mods |
| --- | --- |
| **Terrain** | **Tectonic (MIT)** + **Terralith** *(1 seul driver de terrain, combo officiel)* |
| **Grottes** | **Worlium** (forme Worley-noise) + **Terralith cave-biomes** + **Infinity Cave** *(cf. [09](09-caves-souterrain-end.md))* |
| **Dimensions** | **Incendium** (Nether) + **Nullscape** (End) + **MES/MNS** (structures End/Nether) *(+ Continents option)* |
| **Biomes** | **Biomes O' Plenty** (CF) *ou* **Terrestria + Cinderscapes** (open-source) |
| **Structures** | **Towns & Towers** + **Dungeons and Taverns** + **Explorify** + **Repurposed Structures** + **Structory** |
| **Nourriture/cultures** | **Croptopia** + **Farmer's Delight Refabricated** + **Reg's More Foods** |
| **Flore** | **Wilder Flowers** + **Dynamic Trees** |
| **Libs** | Fabric API, **Lithostitched**, **Biolith**, **TerraBlender**, Cristel Lib |
| **Perf** | C2ME + Lithium + FerriteCore (+ Chunky pour pré-gen) |

---

## 1. AVANT → APRÈS, par domaine (chiffré)

### 🏔️ Terrain
- **Avant** : collines vanilla, montagnes ~y110-130, océans peu profonds.
- **Après (Tectonic)** : **chaînes de montagnes > y256-300**, **océans très profonds**, **rivières souterraines**,
  tunnels de lave, canyons, plateaux, dunes. Le relief devient **spectaculaire et lisible de loin**.

### 🌍 Biomes
- **Avant** : ~60 biomes vanilla.
- **Après (Terralith ~100 + BoP ~80)** : **~180-240 biomes** — canyons peints, îles flottantes, fosses océaniques,
  forêts mystiques, savanes, biomes de grotte, etc. **Blocs vanilla (Terralith)** + **nouveaux bois/fleurs/plantes (BoP)**.

### 🕳️ Grottes / souterrain
- **Avant** : noise-caves vanilla, cheese/spaghetti, deep dark + lush caves.
- **Après** : **forme de grotte refondue** (Worlium → tunnels Worley sinueux interconnectés), **cave-biomes**
  (Terralith : Underground Jungle, Thermal/Mantle/Infested/Frostfire Caves), **rivières/tunnels de lave souterrains**
  (Tectonic), **cavernes infinies sous la bedrock** (Infinity Cave). → **le sous-sol devient un vrai monde à explorer.**
- ⚠️ **Trous 26.1.2** : pas d'overhaul Deep-Dark/Otherside ni de mineshaft sur 26.x → **à recréer en datapack** (cf. [09](09-caves-souterrain-end.md)).

### 🔥 Nether / 🌌 End
- **Avant** : Nether 5 biomes ; End îles répétitives.
- **Après (Incendium)** : **8 biomes Nether** + structures + mobs, enfer hostile et varié.
- **Après (Nullscape)** : End refondu, **hauteur 384**, îles fractales, ambiance aliène/désolée.

### 🏰 Structures
- **Avant** : villages, avant-postes, donjons cubiques, temples, manoirs.
- **Après** : **+150-250 structures** — variantes de villages par biome + navires (Towns & Towers), **100+ tavernes/
  donjons/repaires** (Dungeons and Taverns), variantes de **toutes** les structures vanilla dans tous les biomes
  (Repurposed Structures), ruines/tours atmosphériques (Structory), petites structures (Explorify). **Le monde se peuple.**

### 🍎 Nourriture / agriculture
- **Avant** : ~10 cultures, ~40 aliments, pas de cuisine.
- **Après** :
  - **Croptopia** : **+58 cultures + 26 arbres fruitiers + 250+ aliments** (qui **poussent dans la nature**).
  - **Farmer's Delight** : **station de cuisine** (marmite, planche, plancha), couteaux, ~30 plats.
  - **Reg's More Foods** : **+200 aliments** supplémentaires.
  - → **~80 cultures, ~650+ aliments**, une vraie boucle ferme→cuisine→repas. **Le plus gros changement de gameplay.**

### 🌸 Flore
- **Avant** : ~15 fleurs, arbres statiques.
- **Après** : **+ fleurs sauvages** (Wilder Flowers) éparpillées en worldgen, **arbres qui poussent branche par
  branche** (Dynamic Trees) → forêts plus organiques.

---

## 2. 🎬 SIMULATION — une session de jeu

> **Spawn.** Tu apparais (sur la ville-tech hub si on l'importe). À l'horizon : des **montagnes Tectonic** qui
> percent les nuages, là où avant il y avait une plaine plate.

> **Première heure.** Tu pars vers l'ouest. Tu traverses une **savane Terralith** piquée de **fleurs sauvages**,
> puis une **forêt BoP** avec des bois et plantes que tu n'as jamais vus. Un **village « réimaginé »** (Towns & Towers)
> apparaît, avec un **navire** échoué près de la rivière. Tu ramasses des **cultures Croptopia sauvages** (tomates,
> maïs, raisins) en chemin.

> **Installation.** Tu poses une **station de cuisine Farmer's Delight**, plantes tes graines Croptopia. Quelques
> jours plus tard tu récoltes et tu **cuisines** : tarte, ragoût, pain — des plats qui restaurent bien plus que le
> steak vanilla. L'agriculture devient un **vrai pan du jeu**, plus juste « pain + carotte ».

> **Exploration.** Tu tombes sur une **taverne** (Dungeons and Taverns) puis un **château** (The Lost Castle) à
> piller. Plus loin, une **fosse océanique** profonde, un **canyon peint**. Chaque biome a sa structure, son ambiance.

> **Sous terre.** Tu descends dans une grotte : au lieu des tunnels vanilla, un **réseau Worley sinueux** s'ouvre,
> traverse une **Underground Jungle** luxuriante, une **Thermal Cave** de lave, une **rivière souterraine** Tectonic,
> et plonge vers des **cavernes infinies sous la bedrock**. Le spéléo devient une expédition à part entière.

> **Nether.** Le portail t'envoie dans un **Incendium** méconnaissable : 8 biomes, structures, mobs — hostile et beau.

> **End.** Après le dragon, **Nullscape** : un vide alien d'îles fractales sur 384 de haut, rien à voir avec l'End vanilla.

> **Ressenti global.** Tu ne reconnais plus « le Minecraft de base » : **terrain dramatique, monde peuplé de
> structures, agriculture/cuisine riche, biomes partout**. C'est l'objectif « nouveau jeu » — atteint **par
> installation**, sans rien recoder.

---

## 3. Ce qui NE change PAS / contraintes (important)

| Contrainte | Détail |
| --- | --- |
| **Monde neuf requis** | La worldgen ne touche **que les chunks neufs**. L'ancien monde garde son terrain → **couture**. Le **spawn déjà bâti** n'est PAS détruit (chunks gelés) mais isolé → on le **réimporte** sur le monde neuf. |
| **Client requis pour certains** | **Croptopia, BoP, Farmer's Delight, Terrestria, Dynamic Trees** ajoutent des blocs/items → **chaque joueur installe le modpack**. **Server-side / clients vanilla OK** : Terralith, Tectonic, Towns & Towers, Dungeons and Taverns, Explorify (datapacks/blocs vanilla). |
| **Perf** | Worldgen bien plus lourde à générer → **pré-générer (Chunky)** + C2ME/Lithium. Payé une fois/chunk. |
| **Pas un mod de combat/tech** | Ce stack change **monde + exploration + agriculture**, PAS le combat, la redstone ou l'automatisation (volontaire). |
| **Croptopia Refabricated** | NE PAS l'installer (cap 1.21.10) → c'est **l'original 26.1.2** qu'on prend. **Aquaculture 2** = Forge, **ne pas** essayer. |

---

## 4. 📊 Résumé chiffré

| Élément | Vanilla | Avec le stack | Δ |
| --- | --- | --- | --- |
| Biomes | ~60 | **~180-240** | ×3-4 |
| Hauteur de montagne | ~y130 | **> y256-300** | ×2 |
| Structures (types) | ~20 | **~200-280** | ×10+ |
| Cultures | ~10 | **~80** | ×8 |
| Aliments | ~40 | **~650+** | ×15 |
| Biomes Nether | 5 | **13** (Incendium) | ×2.5 |
| Forme des grottes | noise vanilla | **refondue** (Worlium) + cave-biomes | total |
| End | îles répétitives | **vide fractal y384** (Nullscape) | total |
| Cuisine | aucune | station + ~30 plats | nouveau pan |
| Dimensions refondues | 0 | **3** (Over/Nether/End) | total |

**Verdict** : terrain méconnaissable, monde **peuplé de structures**, **agriculture/cuisine = nouveau cœur de
gameplay**, biomes partout. **« Minecraft de base » disparaît** au profit d'un monde d'exploration/survie riche —
**par installation pure** sur 26.1.2 (pas de portage/recréation pour ce stack).

> Pour passer à l'action : la **liste de jars exacte + dépendances + load order** se prépare en s'appuyant sur 07.
> Procédure d'install/monde neuf : [`../nouveau-minecraft/04-deploiement/`](../nouveau-minecraft/04-deploiement/).
