package com.echoesofaegis.auctionhouse.auction;

/**
 * Sort orders offered by the browse view. The SQL fragment is a fixed, trusted string
 * (no user input) appended to ORDER BY. Effective price prefers the buyout, falling back
 * to the minimum/standing bid for auction-only listings.
 */
public enum BrowseSort {
    NEWEST("id DESC", "Newest"),
    OLDEST("id ASC", "Oldest"),
    PRICE_LOW("(CASE WHEN buyout_price > 0 THEN buyout_price ELSE highest_bid + min_bid END) ASC, id DESC", "Price: Low to High"),
    PRICE_HIGH("(CASE WHEN buyout_price > 0 THEN buyout_price ELSE highest_bid + min_bid END) DESC, id DESC", "Price: High to Low"),
    EXPIRING("expires_at ASC", "Expiring Soon");

    private final String sql;
    private final String label;

    BrowseSort(String sql, String label) {
        this.sql = sql;
        this.label = label;
    }

    public String sql() {
        return sql;
    }

    public String label() {
        return label;
    }

    public BrowseSort next() {
        BrowseSort[] values = values();
        return values[(ordinal() + 1) % values.length];
    }
}
