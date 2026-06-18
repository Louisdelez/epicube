# Équilibrage 1 — Sinks & faucets (le théorème central)

## Le vocabulaire
- **Faucet (robinet/source)** : tout ce qui **ajoute** une ressource à l'économie (production, vente,
  contrat, subvention, prêt, butin).
- **Sink (puits/drain)** : tout ce qui **retire** une ressource (charges, salaires, entretien, taxes,
  intérêts, achats, pertes).

## Le théorème
> Faucets et sinks doivent **s'équilibrer** sur la durée. Trop de faucet → **inflation** (ressources
> abondantes, jeu trivial). Trop de sink → **pénurie/blocage** (le joueur ne peut rien faire, frustration).

## La loi du joueur optimisateur
Les joueurs **optimisent toujours vers la facilité** : ils sur-utilisent le meilleur faucet et minimisent
les sinks. Cela casse mécaniquement l'équilibre prévu. Contre-mesures :
- **Soft caps** (plafonds doux) : rendements qui se dégradent au-delà d'un seuil.
- **Rendements décroissants** : chaque unité supplémentaire rapporte moins.
- **Coûts/taxes croissants** : chaque expansion coûte plus que la précédente.

## Soft sink vs hard sink
- **Soft sink** : la valeur est **transférée**, pas détruite (revente d'un actif — on récupère une partie).
- **Hard sink** : la valeur est **détruite** (entretien, taxe, intérêt, péremption).

> Un jeu sain a de **vrais hard sinks**, sinon les ressources s'accumulent indéfiniment. Le marché
> dynamique est un hard sink déguisé : vendre détruit de la valeur unitaire (le prix chute).

## Comment les références le font
- **Factorio** : pure conversion — chaque ressource consommée est un sink, chaque machine un faucet. Pas
  de monnaie à équilibrer, mais des débits.
- **Anno / Victoria 3** : la consommation de la population est le hard sink principal qui absorbe la
  production.
- **Transport Tycoon** : échoue partiellement (sinks insuffisants en fin de partie → argent infini) ;
  OpenTTD corrige avec la maintenance d'infrastructure (N^1.5).

## Application Mine Tycoon
**Faucets actuels** : vente de blocs/biens, contrats (événements +), prêts, filons (événements +).
**Sinks actuels** : upkeep machines (par jour), salaires (180/j), upkeep raffineries, intérêts dette
(4 %/j) et prêt (1.5 %/j), amendes/accidents/coupures (événements −), perte par débordement de stockage,
**chute du prix de marché à la vente** (hard sink déguisé).

→ Vérifier régulièrement que la **somme des sinks scale avec la taille** au moins aussi vite que les
faucets. Voir [`03-anti-runaway-et-inflation.md`](03-anti-runaway-et-inflation.md).

---
*Sources : [Lost Garden — Value chains](https://lostgarden.com/2021/12/12/value-chains/),
[Machinations.io — game economy](https://machinations.io/articles/what-is-game-economy-design),
[Medium — Designing Game Economies](https://medium.com/@msahinn21/designing-game-economies-inflation-resource-management-and-balance-fa1e6c894670).*
