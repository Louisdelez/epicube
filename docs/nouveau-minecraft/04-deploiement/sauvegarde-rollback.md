# Sauvegarde & rollback

> Une refonte = changement **irréversible** du monde. **Backups + plan de retour** obligatoires avant toute bascule.

## 1. Avant de toucher quoi que ce soit
- **Backup complet** du serveur de prod : `world/`, `mods/`, `config/`, `*.properties`, `*.json`, datapacks,
  les **données des mods Epicube** (`world/revenant/`, cargo, aegis…).
  ```
  sudo systemctl stop minecraft           # ou save-off + save-all flush si à chaud
  tar czf backup-prod-AAAA-MM-JJ.tgz -C /home/minecraft minecraft-server
  ```
- Stocker le backup **hors machine** (NAS .220 / VPS) — pas seulement sur .230.

## 2. Instance de TEST séparée
- Tout valider sur une **2ᵉ instance** (autre dossier + autre port), **jamais** directement en prod.
- La prod continue de tourner pendant la préparation.

## 3. Stratégie de bascule réversible
- Garder l'**ancienne instance intacte** (renommée), monter la **nouvelle à côté**.
- Le service systemd `minecraft` pointe vers un dossier → la **bascule = changer le pointage** (et le retour = repointer).
- Ne **PAS supprimer** l'ancien monde tant que le neuf n'est pas validé en prod pendant quelques jours.

## 4. Plan de rollback (si ça casse)
1. `systemctl stop minecraft`.
2. Repointer le service vers l'**ancienne instance** (ou restaurer le `.tgz`).
3. `systemctl start minecraft` → prod d'origine de retour.
4. Diagnostiquer le crash hors-ligne sur l'instance de test (log : missing dep / version de lib / conflit).

## 5. Backups récurrents (après bascule)
- Mettre en place un **backup automatique** (cron : `save-all flush` + `tar` quotidien, rotation 7 jours).
- Tester une **restauration** au moins une fois (un backup non testé n'est pas un backup).

## 6. Données joueurs & mods
- `playerdata/`, `stats/`, `advancements/`, et les **JSON des mods Epicube** (revenant `state.json`, etc.) :
  décider si on **repart à zéro** ou si on **migre** (compatibilité de version à vérifier).
- Prévenir les joueurs : un monde neuf = **progression remise à zéro** (sauf migration explicite).
