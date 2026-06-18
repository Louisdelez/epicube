# Équilibrage 3 — Anti-runaway & anti-inflation

## Le problème du runaway
Le **runaway** (emballement) est le piège n°1 du genre : passé un seuil, le joueur gagne tellement que
plus aucune décision n'a d'enjeu. C'est l'effondrement de la tension à mi-partie (Transport Tycoon,
Tropico, Anno, Cities). L'**inflation** en est la forme monétaire (trop de monnaie en circulation).

## Les 5 leviers anti-runaway

### 1. Marché dynamique (offre/demande)
Vendre baisse le prix → impossible de dumper une ressource à l'infini. Le faucet « vente » s'auto-limite.
→ [`../02-systemes/03-marche-offre-demande.md`](../02-systemes/03-marche-offre-demande.md).

### 2. Charges qui scalent avec la taille
Maintenance, salaires, entretien proportionnels au nombre d'unités. OpenTTD : maintenance N^1.5 (doubler
le réseau coûte +280 %). → le sink suit le faucet.

### 3. Besoins/coûts qui croissent avec la prospérité
Anno : plus de population = plus de besoins. La croissance **génère ses propres contraintes** (rétroaction
négative). → [`../02-systemes/12-boucles-de-retroaction.md`](../02-systemes/12-boucles-de-retroaction.md).

### 4. Événements qui ponctionnent ∝ la richesse
RimWorld : les raids scalent avec le wealth. Le succès attire les menaces. Empêche d'accumuler sans risque.

### 5. Soft caps & rendements décroissants
Plafonds doux sur la production, le marché, la main-d'œuvre. Victoria 3 : économies d'échelle plafonnées
à +20 %.

## Le test du runaway
> Simuler une partie « optimale » et tracer la courbe de **trésorerie nette/jour**. Si elle croît de façon
> **exponentielle** sans plafonner, il y a un runaway. Elle devrait croître puis **se tasser** (sigmoïde),
> forçant le joueur à débloquer de nouveaux systèmes pour continuer.

## L'inflation comme outil (pas seulement un bug)
Capitalism Lab utilise l'inflation **stratégiquement** : elle érode la valeur réelle de la dette
(emprunter en boom, rembourser en inflation = levier réel). Bien dosée, l'inflation est une mécanique, pas
un défaut.

## Application Mine Tycoon
- ✅ Tous les leviers 1-2-4 sont en place (marché dynamique, charges/jour qui scalent, événements ∝ coût
  quotidien).
- **À renforcer** : levier 3 (besoins de population croissants) et 5 (soft caps explicites). Faire le
  **test du runaway** en headless : laisser tourner une partie optimisée et vérifier que la trésorerie
  ne diverge pas.
