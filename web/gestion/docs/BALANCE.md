# Mine Tycoon — Équilibrage façon "vrai jeu de gestion"

Objectif (demande de Louis) : **pas un idle "cheater" Roblox/Fortnite** (argent gratuit infini), mais un
jeu de gestion **dur, complexe, profond**, aligné sur les vrais jeux du genre.

## Recherche : principes des jeux de gestion sérieux
Sources de référence et ce qu'on en retient :

- **Anno (1800/2070)** — chaînes d'approvisionnement, le **revenu est NET** (coûts d'entretien permanents),
  on peut faire **faillite** (solde négatif). La population qui grandit crée de **nouveaux besoins/coûts**
  (boucle de rétroaction négative).
- **Capitalism Lab / Capitalism II** — le business sim le plus profond : **offre & demande**, **prix de
  marché qui fluctuent**, saturer un marché **fait chuter les prix**. Diversification obligatoire.
- **Factorio / Satisfactory** — tout est **conversion de ressources** (jamais d'argent gratuit), goulots
  d'étranglement, ratios de production.
- **Transport Tycoon / OpenTTD / Cities:Skylines** — **frais de fonctionnement** (entretien, salaires,
  carburant) qui drainent en continu, **prêts à intérêt**, budget qui peut devenir négatif.
- **Frostpunk / RimWorld** — rareté, chaque ressource se **consomme**, choix à conséquences.

### Les 5 leviers communs qui rendent un jeu de gestion "dur"
1. **Revenu NET, pas brut** : tout ce qu'on possède coûte de l'entretien en continu.
2. **Pas de dumping infini** : vendre fait baisser le prix (élasticité offre/demande).
3. **Boucles de rétroaction négatives** : grandir crée des coûts (salaires, entretien).
4. **L'échec est possible** : on peut perdre de l'argent, stagner, mal gérer.
5. **Marges fines, amortissements lents** : pas de croissance exponentielle gratuite.

## Implémentation dans Mine Tycoon (alignement)

### 1. Le revenu passif est désormais NET
`netRate = production brute − électricité (machines) − salaires (employés) − carburant (usines)`.
- **Machines** : électricité ≈ 60 % de la production → marge ~40 %, **amortissement 250 s → 7700 s**
  (au lieu de 100–2500 s avant). `MACHINE_UPKEEP`.
- **Employés** : `WORKER_WAGE = 1.4/s` **toujours payé**. Sortie 2.4/s à QoL 100 %, mais 0.96/s à QoL 0 →
  **un employé sous-payé fait PERDRE 0.4/s**. Il faut investir dans logement+confort pour qu'ils soient
  rentables (boucle de gestion).
- **Usines (raffineries)** : carburant `REFINERY_UPKEEP` = drain constant → il faut les **alimenter** en
  marchandises pour qu'elles paient leur coût, sinon perte.
- Le net peut être **négatif** → le solde baisse (planché à 0, pas de dette). Bandeau hors-ligne rouge
  "tes charges ont coûté X".

### 2. Marché dynamique (offre/demande)
Vendre une marchandise fait **chuter son prix** ; il **remonte** avec le temps (demi-vie 25 min).
`prix = base × max(12 %, 1/(1+saturation))`, intégré sur le lot vendu.
- Ex. cobblestone : 50 u → 92 % du tarif, 300 u → 68 %, 1000 u → 43 %, **3000 u → 23 %**.
- Vendre 2× de suite sans attendre → encore moins (marché saturé, par marchandise).
- **Conséquence** : on ne peut plus brader une seule ressource → **diversifier** ce qu'on vend et
  **raffiner** (les biens raffinés ont leur propre marché + valeur de base plus haute). Le Sac affiche
  "marché X %" et la valeur ajustée.

### 3. Suppression des multiplicateurs "cheater"
- Fortune ne multiplie plus le revenu passif (seulement le nombre de drops au minage manuel).
- Plafond hors-ligne réduit 8 h → **4 h**.
- Dureté des blocs ×3 (minage manuel plus consistant).

## Tuning (où ajuster)
- `MACHINE_UPKEEP`, `WORKER_OUTPUT`/`WORKER_WAGE`, `REFINERY_UPKEEP` dans `data.js`.
- `MARKET = { scale, floor, halfLifeMs }` (scale ↑ = marché moins sensible).
- Coûts de base / `growth` des bâtiments pour la pente de progression.

Le tout reste **serveur-autoritaire** (anti-triche), affiché clairement (bilan financier dans Gestion,
net dans la barre du haut, prix de marché dans le Sac).
