# Victoria 3

## Fiche d'identité

| Attribut | Valeur |
|---|---|
| **Développeur / Éditeur** | Paradox Development Studio / Paradox |
| **Sortie** | 25 octobre 2022 |
| **Période** | 1836 – 1936 |
| **Genre** | Grand stratégie, simulation historique |
| **Cœur** | **Économie entièrement simulée**, boucle fermée |

Successeur de Victoria II. Remplace le combat manuel par une résolution automatique pour concentrer la profondeur sur l'économie : prix par offre/demande bien par bien, salaires dynamiques par profession, démographie qui en découle. **Le modèle économique le plus profond du genre.**

---

## Concept & boucle de gameplay

```
CONSTRUIRE des bâtiments → EMPLOYER des POPs → PRODUIRE
→ VENDRE sur le marché (prix dynamique) → PROFITS → SALAIRES → SoL
→ TAXES → BUDGET → CONSTRUIRE davantage (boucle)
```

En parallèle, les POPs enrichis changent de profession, de strate, d'opinion → modifient les factions, les lois, donc les règles du jeu. **Tick hebdomadaire** : marché recalcule les prix, bâtiments paient salaires, POPs consomment, budget encaisse.

---

## Systèmes de gestion détaillés

### Marché & formation des prix

```
Prix = base × [1 + 0,75 × clamp((ACHATS − VENTES)/min(ACHATS,VENTES), ±1)]
```

Fourchette **25 % à 175 %** du prix de base. Ordres de vente = production + imports. Ordres d'achat = conso POPs + intrants + exports. **Pénurie** (achats ≥ 2× ventes) : malus throughput -5 % puis -1 %/jour jusqu'à **-75 %**. **MAPI** (Market Access Price Impact, base 75 %) : `Prix local = MAPI × national + (1-MAPI) × État`. Biens locaux (Services, Transport, Électricité) toujours 100 % prix d'État.

Exemples de prix de base : Grain/Bois/Tissu £20, Vêtements/Meubles/Charbon £30, Fer/Outils £40, Acier £50, Automobiles £100, Beaux-arts £200, Or £100 (fixe).

### POPs & Niveau de Vie

POP = ensemble partageant profession/culture/religion/lieu. **3 strates** : Inférieure (ouvriers, paysans, SoL attendu 5), Moyenne (ingénieurs, bureaucrates, 10), Supérieure (aristocrates, capitalistes, 15). **15 professions**, chacune avec multiplicateur salarial et groupe d'intérêt préféré.

**Qualifications** : % d'un POP capable d'une profession, progressent selon alphabétisation/richesse. Un POP non qualifié ne peut être embauché. Discrimination bloque la mobilité.

**SoL** (1-99, 10 paliers) : Dénuement (1-4) → Opulent (60+). SoL = richesse du POP. Si revenu > 102 % du panier supérieur → richesse monte. Effets démographiques : famine si SoL<5, baisse mortalité 5-15, baisse natalité 10-25 (transition démographique modélisée). Effets politiques : SoL ↑ → +3 % loyalistes ; SoL ↓ → +3 % radicaux ; chaque niveau sous l'attendu → +0,2 % radicalisme/mois.

### Bâtiments (producteurs, employeurs, salariés)

Emploient des POPs, consomment des intrants, produisent, paient des salaires, distribuent des dividendes. **Throughput** : +1 %/niveau du même bâtiment (max +20 %), -75 % si pénurie. **Méthodes de production** (basique → mécanisée → électrique) modifient personnel/intrants/extrants. **Salaire dynamique** : rentable + postes vacants → hausse salaires ; déficitaire → baisse puis licenciements. **Compétition salariale** entre bâtiments du même État.

### Taxes & budget

Sources : taxes conso (15-35 %), foncières, par habitant, sur le revenu, sur dividendes, tarifs, frappe monétaire. Dépenses : construction, salaires gouv/militaires, entretien, welfare, subventions, intérêts. **Crédit** : `Réserves + 100K + 50 % PIB`. Taux base **20 %**, -2 %/tech bancaire, -50 % grande puissance → ~8 %. **Déficit valide si croissance PIB > intérêt.** Faillite : efface la dette mais pénalités 10 ans. **Pool d'investissement** (séparé du budget, alimenté par dividendes, ×3 pour PIB <50M).

### Commerce international

Routes commerciales (import/export d'un bien). **Avantage commercial** (base 100, +2/% production mondiale) : à 100 % = +25 % prix. Convois (clippers/steamers). Tarifs sur le **prix de base** (évite les boucles explosives). Unions douanières, embargos, ports de traité.

### Construction (goulot central)

**Facteur limitant de toute croissance.** Capacité de base +10/semaine, augmentée en construisant des **secteurs de construction** (dépendance récursive). Consomme bois/tissu (base) ou fer/acier/verre/explosifs (avancé). Points non utilisés = perdus. **Stratégie mid-game** : investir massivement dans les secteurs de construction d'abord (rendement croissant).

### Politique, lois, groupes d'intérêt

6-8 **groupes d'intérêt** (Propriétaires Terriens, Industrialistes, Petits Bourgeois, Syndicats, Forces Armées, Intelligentsia, Dévots, Ruraux). **Clout** = puissance politique. Gouvernement = 2-3 groupes au Clout le plus élevé. Approbation -100/+100 (< -50 = risque guerre civile). **Lois** votées en 3 phases de 100 jours (3 blocages = échec, 2 ans avant re-proposition). Catégories : Système économique (Laissez-Faire → Planifié), Commerce, Fiscalité, Réforme agraire, Droits du travail, Droits des femmes (+15 % main-d'œuvre), Esclavage.

---

## Équilibrage & difficulté

Pas de simplification selon la difficulté (complexité économique intacte). Tensions délibérément non résolues : croissance vs stabilité, taxes élevées vs croissance privée, protection vs spécialisation, industrialisation vs factions. Courbe abrupte (premières parties pour comprendre).

---

## Pourquoi ça marche (économie de bout en bout)

1. **Modèle comptable fermé (Stock-Flow Consistent)** : chaque livre a une source et une destination. 7 sources / 4 puits / 4 éponges (réserves, dette, pools, SoL).
2. **Boucles de rétroaction** : négative (prix élevé → nouveaux bâtiments → offre ↑ → prix ↓) + positive (construction → capacité → bâtiments → taxes → construction) + humaine (SoL → qualifications → professions → salaires).
3. **L'économie génère de l'histoire** : révolution ouvrière car salaires stagnants pendant que le SoL attendu monte avec l'alphabétisation.

---

## Forces & faiblesses

**Forces** : simulation économique la plus profonde du genre, cohérence systémique, réactivité aux décisions, profondeur narrative émergente, rejouabilité.

**Faiblesses** : **lisibilité catastrophique au départ** (pourquoi un bâtiment est non rentable ?), trop d'abstraction (MAPI), interface qui ne suit pas la simulation, guerre sous-développée, explosions de croissance fin de partie, coût élevé en DLC.

---

## Leçons transférables pour Mine Tycoon

1. **Marché par bien avec prix dynamique** (chaque ressource son prix ; surproduction → chute ; fourchette 40-200 %).
2. **Bâtiments = producteurs** (intrants/extrants/salaires) ; rentabilité = prix sortie − coût entrées − salaires.
3. **Salaires dynamiques attractifs** : atelier rentable attire les ouvriers ; salaire = vitesse de production (mode idle).
4. **Besoins hiérarchiques des "POPs"** → demande endogène croissante (villages/serveur MC qui montent en niveau).
5. **Construction comme goulot intentionnel** (investir dans la capacité de construction d'abord).
6. **Dette + taux dynamique** pour financer l'expansion (croissance > intérêt).
7. **Groupes d'intérêt → guildes** (Mineurs, Forgerons, Marchands) aux intérêts contradictoires.
8. **Taxes sur le prix de BASE** (stabilise les recettes malgré la volatilité).

---

*Sources : Victoria 3 Wiki (vic3.paradoxwikis.com), Paradox Dev Diaries (#6, #9, #11, #37, #46), vicky3.guide.*
