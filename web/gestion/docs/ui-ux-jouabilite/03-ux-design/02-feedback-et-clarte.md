# UX 2 — Feedback & clarté

## Le feedback : confirmer chaque action
Toute action doit produire une **réponse perceptible** (Nielsen #1, loi de Doherty). Sinon le joueur doute (« a-t-il pris en compte mon clic ? »). Règles :
- **Réponse < 100 ms** (perception causale ; au-delà, l'action semble « flottante »).
- **Feedback en couches** (visuel + son + chiffre) — la richesse vient du cumul (voir [`../04-game-feel-juice/`](../04-game-feel-juice/01-juice-fondamentaux.md)).
- **Asymétrie positive** : sur-célébrer le succès (animation), sous-communiquer l'échec (sobre, sans drame — Candy Crush n'a quasi aucun son négatif).

## Le feedback émergent (montrer la cause, pas le symptôme)
La leçon des jeux de gestion : ne pas afficher « production -30 % » mais **pourquoi**. Une machine qui fume (surchauffe), un convoyeur saturé qui ralentit, un ouvrier qui se plaint. Le **piège n°1 = l'opacité causale** (Satisfactory : machine à 30 %, amont ou aval ?). → toujours indiquer la **cause** et idéalement l'**action** corrective.

## Télégraphie (annoncer ce qui arrive)
Annoncer le danger **avant** qu'il frappe (Hades : overlay blanc ; Frostpunk : ligne temporelle ; Nintendo : musique adaptative). En gestion : timer qui passe orange→rouge dans ses derniers 20 %, crise annoncée à l'avance. → anxiété d'anticipation **sans injustice**.

## Les alertes graduées (≤ 3 niveaux)
| Niveau | Usage | Forme |
|---|---|---|
| **Critique (rouge)** | panne, dette critique, stock épuisé | notification proéminente + son + badge persistant + **bouton d'action directe** |
| **Attention (orange)** | sous-optimal, stock bas, tendance négative | badge discret dans le panneau d'alertes |
| **Info (vert)** | palier atteint, record, objectif complété | flash bref non persistant |

Au-delà de 3 niveaux, la hiérarchie disparaît. **Une alerte rouge ne doit jamais être silencieuse.** Chaque alerte mène **directement** à la source (le joueur ne cherche jamais le problème).

## La « to-do list implicite »
Le joueur ne doit **jamais être bloqué à ne rien faire** : toujours 2-3 choses proches d'être débloquées, visibles (idle games). Surbrillance du bouton le plus rentable disponible.

## Application à Mine Tycoon
**État actuel** : combat-text au tap, drop `+N` coloré, bannières offline/événement, alerte de grève, bannière de dette graduée (F-H stage 1/2/3), bandeau de crises (F-C). Bonne couverture.
**Pistes** :
- **Bouton d'action directe** sur chaque alerte (grève → onglet Gestion ; stock plein → vendre ; dette → emprunter/vendre).
- Afficher la **cause** des baisses (production réduite → « panne temporaire » / « grève » / « concurrence sur ce bien »).
- **Télégraphier** les crises majeures (déjà fait pour krach/boom F-C ; étendre aux pannes).
- **Alerte stockage plein** explicite (les blocs minés sont perdus — actuellement seulement affiché en passif dans le Bilan).
- Surbrillance du **meilleur achat disponible** (glow doré).
