# ServerSwitch — plugin Velocity `/server` (Cosmos Epicube)

Plugin maison qui expose la commande `/server` sur le proxy Velocity, sans permission,
en n'affichant que les **noms canon** des mondes (`genesis`, `nova`) avec des messages
thématisés « Sas / couloir ». Il accepte aussi les clés de code historiques
(`survie`, `aventure`) en entrée. Voir `docs/cosmos-epicube/05-design-et-evolution/04-renommage.md`.

## Build (sur le serveur, javac direct — pas de Gradle)

```sh
javac -proc:none -cp velocity.jar -d out ServerSwitch.java
cp velocity-plugin.json out/
( cd out && jar cf serverswitch.jar . )
# → déposer serverswitch.jar dans <velocity>/plugins/ puis redémarrer le proxy
```

`velocity.jar` = le fat-jar de Velocity (fournit l'API + adventure + guice).
