package com.echoesofaegis.auctionhouse;

import net.minecraft.network.chat.Component;
import net.minecraft.network.chat.MutableComponent;
import net.minecraft.server.level.ServerPlayer;

import java.util.HashMap;
import java.util.Map;
import java.util.Set;

/**
 * Server-side internationalisation helper for a Polymer (vanilla-client) auction house.
 *
 * <p>Clients are vanilla so we cannot rely on {@code Component.translatable}; instead we resolve
 * the player's client language ({@link ServerPlayer#clientInformation()} {@code .language()}) on
 * the server and emit already-translated {@code Component.literal}. Supported languages:
 * fr, en, de, es, it. Falls back to English for any unknown language.</p>
 */
public final class Lang {
    private static final Set<String> LANGS = Set.of("fr", "en", "de", "es", "it");
    private static final Map<String, Map<String, String>> T = new HashMap<>();

    private Lang() {
    }

    private static void put(String k, String en, String fr, String de, String es, String it) {
        Map<String, String> m = new HashMap<>();
        m.put("en", en);
        m.put("fr", fr);
        m.put("de", de);
        m.put("es", es);
        m.put("it", it);
        T.put(k, m);
    }

    static {
        // === Command: /ah help ===
        put("cmd.help.header", "=== {0} ===", "=== {0} ===", "=== {0} ===", "=== {0} ===", "=== {0} ===");
        put("cmd.help.open",
                "/ah - open the auction house",
                "/ah - ouvrir l'hôtel des ventes",
                "/ah - das Auktionshaus öffnen",
                "/ah - abrir la casa de subastas",
                "/ah - aprire la casa d'aste");
        put("cmd.help.sell",
                "/ah sell <buyout> [minBid] [hours] - list the held item",
                "/ah sell <achat> [encMin] [heures] - mettre en vente l'objet tenu",
                "/ah sell <Sofortkauf> [MinGebot] [Stunden] - gehaltenes Item einstellen",
                "/ah sell <compra> [pujaMin] [horas] - poner en venta el objeto en mano",
                "/ah sell <acquisto> [offMin] [ore] - mettere in vendita l'oggetto in mano");
        put("cmd.help.active",
                "/ah active - your active listings",
                "/ah active - vos ventes actives",
                "/ah active - deine aktiven Angebote",
                "/ah active - tus subastas activas",
                "/ah active - le tue inserzioni attive");
        put("cmd.help.claim",
                "/ah claim - your collection bin (won/expired items)",
                "/ah claim - votre coffre de récupération (objets gagnés/expirés)",
                "/ah claim - dein Abholfach (gewonnene/abgelaufene Items)",
                "/ah claim - tu cofre de recogida (objetos ganados/caducados)",
                "/ah claim - il tuo deposito (oggetti vinti/scaduti)");
        put("cmd.help.payments",
                "/ah payments - collect money owed to you",
                "/ah payments - récupérer l'argent qui vous est dû",
                "/ah payments - dir geschuldetes Geld einsammeln",
                "/ah payments - cobrar el dinero que se te debe",
                "/ah payments - riscuotere il denaro che ti è dovuto");
        put("cmd.help.bid",
                "/ah bid <id> <amount> - bid on a listing",
                "/ah bid <id> <montant> - enchérir sur une vente",
                "/ah bid <id> <Betrag> - auf ein Angebot bieten",
                "/ah bid <id> <cantidad> - pujar por una subasta",
                "/ah bid <id> <importo> - fare un'offerta su un'inserzione");
        put("cmd.help.buy",
                "/ah buy <id> - buy a listing now",
                "/ah buy <id> - acheter une vente immédiatement",
                "/ah buy <id> - ein Angebot sofort kaufen",
                "/ah buy <id> - comprar una subasta ahora",
                "/ah buy <id> - comprare subito un'inserzione");
        put("cmd.help.cancel",
                "/ah cancel <id> - cancel your listing",
                "/ah cancel <id> - annuler votre vente",
                "/ah cancel <id> - dein Angebot abbrechen",
                "/ah cancel <id> - cancelar tu subasta",
                "/ah cancel <id> - annullare la tua inserzione");
        put("cmd.help.economy",
                "/money | /pay <player> <amount> | /eco balance <player>",
                "/money | /pay <joueur> <montant> | /eco balance <joueur>",
                "/money | /pay <Spieler> <Betrag> | /eco balance <Spieler>",
                "/money | /pay <jugador> <cantidad> | /eco balance <jugador>",
                "/money | /pay <giocatore> <importo> | /eco balance <giocatore>");

        // === Command: balances / economy ===
        put("cmd.balance.self",
                "Balance: {0}",
                "Solde : {0}",
                "Kontostand: {0}",
                "Saldo: {0}",
                "Saldo: {0}");
        put("cmd.balance.other",
                "{0} has {1}.",
                "{0} possède {1}.",
                "{0} hat {1}.",
                "{0} tiene {1}.",
                "{0} ha {1}.");
        put("cmd.expire.queued",
                "Auction expiration pass queued.",
                "Passage d'expiration des ventes mis en file.",
                "Durchlauf zum Ablaufen der Auktionen eingeplant.",
                "Pasada de caducidad de subastas en cola.",
                "Passaggio di scadenza aste in coda.");
        put("cmd.balance.added",
                "Added {0} to {1}.",
                "{0} ajouté à {1}.",
                "{0} zu {1} hinzugefügt.",
                "Se añadió {0} a {1}.",
                "Aggiunti {0} a {1}.");
        put("cmd.balance.set",
                "Set {0}'s balance to {1}.",
                "Solde de {0} défini à {1}.",
                "Kontostand von {0} auf {1} gesetzt.",
                "Saldo de {0} establecido en {1}.",
                "Saldo di {0} impostato a {1}.");
        put("cmd.balance.took",
                "Took {0} from {1}.",
                "{0} retiré à {1}.",
                "{0} von {1} abgezogen.",
                "Se retiró {0} de {1}.",
                "Tolti {0} a {1}.");
        put("cmd.balance.notEnoughOther",
                "{0} does not have enough money.",
                "{0} n'a pas assez d'argent.",
                "{0} hat nicht genug Geld.",
                "{0} no tiene suficiente dinero.",
                "{0} non ha abbastanza denaro.");
        put("cmd.pay.disabled",
                "Player payments are disabled.",
                "Les paiements entre joueurs sont désactivés.",
                "Spielerzahlungen sind deaktiviert.",
                "Los pagos entre jugadores están desactivados.",
                "I pagamenti tra giocatori sono disattivati.");
        put("cmd.pay.self",
                "You cannot pay yourself.",
                "Vous ne pouvez pas vous payer vous-même.",
                "Du kannst dich nicht selbst bezahlen.",
                "No puedes pagarte a ti mismo.",
                "Non puoi pagare te stesso.");
        put("cmd.pay.sent",
                "Paid {0} to {1}.",
                "{0} payé à {1}.",
                "{0} an {1} gezahlt.",
                "Pagaste {0} a {1}.",
                "Pagati {0} a {1}.");
        put("cmd.pay.received",
                "Received {0} from {1}.",
                "{0} reçu de {1}.",
                "{0} von {1} erhalten.",
                "Recibiste {0} de {1}.",
                "Ricevuti {0} da {1}.");
        put("cmd.pay.notEnough",
                "You do not have enough money.",
                "Vous n'avez pas assez d'argent.",
                "Du hast nicht genug Geld.",
                "No tienes suficiente dinero.",
                "Non hai abbastanza denaro.");
        put("cmd.top.header",
                "Top balances:",
                "Meilleurs soldes :",
                "Höchste Kontostände:",
                "Mejores saldos:",
                "Saldi più alti:");
        put("cmd.top.entry",
                "{0}. {1} - {2}",
                "{0}. {1} - {2}",
                "{0}. {1} - {2}",
                "{0}. {1} - {2}",
                "{0}. {1} - {2}");
        put("cmd.top.empty",
                "No balances yet.",
                "Aucun solde pour l'instant.",
                "Noch keine Kontostände.",
                "Aún no hay saldos.",
                "Ancora nessun saldo.");
        put("cmd.reload.done",
                "Auction house config reloaded.",
                "Configuration de l'hôtel des ventes rechargée.",
                "Auktionshaus-Konfiguration neu geladen.",
                "Configuración de la casa de subastas recargada.",
                "Configurazione della casa d'aste ricaricata.");
        put("cmd.mustBePlayer",
                "This command must be run by a player.",
                "Cette commande doit être exécutée par un joueur.",
                "Dieser Befehl muss von einem Spieler ausgeführt werden.",
                "Este comando debe ser ejecutado por un jugador.",
                "Questo comando deve essere eseguito da un giocatore.");

        // === Mod main: playtime reward ===
        put("mod.reward.earned",
                "You earned {0} for playing.",
                "Vous avez gagné {0} en jouant.",
                "Du hast {0} fürs Spielen verdient.",
                "Ganaste {0} por jugar.",
                "Hai guadagnato {0} giocando.");

        // === GUI: inventory titles ===
        put("gui.mine.title",
                "Your Listings - Page {0}",
                "Vos ventes - Page {0}",
                "Deine Angebote - Seite {0}",
                "Tus subastas - Página {0}",
                "Le tue inserzioni - Pagina {0}");
        put("gui.claims.title",
                "Collection Bin - Page {0}",
                "Coffre de récupération - Page {0}",
                "Abholfach - Seite {0}",
                "Cofre de recogida - Página {0}",
                "Deposito - Pagina {0}");
        put("gui.payments.title",
                "Payments - Page {0}",
                "Paiements - Page {0}",
                "Zahlungen - Seite {0}",
                "Pagos - Página {0}",
                "Pagamenti - Pagina {0}");
        put("gui.browse.title",
                "{0} - Page {1}",
                "{0} - Page {1}",
                "{0} - Seite {1}",
                "{0} - Página {1}",
                "{0} - Pagina {1}");
        put("gui.buy.title",
                "Confirm Purchase",
                "Confirmer l'achat",
                "Kauf bestätigen",
                "Confirmar compra",
                "Conferma acquisto");
        put("gui.sell.title",
                "Confirm Listing",
                "Confirmer la vente",
                "Angebot bestätigen",
                "Confirmar publicación",
                "Conferma inserzione");

        // === GUI: payment token ===
        put("gui.payment.clickCollect",
                "Click to collect",
                "Cliquez pour récupérer",
                "Zum Einsammeln klicken",
                "Haz clic para cobrar",
                "Clicca per riscuotere");

        // === GUI: confirm screen labels ===
        put("gui.confirm.payLabel",
                "Confirm - Pay {0}",
                "Confirmer - Payer {0}",
                "Bestätigen - {0} zahlen",
                "Confirmar - Pagar {0}",
                "Conferma - Paga {0}");
        put("gui.confirm.cancel",
                "Cancel",
                "Annuler",
                "Abbrechen",
                "Cancelar",
                "Annulla");

        // === GUI: sell flow chat prompts / errors ===
        put("gui.sell.holdItem",
                "Hold the item you want to sell in your main hand.",
                "Tenez l'objet à vendre dans votre main principale.",
                "Halte das Item, das du verkaufen willst, in der Haupthand.",
                "Sostén en la mano principal el objeto que quieres vender.",
                "Tieni nella mano principale l'oggetto da vendere.");
        put("gui.sell.promptPrice",
                "Type the buyout price in chat (or 'cancel'):",
                "Tapez le prix d'achat immédiat dans le chat (ou 'cancel') :",
                "Gib den Sofortkaufpreis in den Chat ein (oder 'cancel'):",
                "Escribe el precio de compra inmediata en el chat (o 'cancel'):",
                "Scrivi il prezzo d'acquisto immediato in chat (o 'cancel'):");
        put("err.notValidPrice",
                "That is not a valid price.",
                "Ce n'est pas un prix valide.",
                "Das ist kein gültiger Preis.",
                "Ese no es un precio válido.",
                "Questo non è un prezzo valido.");
        put("err.priceRange",
                "Price must be between {0} and {1}.",
                "Le prix doit être compris entre {0} et {1}.",
                "Der Preis muss zwischen {0} und {1} liegen.",
                "El precio debe estar entre {0} y {1}.",
                "Il prezzo deve essere tra {0} e {1}.");
        put("err.noLongerHolding",
                "You are no longer holding an item.",
                "Vous ne tenez plus d'objet.",
                "Du hältst kein Item mehr.",
                "Ya no sostienes ningún objeto.",
                "Non stai più tenendo un oggetto.");

        // === GUI: sell confirm lore ===
        put("lore.buyout",
                "Buyout: ",
                "Achat immédiat : ",
                "Sofortkauf: ",
                "Compra inmediata: ",
                "Acquisto immediato: ");
        put("lore.listingFee",
                "Listing fee: ",
                "Frais de mise en vente : ",
                "Einstellgebühr: ",
                "Tarifa de publicación: ",
                "Commissione d'inserzione: ");
        put("lore.duration",
                "Duration: ",
                "Durée : ",
                "Dauer: ",
                "Duración: ",
                "Durata: ");

        // === GUI: claim flow ===
        put("gui.claim.makeRoom",
                "Make room in your inventory first.",
                "Faites d'abord de la place dans votre inventaire.",
                "Mach zuerst Platz in deinem Inventar.",
                "Primero haz espacio en tu inventario.",
                "Prima libera spazio nel tuo inventario.");

        // === GUI: search prompt ===
        put("gui.search.prompt",
                "Type a search term in chat (or 'cancel'):",
                "Tapez un terme de recherche dans le chat (ou 'cancel') :",
                "Gib einen Suchbegriff in den Chat ein (oder 'cancel'):",
                "Escribe un término de búsqueda en el chat (o 'cancel'):",
                "Scrivi un termine di ricerca in chat (o 'cancel'):");

        // === GUI: navigation buttons ===
        put("nav.previousPage",
                "Previous Page",
                "Page précédente",
                "Vorherige Seite",
                "Página anterior",
                "Pagina precedente");
        put("nav.nextPage",
                "Next Page",
                "Page suivante",
                "Nächste Seite",
                "Página siguiente",
                "Pagina successiva");
        put("nav.refresh",
                "Refresh",
                "Actualiser",
                "Aktualisieren",
                "Actualizar",
                "Aggiorna");
        put("nav.sort",
                "Sort",
                "Trier",
                "Sortieren",
                "Ordenar",
                "Ordina");
        put("nav.category",
                "Category",
                "Catégorie",
                "Kategorie",
                "Categoría",
                "Categoria");
        put("nav.search",
                "Search",
                "Rechercher",
                "Suche",
                "Buscar",
                "Cerca");
        put("nav.search.none",
                "(none)  right-click to clear",
                "(aucun)  clic droit pour effacer",
                "(keine)  Rechtsklick zum Löschen",
                "(ninguno)  clic derecho para borrar",
                "(nessuno)  clic destro per cancellare");
        put("nav.yourListings",
                "Your Listings",
                "Vos ventes",
                "Deine Angebote",
                "Tus subastas",
                "Le tue inserzioni");
        put("nav.collectionBin",
                "Collection Bin",
                "Coffre de récupération",
                "Abholfach",
                "Cofre de recogida",
                "Deposito");
        put("nav.sellHeldItem",
                "Sell Held Item",
                "Vendre l'objet tenu",
                "Gehaltenes Item verkaufen",
                "Vender objeto en mano",
                "Vendi oggetto in mano");
        put("nav.browseAuctions",
                "Browse Auctions",
                "Parcourir les ventes",
                "Auktionen durchsuchen",
                "Explorar subastas",
                "Sfoglia le aste");
        put("nav.payments",
                "Payments",
                "Paiements",
                "Zahlungen",
                "Pagos",
                "Pagamenti");
        put("nav.viewing",
                "▶ Viewing",
                "▶ Affiché",
                "▶ Ansicht",
                "▶ Viendo",
                "▶ In visione");

        // === GUI: auction item lore ===
        put("lore.auctionNumber",
                "Auction #{0}",
                "Vente n°{0}",
                "Auktion #{0}",
                "Subasta n.º {0}",
                "Asta n. {0}");
        put("lore.seller",
                "Seller: ",
                "Vendeur : ",
                "Verkäufer: ",
                "Vendedor: ",
                "Venditore: ");
        put("lore.buyoutNone",
                "None",
                "Aucun",
                "Keiner",
                "Ninguno",
                "Nessuno");
        put("lore.currentBid",
                "Current Bid: ",
                "Enchère actuelle : ",
                "Aktuelles Gebot: ",
                "Puja actual: ",
                "Offerta attuale: ");
        put("lore.nextBid",
                "Next Bid: ",
                "Enchère suivante : ",
                "Nächstes Gebot: ",
                "Próxima puja: ",
                "Prossima offerta: ");
        put("lore.topBidder",
                "Top Bidder: ",
                "Meilleur enchérisseur : ",
                "Höchstbietender: ",
                "Mejor postor: ",
                "Miglior offerente: ");
        put("lore.expiresIn",
                "Expires In: ",
                "Expire dans : ",
                "Läuft ab in: ",
                "Caduca en: ",
                "Scade tra: ");
        put("lore.clickBuy",
                "Left-click to buy",
                "Clic gauche pour acheter",
                "Linksklick zum Kaufen",
                "Clic izquierdo para comprar",
                "Clic sinistro per comprare");
        put("lore.clickBid",
                "Right-click to bid",
                "Clic droit pour enchérir",
                "Rechtsklick zum Bieten",
                "Clic derecho para pujar",
                "Clic destro per offrire");
        put("lore.clickCancel",
                "Click to cancel listing",
                "Cliquez pour annuler la vente",
                "Klicken, um das Angebot abzubrechen",
                "Haz clic para cancelar la subasta",
                "Clicca per annullare l'inserzione");
        put("lore.clickCollect",
                "Click to collect",
                "Cliquez pour récupérer",
                "Zum Einsammeln klicken",
                "Haz clic para cobrar",
                "Clicca per riscuotere");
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

    public static MutableComponent tr(ServerPlayer p, String key, Object... args) {
        return Component.literal(s(p, key, args));
    }
}
