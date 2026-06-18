# Application 1 — État actuel de Mine Tycoon

État au **2026-06-16**. Mine Tycoon est un jeu web de gestion (thème Minecraft) hébergé sur
https://tycoon.epicube.ch (alias intra.epicube.ch), multijoueur, server-authoritative.

## Identité du jeu
Hybride **factory + business sim + colony sim** : miner des blocs Minecraft (3D, tap + machines/employés)
→ les stocker (capacité finie) → les vendre sur un marché dynamique → payer des charges quotidiennes →
gérer une main-d'œuvre qui peut faire grève → encaisser des événements aléatoires → emprunter/s'endetter.

## Architecture (rappel)
- **Backend** : Fastify ESM (v5) + pg + PostgreSQL 17. Server-authoritative (mutex anti-cheat par joueur,
  rate-limit auth, trustProxy derrière NPM). Lazy accrual (pas de tick global) : `accrue`, `autoMine`,
  `refine`, `farm`, `processShipments` calculés à chaque `buildState`.
- **Frontend** : React + Vite + Three.js + JSZip. Layout « téléphone » (zone de tap à gauche, gestion à
  droite), onglet **Bilan** par défaut.
- **Pont Minecraft** : mod Fabric « Cargo » (MC 26.1.2) — lier compte web ↔ MC, réclamer les livraisons
  comme items réels.
- **Catalogue** : 133 blocs naturels (cubes 4 faces trouvés tels quels dans la nature), 7 zones (mine,
  forêt, désert, océan, montagne, nether, end), raretés + poids d'apparition, dureté ×3.

## Économie (server-authoritative)
- **Production** : machines/employés minent des **blocs** (pas des coins) dans le Sac. `production =
  Σ(machine.base) + workers × WORKER_OUTPUT × workerProdMult`.
- **Argent** : **uniquement** par la vente sur le marché dynamique. `ratePerSec = 0` (pas de revenu passif).
- **Marché** : prix par bien, chute à la vente, remonte (demi-vie 25 min), `base × max(0.12, 1/(1+sat))`.
- **Charges** : débitées **1×/jour réel** à minuit Paris (machines, salaires 180/j, raffineries).
- **Dette** : solde négatif autorisé, +4 %/jour. **Prêts** : 1.5 %/jour, limite de crédit.
- **Grève** : si QoL < 35 %, production des ouvriers à 0.
- **Stockage** : capacité finie (base 4000 + entrepôts), débordement perdu.
- **Événements** : ~50 %/jour, +/− proportionnels au coût quotidien, journal des 12 derniers.

## Systèmes annexes
- **Raffinage/cuisson** : brut → raffiné → cuit (recettes à l'usine).
- **Farm** : champs (cultures), ranchs (élevage), mob farms (drops).
- **Logistique** : véhicules/carburant/expéditions vers le serveur MC.
- **Profil** : config du Pont MC dans les Paramètres, bouton profil en haut à droite.

→ Le mapping détaillé de ces systèmes aux 13 systèmes fondamentaux du genre est dans
[`02-mapping-systemes.md`](02-mapping-systemes.md).
