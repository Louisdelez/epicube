# 00 — Index des assets audio

> Récapitulatif **exhaustif** de tous les assets audio. Persona/grammaire : `00-fondamentaux/03-charte-sonore.md` + `04-style-anchors §B`.
> Livrés en **OGG Vorbis** (boucle seamless) **+ MP3** fallback (one-shots / Safari). Loudness : musique −16 LUFS, ambiance −30 LUFS, TP ≤ −1 dBFS.
> Colonnes : **Nom** · **Fichier cible** (`audio/…`) · **Type** · **Durée / boucle** · **Bus** · **Priorité**.

## Récap par catégorie

| Catégorie | Nb |
|---|---:|
| Musiques | 4 |
| Ambiances | 14 |
| Jingles | 6 |
| SFX | 16 |
| **TOTAL** | **40** |

---

## Musiques — `audio/music/` (bus **music**, −16 LUFS)

| Nom | Fichier cible | Type | Durée / boucle | Prio |
|---|---|---|---|---|
| Thème principal (persona OST) | `audio/music/main-theme.ogg` | musique | 2–4 min · boucle | P1 |
| Variante calme (idle / zéro prod) | `audio/music/main-calm.ogg` | musique | 2–4 min · boucle | P2 |
| Variante prospérité (haut débit) | `audio/music/main-busy.ogg` | musique | 2–4 min · boucle | P2 |
| Variante crise (dette / grève, La min) | `audio/music/main-crisis.ogg` | musique | 2–4 min · boucle | P2 |

## Ambiances — `audio/music/amb-*` (bus **amb**, −30 LUFS)

| Nom | Fichier cible | Type | Durée / boucle | Prio |
|---|---|---|---|---|
| Ambiance Mine | `audio/music/amb-mine.ogg` | ambiance | 1–3 min · boucle | P2 |
| Ambiance Forêt | `audio/music/amb-foret.ogg` | ambiance | 1–3 min · boucle | P2 |
| Ambiance Désert | `audio/music/amb-desert.ogg` | ambiance | 1–3 min · boucle | P2 |
| Ambiance Océan | `audio/music/amb-ocean.ogg` | ambiance | 1–3 min · boucle | P2 |
| Ambiance Montagne | `audio/music/amb-montagne.ogg` | ambiance | 1–3 min · boucle | P2 |
| Ambiance Nether | `audio/music/amb-nether.ogg` | ambiance | 1–3 min · boucle | P2 |
| Ambiance End | `audio/music/amb-end.ogg` | ambiance | 1–3 min · boucle | P2 |
| Ambiance Usines | `audio/music/amb-factory.ogg` | ambiance | 1–3 min · boucle | P3 |
| Ambiance Ferme | `audio/music/amb-farm.ogg` | ambiance | 1–3 min · boucle | P3 |
| Ambiance Bureau | `audio/music/amb-office.ogg` | ambiance | 1–3 min · boucle | P3 |
| Ambiance Ville | `audio/music/amb-city.ogg` | ambiance | 1–3 min · boucle | P3 |
| Ambiance Marché | `audio/music/amb-market.ogg` | ambiance | 1–3 min · boucle | P3 |
| Ambiance Logistique | `audio/music/amb-logistics.ogg` | ambiance | 1–3 min · boucle | P3 |
| Ambiance Labo | `audio/music/amb-lab.ogg` | ambiance | 1–3 min · boucle | P3 |

## Jingles — `audio/jingle/` (bus **ui**, one-shot, hard stop)

| Nom | Fichier cible | Type | Durée | Prio |
|---|---|---|---|---|
| Récompense / victoire | `audio/jingle/win.ogg` | jingle ↑ | 1–2 s · one-shot | P2 |
| Jalon (millionième bloc…) | `audio/jingle/milestone.ogg` | jingle ↑ | 2–3 s · one-shot | P2 |
| Nouveau jour | `audio/jingle/newday.ogg` | jingle | 1,5–2,5 s · one-shot | P2 |
| Event positif | `audio/jingle/event-good.ogg` | jingle ↑ | 1–1,5 s · one-shot | P2 |
| Event négatif | `audio/jingle/event-bad.ogg` | jingle ↓ | 1–1,5 s · one-shot | P2 |
| Faillite | `audio/jingle/bankruptcy.ogg` | jingle ↓ (mineur) | 3–5 s · one-shot | P3 |

## SFX — `audio/sfx/` (bus **sfx**/**ui**, mono, one-shot)

| Nom | Fichier cible | Type | Durée / variations | Prio |
|---|---|---|---|---|
| Clic minage (pierre) | `audio/sfx/tap-stone-{1..4}.ogg` | SFX | 80–120 ms · round-robin ×4 | P1 |
| Casse de bloc (par rareté) | `audio/sfx/break-{1..6}.ogg` | SFX | 120–250 ms · round-robin ×6 | P1 |
| Encaissement (ka-ching) | `audio/sfx/kaching.ogg` | SFX | 0,3–0,6 s · scalable | P1 |
| Clic minage (minerai) | `audio/sfx/tap-ore.ogg` | SFX | 80–120 ms | P2 |
| Achat | `audio/sfx/buy.ogg` | SFX | 0,2–0,4 s | P2 |
| Montée de niveau | `audio/sfx/levelup.ogg` | SFX ↑ | 0,5–1 s | P2 |
| Déblocage (onglet/techno) | `audio/sfx/unlock.ogg` | SFX ↑ | 0,5–1 s | P2 |
| Erreur / action refusée | `audio/sfx/error.ogg` | SFX (dissonance) | 0,2–0,4 s | P2 |
| Alerte grève (+ ducking) | `audio/sfx/alert-strike.ogg` | SFX alerte | 0,5–1 s | P2 |
| Alerte dette (+ ducking) | `audio/sfx/alert-debt.ogg` | SFX alerte | 0,5–1 s | P2 |
| Stockage plein | `audio/sfx/alert-storage.ogg` | SFX alerte | 0,4–0,8 s | P2 |
| Notification | `audio/sfx/notify.ogg` | SFX | 0,3–0,5 s | P2 |
| Ouverture panneau | `audio/sfx/panel-open.ogg` | SFX UI | 80–200 ms | P3 |
| Fermeture panneau | `audio/sfx/panel-close.ogg` | SFX UI | 80–200 ms | P3 |
| Survol | `audio/sfx/hover.ogg` | SFX UI | 40–100 ms | P3 |
| Gros encaissement (jalon) | `audio/sfx/kaching-big.ogg` | SFX | 0,6–1,2 s | P3 |

---

**TOTAL AUDIO : 40** (Musiques 4 · Ambiances 14 · Jingles 6 · SFX 16).
Bus : `Master → {music, sfx, amb, ui}` (cf. `04-integration/01-plan-technique §B`). Tous bridables (`mt_mute` + sliders Master/Musique/SFX). Page Visibility : atténuation au blur d'onglet.
