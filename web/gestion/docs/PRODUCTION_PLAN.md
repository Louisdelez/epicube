# Mine Tycoon — Plan & structure de production

> Blueprint d'ingénierie pour coder l'**intégralité** du projet en qualité production.
> Complète [GAME_DESIGN.md](./GAME_DESIGN.md) (le quoi) — ici c'est le **comment**.
> Décisions actées : **multijoueur** · hébergé sur **.230** (exposé via le pont VPS) · design **Discord**
> ([DESIGN.md](../app/DESIGN.md)) · textures **Minecraft via resource pack importé par le joueur**.

---

## 1. Principes directeurs

1. **Backend autoritaire.** Le serveur détient la vérité (inventaire, monnaie, prod, expéditions). Le
   client n'affiche que ce que le serveur valide → anti-triche (le pont donne de **vrais items** en jeu).
2. **Logique partagée, exécutée côté serveur.** Données de blocs, formule de minage, recettes, économie
   vivent dans un package `shared` ; le client les utilise pour l'affichage/prédiction, le serveur pour
   l'autorité.
3. **Idle-friendly.** Tout progresse hors-ligne (calcul de rattrapage à la reconnexion) ; les timers
   d'expédition tournent en **temps réel mur**, connecté ou non.
4. **Data-driven.** Blocs, recettes, véhicules, bâtiments = données (JSON/DB), pas du code en dur → couvrir
   « tous les blocs Minecraft » par extension de données.
5. **Phases livrables.** Chaque phase est déployable et jouable.

---

## 2. Stack technique

| Couche | Choix | Raison |
|---|---|---|
| Frontend | **React + Vite + TypeScript**, **Three.js** (bloc 3D), Zustand (state), TanStack Query (API), WebSocket | rapide, typé, déjà scaffoldé ; suit `DESIGN.md` |
| Design system | **DESIGN.md (Discord)** → tokens CSS (couleurs/rayons/espacements) + polices Space Grotesk/Inter | imposé |
| Backend | **Node + TypeScript + Fastify**, **Postgres** (ORM **Drizzle**), **Redis** (sessions + file de jobs **BullMQ**), **WebSocket** | sim autoritaire, temps réel, jobs planifiés |
| Auth | Sessions + tokens ; **OAuth Discord** (colle au thème) ou email | multijoueur |
| Mod Minecraft | **Fabric 26.1.2** (comme Aegis), client HTTP vers l'API | pont MC |
| Infra | **Docker Compose** sur `.230`, **nginx** reverse-proxy, exposition via **pont WireGuard VPS** (`tycoon.epicube.ch`) | comme `mc.epicube.ch` |
| CI/Build | scripts npm + lint + tests ; migrations Drizzle | qualité |

---

## 3. Structure du monorepo

```
minetycoon/
├─ package.json                 # workspaces (npm/pnpm)
├─ docs/                        # GAME_DESIGN.md, PRODUCTION_PLAN.md, ADRs
├─ packages/
│  └─ shared/                   # ★ logique partagée client↔serveur (TS)
│     ├─ data/                  #   blocks.json, pickaxes.json, recipes.json, vehicles.json...
│     ├─ formulas/              #   miningTime(), offlineCatchup(), economy()
│     └─ types/                 #   types partagés (Inventory, Shipment, ...)
├─ apps/
│  ├─ web/                      # React + Vite + Three.js (suit DESIGN.md)
│  │  ├─ src/components/        #   UI (Discord design)
│  │  ├─ src/three/             #   BlockScene, crack overlay, resource-pack loader
│  │  ├─ src/state/             #   Zustand store, sync serveur
│  │  └─ src/design/            #   tokens.css dérivés de DESIGN.md
│  └─ server/                   # Fastify + Drizzle + BullMQ
│     ├─ src/sim/               #   moteur autoritaire (tick, offline, prod)
│     ├─ src/api/               #   routes REST + WS
│     ├─ src/db/                #   schéma Drizzle + migrations
│     ├─ src/jobs/              #   timers d'expédition / livraison
│     └─ src/bridge/            #   endpoints du pont Minecraft (sécurisés)
├─ mod/                         # mod Fabric "Cargo Depot" (Java)
└─ ops/
   ├─ docker-compose.yml        # postgres, redis, server, web(nginx)
   ├─ nginx/                    # vhosts
   └─ deploy.sh                 # build + push vers .230
```

---

## 4. Modèle de données (Postgres — esquisse)

```
players(id, discord_id, email, display_name, created_at)
sessions(token, player_id, expires_at)
mc_links(player_id, mc_uuid, mc_name, linked_at)          -- liaison compte MC
saves(player_id PK, coins, prestige, updated_at, last_seen)
inventory(player_id, block_id, qty)                       -- ressources possédées
upgrades(player_id, pickaxe_tier, efficiency, haste, ...)
buildings(id, player_id, type, x, y, level)               -- base building
workers(id, player_id, role, skill, happiness, housing_id)
factories(id, player_id, recipe_id, level, workers, energy)
vehicles(id, player_id, type, count, capacity, speed, fuel)
shipments(id, player_id, vehicle_type, route, payload_json,
          depart_at, arrive_at, status)                   -- timers IRL
deliveries(id, player_id, mc_uuid, payload_json,
           ready_at, claimed_qty, status)                 -- côté MC
events_log(...)                                           -- audit / anti-triche
```

Règle d'or : **aucune quantité de ressource n'est écrite depuis une requête client** sans passer par la
sim autoritaire.

---

## 5. Simulation autoritaire

- **Tick serveur** (ex. 1 Hz par joueur actif, ou calcul à la demande) : production des foreuses, usines,
  output des employés × multiplicateur de qualité de vie.
- **Rattrapage hors-ligne** : à la reconnexion, `offlineCatchup(save, now - last_seen)` calcule la prod
  accumulée (avec plafond configurable). Pur, testable, dans `shared/formulas`.
- **Minage manuel** : le clic est envoyé au serveur (batch/debounce) qui applique `miningTime()` (formule
  Minecraft exacte) et crédite l'inventaire. Le client prédit pour la réactivité, le serveur réconcilie.
- **Expéditions** : à la création, un **job BullMQ** est planifié à `arrive_at` (temps réel) → crée une
  `delivery` prête côté MC. Survit aux redémarrages (Redis persistant).

---

## 6. API (esquisse)

```
POST /auth/discord/callback        -> session
GET  /state                        -> snapshot complet du joueur
WS   /live                         -> push temps réel (prod, livraisons)
POST /mine            {clicks}      -> applique minage (autoritaire)
POST /shop/pickaxe    {tier}        -> achat upgrade
POST /build           {type,x,y}    -> base building
POST /factory         {recipe}      -> usine
POST /ship  {payload, vehicle, route} -> crée une expédition (renvoie arrive_at)
POST /mc/link/start                 -> code à usage unique (affiché dans le web)
--- Pont (clé serveur, pas joueur) ---
POST /bridge/link/confirm  {code, mc_uuid, mc_name}
GET  /bridge/deliveries?mc_uuid=    -> livraisons prêtes
POST /bridge/deliveries/claim {id, qty} -> décrémente au fur et à mesure
```

---

## 7. Le pont Minecraft (protocole)

1. **Liaison** : web → `POST /mc/link/start` → code. En jeu : `/cargo link <code>` → le mod appelle
   `/bridge/link/confirm` (clé serveur) → `mc_links` rempli.
2. **Réception** : le bloc **Dépôt** posé → le mod interroge `/bridge/deliveries` périodiquement pour le
   `mc_uuid` lié → matérialise des coffres dans un rayon, **progressivement** (claim incrémental via
   `/bridge/deliveries/claim`), avec délai entre l'arrivée logistique et le remplissage en jeu.
3. **Sécurité** : le mod s'authentifie avec une **clé serveur** (pas une clé joueur) ; le backend ne livre
   que ce qui a réellement été expédié et arrivé. Idempotence des claims (pas de double-réception).

---

## 8. Sécurité & anti-triche (production)

- Backend autoritaire ; le client ne fixe jamais les quantités.
- Tokens de session signés (httpOnly), rotation ; clé serveur séparée pour le pont.
- **Rate limiting** (clics, achats) + détection d'anomalies (clics/s impossibles) → events_log.
- **Plafonds de volume** d'export + **coût logistique indexé sur la valeur Minecraft** (équilibrage éco).
- Les **délais IRL** = garde-fou structurel anti-spam.
- Validation stricte des entrées (zod) ; idempotence des opérations sensibles (claims).

---

## 9. Frontend (suivre DESIGN.md)

- **Tokens** Discord → `src/design/tokens.css` : `--canvas:#0a0d3a`, `--primary:#5865f2`,
  `--green:#35ed7e`, `--magenta:#ec48bd`, rayons (12/16/40px), polices Space Grotesk (display 700/800) +
  Inter (body). Pas d'ombres : profondeur par couleur/gradient/rayon.
- **Layout** : shell type app (sidebar nav indigo, canvas central avec le bloc 3D, panneaux cards
  `surface-indigo`/`magenta`). CTA fort en **vert**, le reste en **Blurple**.
- **Three.js** (`src/three`) : `BlockScene` (cube 6 faces, auto-rotation), overlay de fissures
  (`destroy_stage_0..9`), particules à la casse. **Resource-pack loader** : import d'un `.zip` (ou du
  dossier `.minecraft/...`) côté navigateur (JSZip), extraction `assets/minecraft/textures/block/*.png` →
  textures (NearestFilter, sRGB). Fallback couleur par rareté. → **les textures restent la copie locale du
  joueur**, jamais redistribuées.
- **State** : Zustand miroir du snapshot serveur ; TanStack Query + WS pour la synchro.

### 9.1 Responsive & mobile (prérequis)
- **Mobile-first, jouable au navigateur du téléphone.** Le bloc 3D et toute l'UI s'adaptent de 320px à
  desktop (ladder de breakpoints du `DESIGN.md` : <768 mobile, 768–1023 tablette, ≥1280 desktop).
- **Contrôles tactiles** : **tap = un coup de minage** ; appui maintenu = minage continu (temps MC) ;
  zones de tap ≥44px ; pas de hover requis (tout en clic/tap).
- **Layout adaptatif** : desktop = bloc central + panneaux latéraux (inventaire/boutique) ; mobile =
  bloc plein écran + **panneaux en onglets/bottom-sheet** (nav du bas), nav qui se replie en hamburger.
- **Three.js mobile** : `pixelRatio` plafonné, scène légère, perfs ménagées (≤60 fps, batterie) ;
  `touchstart/touchend` gérés ; orientation portrait et paysage.
- **PWA** (P2+) : installable « comme une app », plein écran, fonctionne en onglet ouvert.
- ✅ Intégré aux critères d'acceptation de **P1** : jouable et fluide sur un navigateur mobile (Chrome/Safari).

---

## 10. DevOps / déploiement sur .230

- **Docker Compose** : `postgres`, `redis`, `server` (Fastify), `web` (nginx servant le `dist` Vite),
  `caddy/nginx` reverse-proxy.
- **Exposition externe** : ajouter un vhost sur le **VPS** (`tycoon.epicube.ch`) qui forward vers `.230`
  via le tunnel WireGuard (même schéma que `mc.epicube.ch` / `status.epicube.ch`).
- **Config** : `.env` (DB, Redis, secrets OAuth, clé serveur du pont). Jamais commités.
- **Migrations** : Drizzle (`drizzle-kit`), appliquées au déploiement.
- **Sauvegardes** : `pg_dump` quotidien (cron) + rétention.
- **CI** : lint + typecheck + tests sur push ; build images ; `deploy.sh` (build local → images → .230).
- **Observabilité** : logs structurés (pino), `/health`, métriques basiques.

---

## 11. Qualité & conventions

- TypeScript strict partout ; ESLint + Prettier ; zod pour la validation runtime.
- Tests : **unitaires** sur `shared/formulas` (miningTime, offlineCatchup, économie) — critiques ;
  **intégration** API ; **e2e** léger (Playwright) sur la boucle de minage.
- ADRs (Architecture Decision Records) dans `docs/adr/` pour les choix structurants.

---

## 12. Feuille de route de production (phases livrables)

> Chaque phase : périmètre · tâches clés · **critères d'acceptation**.

### P0 — Fondations (socle)
- Monorepo workspaces ; `shared` (blocks.json + `miningTime()`), CI, schéma DB de base, auth Discord,
  squelette déploiement (web+server+db sur .230 exposé en `tycoon.epicube.ch`).
- ✅ *Accept.* : se connecter, voir un `/state` vide persistant, page servie en HTTPS via le pont.

### P1 — Clicker MVP (autoritaire)
- Bloc 3D + textures (resource pack), clic→minage au temps MC, rareté, inventaire, monnaie, achat de
  pioches ; minage validé serveur ; UI Discord.
- ✅ *Accept.* : miner casse le bloc au bon temps, l'inventaire/monnaie persistent serveur, anti-triche
  basique (le client ne peut pas s'auto-créditer).

### P2 — Automatisation & idle
- Machines/foreuses, enchantements, **progression hors-ligne** (rattrapage plafonné).
- ✅ *Accept.* : revenir après X h crédite la prod attendue, sans dépasser le plafond.

### P3 — Gestion
- Employés (recrutement/spécialisation), logement (plafond pop), qualité de vie → productivité, base
  building (grille).
- ✅ *Accept.* : QoL basse fait chuter la prod ; construire des logements augmente la pop max.

### P4 — Usines / raffinage
- Recettes data-driven (cobblestone→stone…) couvrant le graphe Minecraft ; chaînes de prod, énergie.
- ✅ *Accept.* : une chaîne brut→raffiné produit un bien à plus forte valeur, énergie limitante.

### P5 — Logistique (web)
- Véhicules, routes/ports (slots limités), carburant, **expéditions avec délais réels**, upgrades.
- ✅ *Accept.* : créer une expédition réserve un véhicule, consomme carburant, arrive après le délai réel.

### P6 — Pont Minecraft
- Mod Fabric **Dépôt** + `/cargo link` + polling + livraison progressive en coffres.
- ✅ *Accept.* : une marchandise expédiée sur le web arrive en jeu après le délai et remplit des coffres
  sans duplication.

### P7 — Durcissement
- Anti-triche avancé, équilibrage économique (indexé valeur MC), tests de charge, polish, sauvegardes.
- ✅ *Accept.* : économie tenue sur plusieurs jours ; pas d'exploit de duplication ; restauration testée.

---

## 13. Risques & parades
- **Équilibrage idle** (éco qui tient sur jours) → simulateur de balance + courbes paramétrables tôt.
- **Sécurité du pont** (vrais items) → backend autoritaire + idempotence + plafonds + délais.
- **Périmètre multijoueur** → multi-tenant dès P0 (player_id partout), pas de rétro-fit.
- **Couvrir tous les blocs** → pipeline de données (générer blocks.json depuis les données du jeu) plutôt
  qu'à la main.

---

## 14. Prochaine action concrète
Le projet **MVP (P1)** est déjà initialisé : `apps/web` (Vite+React) avec `DESIGN.md` et les données de
blocs. Étapes immédiates pour livrer P1 :
1. Restructurer en monorepo (`packages/shared`, `apps/web`, `apps/server`).
2. `shared` : `blocks.json` + `miningTime()` (formule MC) testée.
3. `web` : tokens Discord + `BlockScene` Three.js + loader resource pack + boucle de minage.
4. `server` : auth + `/state` + `/mine` autoritaire + Postgres.
5. Déploiement `.230` + `tycoon.epicube.ch`.
