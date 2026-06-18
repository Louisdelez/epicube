# Mine Tycoon — Document de Game Design (titre provisoire)

> Idle / management / tycoon web inspiré du genre *incremental clicker*, basé sur le minage de blocs
> Minecraft, avec une couche de gestion poussée (personnel, logement, usines, logistique) et un
> **pont vers le serveur Minecraft** (`epicube.ch`) pour matérialiser les ressources produites.

---

## 1. Concept & boucles de jeu

Trois boucles imbriquées, du geste immédiat à la stratégie long terme :

1. **Miner (clicker)** — un bloc 3D au centre ; on tape dessus à la souris pour le casser. Quand il
   casse, il rapporte sa ressource et un nouveau bloc apparaît (selon rareté).
2. **Automatiser & produire** — pioches, enchantements, machines (foreuses) minent sans clic ;
   usines de raffinage qui transforment les blocs (cobblestone → stone, minerai → lingot…).
3. **Gérer & expédier** — recruter/loger/motiver du personnel, construire sa base (à la SimCity/Anno),
   puis **expédier** la production vers le serveur Minecraft via une logistique contrainte (véhicules,
   routes, carburant, délais réels).

**Fantasme central :** bâtir un empire minier+industriel qui « déborde » dans le vrai serveur Minecraft.

---

## 2. Cœur clicker — fidélité Minecraft

### 2.1 Rendu
- Bloc en **3D (Three.js / WebGL)** : un cube avec les **6 textures de faces** du bloc courant.
- Animation de **fissures** (`destroy_stage_0..9`) superposée pendant le minage, comme dans le jeu.
- À la casse : particules, le bloc « pop », un nouveau bloc apparaît.

### 2.2 Temps de cassage = identique à Minecraft (RECHERCHE)
Formule officielle du jeu (implémentée telle quelle) :

```
vitesse = multiplicateur_outil_si_bon_outil          (sinon 1)
  bois=2, pierre=4, fer=6, diamant=8, netherite=9, or=12
si Efficacité E (et bon outil) : vitesse += E*E + 1
vitesse *= (1 + 0.2 * niveau_Hâte)                   (Hâte / balise)
dégâts = vitesse / dureté_bloc
si on peut récolter (bon outil) : dégâts /= 30 ; sinon dégâts /= 100
ticks_pour_casser = plafond(1 / dégâts)              (20 ticks = 1 s)
```

Conséquence pratique : `temps ≈ 1.5 × dureté / multiplicateur_outil` (bon outil) ou `5 × dureté` (mains nues).

**Duretés exemples :** terre 0.5 · pierre 1.5 · cobblestone 2 · bûche 2 · minerai de diamant 3 ·
obsidienne 50 · ancient debris 30 · bedrock = incassable. → la dureté pilote la difficulté de chaque bloc.

### 2.3 Tous les blocs + rareté
- **Tous les blocs minables de Minecraft** sont dans le pool (données : dureté, outil requis, drops).
- **Apparition aléatoire pondérée par rareté** :
  | Tier | Exemple de blocs | Poids (ex.) |
  |---|---|---|
  | Commun | terre, pierre, sable, bois | 60 % |
  | Peu commun | charbon, cuivre, fer | 22 % |
  | Rare | or, redstone, lapis, émeraude (minerai) | 12 % |
  | Épique | diamant, obsidienne, ancient debris | 5 % |
  | Légendaire | dragon egg, bloc de commande, blocs « event » | 1 % |
  - La rareté influe sur la **valeur** et le **temps de cassage** (dureté + tier). Des bonus
    (chance, « Fortune ») augmentent les drops des blocs rares.

---

## 3. Progression (style incremental)

- **Pioches** : bois → pierre → fer → diamant → netherite → or, puis paliers « prestige » au-delà du
  vanilla (multiplicateurs croissants).
- **Enchantements** : Efficacité (vitesse), Fortune (rendement ×), Solidité (durabilité/upkeep),
  Hâte (balises), etc.
- **Machines / foreuses** : minent en continu sans clic. Paliers (foreuse à main → quarry → laser
  drill), débit croissant, **coût en énergie**.
- **Multiplicateurs** : se cumulent (outil × ench. × machines × main-d'œuvre × qualité de vie).

---

## 4. Couche de GESTION (le cœur « poussé »)

### 4.1 Personnel (bots/PNJ)
- **Recrutement** de travailleurs fictifs. Stats : compétence, énergie, **bonheur**, salaire attendu.
- **Affectation** à des postes : mineur, opérateur machine, ouvrier d'usine, chauffeur/logistique,
  bâtisseur.
- **Spécialisation** : montée en niveau dans un métier → bonus (arbre de compétences léger).

### 4.2 Logement (gating de la population)
- Les travailleurs doivent être **logés** : tente → maison → appartement → tour.
- La **capacité de logement** plafonne le nombre d'employés → pour grossir, il faut construire.

### 4.3 Qualité de vie → productivité
- Besoins (à la SimCity/Anno) : nourriture, loisirs, santé, salaire.
- Le **bonheur** moyen donne un **multiplicateur de productivité** global. Mauvaise QoL → grèves,
  départs, productivité en chute.

### 4.4 Base building
- Grille de construction : logements, usines, centrales (énergie), entrepôts, dépôts logistiques,
  routes. Empreinte au sol + bonus d'adjacence. Limite d'espace → expansion à débloquer.

### 4.5 Économie
- Monnaie (crédits) ; salaires & upkeep (coûts récurrents) ; revenus (vente de biens transformés
  ou clic). Boucle de trésorerie à équilibrer.

---

## 5. Usines de raffinage / transformation

- **Recettes** qui transforment des blocs en d'autres (couvrir tout le graphe Minecraft) :
  cobblestone → stone → smooth stone ; bûche → planches ; minerai → lingot ; sable → verre ; etc.
- Types d'usine : fonderie/four, assembleur (craft), tailleur de pierre…
- Chaque usine : **débit**, **énergie**, **ouvriers requis**. → vraie **chaîne de production**
  (brut → raffiné → bien à forte valeur → export).

## 6. Énergie & stockage (contraintes de gestion)
- **Réseau électrique** pour machines/usines (charbon, solaire, etc.). Énergie = ressource à gérer.
- **Entrepôts** : capacité limitée ; débordement = production bloquée (incite à expédier).

---

## 7. Le PONT logistique (web → Minecraft) — la pièce maîtresse

### 7.1 Lore & contrainte
Pour envoyer des biens vers le serveur Minecraft, on charge la marchandise sur des **véhicules** :
**camion, voiture, avion, cargo (bateau), vaisseau spatial**. Chaque mode a :
- **capacité** de cargo, **vitesse**, **coût carburant/énergie**, **route autorisée**.

### 7.2 Routes / couloirs (places limitées)
- Routes terrestres, **couloirs maritimes**, corridors aériens, lignes spatiales.
- Slots limités, congestion possible. Améliorables : élargir routes, agrandir ports, plus de lignes.

### 7.3 Contraintes & upgrades
- Nombre de véhicules limité · carburant/énergie limités · capacité limitée · **temps de transit réel**.
- Achats : plus / plus gros / plus rapides véhicules ; ports & routes agrandis ; énergies plus rentables.

### 7.4 Une expédition
`Expédition = { marchandise, véhicule, route } → départ → arrivée après délai RÉEL (IRL)` :
minutes / heures / **jours réels** selon le mode et la distance. → devient une **livraison en attente**
côté Minecraft.

---

## 8. Côté MINECRAFT — mod « Dépôt de cargaison »

- **Nouveau bloc** (mod Fabric, comme Aegis) : le **Dépôt** (craftable).
- À la pose, il devient un **point de livraison** lié au compte web du joueur.
- Quand une expédition **arrive** (délai IRL écoulé), le mod fait **apparaître des coffres / doubles
  coffres** dans un **rayon** autour du dépôt et les **remplit** avec la marchandise — **progressivement**,
  pas d'un coup (encore du délai entre l'ordre web et la réception en jeu).
- **Liaison de compte** : code à usage unique généré sur le web → `/cargo link <code>` en jeu.
- Le mod **interroge l'API web** pour récupérer les livraisons arrivées du joueur et les matérialise.

---

## 9. Architecture technique

```
[Navigateur]  React/Svelte + Three.js (rendu 3D, UI, clics)
     │  (API REST/WebSocket)
[Backend]     API + SIMULATION AUTORITAIRE (Node/TS ou Python) + Postgres
     │            - état joueur, inventaire, bâtiments, employés, usines
     │            - file d'expéditions & timers (temps réel mur)
     │            - progression hors-ligne calculée au chargement
     │  (API HTTP sécurisée, token par joueur)
[Mod Fabric]  serveur MC 26.1.2 : bloc Dépôt, /cargo link, polling des livraisons
```

- **Sim côté serveur (autoritaire)** : interdit la triche (les quantités de ressources ne sont jamais
  décidées par le client). Le navigateur n'affiche que l'état renvoyé par le backend.
- **Hors-ligne / idle** : à la reconnexion, le backend calcule la prod accumulée (foreuses, usines,
  employés) depuis la dernière visite (avec un éventuel plafond). Les **timers d'expédition** avancent
  en temps réel, connecté ou non.

---

## 10. Sécurité & équilibrage (cadrage critique)

> Le pont donne de **vrais items** dans le serveur → enjeu anti-triche majeur.

- **Backend autoritaire** + **auth par joueur** (token) + **rate limits** + **plafonds de volume**.
- Les **délais IRL** sont aussi un garde-fou anti-abus (pas de spam instantané).
- **Équilibrage économique** : exporter une pile de diamants doit coûter un effort web réel et une
  logistique conséquente, sinon ça casse l'économie du serveur Minecraft. Le **coût logistique** doit
  être indexé sur la **valeur Minecraft** de la marchandise.

---

## 11. Assets / textures (décision à prendre)

Les textures Minecraft sont la **propriété de Mojang**. Trois options légales/propres :
- (a) le joueur fournit son **propre resource pack** (chargé localement dans le navigateur),
- (b) un **pack « façon Minecraft » libre** (CC0) pour la distribution publique,
- (c) textures **procédurales/originales**.
→ À trancher avant la distribution publique.

---

## 12. Périmètre joueurs (décision structurante)

- **Solo** (juste toi) → architecture simple, une seule sauvegarde.
- **Multijoueur** (chaque joueur du serveur a son jeu web) → comptes, isolation des données,
  liaison MC↔web par joueur, scaling. Impact énorme sur l'archi → à décider tôt.

---

## 13. Feuille de route (par phases — chaque phase est jouable)

| Phase | Contenu | Livrable jouable |
|---|---|---|
| **0** | Design (ce doc) | — |
| **1 — MVP** | Clicker 3D : 1 bloc, temps réel MC, clic→mine, inventaire, rareté, upgrade pioche | Mini-jeu web jouable |
| **2** | Automatisation (machines), enchantements, progression hors-ligne | Idle qui tourne seul |
| **3** | Gestion : employés, logement, QoL→productivité, base building | Couche gestion |
| **4** | Usines / chaînes de raffinage (tous les blocs) | Chaîne de prod |
| **5** | Logistique web : véhicules, routes, carburant, expéditions, délais | Couche export |
| **6** | Pont Minecraft : mod Dépôt, /cargo link, livraisons en jeu | Boucle complète web↔MC |
| **7** | Équilibrage, anti-triche, polish, persistance robuste | Version stable |

**Risques principaux** : (1) l'équilibrage idle (économie qui tient sur des heures/jours), (2) la
sécurité du pont (vrais items), (3) le périmètre (multijoueur = +complexité). → traiter tôt.

---

## 14. Décisions à trancher avant de coder
1. **Solo ou multijoueur ?**
2. **Hébergement du web** : le VPS OVH existant (epicube.ch) ou autre ?
3. **Stack** : React + Three.js + Node/TypeScript + Postgres (recommandé) ou préférence ?
4. **Textures** : ton resource pack / pack libre / procédural ?
5. **Par où commencer** : MVP clicker 3D (Phase 1) recommandé.
