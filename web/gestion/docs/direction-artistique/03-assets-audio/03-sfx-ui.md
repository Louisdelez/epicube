# 03 — SFX d'interface

> Les SFX d'UI sont **courts** (micro-interactions 80–300 ms ; stingers de récompense 0,5–2 s, charte §5). Deux voies de production coexistent :
> 1. **Synthèse WebAudio** — déjà en place dans `app/src/game/juice.js` (`blip()` → oscillateur + enveloppe, utilisé par `playTap`/`playBreak`/`playCoin`/`playWin`, respecte `mt_mute`/`mt_reduce`). Idéale pour les sons les plus joués (tap/break/coin) : zéro poids, randomisation `detune`/`playbackRate` gratuite.
> 2. **Samples courts** (banque de SFX type *freesound*/*Soundly*, ou « Suno short SFX » trimé) quand on veut une matière organique (vrai métal, vrai bois) impossible à synthétiser proprement.
>
> **Tonalité** : tous les SFX mélodiques s'accordent en **Do majeur** (charte §3) pour ne pas jurer avec l'OST.

## Principes transverses (rappel charte §5 + §7)

- **Round-robin** : 4–8 variations par son très répété, jamais deux fois la même de suite (tirage sans remise).
- **Pitch random** : ±1 à ±3 demi-tons à chaque déclenchement (`detune` en cents : ±100 à ±300, ou `playbackRate`).
- **Volume random** : ±2–3 dB.
- **Voice limiting** : throttle si trop de déclenchements en une fenêtre courte (ex. > N en X ms) → évite la bouillie en clic rapide ; couper les voix les plus anciennes.
- **Hiérarchie par fréquence** : 200–500 Hz = confirmations à impact (gros encaissement) · 1–5 kHz = actions standard (clic) · **8 kHz+ = alertes haute priorité** (crise).
- **Ducking sur alertes** : tout `alert-*` baisse les bus Musique + Ambiance de −6 à −12 dB le temps du son (charte §7).
- **Peaks ≤ −1 dBFS** partout (true peak), SFX légèrement sous la musique.
- **`mt_mute`** : tout SFX vérifie `localStorage.mt_mute !== "1"` avant de jouer (déjà fait par `juice.js`). `mt_reduce` peut couper les variations cosmétiques.
- **Sprites audio** : mutualiser les samples courts dans un fichier + offsets pour limiter les requêtes.

---

## Table des SFX

### tap-stone — `audio/sfx/tap-stone.ogg`
**Usage** : clic/tap sur un bloc de pierre (matériau par défaut), sans le casser.
**Caractéristique** : « thock » mat et bref, **~180–210 Hz**, **40–60 ms**, timbre sourd (triangle), peu de hautes fréquences.
**Production — synthèse WebAudio** (déjà existante, `playTap`) :
```
blip(180 + Math.random()*30, 0.05, "triangle", 0.06)
// + detune random ±100..±300 cents pour l'anti-fatigue
```

### tap-ore — `audio/sfx/tap-ore.ogg`
**Usage** : tap sur un bloc **minerai** (variation matériau) — la variation par matériau transforme la répétition en *information* (charte §5.4).
**Caractéristique** : même geste que `tap-stone` mais avec un **petit éclat cristallin** ajouté (~1,5× la fondamentale), **50–70 ms**, légèrement plus clair/métallique.
**Production — synthèse WebAudio** :
```
blip(220, 0.05, "triangle", 0.06);          // corps
blip(330, 0.06, "square", 0.04);             // sparkle minerai
// detune random ±100..±300 cents
```
> Décliner d'autres matériaux sur le même schéma (terre = plus grave/sourd, obsidienne = plus aigu/verre).

### break — `audio/sfx/break.ogg`
**Usage** : **casser** un bloc — le son le plus joué du jeu (des milliers de fois). Round-robin obligatoire.
**Caractéristique** : impact + petit débris, **150–460 Hz** selon la rareté du tier (commun→légendaire), **80–120 ms** ; les tiers rares (≥2) ajoutent une étincelle à ~1,5× la fondamentale.
**Round-robin & pitch — explication** : on prépare **4 à 8 samples** (ou 4-8 graines de synthèse) du son de casse ; à chaque casse on **tire l'un d'eux sans remise** (jamais le même deux fois de suite) et on lui applique un **pitch aléatoire de ±1 à ±3 demi-tons** (`detune` ±100…±300 cents) + un gain aléatoire ±2–3 dB. Résultat : même action, jamais exactement le même son → le cerveau ne se fatigue pas. La fondamentale de base monte avec le tier (`[150,200,260,340,460]` Hz) pour que la rareté soit *audible*.
**Production — synthèse WebAudio** (déjà existante, `playBreak`) :
```
const base = [150,200,260,340,460][tierIdx];
blip(base, 0.10, "square", 0.13);
if (tierIdx >= 2) blip(base*1.5, 0.12, "triangle", 0.10); // étincelle rare+
// + round-robin index + detune random à chaque appel
```

### kaching — `audio/sfx/kaching.ogg`
**Usage** : **vente / encaissement** d'un lot. Son de récompense monétaire.
**Caractéristique** : carillon « caisse enregistreuse » à deux notes consonantes, base **~660 + 880 Hz**, **60–120 ms** ; pour les gros montants, descend dans les **200–500 Hz** (impact) — zone « confirmation à impact » (charte §5.2).
**Scaling selon le montant — explication** : le son **grossit avec la somme encaissée**. Petite vente → simple bi-note clair et bref (`playCoin`). Montant moyen → on ajoute une 3ᵉ note (arpège ascendant Do-Mi-Sol). Gros montant → arpège plus long + **renfort de basse 200–500 Hz** + léger allongement (jusqu'à ~1,5 s) pour le « poids ». On mappe le montant (échelle log) sur : nombre de notes, présence de la basse d'impact, durée et gain. Ainsi l'oreille *sait* si la vente était petite ou énorme.
**Production — synthèse WebAudio** (base `playCoin`) :
```
blip(660, 0.06, "square", 0.08); blip(880, 0.06, "square", 0.06);
// si montant moyen+: blip(523/659/784...) arpège ascendant
// si gros montant: + blip(330, 0.18, "sine", 0.12) basse d'impact
```
> Pour la version « riche », un sample Suno court (vraie cloche + tiroir-caisse feutré, accordé en Do) sonne mieux que la synthèse.

### buy — `audio/sfx/buy.ogg`
**Usage** : achat / upgrade validé.
**Caractéristique** : « clunk » de validation positif et court, **~1–2 kHz** (action standard), **80–140 ms**, deux composantes (clic + petite note ascendante consonante).
**Production — synthèse WebAudio** :
```
blip(880, 0.05, "square", 0.07);   // clic
blip(1175, 0.07, "triangle", 0.06); // confirmation montante (D6)
```

### levelup — `audio/sfx/levelup.ogg`
**Usage** : montée de niveau (joueur, machine, ville…).
**Caractéristique** : court arpège ascendant brillant dérivé du motif signature, **Do-Mi-Sol-Do**, **0,4–0,6 s**, glockenspiel-like.
**Production — synthèse WebAudio** (proche de `playWin`) :
```
[523,659,784,1047].forEach((f,i)=>setTimeout(()=>blip(f,0.13,"triangle",0.10), i*70));
```
> Variante sample Suno court (glockenspiel chaud) recommandée pour la chaleur acoustique.

### unlock — `audio/sfx/unlock.ogg`
**Usage** : déblocage d'un onglet / d'une techno / d'une zone.
**Caractéristique** : « ouverture » — court swirl ascendant + petite cloche de résolution, **~0,5–0,8 s**, sensation de porte qui s'ouvre, plus solennel que `buy`.
**Production** : **sample Suno short SFX** (souffle filtré montant + cloche en Do) ou synthèse : sweep de fréquence montant (oscillateur + `frequency.exponentialRampToValueAtTime` croissant) suivi d'un `blip(1047,...)`.

### error — `audio/sfx/error.ogg`
**Usage** : action invalide (fonds insuffisants, condition non remplie).
**Caractéristique** : court motif **descendant doux mais net**, dissonance légère (dissonance = échec, charte §5.3), **~150–250 ms**, jamais agressif/strident.
**Production — synthèse WebAudio** :
```
blip(330, 0.08, "triangle", 0.06); blip(247, 0.10, "triangle", 0.06); // descendant E4->B3
```

### alert-strike — `audio/sfx/alert-strike.ogg`
**Usage** : alerte **grève** (haute priorité, déclenche un ducking).
**Caractéristique** : alerte **8 kHz+** perçante mais courte, deux impulsions, **~0,3–0,5 s** ; signale l'urgence sociale.
**Production** : sample court / synthèse (deux `blip` aigus ~8 kHz, square). **Déclenche le ducking** : baisser Musique+Ambiance de −6 à −12 dB pendant le son.

### alert-debt — `audio/sfx/alert-debt.ogg`
**Usage** : alerte **dette / découvert** (haute priorité, ducking).
**Caractéristique** : alerte aiguë **8 kHz+** mais teintée mineur/grave en dessous (~250 Hz) pour la connotation « argent », **~0,3–0,5 s**.
**Production** : sample court / synthèse (impulsion 8 kHz + note grave La mineur). **Ducking** −6 à −12 dB.

### alert-storage — `audio/sfx/alert-storage.ogg`
**Usage** : alerte **stockage plein** (production gaspillée) (haute priorité, ducking).
**Caractéristique** : bip aigu **8 kHz+** répété 2–3× (motif « plein »), **~0,3–0,5 s**, le plus « machine » des trois.
**Production** : sample court / synthèse (train de 2–3 bips 8 kHz). **Ducking** −6 à −12 dB.
> Les 3 `alert-*` partagent une **signature aiguë commune** (même timbre 8 kHz+) pour être reconnues comme « alerte critique » ; seule la coloration grave/le rythme diffère.

### notify — `audio/sfx/notify.ogg`
**Usage** : notification douce (info non critique, message, rapport prêt).
**Caractéristique** : petite cloche neutre et amicale, **~1–2 kHz**, **150–250 ms**, ascendant léger, ne déclenche **pas** de ducking.
**Production — synthèse WebAudio** : `blip(880, 0.10, "sine", 0.05); blip(1318, 0.10, "sine", 0.04);` (montée douce A5→E6).

### panel-open — `audio/sfx/panel-open.ogg`
**Usage** : ouverture d'un panneau / modale / onglet.
**Caractéristique** : « woosh » très court ascendant + léger clic, **80–150 ms**, discret, **~1–3 kHz**.
**Production** : sample court woosh OU synthèse (sweep montant bref + `blip` aigu très faible).

### panel-close — `audio/sfx/panel-close.ogg`
**Usage** : fermeture d'un panneau / modale.
**Caractéristique** : **version inversée** de `panel-open` — woosh **descendant**, même matière, **80–150 ms**.
**Production** : réutiliser le sample de `panel-open` **inversé/descendant** (sweep décroissant), ou jouer l'échantillon à l'envers. Cohérence open↔close garantie par la symétrie.

### hover — `audio/sfx/hover.ogg`
**Usage** : survol d'un élément interactif (feedback subtil au pointeur).
**Caractéristique** : tick **ultra court et très discret**, **40–60 ms**, faible gain, **~2–3 kHz** ; voice-limité agressivement (sinon spam au déplacement de souris).
**Production — synthèse WebAudio** : `blip(2200, 0.03, "sine", 0.02)` + throttle fort (ne pas rejouer si < ~60 ms). `mt_reduce` peut le désactiver.

---

## Tableau récap — action → fichier → durée → priorité de prod

| Action | Fichier | Durée | Production | Priorité |
|---|---|---|---|---|
| Casser un bloc | `break` | 80–120 ms | synth WebAudio + round-robin 4-8 + pitch ±1-3 ST | **P0** (le plus joué) |
| Tap pierre | `tap-stone` | 40–60 ms | synth (`playTap`) | **P0** |
| Tap minerai | `tap-ore` | 50–70 ms | synth (variation matériau) | **P0** |
| Vente / encaissement | `kaching` | 60 ms–1,5 s | synth scalable + sample riche | **P0** |
| Achat / upgrade | `buy` | 80–140 ms | synth | P1 |
| Montée de niveau | `levelup` | 0,4–0,6 s | synth / sample glock | P1 |
| Alerte grève | `alert-strike` | 0,3–0,5 s | sample/synth 8 kHz+ · **ducking** | P1 |
| Alerte dette | `alert-debt` | 0,3–0,5 s | sample/synth 8 kHz+ · **ducking** | P1 |
| Alerte stockage | `alert-storage` | 0,3–0,5 s | sample/synth 8 kHz+ · **ducking** | P1 |
| Action invalide | `error` | 150–250 ms | synth descendant doux | P1 |
| Notification | `notify` | 150–250 ms | synth cloche douce | P2 |
| Déblocage | `unlock` | 0,5–0,8 s | sample/synth swirl + cloche | P2 |
| Ouvrir panneau | `panel-open` | 80–150 ms | sample/synth woosh ↑ | P2 |
| Fermer panneau | `panel-close` | 80–150 ms | `panel-open` inversé ↓ | P2 |
| Survol | `hover` | 40–60 ms | synth tick, voice-limité | P3 |

**Total : 15 SFX d'UI.** Priorité de prod : commencer par les **P0** (sons les plus fréquents → impact anti-fatigue maximal), puis P1 (feedback important + alertes/ducking), enfin P2/P3 (confort).
</content>
