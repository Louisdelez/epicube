# Application 4 — Checklist « vrai jeu de gestion »

État de Mine Tycoon vis-à-vis des critères du genre (synthèse des 14 jeux de référence). Coché = en place.

## Le socle (non négociable)
- [x] **Aucune création d'argent passive** (tout est conversion/vente, `ratePerSec=0`)
- [x] **Coûts récurrents qui scalent** (charges/jour, salaires, entretien)
- [x] **Marché à offre/demande** (pas de dumping infini, le prix chute à la vente)
- [x] **Ressources à stockage fini** (débordement perdu)
- [x] **Échéances marquantes** (facture journalière à minuit) plutôt que grignotage par seconde

## La tension de gestion
- [x] **Main-d'œuvre avec moral + grève** (QoL, grève si <35 %)
- [x] **Dette + prêts à intérêt** (4 %/j dette, 1.5 %/j prêt, limite de crédit)
- [x] **Événements aléatoires bornés et télégraphiés** (~50 %/j, ∝ coût, journal)
- [x] **Boucles de rétroaction négatives** (anti-runaway : marché, charges, événements)
- [x] **Courbes de coût géométriques** (marges fines, payback)

## L'UX
- [x] **Panneau de contrôle central** (onglet Bilan)
- [x] **Alertes** (dette, grève, offline, événements, combat-text)
- [ ] **Compte de résultat + graphes historiques** *(quick win #1)*

## La profondeur (à approfondir)
- [ ] **Chaînes de production multi-étapes profondes** (ratios/goulots) — *#4*
- [ ] **R&D / arbre technologique** — *#5*
- [ ] **Contrats / demande structurée** — *#6*
- [ ] **Population/débouché à besoins croissants** — *#7*
- [ ] **Faillite progressive (rebond)** — *#8*
- [ ] **Concurrence / PNJ** — *#9*
- [ ] **Négociation sociale (fin de grève par salaire)** — *#2*

## Score
**Socle : 5/5 ✅** — Mine Tycoon est un **vrai jeu de gestion** (pas un idle cheater).
**Tension : 5/5 ✅** — tous les systèmes de tension fondamentaux sont en place.
**UX : 2/3** — manque les graphes/compte de résultat.
**Profondeur : 0/7** — c'est ici que se trouve le potentiel de croissance (voir roadmap).

> Le jeu a un **socle solide et complet**. Les prochaines étapes ne consolident pas le genre (déjà
> acquis) mais ajoutent de la **profondeur** et de la **rejouabilité**. Priorité aux quick wins
> ([`03-roadmap-priorisee.md`](03-roadmap-priorisee.md)).
