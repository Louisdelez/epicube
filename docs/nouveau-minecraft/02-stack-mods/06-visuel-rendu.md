# Visuel & rendu

Détail complet : [`../../worldgen-mods/03-beaute-rendu.md`](../../worldgen-mods/03-beaute-rendu.md).

## Rappel : la beauté est côté CLIENT
Le serveur **ne peut pas** imposer Sodium/Iris/shaders/Distant Horizons. **2 leviers admin** :
1. **Pousser un resource pack** (`server-resource-pack`, `require-resource-pack`).
2. **Perf server-side** (Lithium, FerriteCore) + option **Distant Horizons sur le serveur** (partage des LOD).
→ Le reste, on le **recommande** (chaque joueur installe).

## Ce que le SERVEUR met en place
- **1 resource pack** poussé (≤32x) : Vanilla Tweaks / Faithful 32x / Stay True — donne une **identité visuelle**
  cohérente à tout le monde. (CTM/feuillages → les joueurs ont besoin de Continuity pour voir le rendu.)
- **Lithium + FerriteCore + C2ME** (perf, invisibles).
- **Distant Horizons** (serveur) pour partager les LOD aux joueurs qui l'ont.
- **MOTD + branding** (cf. identite-unique).

## Ce que les JOUEURS installent (liste recommandée à publier)
- **Fondation FPS** : Sodium (+Fabric API), Lithium, FerriteCore, Entity/More Culling. *(PAS Indium en 1.21.1+.)*
- **Beauté** : Iris + un shader (Complementary/BSL/Bliss), **Distant Horizons**, LambDynamicLights, Continuity,
  ETF+EMF+**Fresh Animations**, CIT Resewn, EBE, Visuality/Particular/Falling Leaves, Sound Physics.
- **3 presets** : *Smooth & Pretty* (tout PC, sans shader) · *Beautiful* (GPU moyen + shader) · *Cinematic* (GPU fort + DH + shader lourd).

## Identité visuelle de la refonte
Le resource pack + le **thème** (palette, branding) sont ce qui transforme l'**impression** dès le menu/spawn.
Choix du thème et branding → [`../03-monde/identite-unique.md`](../03-monde/identite-unique.md).
