# Echoes of Aegis Auction House

Server-side Fabric auction house for Minecraft/Fabric `26.1.2`.

## Features

- SQLite persistence with async database executor
- Economy abstraction with SQLite fallback balances
- Built-in SQLite economy commands
- Configurable playtime money rewards
- Server-side chest GUI with pagination
- Buyout and bid listings
- 10 active listings per player
- No taxes or fees
- Claim storage for unsold, bought, and won items
- Expiration scheduler
- Configurable auction house display name

## Config

On first server start the mod creates:

```json
world/echoesauctionhouse/config.json
```

Example:

```json
{
  "auctionHouseName": "Aegis Market",
  "currencySingular": "coin",
  "currencyPlural": "coins",
  "startingBalance": 100,
  "payCommandEnabled": true,
  "playtimeRewardsEnabled": true,
  "playtimeRewardAmount": 10,
  "playtimeRewardMinutes": 15
}
```

Use `/ah admin reload` or restart the server after changing the config.

## Build

```bash
gradle build
```

Minecraft/Fabric `26.1.2` requires Java 25.

## Commands

- `/ah` opens the auction house.
- `/ah page <page>` opens a specific page.
- `/ah sell <buyout> [minBid] [hours]` lists the item in your main hand.
- `/ah bid <listingId> <amount>` places a bid.
- `/ah buy <listingId>` buys out a listing.
- `/ah claim` opens claim pickup.
- `/ah cancel <listingId>` cancels one of your active listings.
- `/ah balance` shows fallback economy balance.
- `/ah admin balance add <player> <amount>` adds fallback money.
- `/ah admin expire` manually runs the expiration pass.
- `/ah admin reload` reloads the config.
- `/money` shows your balance.
- `/money top` shows the richest players.
- `/pay <player> <amount>` pays another player.
- `/eco balance <player>` checks another player's balance.
- `/eco set <player> <amount>` sets a balance.
- `/eco add <player> <amount>` adds money.
- `/eco take <player> <amount>` removes money.
- `/eco top` shows the richest players.

The built jar goes in the server `mods` folder together with Fabric API.
