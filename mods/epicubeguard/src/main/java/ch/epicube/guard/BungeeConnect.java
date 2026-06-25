package ch.epicube.guard;

import com.google.common.io.ByteArrayDataOutput;
import com.google.common.io.ByteStreams;
import net.fabricmc.fabric.api.networking.v1.PayloadTypeRegistry;
import net.fabricmc.fabric.api.networking.v1.ServerPlayNetworking;
import net.minecraft.network.RegistryFriendlyByteBuf;
import net.minecraft.network.codec.StreamCodec;
import net.minecraft.network.protocol.common.custom.CustomPacketPayload;
import net.minecraft.resources.Identifier;
import net.minecraft.server.level.ServerPlayer;

/**
 * Canal de message-plugin "bungeecord:main" intercepte par Velocity. Permet de pousser
 * directement un joueur vers un autre serveur du proxy via la sous-commande "Connect"
 * (necessite bungee-plugin-message-channel=true cote Velocity). Un simple clic-droit sur
 * la console de la Porte d'Orbita declenche donc le transfert, sans clic supplementaire.
 */
public final class BungeeConnect {

    private static boolean ready = false;

    public record Payload(byte[] data) implements CustomPacketPayload {
        public static final Type<Payload> TYPE =
                new Type<>(Identifier.fromNamespaceAndPath("bungeecord", "main"));
        public static final StreamCodec<RegistryFriendlyByteBuf, Payload> CODEC =
                StreamCodec.ofMember(Payload::write, Payload::read);

        private void write(RegistryFriendlyByteBuf buf) {
            buf.writeBytes(data);
        }

        private static Payload read(RegistryFriendlyByteBuf buf) {
            byte[] d = new byte[buf.readableBytes()];
            buf.readBytes(d);
            return new Payload(d);
        }

        @Override
        public Type<Payload> type() {
            return TYPE;
        }
    }

    /** A appeler durant l'initialisation du mod. */
    public static void register() {
        try {
            PayloadTypeRegistry.clientboundPlay().register(Payload.TYPE, Payload.CODEC);
            ready = true;
        } catch (Throwable t) {
            GuardMod.LOGGER.warn("EpicubeGuard : canal bungeecord:main indisponible ({}), repli sur le lien chat.",
                    t.toString());
        }
    }

    public static boolean isReady() {
        return ready;
    }

    /**
     * Envoie le joueur vers le serveur Velocity nomme {@code server}.
     * @return true si le message-plugin a pu etre emis.
     */
    public static boolean connect(ServerPlayer player, String server) {
        if (!ready) {
            return false;
        }
        try {
            ByteArrayDataOutput out = ByteStreams.newDataOutput();
            out.writeUTF("Connect");
            out.writeUTF(server);
            ServerPlayNetworking.send(player, new Payload(out.toByteArray()));
            return true;
        } catch (Throwable t) {
            GuardMod.LOGGER.warn("EpicubeGuard : echec du transfert direct vers {} ({}).", server, t.toString());
            return false;
        }
    }

    private BungeeConnect() {
    }
}
