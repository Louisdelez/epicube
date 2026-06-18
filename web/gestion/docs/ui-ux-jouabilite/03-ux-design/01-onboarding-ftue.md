# UX 1 — Onboarding & FTUE (First-Time User Experience)

## L'enjeu
La première impression se forme en **secondes**. ~20 % des joueurs abandonnent avant le 1er objectif d'un tutoriel mal conçu. **Objectif : du fun dans les 2 premières minutes.** Toute friction avant ce seuil = perte de joueur.

## Les principes universels
1. **Zéro friction à l'entrée** (pas de compte obligatoire, jouer immédiatement).
2. **Pas de blocs de texte** — enseigner par l'action.
3. **La main / la flèche qui montre** où agir.
4. **Premiers succès garantis** (la confiance précède le challenge — Royal Match : niveau 1 en 3 mouvements).
5. **Récompense immédiate** dès la 1re action.
6. **Une mécanique à la fois** (jamais deux nouveautés simultanées — Nintendo).

## Les trois écoles
- **Onboarding par le level design** (Nintendo, World 1-1) : la disposition spatiale enseigne. Structure **kishōtenketsu** : Ki (montrer en lieu sûr) → Shō (complexifier) → Ten (twist) → Ketsu (maîtrise).
- **Onboarding diégétique** (Hades, Stardew, Animal Crossing) : un PNJ/hub intègre l'apprentissage dans la fiction (« vous pourriez agrandir la salle d'attente » > « ASTUCE : … »).
- **Progressive disclosure** (idle games) : l'interface démarre presque vide, les systèmes apparaissent quand ils deviennent pertinents (« l'onglet qui apparaît »).

## L'achievement comme tutoriel déguisé
Les succès guident sans bloquer : « Miner 100 fois » (clic), « Acheter ton 1er mineur » (automatisation), « Trouver ton 1er diamant » (aspiration). Cookie Clicker lie les achievements à un bonus → raison stratégique de les compléter.

## Métriques à suivre
- Complétion du tutoriel (cible **> 90 %**).
- Temps jusqu'à la 1re action core (cible **< 15 s**).
- Rétention J1 (cible **> 40 %**).
- Point d'abandon dans le funnel d'onboarding.

## Application à Mine Tycoon
**État actuel** : **aucun onboarding** (le joueur arrive sur l'écran de jeu sans guidage). C'est la lacune UX n°1.
**Pistes (priorité haute)** :
1. **FTUE de 2 min, kishōtenketsu** : *Ki* — un bloc qui pulse + flèche → tap → casse → drop `+N` + confettis. *Shō* — le loop minage/vente s'établit. *Ten* — un bloc rare intrigant apparaît. *Ketsu* — la 1re upgrade (pioche/machine) devient disponible, offerte ou très bon marché.
2. **PNJ « directeur de mine »** (3 dialogues courts) introduisant minage → vente → 1re machine.
3. **Révéler les 14 onglets progressivement** (Bilan + Pioches au départ ; Machines après le 1er palier ; R&D/Contrats/Ville/Concurrence plus tard) — réduit la loi de Hick.
4. **Achievements** comme objectifs implicites (« Vendre 100 blocs », « Embaucher ton 1er ouvrier », « Honorer ton 1er contrat »).
5. **Instrumenter les métriques** (1er tap, complétion, rétention J1) — réutiliser le journal/télémétrie.
