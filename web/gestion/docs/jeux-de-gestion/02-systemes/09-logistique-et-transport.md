# Système 9 — Logistique & transport

## Principe
Déplacer les ressources entre sites coûte **temps + argent** (véhicules, carburant, entretien), avec une
**capacité** et un **délai**. La logistique est souvent une tension plus riche que la production brute :
on peut produire abondamment mais ne pas acheminer.

## Fonctionnement
- Modes de transport avec capacité/vitesse/coût distincts.
- Goulot logistique = ressources bloquées malgré la production.
- La disposition spatiale (placement, densité, routes) crée de la profondeur organique.

## Comment les références le font
- **Factorio** : hiérarchie convoyeurs (masse courte distance) → trains (long, 2000 items/wagon) → robots
  (court, flexible). Débits chiffrés par tier.
- **Cities: Skylines** : le **trafic est LE défi central**. Bottlenecks logistiques > limites de
  production. Séparer flux résidentiel/marchandises.
- **Transport Tycoon** : la logistique EST le jeu ; cargodist route chaque cargo vers sa destination.
- **Tropico** : les Teamsters (1 bureau/usine) = système nerveux ; distance critique.

## Formule type
```
débit_ligne = min(capacité_véhicule × fréquence, production_source)
coût_logistique = entretien_véhicules + carburant × distance
```

## Piège
Sous-estimer la logistique → ressources bloquées, production gaspillée. Mais l'over-complexité
(signalisation Factorio) est une barrière d'entrée.

## Application Mine Tycoon
- ✅ **Partiel** : P5 logistique (véhicules/carburant/shipments) pour expédier des biens vers le serveur MC.
- **Pistes** :
  - **Voies d'acheminement à capacité limitée** (convoyeurs/rails/portails MC) : produire vite mais
    transporter lentement = goulot visible (Factorio/Cities).
  - **Routage dynamique** (cargodist) : router les ressources vers les meilleurs marchés du moment.
  - Feedback visuel des flux (convoyeurs animés) comme récompense.
