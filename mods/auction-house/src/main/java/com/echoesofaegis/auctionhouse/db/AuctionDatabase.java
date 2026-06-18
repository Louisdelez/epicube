package com.echoesofaegis.auctionhouse.db;

import com.echoesofaegis.auctionhouse.auction.AuctionListing;
import com.echoesofaegis.auctionhouse.auction.AuctionStatus;
import com.echoesofaegis.auctionhouse.auction.BrowseSort;
import com.echoesofaegis.auctionhouse.auction.ClaimRecord;
import com.echoesofaegis.auctionhouse.auction.PaymentRecord;
import com.echoesofaegis.auctionhouse.economy.BalanceEntry;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public final class AuctionDatabase implements AutoCloseable {
    private final ExecutorService executor = Executors.newSingleThreadExecutor(runnable -> {
        Thread thread = new Thread(runnable, "EchoesAuctionHouse-SQLite");
        thread.setDaemon(true);
        return thread;
    });
    private final Path databaseFile;
    private Connection connection;

    public AuctionDatabase(Path dataDirectory) {
        this.databaseFile = dataDirectory.resolve("auctionhouse.sqlite");
    }

    public CompletableFuture<Void> initialize() {
        return run(() -> {
            try {
                Files.createDirectories(databaseFile.getParent());
                connection = DriverManager.getConnection("jdbc:sqlite:" + databaseFile);
                connection.setAutoCommit(true);
                try (Statement statement = connection.createStatement()) {
                    statement.executeUpdate("""
                            CREATE TABLE IF NOT EXISTS listings (
                                id INTEGER PRIMARY KEY AUTOINCREMENT,
                                seller_uuid TEXT NOT NULL,
                                seller_name TEXT NOT NULL,
                                item_data TEXT NOT NULL,
                                created_at INTEGER NOT NULL,
                                expires_at INTEGER NOT NULL,
                                buyout_price INTEGER NOT NULL,
                                min_bid INTEGER NOT NULL,
                                highest_bid INTEGER NOT NULL DEFAULT 0,
                                highest_bidder_uuid TEXT,
                                highest_bidder_name TEXT,
                                status TEXT NOT NULL
                            )
                            """);
                    statement.executeUpdate("CREATE INDEX IF NOT EXISTS idx_listings_status_expires ON listings(status, expires_at)");
                    statement.executeUpdate("CREATE INDEX IF NOT EXISTS idx_listings_seller ON listings(seller_uuid, status)");
                    statement.executeUpdate("""
                            CREATE TABLE IF NOT EXISTS claims (
                                id INTEGER PRIMARY KEY AUTOINCREMENT,
                                owner_uuid TEXT NOT NULL,
                                owner_name TEXT NOT NULL,
                                item_data TEXT NOT NULL,
                                reason TEXT NOT NULL,
                                created_at INTEGER NOT NULL
                            )
                            """);
                    statement.executeUpdate("CREATE INDEX IF NOT EXISTS idx_claims_owner ON claims(owner_uuid)");
                    statement.executeUpdate("""
                            CREATE TABLE IF NOT EXISTS balances (
                                player_uuid TEXT PRIMARY KEY,
                                player_name TEXT NOT NULL,
                                balance INTEGER NOT NULL
                            )
                            """);
                    statement.executeUpdate("""
                            CREATE TABLE IF NOT EXISTS payments (
                                id INTEGER PRIMARY KEY AUTOINCREMENT,
                                owner_uuid TEXT NOT NULL,
                                owner_name TEXT NOT NULL,
                                amount INTEGER NOT NULL,
                                reason TEXT NOT NULL,
                                created_at INTEGER NOT NULL
                            )
                            """);
                    statement.executeUpdate("CREATE INDEX IF NOT EXISTS idx_payments_owner ON payments(owner_uuid)");
                }
                addColumnIfMissing("listings", "item_name", "TEXT");
                addColumnIfMissing("listings", "item_type", "TEXT");
                addColumnIfMissing("listings", "category", "TEXT");
            } catch (SQLException | IOException exception) {
                throw new IllegalStateException("Failed to initialize auction database", exception);
            }
        });
    }

    public CompletableFuture<Long> insertListing(UUID sellerUuid, String sellerName, String itemData, String itemName, String itemType, String category, long createdAt, long expiresAt, long buyoutPrice, long minBid) {
        return supply(() -> {
            try (PreparedStatement statement = connection.prepareStatement("""
                    INSERT INTO listings (seller_uuid, seller_name, item_data, item_name, item_type, category, created_at, expires_at, buyout_price, min_bid, status)
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                    """, Statement.RETURN_GENERATED_KEYS)) {
                statement.setString(1, sellerUuid.toString());
                statement.setString(2, sellerName);
                statement.setString(3, itemData);
                statement.setString(4, itemName);
                statement.setString(5, itemType);
                statement.setString(6, category);
                statement.setLong(7, createdAt);
                statement.setLong(8, expiresAt);
                statement.setLong(9, buyoutPrice);
                statement.setLong(10, minBid);
                statement.setString(11, AuctionStatus.ACTIVE.name());
                statement.executeUpdate();
                try (ResultSet keys = statement.getGeneratedKeys()) {
                    if (keys.next()) {
                        return keys.getLong(1);
                    }
                }
                throw new SQLException("Listing insert did not return an id");
            } catch (SQLException exception) {
                throw new IllegalStateException(exception);
            }
        });
    }

    public CompletableFuture<List<AuctionListing>> activeListings(int offset, int limit) {
        return supply(() -> queryListings("""
                SELECT * FROM listings
                WHERE status = ?
                ORDER BY id DESC
                LIMIT ? OFFSET ?
                """, statement -> {
            statement.setString(1, AuctionStatus.ACTIVE.name());
            statement.setInt(2, limit);
            statement.setInt(3, offset);
        }));
    }

    public CompletableFuture<List<AuctionListing>> browse(int offset, int limit, BrowseSort sort, String category, String search) {
        StringBuilder sql = new StringBuilder("SELECT * FROM listings WHERE status = ?");
        List<Object> params = new ArrayList<>();
        params.add(AuctionStatus.ACTIVE.name());
        if (category != null && !category.isBlank()) {
            sql.append(" AND category = ?");
            params.add(category);
        }
        if (search != null && !search.isBlank()) {
            sql.append(" AND (lower(item_name) LIKE ? OR lower(item_type) LIKE ? OR lower(seller_name) LIKE ?)");
            String like = "%" + search.toLowerCase() + "%";
            params.add(like);
            params.add(like);
            params.add(like);
        }
        sql.append(" ORDER BY ").append(sort.sql()).append(" LIMIT ? OFFSET ?");
        params.add(limit);
        params.add(offset);
        return supply(() -> queryListings(sql.toString(), statement -> {
            for (int i = 0; i < params.size(); i++) {
                Object value = params.get(i);
                if (value instanceof Integer integer) {
                    statement.setInt(i + 1, integer);
                } else {
                    statement.setString(i + 1, (String) value);
                }
            }
        }));
    }

    public CompletableFuture<List<AuctionListing>> listingsBySeller(UUID sellerUuid, int offset, int limit) {
        return supply(() -> queryListings("""
                SELECT * FROM listings
                WHERE status = ? AND seller_uuid = ?
                ORDER BY id DESC
                LIMIT ? OFFSET ?
                """, statement -> {
            statement.setString(1, AuctionStatus.ACTIVE.name());
            statement.setString(2, sellerUuid.toString());
            statement.setInt(3, limit);
            statement.setInt(4, offset);
        }));
    }

    public CompletableFuture<Void> extendExpiry(long id, long newExpiresAt) {
        return run(() -> {
            try (PreparedStatement statement = connection.prepareStatement("""
                    UPDATE listings SET expires_at = ?
                    WHERE id = ? AND status = ?
                    """)) {
                statement.setLong(1, newExpiresAt);
                statement.setLong(2, id);
                statement.setString(3, AuctionStatus.ACTIVE.name());
                statement.executeUpdate();
            } catch (SQLException exception) {
                throw new IllegalStateException(exception);
            }
        });
    }

    public CompletableFuture<Optional<AuctionListing>> listing(long id) {
        return supply(() -> {
            List<AuctionListing> listings = queryListings("SELECT * FROM listings WHERE id = ?", statement -> statement.setLong(1, id));
            return listings.stream().findFirst();
        });
    }

    public CompletableFuture<Integer> activeListingCount(UUID sellerUuid) {
        return supply(() -> {
            try (PreparedStatement statement = connection.prepareStatement("SELECT COUNT(*) FROM listings WHERE seller_uuid = ? AND status = ?")) {
                statement.setString(1, sellerUuid.toString());
                statement.setString(2, AuctionStatus.ACTIVE.name());
                try (ResultSet resultSet = statement.executeQuery()) {
                    return resultSet.next() ? resultSet.getInt(1) : 0;
                }
            } catch (SQLException exception) {
                throw new IllegalStateException(exception);
            }
        });
    }

    public CompletableFuture<Void> updateBid(long id, UUID bidderUuid, String bidderName, long amount) {
        return run(() -> {
            try (PreparedStatement statement = connection.prepareStatement("""
                    UPDATE listings SET highest_bid = ?, highest_bidder_uuid = ?, highest_bidder_name = ?
                    WHERE id = ? AND status = ?
                    """)) {
                statement.setLong(1, amount);
                statement.setString(2, bidderUuid.toString());
                statement.setString(3, bidderName);
                statement.setLong(4, id);
                statement.setString(5, AuctionStatus.ACTIVE.name());
                statement.executeUpdate();
            } catch (SQLException exception) {
                throw new IllegalStateException(exception);
            }
        });
    }

    public CompletableFuture<Void> updateStatus(long id, AuctionStatus status) {
        return run(() -> {
            try (PreparedStatement statement = connection.prepareStatement("UPDATE listings SET status = ? WHERE id = ?")) {
                statement.setString(1, status.name());
                statement.setLong(2, id);
                statement.executeUpdate();
            } catch (SQLException exception) {
                throw new IllegalStateException(exception);
            }
        });
    }

    public CompletableFuture<List<AuctionListing>> expireDue(long now) {
        return supply(() -> {
            List<AuctionListing> due = queryListings("SELECT * FROM listings WHERE status = ? AND expires_at <= ?", statement -> {
                statement.setString(1, AuctionStatus.ACTIVE.name());
                statement.setLong(2, now);
            });
            try (PreparedStatement statement = connection.prepareStatement("UPDATE listings SET status = ? WHERE id = ?")) {
                for (AuctionListing listing : due) {
                    statement.setString(1, AuctionStatus.EXPIRED.name());
                    statement.setLong(2, listing.id());
                    statement.addBatch();
                }
                statement.executeBatch();
            } catch (SQLException exception) {
                throw new IllegalStateException(exception);
            }
            return due;
        });
    }

    public CompletableFuture<Void> addClaim(UUID ownerUuid, String ownerName, String itemData, String reason) {
        return run(() -> {
            try (PreparedStatement statement = connection.prepareStatement("""
                    INSERT INTO claims (owner_uuid, owner_name, item_data, reason, created_at)
                    VALUES (?, ?, ?, ?, ?)
                    """)) {
                statement.setString(1, ownerUuid.toString());
                statement.setString(2, ownerName);
                statement.setString(3, itemData);
                statement.setString(4, reason);
                statement.setLong(5, System.currentTimeMillis());
                statement.executeUpdate();
            } catch (SQLException exception) {
                throw new IllegalStateException(exception);
            }
        });
    }

    public CompletableFuture<List<ClaimRecord>> claims(UUID ownerUuid, int offset, int limit) {
        return supply(() -> {
            List<ClaimRecord> claims = new ArrayList<>();
            try (PreparedStatement statement = connection.prepareStatement("SELECT * FROM claims WHERE owner_uuid = ? ORDER BY id ASC LIMIT ? OFFSET ?")) {
                statement.setString(1, ownerUuid.toString());
                statement.setInt(2, limit);
                statement.setInt(3, offset);
                try (ResultSet resultSet = statement.executeQuery()) {
                    while (resultSet.next()) {
                        claims.add(new ClaimRecord(
                                resultSet.getLong("id"),
                                UUID.fromString(resultSet.getString("owner_uuid")),
                                resultSet.getString("owner_name"),
                                resultSet.getString("item_data"),
                                resultSet.getString("reason"),
                                resultSet.getLong("created_at")
                        ));
                    }
                }
                return claims;
            } catch (SQLException exception) {
                throw new IllegalStateException(exception);
            }
        });
    }

    public CompletableFuture<Void> deleteClaim(long id, UUID ownerUuid) {
        return run(() -> {
            try (PreparedStatement statement = connection.prepareStatement("DELETE FROM claims WHERE id = ? AND owner_uuid = ?")) {
                statement.setLong(1, id);
                statement.setString(2, ownerUuid.toString());
                statement.executeUpdate();
            } catch (SQLException exception) {
                throw new IllegalStateException(exception);
            }
        });
    }

    public CompletableFuture<Void> addPayment(UUID ownerUuid, String ownerName, long amount, String reason) {
        return run(() -> {
            try (PreparedStatement statement = connection.prepareStatement(
                    "INSERT INTO payments (owner_uuid, owner_name, amount, reason, created_at) VALUES (?, ?, ?, ?, ?)")) {
                statement.setString(1, ownerUuid.toString());
                statement.setString(2, ownerName);
                statement.setLong(3, amount);
                statement.setString(4, reason);
                statement.setLong(5, System.currentTimeMillis());
                statement.executeUpdate();
            } catch (SQLException exception) {
                throw new IllegalStateException(exception);
            }
        });
    }

    public CompletableFuture<List<PaymentRecord>> payments(UUID ownerUuid, int offset, int limit) {
        return supply(() -> {
            List<PaymentRecord> records = new ArrayList<>();
            try (PreparedStatement statement = connection.prepareStatement(
                    "SELECT id, amount, reason FROM payments WHERE owner_uuid = ? ORDER BY id ASC LIMIT ? OFFSET ?")) {
                statement.setString(1, ownerUuid.toString());
                statement.setInt(2, limit);
                statement.setInt(3, offset);
                try (ResultSet resultSet = statement.executeQuery()) {
                    while (resultSet.next()) {
                        records.add(new PaymentRecord(resultSet.getLong(1), resultSet.getLong(2), resultSet.getString(3)));
                    }
                }
            } catch (SQLException exception) {
                throw new IllegalStateException(exception);
            }
            return records;
        });
    }

    public CompletableFuture<Long> claimPayment(long id, UUID ownerUuid) {
        return supply(() -> {
            try {
                long amount;
                try (PreparedStatement statement = connection.prepareStatement(
                        "SELECT amount FROM payments WHERE id = ? AND owner_uuid = ?")) {
                    statement.setLong(1, id);
                    statement.setString(2, ownerUuid.toString());
                    try (ResultSet resultSet = statement.executeQuery()) {
                        if (!resultSet.next()) {
                            return 0L;
                        }
                        amount = resultSet.getLong(1);
                    }
                }
                try (PreparedStatement delete = connection.prepareStatement(
                        "DELETE FROM payments WHERE id = ? AND owner_uuid = ?")) {
                    delete.setLong(1, id);
                    delete.setString(2, ownerUuid.toString());
                    delete.executeUpdate();
                }
                return amount;
            } catch (SQLException exception) {
                throw new IllegalStateException(exception);
            }
        });
    }

    public CompletableFuture<Long> balance(UUID playerUuid, String playerName, long startingBalance) {
        return supply(() -> {
            try {
                ensureBalanceRow(playerUuid, playerName, startingBalance);
                return balanceNow(playerUuid);
            } catch (SQLException exception) {
                throw new IllegalStateException(exception);
            }
        });
    }

    public CompletableFuture<Boolean> withdraw(UUID playerUuid, String playerName, long amount, long startingBalance) {
        return supply(() -> transaction(connection -> {
            ensureBalanceRow(playerUuid, playerName, startingBalance);
            long balance = balanceNow(playerUuid);
            if (balance < amount) {
                return false;
            }
            writeBalance(playerUuid, playerName, balance - amount);
            return true;
        }));
    }

    public CompletableFuture<Void> deposit(UUID playerUuid, String playerName, long amount, long startingBalance) {
        return run(() -> transaction(connection -> {
            ensureBalanceRow(playerUuid, playerName, startingBalance);
            writeBalance(playerUuid, playerName, balanceNow(playerUuid) + amount);
            return null;
        }));
    }

    public CompletableFuture<Boolean> transfer(UUID fromUuid, String fromName, UUID toUuid, String toName, long amount, long startingBalance) {
        return supply(() -> transaction(connection -> {
            ensureBalanceRow(fromUuid, fromName, startingBalance);
            ensureBalanceRow(toUuid, toName, startingBalance);
            long fromBalance = balanceNow(fromUuid);
            if (fromBalance < amount) {
                return false;
            }
            writeBalance(fromUuid, fromName, fromBalance - amount);
            writeBalance(toUuid, toName, balanceNow(toUuid) + amount);
            return true;
        }));
    }

    public CompletableFuture<Void> setBalance(UUID playerUuid, String playerName, long amount) {
        return run(() -> transaction(connection -> {
            ensureBalanceRow(playerUuid, playerName, 0L);
            writeBalance(playerUuid, playerName, Math.max(0L, amount));
            return null;
        }));
    }

    public CompletableFuture<List<BalanceEntry>> topBalances(int limit) {
        return supply(() -> {
            List<BalanceEntry> entries = new ArrayList<>();
            try (PreparedStatement statement = connection.prepareStatement("SELECT player_uuid, player_name, balance FROM balances ORDER BY balance DESC LIMIT ?")) {
                statement.setInt(1, Math.max(1, limit));
                try (ResultSet resultSet = statement.executeQuery()) {
                    while (resultSet.next()) {
                        entries.add(new BalanceEntry(
                                UUID.fromString(resultSet.getString("player_uuid")),
                                resultSet.getString("player_name"),
                                resultSet.getLong("balance")
                        ));
                    }
                }
                return entries;
            } catch (SQLException exception) {
                throw new IllegalStateException(exception);
            }
        });
    }

    private void ensureBalanceRow(UUID playerUuid, String playerName, long startingBalance) throws SQLException {
        try (PreparedStatement statement = connection.prepareStatement("INSERT OR IGNORE INTO balances (player_uuid, player_name, balance) VALUES (?, ?, ?)")) {
            statement.setString(1, playerUuid.toString());
            statement.setString(2, playerName);
            statement.setLong(3, Math.max(0L, startingBalance));
            statement.executeUpdate();
        }
    }

    private long balanceNow(UUID playerUuid) throws SQLException {
        try (PreparedStatement statement = connection.prepareStatement("SELECT balance FROM balances WHERE player_uuid = ?")) {
            statement.setString(1, playerUuid.toString());
            try (ResultSet resultSet = statement.executeQuery()) {
                return resultSet.next() ? resultSet.getLong(1) : 0L;
            }
        }
    }

    private void writeBalance(UUID playerUuid, String playerName, long balance) throws SQLException {
        try (PreparedStatement statement = connection.prepareStatement("UPDATE balances SET player_name = ?, balance = ? WHERE player_uuid = ?")) {
            statement.setString(1, playerName);
            statement.setLong(2, balance);
            statement.setString(3, playerUuid.toString());
            statement.executeUpdate();
        }
    }

    private <T> T transaction(SqlWork<T> work) {
        try {
            connection.setAutoCommit(false);
            T result = work.apply(connection);
            connection.commit();
            return result;
        } catch (Exception exception) {
            try {
                connection.rollback();
            } catch (SQLException ignored) {
            }
            throw new IllegalStateException(exception);
        } finally {
            try {
                connection.setAutoCommit(true);
            } catch (SQLException ignored) {
            }
        }
    }

    private void addColumnIfMissing(String table, String column, String type) {
        try (Statement statement = connection.createStatement()) {
            statement.executeUpdate("ALTER TABLE " + table + " ADD COLUMN " + column + " " + type);
        } catch (SQLException ignored) {
            // Column already exists; nothing to migrate.
        }
    }

    private List<AuctionListing> queryListings(String sql, SqlBinder binder) {
        try (PreparedStatement statement = connection.prepareStatement(sql)) {
            binder.bind(statement);
            try (ResultSet resultSet = statement.executeQuery()) {
                List<AuctionListing> listings = new ArrayList<>();
                while (resultSet.next()) {
                    listings.add(readListing(resultSet));
                }
                return listings;
            }
        } catch (SQLException exception) {
            throw new IllegalStateException(exception);
        }
    }

    private AuctionListing readListing(ResultSet resultSet) throws SQLException {
        String bidderUuid = resultSet.getString("highest_bidder_uuid");
        return new AuctionListing(
                resultSet.getLong("id"),
                UUID.fromString(resultSet.getString("seller_uuid")),
                resultSet.getString("seller_name"),
                resultSet.getString("item_data"),
                resultSet.getLong("created_at"),
                resultSet.getLong("expires_at"),
                resultSet.getLong("buyout_price"),
                resultSet.getLong("min_bid"),
                resultSet.getLong("highest_bid"),
                bidderUuid == null ? null : UUID.fromString(bidderUuid),
                resultSet.getString("highest_bidder_name"),
                AuctionStatus.valueOf(resultSet.getString("status"))
        );
    }

    private CompletableFuture<Void> run(CheckedRunnable runnable) {
        return CompletableFuture.runAsync(() -> {
            try {
                runnable.run();
            } catch (Exception exception) {
                throw new IllegalStateException(exception);
            }
        }, executor);
    }

    private <T> CompletableFuture<T> supply(CheckedSupplier<T> supplier) {
        return CompletableFuture.supplyAsync(() -> {
            try {
                return supplier.get();
            } catch (Exception exception) {
                throw new IllegalStateException(exception);
            }
        }, executor);
    }

    @Override
    public void close() {
        executor.submit(() -> {
            try {
                if (connection != null) {
                    connection.close();
                }
            } catch (SQLException ignored) {
            }
        });
        executor.shutdown();
    }

    @FunctionalInterface
    private interface SqlBinder {
        void bind(PreparedStatement statement) throws SQLException;
    }

    @FunctionalInterface
    private interface SqlWork<T> {
        T apply(Connection connection) throws Exception;
    }

    @FunctionalInterface
    private interface CheckedRunnable {
        void run() throws Exception;
    }

    @FunctionalInterface
    private interface CheckedSupplier<T> {
        T get() throws Exception;
    }
}
