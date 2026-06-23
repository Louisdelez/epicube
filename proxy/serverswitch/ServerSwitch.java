package ch.epicube;

import com.google.inject.Inject;
import com.velocitypowered.api.command.CommandManager;
import com.velocitypowered.api.command.CommandSource;
import com.velocitypowered.api.command.SimpleCommand;
import com.velocitypowered.api.event.Subscribe;
import com.velocitypowered.api.event.proxy.ProxyInitializeEvent;
import com.velocitypowered.api.plugin.Plugin;
import com.velocitypowered.api.proxy.Player;
import com.velocitypowered.api.proxy.ProxyServer;
import com.velocitypowered.api.proxy.server.RegisteredServer;
import net.kyori.adventure.text.Component;
import net.kyori.adventure.text.format.NamedTextColor;
import net.kyori.adventure.text.format.TextDecoration;
import org.slf4j.Logger;

import java.util.List;
import java.util.Optional;

/**
 * Cosmos Epicube "/server" switch. Exposes only the canon world names (genesis / nova) to players, with
 * spaceport-themed FR messages, while still accepting the historical code keys (survie / aventure) as input
 * so nothing breaks for admins. The proxy declares both code keys and canon aliases pointing to the same
 * backends, so getServer("genesis"/"nova") resolves directly.
 */
@Plugin(id = "serverswitch", name = "ServerSwitch", version = "2.0.0", authors = {"Epicube"})
public class ServerSwitch {
    private final ProxyServer proxy;
    private final Logger logger;

    // Player-facing destinations (canon). Order = display order.
    private static final List<String> DESTS = List.of("genesis", "nova");
    // Input we still accept silently (code keys), beyond the canon ones.
    private static final List<String> ACCEPTED = List.of("genesis", "nova", "survie", "aventure");

    @Inject
    public ServerSwitch(ProxyServer proxy, Logger logger) {
        this.proxy = proxy;
        this.logger = logger;
    }

    /** Velocity server key (survie/aventure/genesis/nova) → canon world name shown to players. */
    private static String canon(String key) {
        return switch (key == null ? "" : key.toLowerCase()) {
            case "survie", "genesis" -> "Genesis";
            case "aventure", "nova" -> "Nova";
            default -> key;
        };
    }

    @Subscribe
    public void onInit(ProxyInitializeEvent e) {
        CommandManager cm = proxy.getCommandManager();
        cm.register(cm.metaBuilder("server").plugin(this).build(), new ServerCmd());
        logger.info("/server (Cosmos Epicube) enregistre. Destinations: {}", DESTS);
    }

    private final class ServerCmd implements SimpleCommand {
        @Override
        public void execute(Invocation inv) {
            CommandSource src = inv.source();
            String[] args = inv.arguments();
            if (!(src instanceof Player p)) {
                src.sendMessage(Component.text("Commande reservee aux pilotes.", NamedTextColor.RED));
                return;
            }
            String current = p.getCurrentServer().map(s -> s.getServerInfo().getName()).orElse("?");
            String currentWorld = canon(current);

            if (args.length == 0) {
                p.sendMessage(Component.text("🛰️ Vous etes amarre a : ", NamedTextColor.AQUA)
                        .append(Component.text(currentWorld, NamedTextColor.AQUA, TextDecoration.BOLD)));
                p.sendMessage(Component.text("Couloirs ouverts depuis le Sas :", NamedTextColor.GRAY));
                p.sendMessage(Component.text("  🌍 genesis  — le monde-souche", NamedTextColor.GRAY));
                p.sendMessage(Component.text("  🚀 nova     — le monde-laboratoire", NamedTextColor.GRAY));
                p.sendMessage(Component.text("→ /server <destination> pour ouvrir un couloir.", NamedTextColor.DARK_GRAY));
                return;
            }

            String target = args[0].toLowerCase();
            Optional<RegisteredServer> rs = ACCEPTED.contains(target) ? proxy.getServer(target) : Optional.empty();
            if (rs.isEmpty()) {
                p.sendMessage(Component.text("⚠️ Aucun couloir vers « " + args[0] + " ». Destinations connues : 🌍 genesis · 🚀 nova.",
                        NamedTextColor.RED));
                return;
            }
            String targetWorld = canon(target);
            if (targetWorld.equalsIgnoreCase(currentWorld)) {
                p.sendMessage(Component.text("🛰️ Vous etes deja amarre a ", NamedTextColor.YELLOW)
                        .append(Component.text(targetWorld, NamedTextColor.YELLOW, TextDecoration.BOLD))
                        .append(Component.text(". Inutile d'ouvrir un couloir vers ici.", NamedTextColor.YELLOW)));
                return;
            }
            String tail = "Nova".equals(targetWorld)
                    ? "… accrochez-vous, pilote. Bon vol."
                    : "… retour au quai d'amarrage. Posez-vous tranquille.";
            p.sendMessage(Component.text("🛰️ Couloir ouvert vers ", NamedTextColor.GREEN)
                    .append(Component.text(targetWorld, NamedTextColor.GREEN, TextDecoration.BOLD))
                    .append(Component.text(tail, NamedTextColor.GREEN)));
            p.createConnectionRequest(rs.get()).fireAndForget();
        }

        @Override
        public List<String> suggest(Invocation inv) {
            String[] args = inv.arguments();
            if (args.length == 0) {
                return DESTS;
            }
            String a = args[0].toLowerCase();
            return DESTS.stream().filter(n -> n.startsWith(a)).collect(java.util.stream.Collectors.toList());
        }

        @Override
        public boolean hasPermission(Invocation inv) {
            return true;
        }
    }
}
