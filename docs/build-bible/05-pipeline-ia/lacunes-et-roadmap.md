# Lacunes & roadmap — ce qu'il manque pour build A→Z

Notre [pipeline actuel](pipeline-actuel.md) est complet (concevoir→déployer→exécuter→vérifier→voir) mais
**artisanal**. Aucun outil existant ne donne la chaîne complète à une IA. Les manques :

## Les 5 lacunes
1. **Langage de build haut niveau** — rien ne traduit « tour médiévale 12×12, 20 de haut, pierre + créneaux »
   en blocs. Les libs sont toutes au niveau bloc.
2. **Gestion de palette** — choisir/abstraire des jeux de matériaux (« rustique », « moderne ») et remapper par
   thème. Aucune lib ne le fait.
3. **Primitives + transforms unifiées** — GDPC a géométrie+Transform (live only) ; mcschematic a des transforms
   (.schem only) ; pas de lib unique offline-ou-live ciblant datapack/.schem.
4. **Optimisation `/fill` auto** — fusion gloutonne en boîtes + split 32 768 : réinventé par chacun.
5. **Boucle preview/validation** — rendre (BlueMap/iso) → diff vs intention → s'auto-corriger. Cette boucle
   (le cœur d'une IA autonome) n'existe pas sur étagère.

## Roadmap incrémentale (réutilise notre stack)
1. **Semaine 1** — remplacer `screen` → **RCON** (mcrcon). Gain immédiat : fiabilité + lectures d'état.
2. **Semaine 2** — wrapper notre parser/émetteur `.schem` en modules ; ajouter l'**optimiseur `/fill` glouton**
   (plus gros gain perf : 50k setblock → quelques centaines de fills).
3. **Semaine 3** — `emit/datapack` via **beet** + couches **primitives / transform / palette**.
4. **Semaine 4** — **boucle de vérification** via amulet-core (read-back offline) ou GDMC `GET /blocks` (live),
   diff → feedback à l'IA. C'est ce qui rend l'A→Z vraiment autonome.
5. **Option** — serveur de test Fabric/NeoForge avec **GDMC-HTTP** (gen procédurale live) + **WorldPainter
   `wpscript`** (terrain headless sous les builds).

## Brique d'entrée idéale
Le **format BGN** ([`../06-notation-voxel/notation-voxel.md`](../06-notation-voxel/notation-voxel.md)) :
source texte versionnable → compile en datapack/.schem/.nbt. C'est l'entrée naturelle de l'outil `mcbuild`
([`outil-cli-propose.md`](outil-cli-propose.md)).

## Ce qu'on a déjà (ne pas réinventer)
- Injection console + lecture log (à migrer vers RCON).
- Auto-split des `fill` > 30 000 dans nos générateurs.
- Hash déterministe pour la nuance (pas de `Math.random`).
- `schem2func.py` (parser `.schem` Sponge v3 → blocs).
- Rendu/preview BlueMap + capture CDP.
