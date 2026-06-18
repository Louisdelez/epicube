# Système 4 — Ressources & stockage

## Principe
Les ressources **occupent de la place**. La capacité est **finie** → le débordement est perdu → il faut
**vendre ou agrandir**. Certaines ressources **périssent**. La rareté de l'espace est aussi importante
que celle de l'argent.

## Fonctionnement
- Capacité de stockage limitée, extensible par achat d'entrepôts.
- Production ajoutée plafonnée à l'espace disponible.
- Variante : nourriture/biens périssables (RimWorld : décomposition à T>0°C ; congélateur = conservation).

## Formule type
```
capacité = base + Σ(entrepôts × capacité_unitaire)
production_ajoutée = min(produite, capacité − stock_actuel)
surplus_perdu = max(0, produite − (capacité − stock_actuel))
```

## Comment les références le font
- **Anno 1800** : un entrepôt plein **bloque la production amont** → calibrer les routes pour éviter le
  surstockage.
- **Frostpunk** : Coal Piles (~500) vs Coal Deposits (~100 000) ; stockage = décision d'infrastructure.
- **RimWorld** : zones de stockage, congélateur prioritaire en biome chaud, nourriture qui pourrit.
- **Capitalism Lab** : équilibrer l'inventaire (assez pour les pointes, pas trop pour ne pas geler le
  capital).

## Piège
Sans limite de stock, l'accumulation infinie casse la tension de gestion : le joueur n'a plus à vendre,
le marché ne régule plus rien.

## Application Mine Tycoon
- ✅ **Déjà en place** : capacité finie (base 4000 + entrepôts crate/depot/silo/hub), débordement
  **perdu**, barre used/cap dans le dashboard. `autoMine` respecte le cap (cape le total à la place
  disponible).
- **Pistes** : ressources périssables (denrées cuites qui se dégradent ?), coût de stockage par type,
  arbitrage « vendre maintenant à bas prix vs stocker en attendant la remontée du marché ».
