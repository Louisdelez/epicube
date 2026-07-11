# 🎯 Pitch & Pacte

## Le pitch en une page

Au commencement, il n'y avait qu'**un seul monde cubique**. Puis vint la **Grande Scission** : une déchirure dans la trame de la réalité fendit le monde en deux et projeta les moitiés aux deux bouts du **Vide**. D'un côté, **Genesis** — la moitié restée fertile, paisible, fidèle aux vieilles lois de la nature. De l'autre, **Nova** — la moitié frappée par la Scission, dont la matière s'est mise à bouillonner, à muter, à inventer des biomes et des créatures que nul n'avait vus.

Entre les deux s'étend la **Déchirure** : une cicatrice d'espace instable qui broie tout ce qui tente de la franchir d'un seul élan. Pendant longtemps, les deux mondes se crurent seuls. Jusqu'à ce que les survivants bâtissent, en plein Vide, une station-relais capable de **threader** la Déchirure par des couloirs calculés au temps près : **Orbita**.

Aujourd'hui, Orbita est le **cœur battant du Cosmos**. Spatioport, douane, banque, salle de contrôle : c'est par elle que transite **chaque caisse, chaque lingot, chaque sac de blé** échangé entre Genesis et Nova. On n'y marche pas — on s'y connecte. Et celui qui apprend à manœuvrer ses convois, à payer ses droits de passage et à attendre ses **fenêtres de transfert** devient un **Régisseur** : un maître du fret entre les mondes.

> **Tu débarques sur Genesis. Tu pars explorer Nova. Et tu fais fortune en orchestrant, depuis Orbita, le commerce que le Vide rend impossible à quiconque sauf à toi.**

## Le pacte avec le joueur (la promesse)

Un univers tient si chaque joueur sait **ce qu'on lui promet** et que le jeu **tient parole**. Voici le pacte du Cosmos Epicube :

1. **« Tu arrives chez toi. »** Le premier monde foulé est toujours Genesis — un monde vanilla, lisible, rassurant. Pas de surcharge de mods à l'arrivée. *(Technique : on se connecte à `genesis.epicube.ch` avec le pack **Léger** ; `mc.epicube.ch` reste un alias par défaut qui vise Genesis.)*
2. **« L'ailleurs est à une balise. »** Nova, l'extraordinaire, n'est jamais qu'une **balise** plus loin : on cale son cap sur `nova.epicube.ch` (avec le pack **Complet**), et le retour, c'est `genesis.epicube.ch`. Chaque monde a sa balise d'arrivée — son adresse. *(Technique : forced-hosts Velocity, une adresse par monde ; deux modpacks séparés, Léger pour Genesis, Complet pour Nova.)*
3. **« Tes deux vies sont un seul empire. »** Ce que tu produis sur un monde peut servir l'autre — mais **jamais par magie directe** : toujours par Orbita, avec sa logistique, ses délais, ses taxes. La friction est le jeu. *(Technique : le transport ne passe que par l'API d'Orbita ; aucun lien serveur↔serveur.)*
4. **« Le temps a un prix, l'or aussi. »** Un convoi met des heures réelles à arriver et coûte de l'or. Anticiper, c'est gagner. *(Technique : `transitSec` = délai mur-horloge ; `GOLD_PER_CONVOY` = taxe.)*
5. **« Rien n'est gratuit, rien n'est triché. »** Orbita est l'autorité : elle valide, facture, achemine. On ne contourne pas la station. *(Technique : serveur autoritaire, clé `CARGO_KEY`, claims atomiques.)*

## Le ton en trois mots

**Spatial. Logistique. Habité.** On parle de manifestes, de fenêtres de tir, de quais d'amarrage et de droits de passage — mais avec chaleur, comme un vieux contrôleur aérien qui connaît chaque pilote par son prénom. Voir [`../06-identite/02-voix-et-ton.md`](../06-identite/02-voix-et-ton.md).

## Boucle de jeu fondatrice

```
Produire sur Genesis  ──┐
                        ├─►  Déposer au Dépôt  ─►  Orbita met en orbite (fenêtre + taxe)  ─►  Recevoir sur Nova
Produire sur Nova    ──┘                                                                         (et inversement)
                                         ▲
                                         └── tout passe par ORBITA, jamais en direct
```

Tu es à la fois **colon** (Genesis), **explorateur** (Nova) et **régisseur** (Orbita). Le génie de l'univers, c'est que ces trois rôles ne se rejoignent **que** dans le commerce orchestré depuis la station.
