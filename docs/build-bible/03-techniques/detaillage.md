# Détaillage — trims, mobilier, texture

> Le détail se met **en dernière passe**, **à hauteur d'œil**. Règle : densité max à 0-3 blocs, plus simple en haut.

## Trims & encadrements
- **Fenêtres** : appui en stairs inversées dessous, linteau/auvent en slab dessus, montants en `*_wall` ou logs.
- **Corniches / rives** : stairs en débord, slabs en bandeau d'étage, chains pour suspendre lanternes.
- **Portes** : encadrement en pierre/bois contrastée, marche en slab, auvent en slab + 2 poteaux.

## Mobilier & props (langage de blocs)
- **Banc** : stairs (assise) + signs/slabs (dossier).
- **Lampadaire** : `*_wall`/`*_fence` (poteau) + `lantern`/`sea_lantern` + `end_rod`.
- **Jardinière** : rebord `*_wall` + grass_block + fleur + `*_leaves`/`azalea` (relief si surélevée sur un bloc).
- **Table** : fence + pressure_plate. **Chaise** : stairs + trapdoors/signs.
- **Tuyaux/greeble** : `iron_bars`, `chains`, `lightning_rod`, `end_rod`, `tripwire_hook`, `hopper`, `observer`.

## Texture (sans ajouter de couleur)
Décline une même couleur en surfaces : `smooth_*` → `cut_*` → `chiseled_*` ; famille deepslate (8 variantes) ;
mélange déterministe via hash de position (cf. nuance dans `gen_signs.py`).

## Vieillissement / vie
moss_block, moss_carpet, vines, glow_lichen, `*_leaves`, flower_pot, cobwebs (abandon), cracked_*_bricks,
`mossy_*`. Pour le naturel reclamé (post-apo) : végétation qui mange la structure.

## Mobilier importé (headless)
Via le pipeline `.schem`→datapack ([`../04-outils/formats-schematics.md`](../04-outils/formats-schematics.md)) :
arbres custom, véhicules, statues, fontaines depuis buildingguide.app, rebuild bloc-par-bloc.
