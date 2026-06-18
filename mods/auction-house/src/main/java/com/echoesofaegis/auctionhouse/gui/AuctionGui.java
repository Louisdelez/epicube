package com.echoesofaegis.auctionhouse.gui;

import com.echoesofaegis.auctionhouse.EchoesAuctionHouseMod;
import com.echoesofaegis.auctionhouse.Lang;
import com.echoesofaegis.auctionhouse.auction.AuctionListing;
import com.echoesofaegis.auctionhouse.auction.AuctionManager;
import com.echoesofaegis.auctionhouse.auction.BrowseSort;
import com.echoesofaegis.auctionhouse.auction.ClaimRecord;
import com.echoesofaegis.auctionhouse.auction.PaymentRecord;
import com.echoesofaegis.auctionhouse.util.ItemCategories;
import com.echoesofaegis.auctionhouse.util.ItemSerializer;
import net.minecraft.core.component.DataComponents;
import net.minecraft.ChatFormatting;
import net.minecraft.network.chat.Component;
import net.minecraft.server.level.ServerPlayer;
import net.minecraft.world.Container;
import net.minecraft.world.MenuProvider;
import net.minecraft.world.SimpleContainer;
import net.minecraft.world.entity.player.Inventory;
import net.minecraft.world.entity.player.Player;
import net.minecraft.world.inventory.AbstractContainerMenu;
import net.minecraft.world.inventory.ChestMenu;
import net.minecraft.world.inventory.ContainerInput;
import net.minecraft.world.inventory.MenuType;
import net.minecraft.world.item.component.ItemLore;
import net.minecraft.world.item.ItemStack;
import net.minecraft.world.item.Items;

import java.time.Duration;
import java.util.HashMap;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

/**
 * Inventory-driven auction house front end mirroring the familiar "/ah" flow: a paged,
 * sortable, searchable, category-filtered browse view, a personal listings view, a collection
 * bin, a payment-claim view, and confirmation screens for buying and selling.
 */
public final class AuctionGui {
    // Bottom navigation bar (row 6 of a 9x6 chest)
    private static final int PREVIOUS_SLOT = 45;
    private static final int SEARCH_SLOT = 46;
    private static final int CATEGORY_SLOT = 47;
    private static final int SORT_SLOT = 48;
    private static final int HOME_SLOT = 49;
    private static final int MINE_SLOT = 50;
    private static final int CLAIMS_SLOT = 51;
    private static final int SELL_SLOT = 52;
    private static final int NEXT_SLOT = 53;
    private static final int PAYMENTS_SLOT = 47; // simple-nav screens only (shares column with browse category)

    // Confirmation screen (9x3) slots
    private static final int CONFIRM_ITEM_SLOT = 13;
    private static final int CONFIRM_YES_SLOT = 11;
    private static final int CONFIRM_NO_SLOT = 15;

    private enum Tab { BROWSE, MINE, CLAIMS }

    /** Immutable browse view state threaded through pagination and filter changes. */
    public record BrowseState(int page, BrowseSort sort, String category, String search) {
        public static BrowseState initial() {
            return new BrowseState(0, BrowseSort.NEWEST, null, null);
        }

        BrowseState withPage(int newPage) {
            return new BrowseState(Math.max(0, newPage), sort, category, search);
        }

        BrowseState withSort(BrowseSort newSort) {
            return new BrowseState(0, newSort, category, search);
        }

        BrowseState withCategory(String newCategory) {
            return new BrowseState(0, sort, newCategory, search);
        }

        BrowseState withSearch(String newSearch) {
            return new BrowseState(0, sort, category, newSearch);
        }
    }

    private final AuctionManager manager;

    public AuctionGui(AuctionManager manager) {
        this.manager = manager;
    }

    // --- Public entry points -------------------------------------------------

    public void openAuctions(ServerPlayer player, int page) {
        openBrowse(player, BrowseState.initial().withPage(page));
    }

    public void openMine(ServerPlayer player, int page) {
        manager.mine(player, page).thenAccept(listings -> player.level().getServer().execute(() -> {
            SimpleContainer inventory = new SimpleContainer(54);
            Map<Integer, Long> listingSlots = new HashMap<>();
            placeListings(player, inventory, listingSlots, listings, false);
            decorateSimpleNav(player, inventory, Tab.MINE);
            player.openMenu(sixRow(Lang.tr(player, "gui.mine.title", page + 1), inventory,
                    new MineHandler(player, page, listingSlots)));
        }));
    }

    public void openClaims(ServerPlayer player, int page) {
        manager.claims(player, page).thenAccept(claims -> player.level().getServer().execute(() -> {
            SimpleContainer inventory = new SimpleContainer(54);
            Map<Integer, ClaimRecord> claimSlots = new HashMap<>();
            for (int index = 0; index < claims.size() && index < EchoesAuctionHouseMod.PAGE_SIZE; index++) {
                ClaimRecord claim = claims.get(index);
                ItemStack stack = ItemSerializer.decode(claim.itemData(), player.level().getServer().registryAccess());
                if (!stack.isEmpty()) {
                    inventory.setItem(index, withClaimLore(player, stack.copy(), claim));
                    claimSlots.put(index, claim);
                }
            }
            decorateSimpleNav(player, inventory, Tab.CLAIMS);
            player.openMenu(sixRow(Lang.tr(player, "gui.claims.title", page + 1), inventory,
                    new ClaimHandler(player, page, claimSlots)));
        }));
    }

    public void openPayments(ServerPlayer player, int page) {
        manager.payments(player, page).thenAccept(payments -> player.level().getServer().execute(() -> {
            SimpleContainer inventory = new SimpleContainer(54);
            Map<Integer, Long> paymentSlots = new HashMap<>();
            for (int index = 0; index < payments.size() && index < EchoesAuctionHouseMod.PAGE_SIZE; index++) {
                PaymentRecord payment = payments.get(index);
                ItemStack token = new ItemStack(Items.GOLD_NUGGET);
                token.set(DataComponents.CUSTOM_NAME, Component.literal(EchoesAuctionHouseMod.config().formatMoney(payment.amount()))
                        .withStyle(ChatFormatting.GOLD).withStyle(style -> style.withItalic(false)));
                token.set(DataComponents.LORE, new ItemLore(List.of(
                        Component.literal(payment.reason()).withStyle(ChatFormatting.GRAY),
                        Lang.tr(player, "gui.payment.clickCollect").withStyle(ChatFormatting.GREEN))));
                inventory.setItem(index, token);
                paymentSlots.put(index, payment.id());
            }
            decorateSimpleNav(player, inventory, null);
            player.openMenu(sixRow(Lang.tr(player, "gui.payments.title", page + 1), inventory,
                    new PaymentHandler(player, page, paymentSlots)));
        }));
    }

    // --- Browse (sort / category / search) ----------------------------------

    private void openBrowse(ServerPlayer player, BrowseState state) {
        manager.browse(state.page(), state.sort(), state.category(), state.search()).thenAccept(listings ->
                player.level().getServer().execute(() -> {
                    SimpleContainer inventory = new SimpleContainer(54);
                    Map<Integer, AuctionListing> listingSlots = new HashMap<>();
                    for (int index = 0; index < listings.size() && index < EchoesAuctionHouseMod.PAGE_SIZE; index++) {
                        AuctionListing listing = listings.get(index);
                        ItemStack stack = ItemSerializer.decode(listing.itemData(), player.level().getServer().registryAccess());
                        if (!stack.isEmpty()) {
                            inventory.setItem(index, withAuctionLore(player, stack.copy(), listing, true));
                            listingSlots.put(index, listing);
                        }
                    }
                    decorateBrowseNav(player, inventory, state);
                    player.openMenu(sixRow(
                            Lang.tr(player, "gui.browse.title", EchoesAuctionHouseMod.config().auctionHouseName(), state.page() + 1),
                            inventory, new BrowseHandler(player, state, listingSlots)));
                    player.level().playSound(null, player.blockPosition(),
                            net.minecraft.sounds.SoundEvents.UI_BUTTON_CLICK.value(),
                            net.minecraft.sounds.SoundSource.PLAYERS, 0.4f, 1.2f);
                }));
    }

    private void placeListings(ServerPlayer player, SimpleContainer inventory, Map<Integer, Long> slots,
                               List<AuctionListing> listings, boolean buyerView) {
        for (int index = 0; index < listings.size() && index < EchoesAuctionHouseMod.PAGE_SIZE; index++) {
            AuctionListing listing = listings.get(index);
            ItemStack stack = ItemSerializer.decode(listing.itemData(), player.level().getServer().registryAccess());
            if (!stack.isEmpty()) {
                inventory.setItem(index, withAuctionLore(player, stack.copy(), listing, buyerView));
                slots.put(index, listing.id());
            }
        }
    }

    // --- Purchase / sell confirmation ---------------------------------------

    private void openBuyConfirm(ServerPlayer player, AuctionListing listing, BrowseState returnState) {
        ItemStack stack = ItemSerializer.decode(listing.itemData(), player.level().getServer().registryAccess());
        SimpleContainer inventory = confirmScreen(player,
                withAuctionLore(player, stack.copy(), listing, true),
                Lang.s(player, "gui.confirm.payLabel", EchoesAuctionHouseMod.config().formatMoney(listing.buyoutPrice())));
        player.openMenu(sized(Lang.tr(player, "gui.buy.title"), inventory, 3,
                new BuyConfirmHandler(player, listing.id(), returnState)));
    }

    private void startSell(ServerPlayer player) {
        if (player.getMainHandItem().isEmpty()) {
            player.sendSystemMessage(Lang.tr(player, "gui.sell.holdItem").withStyle(ChatFormatting.RED));
            return;
        }
        ChatInput.await(player, Lang.s(player, "gui.sell.promptPrice"), input -> {
            if (input.isEmpty() || input.equalsIgnoreCase("cancel")) {
                openBrowse(player, BrowseState.initial());
                return;
            }
            long price;
            try {
                price = Long.parseLong(input.replace(",", "").trim());
            } catch (NumberFormatException exception) {
                player.sendSystemMessage(Lang.tr(player, "err.notValidPrice").withStyle(ChatFormatting.RED));
                openBrowse(player, BrowseState.initial());
                return;
            }
            if (price < EchoesAuctionHouseMod.config().minListingPrice() || price > EchoesAuctionHouseMod.config().maxListingPrice()) {
                player.sendSystemMessage(Lang.tr(player, "err.priceRange",
                        EchoesAuctionHouseMod.config().formatMoney(EchoesAuctionHouseMod.config().minListingPrice()),
                        EchoesAuctionHouseMod.config().formatMoney(EchoesAuctionHouseMod.config().maxListingPrice())).withStyle(ChatFormatting.RED));
                openBrowse(player, BrowseState.initial());
                return;
            }
            openSellConfirm(player, price);
        });
    }

    private void openSellConfirm(ServerPlayer player, long price) {
        ItemStack held = player.getMainHandItem();
        if (held.isEmpty()) {
            player.sendSystemMessage(Lang.tr(player, "err.noLongerHolding").withStyle(ChatFormatting.RED));
            return;
        }
        long fee = EchoesAuctionHouseMod.config().listingFeeFor(price);
        ItemStack preview = held.copy();
        List<Component> lore = new ArrayList<>();
        lore.add(Lang.tr(player, "lore.buyout").withStyle(ChatFormatting.GRAY)
                .append(Component.literal(EchoesAuctionHouseMod.config().formatMoney(price)).withStyle(ChatFormatting.GOLD)));
        if (fee > 0) {
            lore.add(Lang.tr(player, "lore.listingFee").withStyle(ChatFormatting.GRAY)
                    .append(Component.literal(EchoesAuctionHouseMod.config().formatMoney(fee)).withStyle(ChatFormatting.RED)));
        }
        lore.add(Lang.tr(player, "lore.duration").withStyle(ChatFormatting.GRAY)
                .append(Component.literal(EchoesAuctionHouseMod.DEFAULT_LISTING_HOURS + "h").withStyle(ChatFormatting.YELLOW)));
        preview.set(DataComponents.LORE, new ItemLore(lore));
        SimpleContainer inventory = confirmScreen(player, preview, Lang.s(player, "gui.sell.title"));
        player.openMenu(sized(Lang.tr(player, "gui.sell.title"), inventory, 3,
                new SellConfirmHandler(player, price)));
    }

    private SimpleContainer confirmScreen(ServerPlayer player, ItemStack item, String confirmLabel) {
        SimpleContainer inventory = new SimpleContainer(27);
        for (int i = 0; i < 27; i++) {
            inventory.setItem(i, filler());
        }
        inventory.setItem(CONFIRM_ITEM_SLOT, item);
        inventory.setItem(CONFIRM_YES_SLOT, namedButton(Items.LIME_STAINED_GLASS_PANE, confirmLabel, ChatFormatting.GREEN));
        inventory.setItem(CONFIRM_NO_SLOT, namedButton(Items.RED_STAINED_GLASS_PANE, Lang.s(player, "gui.confirm.cancel"), ChatFormatting.RED));
        return inventory;
    }

    // --- Click handlers ------------------------------------------------------

    private final class BrowseHandler implements ClickHandler {
        private final ServerPlayer player;
        private final BrowseState state;
        private final Map<Integer, AuctionListing> slots;

        private BrowseHandler(ServerPlayer player, BrowseState state, Map<Integer, AuctionListing> slots) {
            this.player = player;
            this.state = state;
            this.slots = slots;
        }

        @Override
        public void click(int slot, int button) {
            switch (slot) {
                case PREVIOUS_SLOT -> { openBrowse(player, state.withPage(state.page() - 1)); return; }
                case NEXT_SLOT -> { openBrowse(player, state.withPage(state.page() + 1)); return; }
                case HOME_SLOT -> { openBrowse(player, state); return; }
                case SORT_SLOT -> { openBrowse(player, state.withSort(state.sort().next())); return; }
                case CATEGORY_SLOT -> { openBrowse(player, state.withCategory(nextCategory(state.category()))); return; }
                case SEARCH_SLOT -> {
                    if (button == 1) {
                        openBrowse(player, state.withSearch(null));
                    } else {
                        ChatInput.await(player, Lang.s(player, "gui.search.prompt"), input -> {
                            if (input.isEmpty() || input.equalsIgnoreCase("cancel")) {
                                openBrowse(player, state);
                            } else {
                                openBrowse(player, state.withSearch(input));
                            }
                        });
                    }
                    return;
                }
                case MINE_SLOT -> { openMine(player, 0); return; }
                case CLAIMS_SLOT -> { openClaims(player, 0); return; }
                case SELL_SLOT -> { startSell(player); return; }
                default -> { /* fall through to item handling */ }
            }
            AuctionListing listing = slots.get(slot);
            if (listing == null) {
                return;
            }
            boolean wantsBid = button == 1 || !listing.hasBuyout();
            if (wantsBid) {
                manager.bid(player, listing.id(), listing.nextBidMinimum()).thenAccept(result -> player.level().getServer().execute(() -> {
                    player.sendSystemMessage(Component.literal(result.message()));
                    openBrowse(player, state);
                }));
            } else {
                openBuyConfirm(player, listing, state);
            }
        }
    }

    private final class MineHandler implements ClickHandler {
        private final ServerPlayer player;
        private final int page;
        private final Map<Integer, Long> slots;

        private MineHandler(ServerPlayer player, int page, Map<Integer, Long> slots) {
            this.player = player;
            this.page = page;
            this.slots = slots;
        }

        @Override
        public void click(int slot, int button) {
            if (slot == PREVIOUS_SLOT) { openMine(player, Math.max(0, page - 1)); return; }
            if (slot == NEXT_SLOT) { openMine(player, page + 1); return; }
            if (handleSimpleNav(player, slot)) { return; }
            Long listingId = slots.get(slot);
            if (listingId == null) { return; }
            manager.cancel(player, listingId).thenAccept(result -> player.level().getServer().execute(() -> {
                player.sendSystemMessage(Component.literal(result.message()));
                openMine(player, page);
            }));
        }
    }

    private final class ClaimHandler implements ClickHandler {
        private final ServerPlayer player;
        private final int page;
        private final Map<Integer, ClaimRecord> slots;

        private ClaimHandler(ServerPlayer player, int page, Map<Integer, ClaimRecord> slots) {
            this.player = player;
            this.page = page;
            this.slots = slots;
        }

        @Override
        public void click(int slot, int button) {
            if (slot == PREVIOUS_SLOT) { openClaims(player, Math.max(0, page - 1)); return; }
            if (slot == NEXT_SLOT) { openClaims(player, page + 1); return; }
            if (handleSimpleNav(player, slot)) { return; }
            ClaimRecord claim = slots.get(slot);
            if (claim == null) { return; }
            ItemStack stack = ItemSerializer.decode(claim.itemData(), player.level().getServer().registryAccess());
            if (stack.isEmpty()) { return; }
            if (!player.getInventory().add(stack.copy())) {
                player.sendSystemMessage(Lang.tr(player, "gui.claim.makeRoom").withStyle(ChatFormatting.RED));
                return;
            }
            manager.deleteClaim(claim.id(), player.getUUID()).thenRun(() -> player.level().getServer().execute(() -> openClaims(player, page)));
        }
    }

    private final class PaymentHandler implements ClickHandler {
        private final ServerPlayer player;
        private final int page;
        private final Map<Integer, Long> slots;

        private PaymentHandler(ServerPlayer player, int page, Map<Integer, Long> slots) {
            this.player = player;
            this.page = page;
            this.slots = slots;
        }

        @Override
        public void click(int slot, int button) {
            if (slot == PREVIOUS_SLOT) { openPayments(player, Math.max(0, page - 1)); return; }
            if (slot == NEXT_SLOT) { openPayments(player, page + 1); return; }
            if (handleSimpleNav(player, slot)) { return; }
            Long paymentId = slots.get(slot);
            if (paymentId == null) { return; }
            manager.claimPayment(player, paymentId).thenAccept(result -> player.level().getServer().execute(() -> {
                player.sendSystemMessage(Component.literal(result.message()));
                openPayments(player, page);
            }));
        }
    }

    private final class BuyConfirmHandler implements ClickHandler {
        private final ServerPlayer player;
        private final long listingId;
        private final BrowseState returnState;

        private BuyConfirmHandler(ServerPlayer player, long listingId, BrowseState returnState) {
            this.player = player;
            this.listingId = listingId;
            this.returnState = returnState;
        }

        @Override
        public void click(int slot, int button) {
            if (slot == CONFIRM_YES_SLOT) {
                manager.buyout(player, listingId).thenAccept(result -> player.level().getServer().execute(() -> {
                    player.sendSystemMessage(Component.literal(result.message()));
                    openBrowse(player, returnState);
                }));
            } else if (slot == CONFIRM_NO_SLOT) {
                openBrowse(player, returnState);
            }
        }
    }

    private final class SellConfirmHandler implements ClickHandler {
        private final ServerPlayer player;
        private final long price;

        private SellConfirmHandler(ServerPlayer player, long price) {
            this.player = player;
            this.price = price;
        }

        @Override
        public void click(int slot, int button) {
            if (slot == CONFIRM_YES_SLOT) {
                ItemStack held = player.getMainHandItem();
                manager.listItem(player, held, price, 0L, EchoesAuctionHouseMod.DEFAULT_LISTING_HOURS)
                        .thenAccept(result -> player.level().getServer().execute(() -> {
                            player.sendSystemMessage(Component.literal(result.message()));
                            openMine(player, 0);
                        }));
            } else if (slot == CONFIRM_NO_SLOT) {
                openBrowse(player, BrowseState.initial());
            }
        }
    }

    // --- Navigation decoration ----------------------------------------------

    private boolean handleSimpleNav(ServerPlayer player, int slot) {
        switch (slot) {
            case HOME_SLOT -> { openBrowse(player, BrowseState.initial()); return true; }
            case MINE_SLOT -> { openMine(player, 0); return true; }
            case CLAIMS_SLOT -> { openClaims(player, 0); return true; }
            case PAYMENTS_SLOT -> { openPayments(player, 0); return true; }
            case SELL_SLOT -> { startSell(player); return true; }
            default -> { return false; }
        }
    }

    private void decorateBrowseNav(ServerPlayer player, SimpleContainer inventory, BrowseState state) {
        for (int slot = 45; slot < 54; slot++) {
            inventory.setItem(slot, filler());
        }
        inventory.setItem(PREVIOUS_SLOT, namedButton(Items.ARROW, Lang.s(player, "nav.previousPage"), ChatFormatting.YELLOW));
        inventory.setItem(NEXT_SLOT, namedButton(Items.ARROW, Lang.s(player, "nav.nextPage"), ChatFormatting.YELLOW));
        inventory.setItem(HOME_SLOT, namedButton(Items.SUNFLOWER, Lang.s(player, "nav.refresh"), ChatFormatting.GREEN));
        inventory.setItem(SORT_SLOT, lored(Items.COMPARATOR, Lang.s(player, "nav.sort"), ChatFormatting.AQUA, state.sort().label()));
        inventory.setItem(CATEGORY_SLOT, lored(Items.CHEST, Lang.s(player, "nav.category"), ChatFormatting.AQUA, ItemCategories.label(state.category())));
        inventory.setItem(SEARCH_SLOT, lored(Items.SPYGLASS, Lang.s(player, "nav.search"), ChatFormatting.AQUA,
                state.search() == null || state.search().isBlank() ? Lang.s(player, "nav.search.none") : state.search()));
        inventory.setItem(MINE_SLOT, namedButton(Items.WRITABLE_BOOK, Lang.s(player, "nav.yourListings"), ChatFormatting.WHITE));
        inventory.setItem(CLAIMS_SLOT, namedButton(Items.ENDER_CHEST, Lang.s(player, "nav.collectionBin"), ChatFormatting.WHITE));
        inventory.setItem(SELL_SLOT, namedButton(Items.GOLD_INGOT, Lang.s(player, "nav.sellHeldItem"), ChatFormatting.GOLD));
    }

    private void decorateSimpleNav(ServerPlayer player, SimpleContainer inventory, Tab active) {
        for (int slot = 45; slot < 54; slot++) {
            inventory.setItem(slot, filler());
        }
        inventory.setItem(PREVIOUS_SLOT, namedButton(Items.ARROW, Lang.s(player, "nav.previousPage"), ChatFormatting.YELLOW));
        inventory.setItem(NEXT_SLOT, namedButton(Items.ARROW, Lang.s(player, "nav.nextPage"), ChatFormatting.YELLOW));
        inventory.setItem(HOME_SLOT, namedButton(Items.COMPASS, Lang.s(player, "nav.browseAuctions"), ChatFormatting.GREEN));
        inventory.setItem(PAYMENTS_SLOT, namedButton(Items.GOLD_NUGGET, Lang.s(player, "nav.payments"), ChatFormatting.GOLD));
        inventory.setItem(MINE_SLOT, tabButton(player, Items.WRITABLE_BOOK, Lang.s(player, "nav.yourListings"), active == Tab.MINE));
        inventory.setItem(CLAIMS_SLOT, tabButton(player, Items.ENDER_CHEST, Lang.s(player, "nav.collectionBin"), active == Tab.CLAIMS));
        inventory.setItem(SELL_SLOT, namedButton(Items.GOLD_INGOT, Lang.s(player, "nav.sellHeldItem"), ChatFormatting.GOLD));
    }

    private static String nextCategory(String current) {
        List<String> order = ItemCategories.ORDER;
        if (current == null) {
            return order.get(0);
        }
        int index = order.indexOf(current);
        if (index < 0 || index == order.size() - 1) {
            return null;
        }
        return order.get(index + 1);
    }

    // --- Menu plumbing -------------------------------------------------------

    private MenuProvider sixRow(Component title, SimpleContainer inventory, ClickHandler handler) {
        return new AuctionScreenFactory(title, inventory, handler, MenuType.GENERIC_9x6, 6);
    }

    private MenuProvider sized(Component title, SimpleContainer inventory, int rows, ClickHandler handler) {
        MenuType<ChestMenu> type = switch (rows) {
            case 1 -> MenuType.GENERIC_9x1;
            case 2 -> MenuType.GENERIC_9x2;
            case 3 -> MenuType.GENERIC_9x3;
            case 4 -> MenuType.GENERIC_9x4;
            case 5 -> MenuType.GENERIC_9x5;
            default -> MenuType.GENERIC_9x6;
        };
        return new AuctionScreenFactory(title, inventory, handler, type, rows);
    }

    private record AuctionScreenFactory(Component title, SimpleContainer inventory, ClickHandler clickHandler,
                                        MenuType<ChestMenu> type, int rows) implements MenuProvider {
        @Override
        public Component getDisplayName() {
            return title;
        }

        @Override
        public AbstractContainerMenu createMenu(int syncId, Inventory playerInventory, Player player) {
            return new AuctionScreenHandler(syncId, playerInventory, inventory, clickHandler, type, rows);
        }
    }

    private interface ClickHandler {
        void click(int slot, int button);
    }

    private static ItemStack namedButton(net.minecraft.world.level.ItemLike item, String name, ChatFormatting color) {
        ItemStack stack = new ItemStack(item);
        stack.set(DataComponents.CUSTOM_NAME, Component.literal(name).withStyle(color).withStyle(style -> style.withItalic(false)));
        return stack;
    }

    private static ItemStack lored(net.minecraft.world.level.ItemLike item, String name, ChatFormatting color, String value) {
        ItemStack stack = namedButton(item, name, color);
        stack.set(DataComponents.LORE, new ItemLore(List.of(
                Component.literal(value).withStyle(ChatFormatting.YELLOW).withStyle(style -> style.withItalic(false)))));
        return stack;
    }

    private static ItemStack tabButton(ServerPlayer player, net.minecraft.world.level.ItemLike item, String name, boolean active) {
        ItemStack stack = namedButton(item, name, active ? ChatFormatting.AQUA : ChatFormatting.WHITE);
        if (active) {
            stack.set(DataComponents.LORE, new ItemLore(List.of(Lang.tr(player, "nav.viewing").withStyle(ChatFormatting.DARK_AQUA))));
        }
        return stack;
    }

    private static ItemStack filler() {
        ItemStack stack = new ItemStack(Items.GRAY_STAINED_GLASS_PANE);
        stack.set(DataComponents.CUSTOM_NAME, Component.literal(" "));
        return stack;
    }

    private static ItemStack withAuctionLore(ServerPlayer player, ItemStack stack, AuctionListing listing, boolean buyerView) {
        List<Component> lines = new ArrayList<>();
        ItemLore existingLore = stack.get(DataComponents.LORE);
        if (existingLore != null && !existingLore.lines().isEmpty()) {
            lines.addAll(existingLore.lines());
            lines.add(Component.empty());
        }
        lines.add(Lang.tr(player, "lore.auctionNumber", listing.id()).withStyle(ChatFormatting.DARK_GRAY));
        lines.add(Lang.tr(player, "lore.seller").withStyle(ChatFormatting.GRAY)
                .append(Component.literal(listing.sellerName()).withStyle(ChatFormatting.WHITE)));
        if (listing.hasBuyout()) {
            lines.add(Lang.tr(player, "lore.buyout").withStyle(ChatFormatting.GRAY)
                    .append(Component.literal(EchoesAuctionHouseMod.config().formatMoney(listing.buyoutPrice())).withStyle(ChatFormatting.GOLD)));
        } else {
            lines.add(Lang.tr(player, "lore.buyout").withStyle(ChatFormatting.GRAY)
                    .append(Lang.tr(player, "lore.buyoutNone").withStyle(ChatFormatting.DARK_GRAY)));
        }
        lines.add(Lang.tr(player, "lore.currentBid").withStyle(ChatFormatting.GRAY)
                .append(Component.literal(EchoesAuctionHouseMod.config().formatMoney(listing.highestBid())).withStyle(ChatFormatting.AQUA)));
        lines.add(Lang.tr(player, "lore.nextBid").withStyle(ChatFormatting.GRAY)
                .append(Component.literal(EchoesAuctionHouseMod.config().formatMoney(listing.nextBidMinimum())).withStyle(ChatFormatting.AQUA)));
        if (listing.hasBid()) {
            lines.add(Lang.tr(player, "lore.topBidder").withStyle(ChatFormatting.GRAY)
                    .append(Component.literal(listing.highestBidderName()).withStyle(ChatFormatting.WHITE)));
        }
        lines.add(Lang.tr(player, "lore.expiresIn").withStyle(ChatFormatting.GRAY)
                .append(Component.literal(formatRemaining(listing.expiresAt())).withStyle(ChatFormatting.YELLOW)));
        lines.add(Component.empty());
        if (buyerView) {
            if (listing.hasBuyout()) {
                lines.add(Lang.tr(player, "lore.clickBuy").withStyle(ChatFormatting.GREEN));
            }
            lines.add(Lang.tr(player, "lore.clickBid").withStyle(ChatFormatting.GREEN));
        } else {
            lines.add(Lang.tr(player, "lore.clickCancel").withStyle(ChatFormatting.RED));
        }
        stack.set(DataComponents.LORE, new ItemLore(lines));
        return stack;
    }

    private static ItemStack withClaimLore(ServerPlayer player, ItemStack stack, ClaimRecord claim) {
        List<Component> lines = new ArrayList<>();
        ItemLore existingLore = stack.get(DataComponents.LORE);
        if (existingLore != null && !existingLore.lines().isEmpty()) {
            lines.addAll(existingLore.lines());
            lines.add(Component.empty());
        }
        lines.add(Component.literal(claim.reason()).withStyle(ChatFormatting.GRAY));
        lines.add(Lang.tr(player, "lore.clickCollect").withStyle(ChatFormatting.GREEN));
        stack.set(DataComponents.LORE, new ItemLore(lines));
        return stack;
    }

    private static String formatRemaining(long expiresAt) {
        long millis = Math.max(0L, expiresAt - System.currentTimeMillis());
        Duration duration = Duration.ofMillis(millis);
        long days = duration.toDays();
        long hours = duration.toHoursPart();
        long minutes = duration.toMinutesPart();
        if (days > 0) {
            return days + "d " + hours + "h";
        }
        if (hours > 0) {
            return hours + "h " + minutes + "m";
        }
        return Math.max(1L, minutes) + "m";
    }

    private static final class AuctionScreenHandler extends ChestMenu {
        private final ClickHandler clickHandler;
        private final int size;

        private AuctionScreenHandler(int syncId, Inventory playerInventory, Container inventory, ClickHandler clickHandler,
                                     MenuType<ChestMenu> type, int rows) {
            super(type, syncId, playerInventory, inventory, rows);
            this.clickHandler = clickHandler;
            this.size = rows * 9;
        }

        @Override
        public void clicked(int slotIndex, int button, ContainerInput actionType, Player player) {
            if (slotIndex >= 0 && slotIndex < size && player instanceof ServerPlayer) {
                clickHandler.click(slotIndex, button);
                return;
            }
            super.clicked(slotIndex, button, actionType, player);
        }

        @Override
        public ItemStack quickMoveStack(Player player, int slot) {
            return ItemStack.EMPTY;
        }
    }
}
