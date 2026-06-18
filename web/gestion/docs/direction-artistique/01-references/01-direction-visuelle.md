# 01 — Référence : Direction artistique visuelle

> Synthèse de recherche (le « pourquoi » de la charte). Habillage web — PAS les textures de blocs MC. Références : Two Point Hospital, Balatro, Anno 1800, Frostpunk, Stardew, Idle Miner Tycoon, idle games.

---

## 1) Styles visuels — lequel se marie au voxel sans copier les textures MC

Piège central : les blocs sont déjà du voxel pixelisé haute-fidélité. Si l'habillage est aussi du pixel-art → bouillie visuelle ; si ultra-réaliste → ça jure. **Règle d'or : contraste de registre** — l'habillage doit être d'une autre langue graphique que le contenu, pour que les blocs restent la vedette.

- **Cartoon/stylisé « claymation » (Two Point Hospital)** — meilleur compromis. Gary Carr a choisi un rendu *« qui ne semble pas piloté par la technologie, fait main… très claymation »* pour ne pas **dater**. 3D doux, formes arrondies, matériaux mats, lumière chaude. Coexiste parfaitement avec des cubes durs (contraste rond/anguleux). UI **« chunky and accessible »** plutôt que petites icônes complexes — idéal mobile-first/tap.
- **Flat / vector** — sûr, léger, web-natif (bannières, cartouches). Froid/générique seul → un flat *un peu texturé* > flat plat. Pour la **structure**, pas l'âme.
- **Isométrique illustré** — langage signature du tycoon (Idle Miner Tycoon, dioramas). Idéal pour **représenter les entités** (fermes, usines, véhicules) en vignettes-dioramas. Dialogue naturel avec le voxel (l'iso est la projection des mondes en blocs). **Format-clé.**
- **Low-poly 3D** — cohérent voxel mais lourd à produire en masse pour du web. Réserver à 1–2 hero-assets.
- **Pixel-art** — **à éviter** dans l'habillage (collision avec les textures MC). Garder uniquement dans le contenu (cube, icônes du Sac).

**Verdict** : habillage en **cartoon-stylisé arrondi + illustration semi-flat + dioramas isométriques pour les entités**. Le voxel reste le seul élément pixel/anguleux → il pop.

---

## 2) Habillage d'interface

**Profondeur en 4 couches** : base profonde (indigo le plus sombre) < panneau (plus clair) < info sourde (désaturé) < action vive (accents).

**Fonds ambiants = levier n°1 pour « rendre vivant »** : jamais d'aplat. Empiler : vignettage + dégradé radial indigo + **illustration floutée/désaturée derrière le HUD** (diorama iso très flouté, 8–15 % d'opacité, teinté indigo). Anno/Frostpunk font ça (scène diégétique floue derrière les menus). **Plus fort ROI** pour passer de « dashboard » à « jeu ».

**Skeuomorphisme dosé** : flat structurel + accents de matière ponctuels (liseré « pierre taillée » sur un en-tête, biseau/ombre interne sur un cartouche). Pas de texture pleine (jurerait avec le Discord). ~15 %, ponctuel.

**Palette limitée** : 1 base (blurple) + 1 accent chaud signature (ambre-or) + couleurs de tier + sémantique d'état. Discipline : blurple = navigation/sélection ; ambre = valeur/récompense ; rouge/orange = crise.

---

## 3) Illustrations d'entités — bâtiments, véhicules, concurrents

Beaucoup d'entités (machines, raffineries, assembleurs, entrepôts, fermes, véhicules, labos, concurrents, niveaux de Ville). Aujourd'hui = lignes de texte + icônes Lucide. **Les illustrer = le plus gros chantier d'âme.**

**Format : vignette-diorama isométrique** (langage roi du tycoon). Une petite illu carrée/16:9 par entité, fond transparent, ombre douce. Avantages : **progression visible/collectionnable** (voir son entrepôt passer caisse→silo→hub est une récompense), se décline en **carte** (tier, stats, coût, bulk-buy ×1/×10/Max déjà en place), supporte des **paliers visuels** (même bâtiment plus riche au niveau 5/10).

**Cohérence** : même angle iso, même lumière, même détail, même palette pour TOUTES les vignettes. Two Point : les « silly little things » (fumée, drapeau, caisse qui dépasse) valent plus que le réalisme.

**Concurrents IA** : traiter en **écussons de société rivale** (4 identités, couleur + emblème) plutôt qu'en bâtiments → personnifie la rivalité.

**Véhicules** (camion/bateau/avion/fusée) : pont visuel vers le serveur MC (livraisons réelles) → point émotionnel fort.

---

## 4) Mascotte — le « Directeur de mine »

Lacune d'onboarding identifiée (U6). Une mascotte la comble *et* donne une âme. Données UX : mascot bien fait → **−25 % drop-off onboarding, +23 % rétention, +37 % mémorabilité de marque**.

**Concept : « Contremaître / Directeur de mine » attachant** — guide, commente la progression, annonce events/célébrations. Anti-modèle : **Navi/Clippy** (aide qui interrompt sans cesse = détestée).

**Règles** : onboarding d'abord (ROI mesurable) puis s'efface ; **opt-out / fréquence limitée** (cohérent avec `mt_reduce`/`mt_mute`) ; **personnalité constante + 4–6 expressions** (neutre, content, alarmé/grève, fier/level-up, inquiet/dette, fête/contrat) branchées sur les états de jeu existants (`celebrate()`, `crisisbar`, bandeaux) ; style cartoon-claymation, lisible à 48–64 px. Sert aussi d'avatar de marque (login, favicon, chargement, notifs).

---

## 5) Game-feel / juice — masterclass Balatro

Base déjà solide (`juice.js` : WebAudio synth, particules CSS, shake, vibrate, confettis, compteur animé). Techniques Balatro transposables CSS/JS :

- **Le shake encode la donnée** : intensité ∝ magnitude (petit gain 2 px, gros 8 px + rotation). → vente d'un lot, break d'un bloc rare (un diamant secoue plus qu'une pierre — rareté déjà connue).
- **Nombres qui « roulent »** (machine à sous, décalage 50 ms, easing bouncy `cubic-bezier(0.34,1.56,0.64,1)`). → compteur de pièces (déjà lerpé), nombres flottants.
- **Particules causales** colorées par le type. → particules au break **teintées par la rareté** ; traînée de pièces ambre vers le compteur à la vente.
- **Feedback séquentiel** (gauche→droite, pulse individuel). → au passage de jour / clôture de contrat, enchaîner les lignes du bilan (revenus→charges→net) avec pop sonore montant.
- **Audio en couches, pitch montant** + ka-ching + bass-drop au seuil. → combos de break = pitch qui monte ; gros palier = bass-drop + flash.
- **Hover/idle micro-motion** : tout flotte/s'incline vers le curseur → écran vivant même à l'arrêt.

Garde-fou : tout respecte `mt_reduce`/`mt_mute` (le juice non bridé donne le mal des transports à certains — toggle = atout différenciant).

---

## 6) Écrans spéciaux — où se joue l'émotion

- **Login / accueil = première impression, priorité absolue.** Hero illustré : grand diorama iso de la mine (même image-clé qui floute en fond du jeu), logo + mascotte, formulaire en panneau semi-transparent. Écran qu'on screenshote pour partager → doit vendre l'univers en 1 s.
- **Chargement / splash** : logo + mascotte + **astuce de gestion** qui tourne (réutilise la bible `docs/jeux-de-gestion/`) → onboarding passif. Le code-split (Three.js différé, 83 kB initial) crée la fenêtre où un splash masque le chargement du cube.
- **Rapport hors-ligne** (déjà `.report-card` + confetti) : moment idle culte (« pendant ton absence… »). Renforcer : mascotte qui « rend son rapport », vignettes des biens minés, nombres qui roulent, montant net mis en scène.
- **Popups récompense / modale d'event** (déjà bandeaux + `crisisbar` + célébrations) : cadre illustré cohérent, icône d'event illustrée plutôt qu'emoji.
- **Level-up / faillite** : états forts (level-up Ville, faillite stage 0-3, grève) → overlays dédiés. Victoire = confettis + mascotte fière ; faillite = désaturé froid + mascotte inquiète + rouge. Contraste émotionnel = relief dramatique (Frostpunk).

---

## 7) Cohérence & système (~14 onglets)

Risque réel : incohérence (chaque écran fait à un moment différent). Leviers : **palette verrouillée** (base indigo + 1 accent chaud + tiers + états, documentée `app/DESIGN.md`) ; **famille de formes** (un rayon, un style d'ombre, cartouches chunky) ; **lumière unique** (même côté, même angle iso) ; **détail homogène** (budget par vignette) ; **grille & rythme** (mêmes espacements, gabarit de carte d'entité réutilisé).

**Habiller AUTOUR du Discord** : le blurple/indigo est un **atout** (sombre = repos oculaire en session longue, fait ressortir le contenu). Garder Discord pour la structure (nav/panneaux/texte) ; ajouter la couche « jeu » par-dessus/derrière (fonds floutés, bannières, vignettes, mascotte, juice). L'accent ambre **complète** le blurple (chaud/valeur vs froid/structure).

---

### Sources
MCV — Two Point Hospital · Blake Crosley / Blood Moon / ejaw — Balatro juice · ColorArchive — Game UI Palette · Toptal — Dark UI · Raw.Studio — Mascots UX · UserGuiding — Game Onboarding · TV Tropes — Annoying Helper · InterfaceInGame — Anno 1800 · GameUIDatabase — Frostpunk 2 · TheGamer — Idle Tycoon · Idle Miner Tycoon · itch.io — Isometric assets.
