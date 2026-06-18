package ch.epicube.revenant;

import net.minecraft.network.chat.Component;
import net.minecraft.server.level.ServerPlayer;

import java.util.HashMap;
import java.util.Map;
import java.util.Set;

/**
 * Server-side i18n. Clients are vanilla (Polymer), so we cannot rely on Component.translatable for chat:
 * instead we resolve the message in the player's client language and send a ready-made Component.literal.
 */
public final class Lang {
    private static final Set<String> LANGS = Set.of("fr", "en", "de", "es", "it");
    private static final Map<String, Map<String, String>> T = new HashMap<>();

    private Lang() {
    }

    private static void put(String k, String fr, String en, String de, String es, String it) {
        Map<String, String> m = new HashMap<>();
        m.put("fr", fr);
        m.put("en", en);
        m.put("de", de);
        m.put("es", es);
        m.put("it", it);
        T.put(k, m);
    }

    static {
        // RevenantCommands
        put("revenant.spawn.sethere",
                "§aPoint de réapparition fixé ici ({0}, {1}, {2} @ {3}).",
                "§aRespawn point set here ({0}, {1}, {2} @ {3}).",
                "§aWiedereinstiegspunkt hier festgelegt ({0}, {1}, {2} @ {3}).",
                "§aPunto de reaparición fijado aquí ({0}, {1}, {2} @ {3}).",
                "§aPunto di rinascita impostato qui ({0}, {1}, {2} @ {3}).");
        put("revenant.spawn.setcoords",
                "§aPoint de réapparition fixé à {0}, {1}, {2} @ {3}.",
                "§aRespawn point set to {0}, {1}, {2} @ {3}.",
                "§aWiedereinstiegspunkt festgelegt auf {0}, {1}, {2} @ {3}.",
                "§aPunto de reaparición fijado en {0}, {1}, {2} @ {3}.",
                "§aPunto di rinascita impostato a {0}, {1}, {2} @ {3}.");
        put("revenant.spawn.show",
                "§eRéapparition : §f{0}, {1}, {2} @ {3}{4}",
                "§eRespawn: §f{0}, {1}, {2} @ {3}{4}",
                "§eWiedereinstieg: §f{0}, {1}, {2} @ {3}{4}",
                "§eReaparición: §f{0}, {1}, {2} @ {3}{4}",
                "§eRinascita: §f{0}, {1}, {2} @ {3}{4}");
        put("revenant.spawn.show.default",
                " §7(non configuré — défaut)",
                " §7(not configured — default)",
                " §7(nicht konfiguriert — Standard)",
                " §7(no configurado — predeterminado)",
                " §7(non configurato — predefinito)");
        put("revenant.status",
                "§eMorts ce cycle : §f{0} §7| §eCœurs : §c{1}❤ §7| §eFantôme : §f{2}",
                "§eDeaths this cycle: §f{0} §7| §eHearts: §c{1}❤ §7| §eGhost: §f{2}",
                "§eTode in diesem Zyklus: §f{0} §7| §eHerzen: §c{1}❤ §7| §eGeist: §f{2}",
                "§eMuertes este ciclo: §f{0} §7| §eCorazones: §c{1}❤ §7| §eFantasma: §f{2}",
                "§eMorti questo ciclo: §f{0} §7| §eCuori: §c{1}❤ §7| §eFantasma: §f{2}");
        put("revenant.status.yes",
                "oui", "yes", "ja", "sí", "sì");
        put("revenant.status.no",
                "non", "no", "nein", "no", "no");
        put("revenant.revive.done",
                "§a{0} a été ressuscité.",
                "§a{0} has been revived.",
                "§a{0} wurde wiederbelebt.",
                "§a{0} ha sido resucitado.",
                "§a{0} è stato resuscitato.");
        put("revenant.reset.done",
                "§aReset général exécuté.",
                "§aGlobal reset executed.",
                "§aGlobaler Reset ausgeführt.",
                "§aReinicio general ejecutado.",
                "§aReset generale eseguito.");

        // RevenantMod
        put("revenant.grave.break",
                "§6Cette tombe doit être ouverte avec {0} blocs d'or.",
                "§6This grave must be opened with {0} gold blocks.",
                "§6Dieses Grab muss mit {0} Goldblöcken geöffnet werden.",
                "§6Esta tumba debe abrirse con {0} bloques de oro.",
                "§6Questa tomba deve essere aperta con {0} blocchi d'oro.");
        put("revenant.death",
                "§7Tu es mort. §fFantôme pendant §e{0}s§f. Ton butin repose dans une tombe (§6{1} blocs d'or§f pour l'ouvrir).",
                "§7You died. §fGhost for §e{0}s§f. Your loot rests in a grave (§6{1} gold blocks§f to open it).",
                "§7Du bist gestorben. §fGeist für §e{0}s§f. Deine Beute liegt in einem Grab (§6{1} Goldblöcke§f zum Öffnen).",
                "§7Has muerto. §fFantasma durante §e{0}s§f. Tu botín reposa en una tumba (§6{1} bloques de oro§f para abrirla).",
                "§7Sei morto. §fFantasma per §e{0}s§f. Il tuo bottino riposa in una tomba (§6{1} blocchi d'oro§f per aprirla).");
        put("revenant.respawn.in",
                "§7☠ Réapparition dans §e{0}s",
                "§7☠ Respawning in §e{0}s",
                "§7☠ Wiedereinstieg in §e{0}s",
                "§7☠ Reapareciendo en §e{0}s",
                "§7☠ Rinascita tra §e{0}s");
        put("revenant.revive.self",
                "§aTu ressuscites. §fCœurs : §c{0}❤",
                "§aYou revive. §fHearts: §c{0}❤",
                "§aDu wirst wiederbelebt. §fHerzen: §c{0}❤",
                "§aResucitas. §fCorazones: §c{0}❤",
                "§aResusciti. §fCuori: §c{0}❤");
        put("revenant.midnight",
                "§e✦ Minuit ✦ §fTout le monde ressuscite et les compteurs sont remis à zéro.",
                "§e✦ Midnight ✦ §fEveryone revives and the counters are reset.",
                "§e✦ Mitternacht ✦ §fAlle werden wiederbelebt und die Zähler zurückgesetzt.",
                "§e✦ Medianoche ✦ §fTodos resucitan y los contadores se reinician.",
                "§e✦ Mezzanotte ✦ §fTutti resuscitano e i contatori vengono azzerati.");
        put("revenant.grave.need",
                "§cIl te faut §6{0} blocs d'or §cpour ouvrir cette tombe.",
                "§cYou need §6{0} gold blocks §cto open this grave.",
                "§cDu brauchst §6{0} Goldblöcke §cum dieses Grab zu öffnen.",
                "§cNecesitas §6{0} bloques de oro §cpara abrir esta tumba.",
                "§cTi servono §6{0} blocchi d'oro §cper aprire questa tomba.");
        put("revenant.grave.title",
                "Tombe de {0}",
                "{0}'s grave",
                "Grab von {0}",
                "Tumba de {0}",
                "Tomba di {0}");
    }

    public static String lang(ServerPlayer p) {
        try {
            String l = p.clientInformation().language();
            if (l != null) {
                l = l.toLowerCase();
                int u = l.indexOf('_');
                String s = u > 0 ? l.substring(0, u) : l;
                if (LANGS.contains(s)) {
                    return s;
                }
            }
        } catch (Exception ignored) {
        }
        return "en";
    }

    public static String s(ServerPlayer p, String key, Object... args) {
        Map<String, String> m = T.get(key);
        String tpl = (m == null) ? key : m.getOrDefault(lang(p), m.getOrDefault("en", key));
        if (args != null) {
            for (int i = 0; i < args.length; i++) {
                tpl = tpl.replace("{" + i + "}", String.valueOf(args[i]));
            }
        }
        return tpl;
    }

    public static Component tr(ServerPlayer p, String key, Object... args) {
        return Component.literal(s(p, key, args));
    }
}
