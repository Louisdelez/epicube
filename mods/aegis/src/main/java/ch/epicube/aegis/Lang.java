package ch.epicube.aegis;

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
        // AegisCommands
        put("aegis.guild.self",
                "§cTu es déjà dans ton propre groupe.",
                "§cYou are already in your own group.",
                "§cDu bist bereits in deiner eigenen Gruppe.",
                "§cYa estás en tu propio grupo.",
                "§cSei già nel tuo gruppo.");
        put("aegis.guild.added.owner",
                "§a{0} peut désormais interagir dans tes zones.",
                "§a{0} can now interact within your zones.",
                "§a{0} kann jetzt in deinen Zonen interagieren.",
                "§a{0} ahora puede interactuar en tus zonas.",
                "§a{0} ora può interagire nelle tue zone.");
        put("aegis.guild.added.target",
                "§aTu as été ajouté au groupe de {0}.",
                "§aYou have been added to {0}'s group.",
                "§aDu wurdest zur Gruppe von {0} hinzugefügt.",
                "§aHas sido añadido al grupo de {0}.",
                "§aSei stato aggiunto al gruppo di {0}.");
        put("aegis.guild.removed",
                "§a{0} retiré de ton groupe.",
                "§a{0} removed from your group.",
                "§a{0} aus deiner Gruppe entfernt.",
                "§a{0} eliminado de tu grupo.",
                "§a{0} rimosso dal tuo gruppo.");
        put("aegis.guild.notmember",
                "§7{0} n'était pas dans ton groupe.",
                "§7{0} was not in your group.",
                "§7{0} war nicht in deiner Gruppe.",
                "§7{0} no estaba en tu grupo.",
                "§7{0} non era nel tuo gruppo.");
        put("aegis.guild.empty",
                "§7Ton groupe est vide. §f/guild add <joueur>",
                "§7Your group is empty. §f/guild add <player>",
                "§7Deine Gruppe ist leer. §f/guild add <Spieler>",
                "§7Tu grupo está vacío. §f/guild add <jugador>",
                "§7Il tuo gruppo è vuoto. §f/guild add <giocatore>");
        put("aegis.guild.members",
                "§eMembres de ton groupe : §f{0}",
                "§eMembers of your group: §f{0}",
                "§eMitglieder deiner Gruppe: §f{0}",
                "§eMiembros de tu grupo: §f{0}",
                "§eMembri del tuo gruppo: §f{0}");
        put("aegis.guild.perm.on",
                "§a{0} : permission §f{1}§a activée.",
                "§a{0}: §f{1}§a permission enabled.",
                "§a{0}: Berechtigung §f{1}§a aktiviert.",
                "§a{0}: permiso §f{1}§a activado.",
                "§a{0}: permesso §f{1}§a attivato.");
        put("aegis.guild.perm.off",
                "§c{0} : permission §f{1}§c désactivée.",
                "§c{0}: §f{1}§c permission disabled.",
                "§c{0}: Berechtigung §f{1}§c deaktiviert.",
                "§c{0}: permiso §f{1}§c desactivado.",
                "§c{0}: permesso §f{1}§c disattivato.");

        // AegisCommands.info
        put("aegis.info.header",
                "§e=== Blocs Aegis proches ===",
                "§e=== Nearby Aegis blocks ===",
                "§e=== Aegis-Blöcke in der Nähe ===",
                "§e=== Bloques Aegis cercanos ===",
                "§e=== Blocchi Aegis vicini ===");
        put("aegis.info.line",
                "§7• §f{0} §7@ {1},{2},{3} §7par §f{4} §7- {5}",
                "§7• §f{0} §7@ {1},{2},{3} §7by §f{4} §7- {5}",
                "§7• §f{0} §7@ {1},{2},{3} §7von §f{4} §7- {5}",
                "§7• §f{0} §7@ {1},{2},{3} §7por §f{4} §7- {5}",
                "§7• §f{0} §7@ {1},{2},{3} §7da §f{4} §7- {5}");
        put("aegis.info.radius.on",
                "rayon {0} §a(alimenté)",
                "radius {0} §a(powered)",
                "Radius {0} §a(versorgt)",
                "radio {0} §a(alimentado)",
                "raggio {0} §a(alimentato)");
        put("aegis.info.radius.off",
                "rayon {0} §c(éteint)",
                "radius {0} §c(off)",
                "Radius {0} §c(aus)",
                "radio {0} §c(apagado)",
                "raggio {0} §c(spento)");
        put("aegis.info.eu",
                "{0} EU",
                "{0} EU",
                "{0} EU",
                "{0} EU",
                "{0} EU");
        put("aegis.info.none",
                "§7(aucun dans un rayon de 32 blocs)",
                "§7(none within 32 blocks)",
                "§7(keine im Umkreis von 32 Blöcken)",
                "§7(ninguno en un radio de 32 bloques)",
                "§7(nessuno entro 32 blocchi)");

        // AegisAuth.deny
        put("aegis.protected",
                "§c⛨ Zone protégée par §f{0}§c.",
                "§c⛨ Zone protected by §f{0}§c.",
                "§c⛨ Zone geschützt von §f{0}§c.",
                "§c⛨ Zona protegida por §f{0}§c.",
                "§c⛨ Zona protetta da §f{0}§c.");

        // AegisInteract
        put("aegis.battery.status",
                "§b🔋 Batterie : §f{0}% §7({1} EU)",
                "§b🔋 Battery: §f{0}% §7({1} EU)",
                "§b🔋 Batterie: §f{0}% §7({1} EU)",
                "§b🔋 Batería: §f{0}% §7({1} EU)",
                "§b🔋 Batteria: §f{0}% §7({1} EU)");
        put("aegis.generator.charged",
                "§6⚙ Générateur §f+§a{0} EU §7(réserve {1}/{2})",
                "§6⚙ Generator §f+§a{0} EU §7(reserve {1}/{2})",
                "§6⚙ Generator §f+§a{0} EU §7(Reserve {1}/{2})",
                "§6⚙ Generador §f+§a{0} EU §7(reserva {1}/{2})",
                "§6⚙ Generatore §f+§a{0} EU §7(riserva {1}/{2})");
        put("aegis.generator.full",
                "§cRéserve du générateur pleine.",
                "§cGenerator reserve is full.",
                "§cGenerator-Reserve ist voll.",
                "§cLa reserva del generador está llena.",
                "§cLa riserva del generatore è piena.");
        put("aegis.generator.status",
                "§6⚙ Générateur : §f{0} EU §7(clique avec du combustible pour recharger)",
                "§6⚙ Generator: §f{0} EU §7(click with fuel to recharge)",
                "§6⚙ Generator: §f{0} EU §7(mit Brennstoff klicken zum Aufladen)",
                "§6⚙ Generador: §f{0} EU §7(haz clic con combustible para recargar)",
                "§6⚙ Generatore: §f{0} EU §7(clicca con del combustibile per ricaricare)");

        // ZoneEffects
        put("aegis.zone.damage",
                "§c🔥 Zone de dégâts de {0} !",
                "§c🔥 {0}'s damage zone!",
                "§c🔥 Schadenszone von {0}!",
                "§c🔥 ¡Zona de daño de {0}!",
                "§c🔥 Zona di danno di {0}!");
        put("aegis.zone.forcefield",
                "§b🧲 Champ de force de {0} !",
                "§b🧲 {0}'s force field!",
                "§b🧲 Kraftfeld von {0}!",
                "§b🧲 ¡Campo de fuerza de {0}!",
                "§b🧲 Campo di forza di {0}!");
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
