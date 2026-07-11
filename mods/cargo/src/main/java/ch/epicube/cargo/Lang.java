package ch.epicube.cargo;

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
        // CargoCommands
        put("cargo.approach",
                "§7⛟ Approche-toi d'un §fDépôt§7 (ou clique-droit dessus) pour recevoir tes livraisons.",
                "§7⛟ Get close to a §fDepot§7 (or right-click it) to receive your deliveries.",
                "§7⛟ Geh zu einem §fDepot§7 (oder Rechtsklick) um deine Lieferungen zu erhalten.",
                "§7⛟ Acércate a un §fDepósito§7 (o haz clic derecho) para recibir tus entregas.",
                "§7⛟ Avvicinati a un §fDeposito§7 (o cliccaci con il tasto destro) per ricevere le tue consegne.");
        put("cargo.status.error",
                "§cErreur : {0}",
                "§cError: {0}",
                "§cFehler: {0}",
                "§cError: {0}",
                "§cErrore: {0}");
        put("cargo.status.none",
                "§7⛟ Aucune livraison en attente (compte §f{0}§7).",
                "§7⛟ No pending deliveries (account §f{0}§7).",
                "§7⛟ Keine ausstehenden Lieferungen (Konto §f{0}§7).",
                "§7⛟ No hay entregas pendientes (cuenta §f{0}§7).",
                "§7⛟ Nessuna consegna in attesa (account §f{0}§7).");
        put("cargo.status.header",
                "§e⛟ Livraisons en attente (§f{0}§e) :",
                "§e⛟ Pending deliveries (§f{0}§e):",
                "§e⛟ Ausstehende Lieferungen (§f{0}§e):",
                "§e⛟ Entregas pendientes (§f{0}§e):",
                "§e⛟ Consegne in attesa (§f{0}§e):");
        put("cargo.status.item",
                "§7• §f{0} §7×{1}",
                "§7• §f{0} §7×{1}",
                "§7• §f{0} §7×{1}",
                "§7• §f{0} §7×{1}",
                "§7• §f{0} §7×{1}");

        // /cargo send — fret montant (monde → Orbita)
        put("cargo.send.empty",
                "§7⛟ Rien d'envoyable dans les coffres de ce §fDépôt§7. Remplis-les, puis §f/cargo send§7.",
                "§7⛟ Nothing to send in this §fDepot§7's chests. Fill them, then §f/cargo send§7.",
                "§7⛟ Nichts zu senden in den Kisten dieses §fDepots§7. Fülle sie, dann §f/cargo send§7.",
                "§7⛟ Nada que enviar en los cofres de este §fDepósito§7. Llénalos y §f/cargo send§7.",
                "§7⛟ Niente da inviare nelle casse di questo §fDeposito§7. Riempile, poi §f/cargo send§7.");
        put("cargo.send.ok",
                "§a⬆ §f{0} objets§a renvoyés vers §bOrbita§a ({1} good(s)). §7Retrouve-les dans Le Sac.",
                "§a⬆ §f{0} items§a shipped up to §bOrbita§a ({1} good(s)). §7Find them in your Bag.",
                "§a⬆ §f{0} Gegenstände§a zu §bOrbita§a geschickt ({1} Ware(n)). §7Im Beutel zu finden.",
                "§a⬆ §f{0} objetos§a enviados a §bOrbita§a ({1} bien(es)). §7En tu Bolsa.",
                "§a⬆ §f{0} oggetti§a inviati a §bOrbita§a ({1} bene/i). §7Nella tua Borsa.");
        put("cargo.send.ok.partial",
                "§a⬆ §f{0} objets§a renvoyés vers §bOrbita§a ({1} good(s)). §7{2} objet(s) non reconnu(s), laissés sur place.",
                "§a⬆ §f{0} items§a shipped up to §bOrbita§a ({1} good(s)). §7{2} unrecognised item(s) left in place.",
                "§a⬆ §f{0} Gegenstände§a zu §bOrbita§a geschickt ({1} Ware(n)). §7{2} nicht erkannte(s) Objekt(e) verblieben.",
                "§a⬆ §f{0} objetos§a enviados a §bOrbita§a ({1} bien(es)). §7{2} objeto(s) no reconocido(s) dejados.",
                "§a⬆ §f{0} oggetti§a inviati a §bOrbita§a ({1} bene/i). §7{2} oggetto/i non riconosciuto/i lasciato/i.");
        put("cargo.send.fail",
                "§c⬆ §bOrbita§c n'a pas confirmé : §f{0}§c. Rien n'a été envoyé, réessaie.",
                "§c⬆ §bOrbita§c didn't confirm: §f{0}§c. Nothing was sent, try again.",
                "§c⬆ §bOrbita§c hat nicht bestätigt: §f{0}§c. Nichts gesendet, versuche es erneut.",
                "§c⬆ §bOrbita§c no confirmó: §f{0}§c. No se envió nada, reintenta.",
                "§c⬆ §bOrbita§c non ha confermato: §f{0}§c. Niente inviato, riprova.");

        // CargoDelivery
        put("cargo.link.unavailable",
                "§c⛟ Lien indisponible (serveur Orbita injoignable).",
                "§c⛟ Link unavailable (Orbita server unreachable).",
                "§c⛟ Link nicht verfügbar (Orbita Server nicht erreichbar).",
                "§c⛟ Enlace no disponible (servidor Orbita inaccesible).",
                "§c⛟ Link non disponibile (server Orbita irraggiungibile).");
        put("cargo.link.button",
                "§a§l§n» CLIQUE ICI pour lier ton compte Orbita «",
                "§a§l§n» CLICK HERE to link your Orbita account «",
                "§a§l§n» HIER KLICKEN um dein Orbita Konto zu verknüpfen «",
                "§a§l§n» HAZ CLIC AQUÍ para vincular tu cuenta Orbita «",
                "§a§l§n» CLICCA QUI per collegare il tuo account Orbita «");
        put("cargo.link.notlinked",
                "§e⛟ Ton compte Minecraft n'est pas encore lié à Orbita.",
                "§e⛟ Your Minecraft account is not yet linked to Orbita.",
                "§e⛟ Dein Minecraft-Konto ist noch nicht mit Orbita verknüpft.",
                "§e⛟ Tu cuenta de Minecraft aún no está vinculada a Orbita.",
                "§e⛟ Il tuo account Minecraft non è ancora collegato a Orbita.");
        put("cargo.link.hint",
                "§7(connexion ou inscription puis liaison automatique · lien valable 10 min)",
                "§7(log in or sign up, then automatic linking · link valid for 10 min)",
                "§7(anmelden oder registrieren, dann automatische Verknüpfung · Link 10 Min. gültig)",
                "§7(inicia sesión o regístrate, luego vinculación automática · enlace válido 10 min)",
                "§7(accedi o registrati, poi collegamento automatico · link valido 10 min)");
        put("cargo.error.generic",
                "§c⛟ {0}",
                "§c⛟ {0}",
                "§c⛟ {0}",
                "§c⛟ {0}",
                "§c⛟ {0}");
        put("cargo.none",
                "§7⛟ Aucune livraison en attente.",
                "§7⛟ No pending deliveries.",
                "§7⛟ Keine ausstehenden Lieferungen.",
                "§7⛟ No hay entregas pendientes.",
                "§7⛟ Nessuna consegna in attesa.");
        put("cargo.full",
                "§c⛟ Dépôt PLEIN ! (max §f{0} doubles coffres§c dans un rayon de §f{1}§c). §fCasse les coffres vides§c autour pour faire de la place, puis réessaie.",
                "§c⛟ Depot FULL! (max §f{0} double chests§c within §f{1}§c blocks). §fBreak empty chests§c nearby to free up space, then try again.",
                "§c⛟ Depot VOLL! (max §f{0} Doppelkisten§c im Umkreis von §f{1}§c). §fLeere Kisten zerstören§c um Platz zu schaffen, dann erneut versuchen.",
                "§c⛟ ¡Depósito LLENO! (máx §f{0} cofres dobles§c en un radio de §f{1}§c). §fRompe los cofres vacíos§c cercanos para hacer espacio y reintenta.",
                "§c⛟ Deposito PIENO! (max §f{0} doppie casse§c entro §f{1}§c blocchi). §fRompi le casse vuote§c vicine per fare spazio, poi riprova.");
        put("cargo.unlit.wait",
                "§e⛟ §f{0} convoi(s) en attente§e, mais le Dépôt est §cÉTEINT§e. Donne-lui du §fcharbon§e (clic-droit) ou branche un §fpanneau solaire/batterie§e, puis clic-droit pour recevoir.",
                "§e⛟ §f{0} convoy(s) waiting§e, but the Depot is §cOFF§e. Feed it §fcoal§e (right-click) or hook up a §fsolar panel/battery§e, then right-click to receive.",
                "§e⛟ §f{0} Konvoi(s) warten§e, aber das Depot ist §cAUS§e. Gib ihm §fKohle§e (Rechtsklick) oder schließe ein §fSolarpanel/Batterie§e an, dann Rechtsklick zum Empfangen.",
                "§e⛟ §f{0} convoy(es) en espera§e, pero el Depósito está §cAPAGADO§e. Dale §fcarbón§e (clic derecho) o conecta un §fpanel solar/batería§e, luego clic derecho para recibir.",
                "§e⛟ §f{0} convoglio(i) in attesa§e, ma il Deposito è §cSPENTO§e. Dagli del §fcarbone§e (tasto destro) o collega un §fpannello solare/batteria§e, poi tasto destro per ricevere.");
        put("cargo.tax.need",
                "§e⛟ Taxe de transfert : §f1 lingot d'or/convoi§e. Il en faut §f{0}§e, le Dépôt en a §f{1}§e. Clic-droit avec des lingots d'or pour en déposer.",
                "§e⛟ Transfer tax: §f1 gold ingot/convoy§e. You need §f{0}§e, the Depot has §f{1}§e. Right-click with gold ingots to deposit some.",
                "§e⛟ Transfergebühr: §f1 Goldbarren/Konvoi§e. Du brauchst §f{0}§e, das Depot hat §f{1}§e. Rechtsklick mit Goldbarren zum Einzahlen.",
                "§e⛟ Tasa de transferencia: §f1 lingote de oro/convoy§e. Necesitas §f{0}§e, el Depósito tiene §f{1}§e. Haz clic derecho con lingotes de oro para depositar.",
                "§e⛟ Tassa di trasferimento: §f1 lingotto d'oro/convoglio§e. Ne servono §f{0}§e, il Deposito ne ha §f{1}§e. Tasto destro con lingotti d'oro per depositarne.");
        put("cargo.received",
                "§a⛟ §f{0} convoi(s)§a reçu(s) — §f{1} objets dans les coffres§a. Taxe : §f{2} lingot(s) d'or §7(reste {3}).",
                "§a⛟ §f{0} convoy(s)§a received — §f{1} items into chests§a. Tax: §f{2} gold ingot(s) §7(remaining {3}).",
                "§a⛟ §f{0} Konvoi(s)§a empfangen — §f{1} Gegenstände in Kisten§a. Gebühr: §f{2} Goldbarren §7(verbleibend {3}).",
                "§a⛟ §f{0} convoy(es)§a recibido(s) — §f{1} objetos en los cofres§a. Tasa: §f{2} lingote(s) de oro §7(quedan {3}).",
                "§a⛟ §f{0} convoglio(i)§a ricevuto(i) — §f{1} oggetti nelle casse§a. Tassa: §f{2} lingotto(i) d'oro §7(restano {3}).");
        put("cargo.unlit.warn",
                "§c⚠ Dépôt ÉTEINT (ni carburant ni énergie) : chaque convoi a §l70% de risque d'être PERDU§r§c ! Donne-lui du §fcharbon§c ou branche un panneau solaire/batterie.",
                "§c⚠ Depot OFF (no fuel, no power): each convoy has a §l70% chance of being LOST§r§c! Feed it §fcoal§c or hook up a solar panel/battery.",
                "§c⚠ Depot AUS (kein Brennstoff, kein Strom): jeder Konvoi hat §l70% Risiko VERLOREN§r§c zu gehen! Gib ihm §fKohle§c oder schließe ein Solarpanel/Batterie an.",
                "§c⚠ Depósito APAGADO (sin combustible ni energía): cada convoy tiene §l70% de riesgo de PERDERSE§r§c! Dale §fcarbón§c o conecta un panel solar/batería.",
                "§c⚠ Deposito SPENTO (né carburante né energia): ogni convoglio ha §l70% di rischio di andare PERSO§r§c! Dagli del §fcarbone§c o collega un pannello solare/batteria.");
        put("cargo.unlit.result",
                "§7⛟ Convois : §a{0} arrivé(s) dans les coffres§7, §c§l{1} PERDU(S) À JAMAIS§r§7.",
                "§7⛟ Convoys: §a{0} arrived in the chests§7, §c§l{1} LOST FOREVER§r§7.",
                "§7⛟ Konvois: §a{0} in den Kisten angekommen§7, §c§l{1} FÜR IMMER VERLOREN§r§7.",
                "§7⛟ Convoyes: §a{0} llegaron a los cofres§7, §c§l{1} PERDIDOS PARA SIEMPRE§r§7.",
                "§7⛟ Convogli: §a{0} arrivati nelle casse§7, §c§l{1} PERSI PER SEMPRE§r§7.");

        // DepotBlock
        put("cargo.fuel.coal",
                "§6⛟ +{0} charbon → §f{1}h{2}m §6d'autonomie.",
                "§6⛟ +{0} coal → §f{1}h{2}m §6of autonomy.",
                "§6⛟ +{0} Kohle → §f{1}h{2}m §6Laufzeit.",
                "§6⛟ +{0} carbón → §f{1}h{2}m §6de autonomía.",
                "§6⛟ +{0} carbone → §f{1}h{2}m §6di autonomia.");
        put("cargo.fuel.coalblock",
                "§6⛟ +{0} charbon → §f{1}h §6d'autonomie.",
                "§6⛟ +{0} coal → §f{1}h §6of autonomy.",
                "§6⛟ +{0} Kohle → §f{1}h §6Laufzeit.",
                "§6⛟ +{0} carbón → §f{1}h §6de autonomía.",
                "§6⛟ +{0} carbone → §f{1}h §6di autonomia.");
        put("cargo.gold.added",
                "§e⛟ +{0} lingot(s) d'or → §f{1} §een réserve (taxe : 1/convoi).",
                "§e⛟ +{0} gold ingot(s) → §f{1} §ein reserve (tax: 1/convoy).",
                "§e⛟ +{0} Goldbarren → §f{1} §ein Reserve (Gebühr: 1/Konvoi).",
                "§e⛟ +{0} lingote(s) de oro → §f{1} §een reserva (tasa: 1/convoy).",
                "§e⛟ +{0} lingotto(i) d'oro → §f{1} §ein riserva (tassa: 1/convoglio).");

        // explain() error strings
        put("cargo.err.unknown",
                "Erreur inconnue.",
                "Unknown error.",
                "Unbekannter Fehler.",
                "Error desconocido.",
                "Errore sconosciuto.");
        put("cargo.err.not_linked",
                "Compte non lié.",
                "Account not linked.",
                "Konto nicht verknüpft.",
                "Cuenta no vinculada.",
                "Account non collegato.");
        put("cargo.err.forbidden",
                "Pont mal configuré côté serveur (clé invalide).",
                "Bridge misconfigured server-side (invalid key).",
                "Bridge serverseitig falsch konfiguriert (ungültiger Schlüssel).",
                "Puente mal configurado en el servidor (clave inválida).",
                "Ponte mal configurato lato server (chiave non valida).");
        put("cargo.err.network",
                "Serveur Orbita injoignable.",
                "Orbita server unreachable.",
                "Orbita Server nicht erreichbar.",
                "Servidor Orbita inaccesible.",
                "Server Orbita irraggiungibile.");
        put("cargo.err.other",
                "Erreur : {0}",
                "Error: {0}",
                "Fehler: {0}",
                "Error: {0}",
                "Errore: {0}");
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
