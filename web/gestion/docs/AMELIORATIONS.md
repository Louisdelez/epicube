# Audit d'amélioration — Epicube Gestion (2026-06-18)

> Audit recherche + analyse (3 agents : état des lieux, rétention/endgame, engagement/progression). Le jeu a un **socle de production complet** (7 phases + 9 features de profondeur livrées). Ce qui manque n'est **pas plus de systèmes de production** — c'est une **couche méta qui se rejoue**, des **objectifs qui survivent à la satiété**, et des **rituels de retour**.

## Diagnostic (scorecard)

| Critère | Score | Commentaire |
|---|---|---|
| Économie & gestion | 5/5 ✅ | marché dynamique, dette/faillite, 0 argent passif |
| Profondeur des systèmes | 5/5 ✅ | 14 onglets : R&D, contrats, ville, concurrence, ferme, logistique, pont MC |
| **Rétention long terme** | **2/5** ⚠️ | **pas de prestige, pas d'objectifs méta, pas de rituel de retour** |
| **Onboarding / guidage** | **3/5** ⚠️ | coachmark basique ; 14 onglets = risque de paralysie |
| Polish & juice | 4/5 ✅ | UI premium, audio adaptatif, particules |
| Social (multi sous-exploité) | 2/5 ⚠️ | server-authoritative mais 0 leaderboard / comparaison |

**Risque principal identifié** : au mid/late-game, le **mur exponentiel** (coûts ×1.15 > production) rend la progression impossible, et l'absence de couche méta crée un **« content desert »** → churn, quelle que soit la richesse du reste.

---

## Les 12 améliorations (regroupées par paquet, priorisées impact × effort)

### 🟢 Paquet A — Quick wins rétention (effort FAIBLE, impact ÉLEVÉ)
À faire en premier : ROI maximal, réutilise l'existant, peu de risque.

1. **Barre « Prochain objectif » persistante** — toujours afficher le prochain déblocage atteignable + son effet. *Le levier n°1 anti-paralysie sur un jeu à 14 onglets.* (réf. incrementals)
2. **Succès à effet global** — liste de succès qui donnent un **bonus %** (pas que cosmétiques) : « miner 1M blocs », « 10 raffineries », « toutes les techs ». Collectionner devient une stratégie. (réf. Cookie Clicker)
3. **Connexion quotidienne + quêtes du jour/semaine** — récompense de streak + 3 missions rotatives (« vends X minerai », « honore 3 contrats »). *Le rituel de retour qui manque totalement.* (réf. f2p)
4. **Dashboard de fierté / statistiques** — « tu as miné X blocs », records, graphe de croissance ; idéalement **connecté aux vraies stats du serveur Minecraft** via le pont (effet unique). (réf. Minecraft stats)
5. **Leaderboards** — richesse nette / tonnage extrait / vitesse de prestige. *Exploite le multijoueur déjà serveur-authoritative — atout gratuit.* (réf. tycoon f2p)
6. **Événement rare type « filon d'or » (Golden Cookie)** — apparition aléatoire, pulse + son dédié + récompense à ramasser. Crée l'anticipation et une raison de rester actif. (réf. Cookie Clicker)

### 🔵 Paquet B — La fondation endgame (effort MOYEN, impact MAXIMAL long terme)
LE pivot. Sans lui, le mur exponentiel tue la rétention quoi qu'on fasse.

7. **Prestige / « Héritage »** — recommencer au plateau contre une méta-monnaie permanente + petit arbre de bonus. Brise le mur exponentiel, relance la boucle dopamine. 1er reset ressenti ×10–×1000. (réf. AdVenture Capitalist, Melvor, Cookie Clicker)
8. **Voies / factions de prestige** — à chaque reset, choisir une orientation (Industrie / Agro / Tech / Trading) qui réécrit quels arbres explosent → **rejoue ton contenu existant** sans en créer. (réf. Realm Grinder)
9. **Gating de systèmes derrière la méta-progression** — ne pas tout ouvrir tôt ; garder du « neuf » très loin pour toujours avoir un cap. (réf. NGU Idle, Melvor)

### 🟣 Paquet C — Profondeur & confort (effort variable)
10. **Automatisation optionnelle déblocable** — auto-vente sur seuil de prix, auto-collecte d'événements, contrats auto. *Présentée comme récompense de progression* (double QoL + contenu). (réf. Idle Miner, Ratchet & Clank)
11. **Déblocage progressif VISIBLE des onglets** — griser + tooltip « se débloque à … » au lieu de masquer. Réduit la paralysie tout en donnant des caps. (réf. Two Point Hospital)
12. **Personnalisation + modes** — nom d'entreprise / blason / thème de couleur (sentiment de propriété) ; modes chill vs hardcore + réglage de vitesse (accessibilité, élargit l'audience).

---

## Ordre d'exécution conseillé
```
Phase 1 (quick wins)   : #1 Next Goal → #2 Succès → #4 Stats → #3 Daily → #5 Leaderboard → #6 Golden filon
Phase 2 (fondation)    : #7 Prestige → #8 Voies/factions → #9 Gating
Phase 3 (profondeur)   : #10 Automatisation → #11 Déblocage visible → #12 Perso/modes
```

**Message central** : Epicube Gestion est un excellent *simulateur* ; il lui manque la couche *jeu-qui-dure*. Le **prestige (#7-#8)** est le pivot stratégique ; les **quick wins du paquet A** sont le meilleur point de départ (fort impact, faible risque, réutilisent tout l'existant).

*Sources : voir rapports des agents (idle design — Eric Guan, Cookie Clicker, Realm Grinder, Melvor, NGU, Two Point, Minecraft stats, FTUE Nintendo/Kishōtenketsu).*
