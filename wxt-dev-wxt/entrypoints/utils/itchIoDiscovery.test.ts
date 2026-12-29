import { describe, expect, it } from "vitest";
import { parseItchIoAssets, parseItchIoFreeGames } from "@/entrypoints/utils/itchIoDiscovery.ts";
import { isProviderUrl, normalizeDiscoveryItems } from "@/entrypoints/utils/providerRegistry.ts";
import type { ProviderDiscoveryItem } from "@/entrypoints/types/provider.ts";

describe("itch.io discovery", () => {
    it("parses itch.io game links without accepting external hosts", () => {
        const html = `
            <a class="game_link" href="/example/free-game" title="Free Game">
                <span class="title">Free Game</span>
            </a>
            <a href="https://example.com/paid-game" title="Paid Game">Paid</a>
        `;
        const items = parseItchIoFreeGames(html, new Date("2026-12-29T00:00:00Z"));
        expect(items).toHaveLength(1);
        expect(items[0].title).toBe("Free Game");
        expect(items[0].sourceUrl).toBe("https://itch.io/example/free-game");
    });

    it("allowlists only itch.io provider links", () => {
        expect(isProviderUrl("itch.io", "https://itch.io/game")).toBe(true);
        expect(isProviderUrl("itch.io", "https://example.itch.io/game")).toBe(true);
        expect(isProviderUrl("itch.io", "https://example.com.itch.io/game")).toBe(true);
        expect(isProviderUrl("itch.io", "http://itch.io/game")).toBe(false);
        expect(isProviderUrl("itch.io", "https://example.com/game")).toBe(false);
    });

    it("deduplicates and rejects records from the wrong provider", () => {
        const item: ProviderDiscoveryItem = {
            id: "one",
            providerId: "itch.io",
            title: "One",
            sourceUrl: "https://itch.io/one",
            kind: "unknown",
            discoveredAt: "2026-12-29T00:00:00Z",
        };
        expect(normalizeDiscoveryItems("itch.io", [
            item,
            item,
            { ...item, id: "two", providerId: "other", sourceUrl: "https://itch.io/two" },
        ])).toEqual([item]);
    });

    it("parses free asset listings as unknown-license discovery items", () => {
        const items = parseItchIoAssets(
            '<a class="game_link" href="/creator/asset-pack" title="Asset Pack">Asset Pack</a>',
            new Date("2026-12-29T00:00:00Z"),
        );
        expect(items).toHaveLength(1);
        expect(items[0].providerId).toBe("itch.io-assets");
        expect(items[0].kind).toBe("unknown");
        expect(items[0].licenseName).toBeUndefined();
    });
});
