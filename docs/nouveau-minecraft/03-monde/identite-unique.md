# Identité unique — thème, piliers, curation, spawn, branding

> Ce qui transforme « un serveur Minecraft moddé » en **un nouveau jeu**. **Curation > quantité** : les gros packs
> (Prominence) s'organisent autour de **piliers explicites**, les 400 mods sont subordonnés aux piliers.

## Étape 1 — UN thème (exclusifs)
On a déjà une **ville-tech moderne** construite (atout distinctif). 3 thèmes cohérents avec ce hub :
- **A. « The Last City »** ⭐ (le plus fort pour nos assets) : la ville-tech = dernier bastion de l'humanité ;
  les terres sauvages (Terralith/Tectonic) sont reconquises, dangereuses, parsemées de ruines. End = vide mort
  (Nullscape) ; Nether = enfer hostile (Incendium). Mobs : Naturalist (nature reconquise) + option horreur. Saisons ON.
  → contraste **hub moderne vs inconnu sauvage** = intrinsèquement fort.
- **B. « Frontier / Âge de la voile »** : Continents + océans = exploration/colonisation, ville = port d'attache,
  Waystones = réseau commercial. Plus de découverte, moins d'horreur.
- **C. « Homestead naturaliste cosy »** : Croptopia + Serene Seasons + Naturalist + Friends & Foes ; ville = capitale
  amicale. Peu de combat, beaucoup de farming/build. Couper horreur + gros donjons.

→ **Choisir EXACTEMENT un.** Écrire une **page de piliers** (3-5). Toute décision de mod répond aux piliers.

## Étape 2 — Include / exclude (anti-fourre-tout)
- **1 famille de biomes** : Terralith + Tectonic (Stardust). Exclure BoP / BetterX-overworld / OTBYG (ou swap, jamais empiler).
- **1 End + 1 Nether** : Nullscape + Incendium. Exclure BetterEnd/BetterNether.
- **≤1 dimension wildcard** (Deeper & Darker *ou* Aether) — si pilier nommé.
- **1 petites structures (Structory+Explorify) + 1 gros donjon (When Dungeons Arise *ou* Dungeons and Taverns) + YUNG's reskins.**
- **1 direction de mobs** ; **1 audio ambiant** + Sound Physics.

## Étape 3 — Seed / spawn / hub
- **Continents (datapack)** : garantit un spawn sur un **continent ~1000 blocs** entouré d'océans/îles → structure
  « explorer depuis le hub ». Compatible Terralith, datapack sur 1.21.x.
- **Poser la ville-tech sur le continent de spawn** (structure NBT/jigsaw ou placement datapack à coords fixes), puis
  **verrouiller le world-spawn sur la ville** → notre build devient le centre **littéral et narratif**.
- **Figer la seed** : tester plusieurs seeds, screenshot (BlueMap), choisir celle dont la côte/biomes flattent la ville, `level-seed` définitif.
- **Waystones gated** : la ville contient la 1ʳᵉ/maîtresse Waystone ; pour débloquer le retour vers un autre continent,
  il faut l'**atteindre physiquement** → garde la tension d'exploration tout en réglant la lourdeur d'échelle.

## Étape 4 — Couche de cohésion (datapack) : lier Croptopia ↔ structures
Ce qui rend le monde **authorisé** plutôt qu'assemblé :
- **Recettes custom** : un plat Croptopia unique requiert un ingrédient qui ne **drop** que d'un donjon (When Dungeons
  Arise) ou d'une île Nullscape ; un bloc « restaurant » du hub demande Croptopia + matériaux de structure.
- **Loot-tables** : nos structures choisies droppent des graines/ingrédients Croptopia → boucle farming↔exploration.
- **Tags** : si Croptopia + Farmer's Delight, **ponter leurs tags** pour un seul système de nourriture.
- **Poids biomes/structures** ajustés par datapack (réduire la surpopulation, mettre en avant les biomes signature).
- Tout livré en **datapacks** (ou Polymer server-side) → client quasi-vanilla.

## Étape 5 — Branding (1ʳᵉ impression)
- **FancyMenu + Drippy Loading Screen** (`modpack_mode=true`) → **écran-titre, splash, écrans de chargement** custom.
  Le plus gros impact « nouveau jeu » par heure passée.
- **Panorama du menu = screenshot de la ville-tech** (`textures/gui/title/background`) → relie menu et monde.
- **MOTD + server-icon.png + resource pack requis** (font/UI/panorama) → impression unifiée dès le navigateur de serveurs.
- **Polymer** (déjà utilisé, `0.17.0+26.2`) : `polymer-resource-pack` + `autohost` pour **pousser des cosmétiques aux
  clients vanilla** ; `virtual-entity`/`blocks`/`items` pour du contenu/déco custom **sans mod client**.

## Checklist « total conversion »
- [ ] Version pinnée (1.21.1 reco) · [ ] page de **piliers** écrite · [ ] **1 famille de biomes** · [ ] 1 Nether + 1 End + ≤1 wildcard
- [ ] structures curées + poids réglés · [ ] 1 direction mobs + 1 audio · [ ] décision **saisons**
- [ ] **Continents** + **spawn verrouillé sur la ville** + **seed figée** · [ ] carte + **Waystones gated**
- [ ] **datapack de cohésion Croptopia↔structures** · [ ] **FancyMenu/Drippy** + panorama ville · [ ] MOTD + icône + resource pack
- [ ] **soustraction/remplacement** présent (pas que de l'ajout) · [ ] quête/onboarding léger (FTB Quests/livre) · [ ] passe perf validée

> Si toutes les cases sont cochées : menu brandé → spawn dans la ville → UNE nature cohérente → une raison
> authentifiée de partir = **un nouveau jeu**, pas vanilla+mods.
