# UI 3 — Grands nombres & HUD

## Afficher la croissance exponentielle (le défi des idle/tycoon)
- **Notation** : K/M/B/T puis noms longs (intuitif mais s'arrête vite) ou scientifique `1.57e12` (gère l'arbitrairement grand). **Laisser le joueur choisir** dans les options (Antimatter Dimensions).
- **Séparateurs de milliers** toujours (`1 234 567`).
- **Largeur de champ prévue** dès le design pour que les nombres ne débordent jamais ; taille dynamique sur les gros gains.
- **Gains/s distincts du total** : ne jamais confondre **flux** (`+2,4/s`) et **réserve** (`847 B`). Faute UX classique.
- **Couleur ∝ vitesse** de croissance (option avancée).
- **Lisibilité de l'exponentiel** : barre de progression **logarithmique**, **graphe/sparkline d'historique** (la pente se lit visuellement même par un non-mathématicien), milestones humoristiques qui donnent l'échelle.

## Le HUD : minimal mais complet
**Règle d'or** : toute l'information nécessaire à la **décision immédiate** visible sans ouvrir de menu ; le reste à un clic.
- **≤ 5 éléments permanents** (Miller). Stardew : heure + or + énergie + hotbar. C'est tout.
- **Zones** : info passive en haut (zone difficile), actions en bas (zone du pouce).
- **HUD qui se réduit pendant l'action** (mobile F2P : objectif en haut, boosters en bas, le reste disparaît).
- **HUD diégétique** quand possible (Animal Crossing : tout dans le Nook Phone ; Celeste : état du dash sur les cheveux du perso). → l'info intégrée à l'objet réduit le clutter.

## Visibilité de l'état du système (Nielsen #1)
Le joueur doit **toujours** savoir : combien il a, combien il produit, ce qui ne va pas. Indicateurs d'état permanents + alertes. Le compteur principal **animé en temps réel** (pas statique) transforme un nombre en flux vivant (Cookie Clicker).

## Application à Mine Tycoon
**État actuel** : `fmt()` en `toLocaleString fr-FR` (séparateurs ✓) mais **pas de notation K/M/B/T** → les nombres déborderont en late game ; topbar coins + `⛏ +N/s` (flux distinct ✓) ; sparkline de trésorerie (F-A) ✓ ; dashboard Bilan ✓.
**Pistes** :
- **Implémenter la notation abrégée** (K/M/B/T) avec option dans les paramètres — *priorité* (les valeurs montent vite avec les 9 nouvelles features économiques).
- Vérifier que **tous** les compteurs distinguent flux et réserve.
- Réduire la topbar à ≤ 5 KPIs ; envisager un mini-indicateur d'alerte global (point coloré).
- Étendre les sparklines (prix par bien, production) — déjà amorcé par F-A.
