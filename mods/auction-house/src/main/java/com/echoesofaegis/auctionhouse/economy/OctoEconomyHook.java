package com.echoesofaegis.auctionhouse.economy;

public final class OctoEconomyHook {
    private OctoEconomyHook() {
    }

    public static boolean isPresent() {
        try {
            Class.forName("com.epherical.octoecon.api.EconomyApi");
            return true;
        } catch (ClassNotFoundException ignored) {
            return false;
        }
    }
}
