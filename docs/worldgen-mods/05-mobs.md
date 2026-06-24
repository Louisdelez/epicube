# Mods qui ajoutent des MOBS (Fabric 26.1.2)

> Vérifié via Modrinth API + CurseForge, 2026-06-19. ⚠️ **Tous ajoutent des entités/modèles → CLIENT requis** (modpack
> joueur ; aucun mob-mod server-side/Polymer). ⚠️ **26.1.2 ≠ 26.2** : prendre les jars `26.1.x`, pas `26.2`.

## ✅ Existe en 26.1.2 Fabric (installable)
| Mod | Build | Ce que ça ajoute | Ambiance | Licence | Deps |
| --- | --- | --- | --- | --- | --- |
| **Wilder Wild** ⭐ | `4.2.9-mc26.1` | méduses, crabes, autruches, scorched + refonte biomes/ambiance | nature réaliste | FrozenBlock | **FrozenLib + Fabric API** |
| **Promenade** ⭐ | `5.5.0` | **capybaras** + critters + biomes cozy | nature cozy | Polyform | Fabric API |
| **Friends & Foes** ⭐ | `4.0.26+mc26.1.2` | ~8 mobs du mob-vote (Copper Golem, Glare, Moobloom, Iceologer, Crab, Tuff Golem…) | vanilla mignon | CC-BY-NC-ND | Fabric API |
| **Critters and Companions** (port Fabric non-officiel) | `26.1.x-0.1.7` | ~10 critters mignons (koï, escargot, pieuvre dumbo, bernard-l'ermite…) | mignon | port (vérifier) | Fabric API |
| **Variants & Ventures** | `1.0.26+mc26.1.2` | beaucoup de **variantes régionales** de mobs vanilla | vanilla+ | CC-BY-NC-ND | Fabric API |
| **Fish of Thieves** | `26.1.2.0` | poissons Sea of Thieves (~10 espèces, morphs) | aquatique | MIT | Fabric API |
| **Illager Invasion** | `26.1.0` (+26.2.0) | ~6 illagers (Inquisitor, Marauder, Alchemist, Sorcerer…) + structures | hostile/pillards | MIT | Fabric API |
| **Ender Zoology** | `26.1.0` (+26.2.0) | monstres de l'End | hostile fantasy | CC0 | Fabric API |
| **Eternal Nether** | `26.1.4` (+26.2.0) | mobs + structures Nether | hostile | MIT | Fabric API |
| **Mutant Monsters** | `26.1.1` | ~6 versions mutantes/mini-boss (zombie, creeper, enderman…) | mini-boss/horreur | AGPL | **Puzzles Lib + Forge Config API Port + Fabric API** |
| **Snuffles** | `1.8.0+26.1` | 1 créature des biomes neigeux | mignon | ARR | Fabric API |
| **Vibrant Parrots / Millager / SMCM** | 26.1.x/26.2 | perroquets ; villageois-soldats ; mobs MC Dungeons/Earth | divers | MPL/MIT | — |
| **MCA Reborn** | `26.1.2` | villageois vivants (familles, mariage, PNJ) | social | GPL | — |

## ❌ PAS sur Fabric 26.x (les stars manquent → Forge-only ou bloqués)
**Naturalist** (faune réaliste, cap 1.21.1), **Alex's Mobs** (89+ créatures — Forge/NeoForge only), **Born in Chaos**
(horreur — Forge), **Creatures and Beasts** (Forge, 1.19.2), **The Graveyard** (cap 1.21.11), **Untamed Wilds**
(NeoForge), **Aquamirae** (1.20.1), **Ice and Fire / Dragon Survival** (Forge/NeoForge — pas de mod dragon Fabric 26.x),
**Aether/Deep Aether** (Forge/NeoForge), **Goblins & Dungeons** (1.18.2), **Aquaculture 2** (a un build 26.1.2 mais **NeoForge only → ne charge pas Fabric**).

## ⭐ Shortlist pour ton serveur nature/exploration (26.1.2)
1. **Wilder Wild** (+ FrozenLib) — colle parfaitement à Terralith/Tectonic, mobs + ambiance, pas trop fantasy.
2. **Promenade** — capybaras + biomes cozy, léger.
3. **Friends & Foes** — créatures vanilla-feel, très stable/populaire.
4. **Critters and Companions** (port) — le « fix mignon » puisque Naturalist n'existe pas en 26.x.
5. **Illager Invasion** (+ **Ender Zoology**) — variété hostile bien intégrée aux structures/biomes.
6. **Fish of Thieves** — vie aquatique déco pour tes océans.
7. **Mutant Monsters** — si tu veux des mini-boss/menaces (besoin Puzzles Lib + Forge Config API Port).

**Libs à pré-installer** : Fabric API (tous), **FrozenLib** (Wilder Wild), **Puzzles Lib + Forge Config API Port** (Mutant Monsters) — toutes en 26.1.2.

## ⚠️ Perf
Tous ajoutent des spawns → empilés sur Terralith (déjà beaucoup de biomes), ça **monte le nb d'entités**. Si la TPS
souffre : **Immersive Optimization** (scheduler d'entités, server-side) + **Mob Collision Off**. (On a déjà ServerCore/VMP/Lithium.)

## Bilan
Le scène mob 26.1.2 est **mince côté gros packs** (Naturalist/Alex's Mobs absents). Mais une **bonne couverture
nature+hostile** existe : **Wilder Wild + Promenade + Friends&Foes + Critters and Companions** (faune/mignon) et
**Illager Invasion + Ender Zoology + Eternal Nether + Mutant Monsters** (hostile/fantasy) — tous Fabric 26.x confirmés.
