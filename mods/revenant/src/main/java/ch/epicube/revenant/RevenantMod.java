package ch.epicube.revenant;

import com.google.gson.Gson;
import com.google.gson.GsonBuilder;
import com.google.gson.reflect.TypeToken;
import net.fabricmc.api.ModInitializer;
import net.fabricmc.fabric.api.entity.event.v1.ServerPlayerEvents;
import net.fabricmc.fabric.api.event.lifecycle.v1.ServerLifecycleEvents;
import net.fabricmc.fabric.api.event.lifecycle.v1.ServerTickEvents;
import net.fabricmc.fabric.api.event.player.PlayerBlockBreakEvents;
import net.fabricmc.fabric.api.event.player.UseBlockCallback;
import net.fabricmc.fabric.api.networking.v1.ServerPlayConnectionEvents;
import net.minecraft.core.BlockPos;
import net.minecraft.core.registries.BuiltInRegistries;
import net.minecraft.core.registries.Registries;
import net.minecraft.network.chat.Component;
import net.minecraft.resources.Identifier;
import net.minecraft.resources.ResourceKey;
import net.minecraft.server.MinecraftServer;
import net.minecraft.server.level.ServerLevel;
import net.minecraft.server.level.ServerPlayer;
import net.minecraft.world.SimpleContainer;
import net.minecraft.world.SimpleMenuProvider;
import net.minecraft.world.entity.Relative;
import net.minecraft.world.entity.ai.attributes.AttributeInstance;
import net.minecraft.world.entity.ai.attributes.AttributeModifier;
import net.minecraft.world.entity.ai.attributes.Attributes;
import net.minecraft.world.item.ItemStack;
import net.minecraft.world.level.GameType;
import net.minecraft.world.level.Level;
import net.minecraft.world.level.block.Blocks;
import net.minecraft.world.phys.BlockHitResult;
import net.minecraft.world.InteractionResult;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.io.IOException;
import java.lang.reflect.Type;
import java.nio.file.Files;
import java.nio.file.Path;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.EnumSet;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public final class RevenantMod implements ModInitializer {
    public static final String MOD_ID = "revenant";
    public static final Logger LOGGER = LoggerFactory.getLogger(MOD_ID);
    private static final Gson GSON = new GsonBuilder().setPrettyPrinting().create();
    private static final Identifier PENALTY_ID = Identifier.fromNamespaceAndPath(MOD_ID, "death_penalty");

    private static MinecraftServer server;
    private static Path dataDir;
    private static RevenantConfig config = new RevenantConfig();
    private static final Map<String, PlayerData> players = new HashMap<>();
    private static final List<GraveData> graves = new ArrayList<>();
    private static String lastResetDate = null;
    private static int tickCounter;

    @Override
    public void onInitialize() {
        ServerLifecycleEvents.SERVER_STARTING.register(this::onStart);
        ServerLifecycleEvents.SERVER_STOPPING.register(s -> save());

        ServerPlayerEvents.ALLOW_DEATH.register((player, source, amount) -> onAllowDeath(player));

        ServerPlayConnectionEvents.JOIN.register((handler, sender, s) -> onJoin(handler.player));

        ServerTickEvents.END_SERVER_TICK.register(this::onTick);

        UseBlockCallback.EVENT.register((player, world, hand, hit) -> onUseBlock(player, world, hit));

        PlayerBlockBreakEvents.BEFORE.register((world, player, pos, state, be) -> {
            if (world.isClientSide()) {
                return true;
            }
            GraveData grave = findGrave(world, pos);
            if (grave != null) {
                if (player instanceof ServerPlayer sp) {
                    sp.sendSystemMessage(Lang.tr(sp, "revenant.grave.break", config.paymentCount), true);
                }
                return false;
            }
            return true;
        });

        RevenantCommands.register();
        LOGGER.info("Revenant ghost-hardcore mod initialized.");
    }

    // --- Lifecycle / persistence --------------------------------------------

    private void onStart(MinecraftServer s) {
        server = s;
        dataDir = s.getWorldPath(net.minecraft.world.level.storage.LevelResource.ROOT).resolve(MOD_ID);
        load();
    }

    @SuppressWarnings("unchecked")
    private static void load() {
        try {
            Files.createDirectories(dataDir);
            Path cfg = dataDir.resolve("config.json");
            if (Files.exists(cfg)) {
                RevenantConfig parsed = GSON.fromJson(Files.readString(cfg), RevenantConfig.class);
                if (parsed != null) {
                    config = parsed;
                }
            }
            Files.writeString(cfg, GSON.toJson(config));

            Path st = dataDir.resolve("state.json");
            if (Files.exists(st)) {
                Type type = new TypeToken<Map<String, PlayerData>>() {
                }.getType();
                Map<String, PlayerData> loaded = GSON.fromJson(Files.readString(st), type);
                if (loaded != null) {
                    players.putAll(loaded);
                }
            }
            Path gr = dataDir.resolve("graves.json");
            if (Files.exists(gr)) {
                Type type = new TypeToken<List<GraveData>>() {
                }.getType();
                List<GraveData> loaded = GSON.fromJson(Files.readString(gr), type);
                if (loaded != null) {
                    graves.addAll(loaded);
                }
            }
            Path reset = dataDir.resolve("lastreset.txt");
            if (Files.exists(reset)) {
                lastResetDate = Files.readString(reset).trim();
            }
        } catch (Exception exception) {
            LOGGER.warn("Failed to load Revenant data: {}", exception.toString());
        }
    }

    static void save() {
        if (dataDir == null) {
            return;
        }
        try {
            Files.createDirectories(dataDir);
            Files.writeString(dataDir.resolve("config.json"), GSON.toJson(config));
            Files.writeString(dataDir.resolve("state.json"), GSON.toJson(players));
            Files.writeString(dataDir.resolve("graves.json"), GSON.toJson(graves));
            if (lastResetDate != null) {
                Files.writeString(dataDir.resolve("lastreset.txt"), lastResetDate);
            }
        } catch (IOException exception) {
            LOGGER.warn("Failed to save Revenant data: {}", exception.toString());
        }
    }

    // --- Death --------------------------------------------------------------

    private static boolean onAllowDeath(ServerPlayer player) {
        if (player.isSpectator()) {
            return true;
        }
        ServerLevel level = (ServerLevel) player.level();
        PlayerData data = data(player.getUUID().toString());

        // Capture inventory into a grave.
        List<String> items = new ArrayList<>();
        var inventory = player.getInventory();
        for (int slot = 0; slot < inventory.getContainerSize(); slot++) {
            ItemStack stack = inventory.getItem(slot);
            if (!stack.isEmpty()) {
                items.add(ItemCodec.encode(stack, server.registryAccess()));
            }
        }
        inventory.clearContent();

        BlockPos pos = player.blockPosition();
        level.setBlockAndUpdate(pos, Blocks.CHEST.defaultBlockState());
        GraveData grave = new GraveData();
        grave.dimension = level.dimension().identifier().toString();
        grave.x = pos.getX();
        grave.y = pos.getY();
        grave.z = pos.getZ();
        grave.ownerName = player.getGameProfile().name();
        grave.ownerUuid = player.getUUID().toString();
        grave.items = items;
        graves.add(grave);

        // Escalating respawn timer + heart penalty.
        data.deaths++;
        data.heartsLost = Math.min(data.deaths, (config.maxHealth - config.minHealth) / config.healthLossPerDeath);
        long timerSeconds = config.timerBaseSeconds + (long) (data.deaths - 1) * config.timerIncrementSeconds;
        data.reviveAtEpochMs = System.currentTimeMillis() + timerSeconds * 1000L;
        data.ghost = true;

        // Become a ghost (spectator).
        player.setHealth(player.getMaxHealth());
        player.setRemainingFireTicks(0);
        player.removeAllEffects();
        player.setGameMode(GameType.SPECTATOR);
        player.sendSystemMessage(Lang.tr(player, "revenant.death", timerSeconds, config.paymentCount));
        save();
        return false;
    }

    // --- Ghost tick / revive / reset ----------------------------------------

    private void onTick(MinecraftServer s) {
        if (++tickCounter % 20 != 0) {
            return;
        }
        long now = System.currentTimeMillis();
        for (ServerPlayer player : s.getPlayerList().getPlayers()) {
            PlayerData data = data(player.getUUID().toString());
            if (data.ghost) {
                long remaining = data.reviveAtEpochMs - now;
                if (remaining <= 0) {
                    revive(player);
                } else {
                    player.sendSystemMessage(Lang.tr(player, "revenant.respawn.in", remaining / 1000 + 1), true);
                }
            }
        }

        LocalDate today = LocalDate.now();
        String todayStr = today.toString();
        if (lastResetDate == null) {
            lastResetDate = todayStr;
            save();
        } else if (!todayStr.equals(lastResetDate)) {
            lastResetDate = todayStr;
            midnightReset(s);
        }
    }

    static void revive(ServerPlayer player) {
        PlayerData data = data(player.getUUID().toString());
        data.ghost = false;
        ServerLevel level = resolveRespawnLevel();
        player.setGameMode(GameType.SURVIVAL);
        applyHeartPenalty(player, data.heartsLost);
        player.teleportTo(level, config.respawnX, config.respawnY, config.respawnZ,
                EnumSet.noneOf(Relative.class), config.respawnYaw, config.respawnPitch, false);
        player.setRemainingFireTicks(0);
        player.setHealth(player.getMaxHealth());
        int hearts = (config.maxHealth - data.heartsLost * config.healthLossPerDeath) / 2;
        player.sendSystemMessage(Lang.tr(player, "revenant.revive.self", hearts));
        save();
    }

    static void midnightReset(MinecraftServer s) {
        for (PlayerData data : players.values()) {
            data.deaths = 0;
            data.heartsLost = 0;
            data.reviveAtEpochMs = 0L;
        }
        for (ServerPlayer player : s.getPlayerList().getPlayers()) {
            PlayerData data = data(player.getUUID().toString());
            boolean wasGhost = data.ghost;
            data.ghost = false;
            applyHeartPenalty(player, 0);
            if (wasGhost) {
                player.setGameMode(GameType.SURVIVAL);
                player.teleportTo(resolveRespawnLevel(), config.respawnX, config.respawnY, config.respawnZ,
                        EnumSet.noneOf(Relative.class), config.respawnYaw, config.respawnPitch, false);
            }
            player.setHealth(player.getMaxHealth());
        }
        for (ServerPlayer player : s.getPlayerList().getPlayers()) {
            player.sendSystemMessage(Lang.tr(player, "revenant.midnight"), false);
        }
        save();
    }

    private static void applyHeartPenalty(ServerPlayer player, int heartsLost) {
        AttributeInstance attribute = player.getAttribute(Attributes.MAX_HEALTH);
        if (attribute == null) {
            return;
        }
        attribute.removeModifier(PENALTY_ID);
        int loss = Math.min(heartsLost * config.healthLossPerDeath, config.maxHealth - config.minHealth);
        if (loss > 0) {
            attribute.addPermanentModifier(new AttributeModifier(PENALTY_ID, -loss, AttributeModifier.Operation.ADD_VALUE));
        }
        if (player.getHealth() > player.getMaxHealth()) {
            player.setHealth(player.getMaxHealth());
        }
    }

    private static void onJoin(ServerPlayer player) {
        PlayerData data = data(player.getUUID().toString());
        applyHeartPenalty(player, data.heartsLost);
        if (data.ghost) {
            if (data.reviveAtEpochMs <= System.currentTimeMillis()) {
                revive(player);
            } else {
                player.setGameMode(GameType.SPECTATOR);
            }
        }
    }

    // --- Grave interaction --------------------------------------------------

    private static InteractionResult onUseBlock(net.minecraft.world.entity.player.Player player, Level world, BlockHitResult hit) {
        if (world.isClientSide() || !(player instanceof ServerPlayer sp)) {
            return InteractionResult.PASS;
        }
        GraveData grave = findGrave(world, hit.getBlockPos());
        if (grave == null) {
            return InteractionResult.PASS;
        }
        openGrave(sp, grave, (ServerLevel) world);
        return InteractionResult.SUCCESS;
    }

    private static void openGrave(ServerPlayer player, GraveData grave, ServerLevel level) {
        var inventory = player.getInventory();
        int have = 0;
        for (int slot = 0; slot < inventory.getContainerSize(); slot++) {
            ItemStack stack = inventory.getItem(slot);
            if (!stack.isEmpty() && itemId(stack).equals(config.paymentItem)) {
                have += stack.getCount();
            }
        }
        if (have < config.paymentCount) {
            player.sendSystemMessage(Lang.tr(player, "revenant.grave.need", config.paymentCount), true);
            return;
        }
        int toRemove = config.paymentCount;
        for (int slot = 0; slot < inventory.getContainerSize() && toRemove > 0; slot++) {
            ItemStack stack = inventory.getItem(slot);
            if (!stack.isEmpty() && itemId(stack).equals(config.paymentItem)) {
                int take = Math.min(toRemove, stack.getCount());
                stack.shrink(take);
                toRemove -= take;
            }
        }

        SimpleContainer container = new SimpleContainer(54);
        int index = 0;
        for (String encoded : grave.items) {
            ItemStack stack = ItemCodec.decode(encoded, server.registryAccess());
            if (!stack.isEmpty() && index < 54) {
                container.setItem(index++, stack);
            }
        }

        BlockPos pos = new BlockPos(grave.x, grave.y, grave.z);
        graves.remove(grave);
        if (level.getBlockState(pos).is(Blocks.CHEST)) {
            level.removeBlock(pos, false);
        }
        save();

        player.openMenu(new SimpleMenuProvider(
                (syncId, playerInventory, p) -> new GraveLootMenu(syncId, playerInventory, container, level, pos),
                Lang.tr(player, "revenant.grave.title", grave.ownerName)));
    }

    // --- Helpers ------------------------------------------------------------

    static PlayerData data(String uuid) {
        return players.computeIfAbsent(uuid, k -> new PlayerData());
    }

    static RevenantConfig config() {
        return config;
    }

    static MinecraftServer server() {
        return server;
    }

    private static String itemId(ItemStack stack) {
        return BuiltInRegistries.ITEM.getKey(stack.getItem()).toString();
    }

    private static GraveData findGrave(Level world, BlockPos pos) {
        String dim = world.dimension().identifier().toString();
        for (GraveData grave : graves) {
            if (grave.x == pos.getX() && grave.y == pos.getY() && grave.z == pos.getZ() && grave.dimension.equals(dim)) {
                return grave;
            }
        }
        return null;
    }

    private static ServerLevel resolveRespawnLevel() {
        try {
            ResourceKey<Level> key = ResourceKey.create(Registries.DIMENSION, Identifier.parse(config.respawnDimension));
            ServerLevel level = server.getLevel(key);
            if (level != null) {
                return level;
            }
        } catch (Exception ignored) {
            // fall through to overworld
        }
        return server.overworld();
    }
}
