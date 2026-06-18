# Plan « Jeu de gestion 100% complet » — Mine Tycoon

Objectif : passer Mine Tycoon de « vrai jeu de gestion » (socle complet) à **jeu de gestion ultra-complet**
en comblant les 7 lacunes de profondeur identifiées dans `docs/jeux-de-gestion/06-application-mine-tycoon/`.

Chaque feature suit le **pattern régulier** du code : constante(s) dans `data.js` (+ miroir `gameData.js`)
→ endpoint + champ d'état dans `server.js` (accrue/buildState) → état + UI dans `App.jsx` (+ CSS).
Migrations DB auto via `ALTER TABLE ... IF NOT EXISTS` dans `initDb()`.

## Les 9 chantiers

| Tag | Feature | Système (réf. doc) | Statut |
|---|---|---|---|
| **F-A** | Compte de résultat + historique + graphes | UX 3 | ✅ déployé+testé |
| **F-B** | Morale & négociation salariale (fin de grève) | Système 5 | ✅ déployé+testé |
| **F-C** | Événements temporaires & crises télégraphiées | Système 7 | ✅ déployé+testé |
| **F-D** | Chaînes de production profondes (multi-étapes + ratios) | Système 2 | ✅ déployé+testé |
| **F-E** | R&D / arbre technologique | Système 8 | ✅ déployé+testé |
| **F-F** | Contrats de marché (commandes à délai) | Système 3/17 | ✅ déployé+testé |
| **F-G** | Demande/population à besoins croissants | Système 10 | ✅ déployé+testé |
| **F-H** | Faillite progressive & rebond | Système 6/14 | ✅ déployé+testé |
| **F-I** | Concurrents IA | Système 13/15 | ✅ déployé+testé |

> **TOUT EST LIVRÉ** (2026-06-16) : 9/9 features en prod sur https://tycoon.epicube.ch, chacune testée e2e.

## Conception détaillée

### F-A — Visibilité financière *(fondation, faible risque)*
- Colonnes `history` (JSONB, 30 derniers jours : `{d, coins, bill, rev, ev}`) + `day_rev` (BIGINT).
- `applyMarketSale` incrémente `day_rev` ; `accrue` clôt le jour (snapshot dans `history`, reset).
- `buildState` renvoie `history` + `dayRev`. UI : compte de résultat décomposé + **sparkline SVG** de trésorerie.

### F-B — Morale unifiée + salaire
- `morale = clamp(QoL_amenities + bonus_salaire + effets_events)`. `wage_level` (0.6–2.0) réglé par le joueur :
  module la masse salariale **et** la morale. Grève si `morale < seuil`, résolue par confort **ou** salaire.
- Endpoint `/api/wage`. UI : curseur salaire + jauge morale (Gestion).

### F-C — Événements temporaires
- `timed_events` (JSONB) : `{type, mult/effect, until}`. Types : krach/boom marché (mult prix global),
  panne machine (prod réduite), filon (bonus prod). Appliqués dans `priceFactor`/`productionRate`.
- Télégraphie : `upcoming` (prochaine crise annoncée). UI : bandeau + compteur.

### F-D — Chaînes de production profondes
- Nouveaux paliers : `COMPONENTS` (plaque, engrenage, circuit, manche…) + `PRODUCTS` (outils, équipements,
  rails, mécanismes) à forte valeur. `MANUFACTURE` = recettes **multi-inputs** avec ratios.
- `ASSEMBLERS` (ateliers, distincts des raffineries) avec débit. `manufacture()` lazy consomme les inputs
  selon ratios, produit les outputs ; goulot = input manquant. UI : onglet **Fabrication** (ratios, % util, goulot).

### F-E — R&D / arbre technologique
- `research_points` (généré par `lab` + activité) + `unlocks` (set). `TECH_TREE` à branches
  (Automatisation / Rendement / Logistique / Commerce), coûts croissants, prérequis. Débloque machines,
  recettes, zones, bonus (×prod, ×prix, −charges). Endpoint `/api/research`. UI : onglet **R&D**.

### F-F — Contrats de marché
- Table `contracts` : `{good, qty, unit_price (prime), deadline, penalty, status}`. Génération périodique
  ∝ taille. Endpoints `/api/contract/accept|fulfill`. Honoré → prime ; expiré → pénalité. UI : section Contrats.

### F-G — Demande/population à besoins croissants
- `city_level` + `city_satisfaction`. La ville consomme des biens (demande par tier), monte de niveau si
  servie → débloque contrats/prix supérieurs et exige de nouveaux biens. Lié au pont MC. UI : panneau Ville.

### F-H — Faillite progressive
- Seuils de dette (% du credit_limit) → paliers : avertissement → gel d'achats → **saisie d'actifs** partielle
  → plan de redressement (délai de grâce). Remplace la dette infinie. UI : alertes graduées + écran redressement.

### F-I — Concurrents IA
- `COMPETITORS` simulés : produisent/vendent → **pression à la baisse** sur les prix globaux (saturation de
  fond par bien) ; ouvrent des concessions de zone ; rating de service → part de marché. UI : tableau concurrence.

## Ordre d'exécution
```
1. F-A  (visibilité — base pour équilibrer le reste)
2. F-B  (morale/salaire — complète la main-d'œuvre)
3. F-C  (événements temporaires)
4. F-D  (chaînes profondes — plus gros morceau de profondeur)
5. F-E  (R&D)
6. F-F  (contrats)  →  7. F-G (ville/demande, s'appuie sur F-F)
8. F-H  (faillite progressive)
9. F-I  (concurrents IA)
10. Déploiement + tests e2e sur .230
```

## Validation
- Local : `cd app && npm run build` (front) + `node --check app-server/*.js` (back) après chaque feature.
- Déploiement .230 : build dist → copier dist + app-server → `systemctl restart minetycoon-api` → tests
  curl/psql e2e. Migrations appliquées au démarrage (`initDb`).
