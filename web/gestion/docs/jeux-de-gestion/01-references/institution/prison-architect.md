# Prison Architect

## Fiche d'identité

| Champ | Détail |
|---|---|
| **Développeur** | Introversion Software (Chris Delay & Mark Morris) → Paradox (2019) |
| **Genre** | Simulation / Gestion / Construction |
| **Early Access** | Sept. 2012 – Oct. 2015 ; **release** : 6 octobre 2015 |
| **Metacritic** | 83/100 (PC) |
| **Ventes** | +2 M ; 10,7 M$ en pre-orders alpha |
| **Inspirations** | Theme Hospital, Dungeon Keeper, Dwarf Fortress |

---

## Concept & boucle de gameplay

Directeur d'une prison privée financée par l'État. Tension double : **rentabilité** (subventions, contrats, revenu/détenu) vs **sécurité/humanité** (satisfaire les besoins pour éviter l'émeute).

```
Accepter subvention → Construire → Accueillir détenus
        ↑                                    ↓
Rembourser ← Générer revenus quotidiens ← Gérer besoins/sécurité
        ↑                                    ↓
Débloquer bureaucratie ← Améliorer ← Éviter états d'échec
```

**Philosophie layered** : boucle centrale verrouillée tôt, systèmes empilés mois par mois (débogage isolé).

---

## Systèmes de gestion détaillés

### Construction & zones

**Désignation de zone + objets requis** : une zone devient fonctionnelle seulement si elle remplit ses exigences (Cellule = Lit + Toilette ; Cuisine = Cuisinière + Frigo + Évier ; Cantine = Table de service + Tables). Si un objet manque, la pièce perd sa fonction instantanément (cuisine sans cuisinière = crise alimentaire).

### Besoins des détenus (18+)

Visibles après embauche d'un **psychologue**. Jauges 0-100 : Vessie, Intestins, Sommeil, Nourriture (→ violence rapide), Hygiène, Vêtements (blanchisserie), Confort, Exercice, **Sécurité** (augmente avec gardiens armés !), Liberté, Famille, Loisirs, Environnement, Intimité, Drogues/Alcool (ne se réduisent PAS seuls → programmes). **Suppression** (isolement) : réduit la violence à court terme mais accumule du ressentiment. **Escalade** : contrebande → plaintes → vandalisme → agression → homicide.

### Sécurité & niveaux

| Niveau | Revenu/jour | Comportement |
|---|---|---|
| Minimum | $100 | s'évade plutôt |
| Medium | $150 | violent si besoins non satisfaits |
| Maximum | $250 | volatile, émeutes rapides |
| Protective Custody | $200 | séparation requise |
| Death Row | $200 | exécution |

**Bonus réforme** : récidive faible → jusqu'à +$100/détenu/jour. Déploiement : assigner gardiens, patrouilles, zones par niveau de sécurité.

### Personnel

Ouvrier ($100/j, construction), **Gardien** ($100/j, **seul à ouvrir les portes**), Cuisinier, Médecin, Janitor, Directeur (obligatoire pour la bureaucratie, 1 seul), Chef sécurité, Contremaître (Prison Labour), Psychologue, Comptable, Avocat. Ratios : 1 gardien/8 détenus, 1 cuisinier/20.

### Finances

Revenu/détenu quotidien + **subventions** (avance à l'acceptation + bonus à la complétion, max 2 simultanées) + ateliers (plaques d'immatriculation, lits). Dépenses : salaires (fixes), nourriture, taxes (30/15/1 % selon recherches). **Bureaucratie** : arbre débloqué par le Directeur, branches par personnel spécifique (Finance/Sécurité/Maintenance/Santé/Légal).

### Programmes de réforme & récidive

Travail (forme les détenus en main-d'œuvre), Éducation (Foundation → GED, réduit récidive), Santé mentale (Drug Treatment, Alcoholics Therapy, Spiritual Guidance). Récidive faible → meilleur rating + parole + **bonus financier continu**. Tension : réforme coûte mais rapporte ; punition moins chère mais accumule du ressentiment.

### Émeutes (état d'échec)

Déclencheurs : besoins non satisfaits, gardiens armés tirant, mort d'un chef de gang (émeute garantie). Escalade : 10+ détenus + "temperature" 33 % → émeute généralisée, secteurs rouges. Suppression : Bangup, **Riot Police** (boucliers). Émeute prolongée ~12h = renvoi.

### Chaîne logistique

Nourriture (Livraison → Stockage → Cuisine → Cantine, 1 cuisinier/20), Blanchisserie (linge sale → propre, satisfait Vêtements), Nettoyage (Environnement). **Pannes en cascade** : cuisine insuffisante → file cantine → Nourriture rouge → violence.

---

## Équilibrage & difficulté

3 modes (budget de départ, tempérament population, seuils). **5 conditions d'échec (Sandbox)** : émeute non contrôlée, désastre sécuritaire (20 évasions/jour), faillite (24h pour redresser), négligence criminelle (20 morts/jour), grève. **Bail-out** une fois/partie (recherche Legal Defense). Difficulté **auto-générée** par la complexité (une prison mal conçue crée ses crises). Campagne narrative = tutoriel ; subventions = rails directeurs.

---

## Pourquoi ça marche

1. **Chaque système lisible dans l'espace** (cantine trop petite = files visibles).
2. **Tension risque/récompense naturelle** (max-sécurité = +argent +problèmes).
3. **États d'échec progressifs** (avertissements en cascade).
4. **Subventions = tutoriel déguisé** (bon ordre, rémunéré = scaffolding invisible).
5. **Besoins créent des histoires** (manque d'alcool → trafic ; mort d'un chef → émeute).
6. **Approche layered** (fondations stables).
7. **Réforme vs punition** = vrai dilemme économique ET éthique.

---

## Forces & faiblesses

**Forces** : profondeur systémique, lisibilité spatiale, boucle économique naturelle, rejouabilité, campagne tutoriel, échecs progressifs, moddabilité, éthique intégrée.

**Faiblesses** : courbe abrupte, logistique opaque (pannes difficiles à diagnostiquer), systèmes orphelins (câblage, jardinage), interface non ergonomique, caméra insuffisante, Avocat presque inutile, bugs de pathfinding.

---

## Leçons transférables pour Mine Tycoon

1. **Besoins hiérarchisés** : mineurs avec besoins (nourriture, repos, moral, sécurité) → productivité ↓ → grève → exode ; construire l'infrastructure avant d'expandre.
2. **Subventions/contrats comme rails directeurs** (avance + solde, guident la progression).
3. **États d'échec progressifs** (dette → avertissement → saisie → faillite ; donner du temps).
4. **Chaîne logistique visible** (bloc miné → transport → traitement → vente, interruptible).
5. **Gradation risque/récompense** (niveaux superficiels sûrs vs profonds dangereux mais précieux).
6. **Réforme = investissement long terme** (formation des mineurs réduit accidents).
7. **Personnel spécialisé = déblocage progressif** (géologue → analyse terrain ; chef mineur → équipes avancées) structure l'arbre sans tech tree abstrait.

---

*Sources : Prison Architect Wiki (rooms, needs, grants, staff, riots), Introversion dev logs, Paradox.*
