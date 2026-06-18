# UX 3 — Charge cognitive & progressive disclosure

## Les trois charges (Sweller)
- **Intrinsèque** : la complexité inhérente au jeu (c'est le gameplay — acceptable).
- **Extrinsèque** : la complexité ajoutée par une mauvaise UI (à **éliminer**).
- **Germinale** : l'effort d'apprentissage utile (à **faciliter**).

> Une UI ratée transforme la charge germinale en charge extrinsèque : le joueur dépense son énergie à décoder l'interface au lieu de jouer.

## La progressive disclosure (la technique-clé)
Révéler la complexité **graduellement, quand elle devient pertinente**. C'est ce qui distingue un idle accessible d'un mur d'onglets intimidant.

**Techniques** :
- **Démarrer presque vide** (Cookie Clicker : juste le cookie + un panneau d'achats vide).
- **Les éléments apparaissent à l'approche** de leur pertinence (un bâtiment quand on approche de son coût).
- **Silhouette verrouillée** (cadenas + coût flou → curiosité ; AdVenture Capitalist).
- **L'onglet qui apparaît** = pic de dopamine (Antimatter Dimensions). Variante par **substitution** (Universal Paperclips : l'UI se remplace → pas d'accumulation).
- **Griser plutôt que cacher** (un bouton grisé + tooltip « débloque à X » informe).
- **Une variable à la fois** (jamais deux nouveautés simultanées).

## Le « tab soup » (anti-pattern)
Empiler un onglet par feature → barre à 12+ onglets dont la moitié rarement utiles (Antimatter Dimensions, victime de son contenu). Solutions : **regroupement contextuel** (sous-onglets), **navigation par priorité**, **onglets temporaires** (disparaissent quand épuisés), **disclosure des onglets**.

## Réduire la charge par le design
- **Chunking** (Miller : ≤ 5 éléments par groupe).
- **Agrégation** (résumé par catégorie > 47 lignes).
- **Valeurs de référence** (un solde de -200/min est-il grave ? donner un repère).
- **Le système absorbe la complexité** (loi de Tesler : calculer ROI/ratio/payback à la place du joueur).
- **Reconnaître > se rappeler** (icônes + tooltips, ne pas exiger de mémoriser).

## Application à Mine Tycoon
**État actuel** : **14 onglets affichés d'emblée** (Bilan, Pioches, Machines, Améliorations, Gestion, Usines, Fabrique, R&D, Contrats, Ville, Concurrence, Ferme, Logistique, Sac). C'est un cas-école de risque de **tab soup** + charge de Hick élevée pour un nouveau joueur.
**Pistes (priorité haute)** :
1. **Déverrouiller les onglets progressivement** par paliers/achievements :
   - Départ : **Bilan, Pioches, Sac**.
   - Après 1re machine : **Machines, Améliorations**.
   - Après 1er ouvrier : **Gestion**.
   - Après 1re usine : **Usines, Fabrique**.
   - Mid-game : **R&D, Contrats, Ville, Concurrence, Ferme, Logistique** (chacun avec une petite animation d'intro non-textuelle).
2. **Regrouper** logiquement (ex. méta-onglets « Production » / « Économie » / « Social ») si le déverrouillage progressif ne suffit pas.
3. **Griser** les onglets/achats non encore débloqués avec tooltip « débloque à … ».
4. **Afficher le payback/ROI** sur chaque achat (le système calcule — Tesler).
