# Beauté & rendu (Fabric 1.21.x) — client-side vs server-side

## ⚠️ Le concept clé : qui contrôle quoi
La **beauté est quasi 100 % côté CLIENT**. Le serveur **ne peut PAS** installer Sodium/Iris/shaders/Distant
Horizons pour les joueurs — il peut seulement **recommander**. Les **2 seuls leviers** de l'admin :
1. **Pousser un resource pack** (`server-resource-pack`, `require-resource-pack=true`) → textures, modèles, CTM,
   emissive, animations *définies*. **MAIS** les features type OptiFine (connected textures, emissive, modèles
   d'entités, CIT) ne s'affichent que si **chaque joueur** a le mod client correspondant (Continuity / ETF / EMF / CIT Resewn).
   *(Piège classique : « j'ai poussé un beau pack » + « les joueurs ne voient rien ».)*
2. **Mods de perf server-side** (Lithium, FerriteCore) → meilleur TPS/RAM, **invisibles** pour les joueurs.
   (+ option **Distant Horizons sur le serveur** pour *partager les LOD* aux joueurs qui ont DH.)

## 1. Base perf + rendu (AVANT les shaders) — chaque joueur
| Mod | Rôle | Côté | 1.21 | Note |
| --- | --- | --- | --- | --- |
| **Sodium** | moteur de rendu (FPS) | client | ✅ | + Fabric API. **Gros gain FPS** |
| **Iris** | chargeur de shaders | client | ✅ | requiert **Sodium** (versions appariées !) |
| **Lithium** | optimiseur logique | **les deux** | ✅ | le seul + FerriteCore que l'**admin** installe |
| **FerriteCore** | réduit la RAM | **les deux** | ✅ | invisible joueurs |
| **Entity Culling / More Culling** | masque le caché | client | ✅ | gain FPS |
| ~~Indium~~ | (ancien) | client | ⚠️ **DÉPRÉCIÉ en 1.21.1+** | Sodium 0.6+ l'intègre — **ne pas installer** |

> **Iris ↔ Sodium = versions appariées** (cause n°1 de crash). Ex. 1.21.11 : Iris 1.10.x ↔ Sodium 0.8.x.

## 2. Shaders (via Iris) — 100 % CLIENT (non imposables)
Ce sont des **.zip** dans `shaderpacks/`, GPU-bound :
- **Complementary Unbound** (semi-réaliste, le go-to) · **Complementary Reimagined** (fidèle vanilla) · **BSL**
  (lumière chaude) · **Photon** / **Bliss** (atmosphérique, DH-friendly) — tier **moyen**.
- **Rethinking Voxels** (GI voxel, lumière colorée) — **GPU costaud**.
- **MakeUp Ultra Fast** / **Sildur's Lite** — **petits PC**.
- Tous ont des presets Potato→Ultra → chacun s'ajuste.

## 3. Distant Horizons (LOD, « voir à l'horizon »)
Rendu LOD basse-poly **bien au-delà** du render distance (128–512+ chunks). **Côté : les deux supportés.**
- **Client seul** : génère/cache ses LOD localement, marche sur serveur vanilla.
- **Serveur + client** : le serveur **partage les LOD** pré-générés aux clients DH → plus fluide/cohérent.
- ✅ 1.21.3–1.21.11. **Compatible shaders** depuis DH 2.1+ avec **Iris 1.7+** et shaders DH-aware (Complementary Reimagined, BSL, Bliss).

## 4. Mods de détail visuel (tous CLIENT sauf mention)
| Mod | Effet | 1.21 | Deps |
| --- | --- | --- | --- |
| **Fresh Animations** (pack) | animations de mobs vivantes | ✅ | **ETF + EMF** (piège n°1 si absent) |
| **ETF / EMF** | textures / modèles d'entités custom (emissive, CEM) | ✅ | Fabric API |
| **Continuity** | **connected textures** (CTM) | ✅ | + Sodium (requis si le pack utilise CTM) |
| **CIT Resewn** | textures d'items custom (CIT) | ✅ | Fabric API |
| **LambDynamicLights** | lumière dynamique (torche en main) | ✅ | Fabric API |
| **Enhanced Block Entities** | coffres/panneaux jolis **et + rapides** | ✅ | gain perf |
| **Visuality / Particular / Effective / Falling Leaves / Make Bubbles Pop** | particules d'ambiance | ✅ | Fabric API |
| **Not Enough Animations / Eating Animations** | animations joueur plus riches | ✅ | Fabric API |
| **Sound Physics Remastered** | réverb/occlusion audio réaliste | ✅ | ClothConfig |
| **Physics Mod Pro** | débris/ragdolls/fluides | ✅ | **LOURD GPU/CPU** (seul mod lourd ici) |

## 5. Resource packs (CLIENT ; le serveur peut POUSSER)
| Pack | Style | Mod client requis ? |
| --- | --- | --- |
| **Vanilla Tweaks** | tweaks vanilla modulaires (bushy leaves, glass…) | certains → Continuity (CTM) |
| **Faithful 32x / Faithful 3D** | + haute résolution / modèles 3D | non |
| **Fresh / Stay True** | vanilla-plus moderne | Stay True → **Continuity** |
| **Motschen's Better Leaves** | feuillages touffus | **Continuity (CTM)** |
| **Patrix / PBR 128-256x** | réaliste (LabPBR) | **Iris + shader PBR** ; gros fichier |

> **Pousser UN pack léger (≤32x)** (temps de téléchargement à la connexion). 128x+ réaliste = à éviter en public.
> Si le pack utilise CTM/leaves → dire aux joueurs d'installer **Continuity**, sinon rendu plat.

## 6. Eau / ciel / nuages
La plus belle eau/ciel vient d'un **shader**, pas de mods séparés. Sinon : **Better Clouds** (nuages volumétriques
sans shader), **Skyboxify/FabricSkyBoxes** (packs de ciel custom — le *pack* est poussable, le *mod* est client).

## 7. Stack « rends-le beau » recommandé
**Le SERVEUR (admin) met en place :**
1. **1 resource pack** poussé (Vanilla Tweaks / Faithful 32x / Stay True, ≤32x).
2. **Lithium + FerriteCore** (perf, invisibles).
3. **Distant Horizons sur le serveur** (option) → partage des LOD.
4. Publie une **liste de mods client recommandés** (Discord/MOTD).

**Chaque JOUEUR installe (opt-in) :**
- **Fondation (même petits PC, ça monte le FPS)** : Sodium + Fabric API, Lithium, FerriteCore, Entity/More Culling. *(PAS Indium en 1.21.1+.)*
- **Beauté** : Iris + un shader (Complementary/BSL/Bliss) ; Distant Horizons ; LambDynamicLights ; Continuity ;
  ETF+EMF+**Fresh Animations** ; CIT Resewn ; EBE ; Visuality/Particular/Falling Leaves ; Not Enough Animations ; Sound Physics.
- **Lourd (PC costaud)** : Physics Mod, packs PBR (Patrix) + shader LabPBR.

**3 presets joueur** : *Smooth & Pretty* (tout PC, sans shader) · *Beautiful* (GPU moyen + shader + Fresh Animations) · *Cinematic* (GPU fort + DH + Rethinking Voxels/Bliss + PBR).

## Pièges / périmés
- **Indium** déprécié en 1.21.1+ (ne pas mettre avec Sodium 0.6+). **OptiFine** incompatible avec la stack Sodium/Iris.
- **Better Foliage** (mod) instable en 1.21 → préférer **Better Leaves (pack) + Continuity**.
- **Iris/Sodium** : toujours apparier les versions.
