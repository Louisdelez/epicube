# Auction House — `/ah` Economy

**Package:** `com.echoesofaegis.auctionhouse` · **Mod id:** `echoesauctionhouse` ·
**Entry point:** `com.echoesofaegis.auctionhouse.EchoesAuctionHouseMod` · **Minecraft:** `26.1.2`
(server-side) · **License:** MIT

A server-side player auction house with a chest-based GUI, bids, instant buyouts, a collection
bin for items, a payments queue for sale proceeds, and a built-in economy. It is an **MIT fork of
"Echoes of Aegis: Auction House"**; the original package, mod id, and copyright attribution
("Copyright (c) 2026 Echoes of Aegis" in the mod's own `LICENSE`) are preserved.

## Purpose

- List the item in your hand for a **buyout** price and/or a **minimum bid**.
- **Bid** on or **buy** other players' listings; outbid bidders are refunded automatically.
- Collect won/bought/expired/cancelled items from a **collection bin** (`/ah claim`).
- A self-contained **SQLite economy** with `/money`, `/pay`, `/eco` commands (and an optional
  hook for an external economy mod).

## Architecture

`EchoesAuctionHouseMod.start` wires the pieces on server start (`EchoesAuctionHouseMod.java:64`):

- **`AuctionDatabase`** — SQLite (shaded `org.xerial:sqlite-jdbc`) with an async executor, stored
  at `<world>/echoesauctionhouse/`. Tables: `listings`, `claims`, `balances`, `payments`.
- **`EconomyService`** — `SqliteEconomyService` over the `balances` table (`EconomyServices.create`).
  An `OctoEconomyHook` detects an external economy mod but the mod still uses its own SQLite
  economy as the stable backend.
- **`AuctionManager`** — all business logic (list/bid/buyout/cancel/expire/claim/pay).
- **`AuctionGui`** — the inventory-driven front end.
- **`GuildhallProvider`** — optional "Echoes Guildhall" integration (off by default).

A repeating tick expires due auctions once a minute and, if enabled, pays out playtime rewards
(`EchoesAuctionHouseMod.java:47`).

## Listing economics & lifecycle (`AuctionManager.java`)

- **Listing limit:** `MAX_ACTIVE_LISTINGS_PER_PLAYER = 10` (+ a per-guild-level bonus if
  Guildhall is on); `auction.admin` holders are unlimited (`AuctionManager.java:273`).
- **Listing fee:** optional flat + percent of the asking price, withdrawn up front and refunded
  if listing fails. The item is removed from the hand only when the listing is actually written,
  and re-validated against the hand at each step to prevent dupes.
- **Buyout:** withdraws from the buyer, pays the seller `payoutAfterTax(price)` (sales tax
  optional), refunds any standing bidder, and adds the item to the buyer's **collection bin** (a
  `claim`). The listing is marked `SOLD`.
- **Bid:** must be `≥ nextBidMinimum` (`highestBid+1`, or `minBid` for the first bid). The
  previous high bidder is refunded; a bid `≥ buyout` is promoted to a buyout. **Anti-snipe:** a
  bid within `antiSnipeSeconds` of the end extends the expiry.
- **Cancel:** seller-only; refunds the standing bidder and returns the item via the collection
  bin (`CANCELLED`).
- **Expiry** (`expireAuctions`): a listing with a bid sells to the top bidder (seller paid,
  bidder gets a claim); with no bid the item returns to the seller's bin.
- **Payouts:** `instantPayout` (default `true`) credits the seller's balance immediately;
  otherwise proceeds queue in `/ah payments` (`PaymentRecord`) to be collected manually.

## The GUI (`AuctionGui.java`)

The front end is built entirely from **vanilla chest container menus** (`GENERIC_9x6` for lists,
`GENERIC_9x3` for confirmations) — no client mod needed. Listings are shown as the real item with
appended **lore** (auction number, seller, buyout, current/next bid, top bidder, time remaining,
and click hints), and a **bottom navigation bar** (row 6) of named glass/tool buttons.

| View | Opened by | Notes |
| --- | --- | --- |
| **Browse** | `/ah`, `/ah page <n>` | Paged (`PAGE_SIZE = 45`), with **sort** (newest/oldest/price↑/price↓/expiring), **category** filter, and **search** (chat input). Left-click buys/opens buy-confirm; right-click or auction-only listings bid. |
| **Your listings** | `/ah active`, `/ah listings` | Click a listing to cancel it. |
| **Collection bin** | `/ah claim` | Click an item to withdraw it into your inventory (must have room). |
| **Payments** | `/ah payments` | Gold-nugget tokens; click to collect queued sale money. |
| **Buy / Sell confirm** | from Browse / `Sell held item` | 9×3 confirm screen with green/red buttons. |

The sell flow (`startSell`) prompts for a price via **chat input** (`ChatInput`), validates it
against `minListingPrice`/`maxListingPrice`, shows a confirmation with the listing fee and
duration, then lists. Titles and all button/lore text are localized server-side (see i18n).

### Sort orders (`BrowseSort.java`)

`NEWEST`, `OLDEST`, `PRICE_LOW`, `PRICE_HIGH`, `EXPIRING` — each a fixed, trusted SQL `ORDER BY`
fragment (no user input interpolated). Effective price prefers buyout, falling back to bid.

## Commands (`AuctionCommands.java`)

### Auction house — `/ah`

| Command | Effect |
| --- | --- |
| `/ah` | Open the browse GUI |
| `/ah page <page>` | Open a specific browse page |
| `/ah sell <buyout> [minBid] [hours]` | List the held item (default duration `DEFAULT_LISTING_HOURS = 72`) |
| `/ah bid <listingId> <amount>` | Place a bid |
| `/ah buy <listingId>` | Buy out a listing |
| `/ah claim` | Open the collection bin |
| `/ah active` · `/ah listings` | Open your active listings |
| `/ah payments` | Open queued sale payments |
| `/ah cancel <listingId>` | Cancel your listing |
| `/ah balance` | Show your balance |
| `/ah help` | Command help |
| `/ah admin expire` | Run the expiry pass now (admin) |
| `/ah admin reload` | Reload `config.json` (admin) |
| `/ah admin balance add <player> <amount>` | Give money (admin) |

### Economy — `/money`, `/pay`, `/eco`

| Command | Effect |
| --- | --- |
| `/money` · `/eco` | Show your balance |
| `/money top` · `/eco top` | Top 10 richest players |
| `/pay <player> <amount>` | Pay another player (if `payCommandEnabled`) |
| `/eco balance <player>` | Check another player's balance |
| `/eco set|add|take <player> <amount>` | Admin balance management |

Admin subcommands are gated by the `auction.admin` permission node (op level 2 fallback),
`AuctionCommands.isOperator` (`AuctionCommands.java:324`).

## Money formatting & configuration

`formatMoney(amount)` returns `currencySymbol + thousands-separated amount`, e.g. `$1,250`
(`AuctionHouseConfig.java:104`). Config is `<world>/echoesauctionhouse/config.json`, rewritten on
load so missing fields are filled with defaults (`AuctionHouseConfig.load`):

| Field | Default | Meaning |
| --- | --- | --- |
| `auctionHouseName` | `Auction House` | GUI/branding name |
| `currencySymbol` | `$` | Prefix in `formatMoney` |
| `startingBalance` | `100` | New-player balance |
| `payCommandEnabled` | `true` | Allow `/pay` |
| `instantPayout` | `true` | Credit sales immediately vs. queue in `/ah payments` |
| `playtimeRewardsEnabled` | `false` | Periodic online-player payouts |
| `playtimeRewardMinutes` | `15` | Reward interval |
| `playtimeRewardAmount` | `50` | Reward amount |
| `salesTaxPercent` | `0.0` | % deducted from seller payout |
| `listingFeeFlat` | `0` | Flat fee on listing |
| `listingFeePercent` | `0.0` | % of ask charged on listing |
| `minListingPrice` / `maxListingPrice` | `1` / `1,000,000,000` | Price bounds |
| `antiSnipeSeconds` | `20` | Late-bid timer extension |
| `guildhallIntegrationEnabled` | `false` | Echoes Guildhall hook |
| `guildListingBonusPerLevel`, `guildXpForListing`, `guildXpForSaleDivisor`, `guildXpForSaleMax` | `1`, `5`, `100`, `250` | Guildhall tuning |

Values are sanitized on load (percent clamped to 0–100, non-negatives, `max ≥ min`).

> The mod's own `README.md` shows an older example config (e.g. `currencySingular`/`currencyPlural`,
> "no taxes or fees"); the **authoritative** schema is `AuctionHouseConfig.java` above.

## The `Lang` table

Like the other mods, the GUI/chat strings are resolved **server-side per player** from `Lang`
(`Lang.java:483`) rather than `Component.translatable`, because clients are vanilla. Keys are
grouped by prefix: `cmd.*` (command output and `/ah help`), `gui.*` (screen titles and prompts),
`nav.*` (navigation buttons), `lore.*` (listing lore lines), `err.*` (validation), and
`mod.reward.*`. Supported languages: **FR / EN / DE / ES / IT**, English fallback.

## Dependencies

- **Fabric Loader** `>=0.19.2`, **Fabric API** `*`
- **fabric-permissions-api** (compile-only; LuckPerms at runtime) for `auction.admin`
- **Shaded** `org.xerial:sqlite-jdbc` for storage
- **Suggested (optional):** `octoeconomyapi`, `eights_economy_p`, `echoesguildhall`
- **No Polymer** — the GUI is plain chest menus.

## Build

```bash
cd mods/auction-house
./gradlew build          # JDK 21+ (release 25)
# → build/libs/echoesauctionhouse-1.0.2.jar
```

Place the jar in the server `mods/` folder with Fabric API (and LuckPerms for the admin node).
Server-only; SQLite is created automatically under the world folder on first start.

## Internationalization

Server-side per-player resolution from `player.clientInformation().language()` in **FR / EN / DE /
ES / IT** with an English fallback (`Lang.lang`, `Lang.java:483`). Item display names inside the
GUI come from the items themselves (`getHoverName()`); all surrounding titles, lore and messages
come from the `Lang` table.
