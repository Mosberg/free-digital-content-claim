import { describe, expect, it } from "vitest";
import type { ProviderDiscoveryItem } from "@/entrypoints/types/provider.ts";
import { filterDiscoveryItems } from "@/entrypoints/utils/discoverySearch.ts";

const items: ProviderDiscoveryItem[] = [
    {
        id: "itch-game",
        providerId: "itch.io",
        title: "Pixel Quest",
        sourceUrl: "https://itch.io/games/free/tag-pixel-art",
        kind: "free-to-keep",
        platforms: ["Windows"],
        discoveredAt: "2026-12-29T00:00:00.000Z",
    },
    {
        id: "kenney-asset",
        providerId: "kenney-assets",
        title: "Nature Kit",
        sourceUrl: "https://kenney.nl/assets/nature-kit",
        kind: "unknown",
        tags: ["3D"],
        discoveredAt: "2026-12-29T00:00:00.000Z",
    },
    {
        id: "unsafe-link",
        providerId: "itch.io",
        title: "Unsafe",
        sourceUrl: "https://example.com/unsafe",
        kind: "free-to-keep",
        discoveredAt: "2026-12-29T00:00:00.000Z",
    },
    {
        id: "paid",
        providerId: "itch.io",
        title: "Paid",
        sourceUrl: "https://itch.io/games/paid",
        kind: "paid",
        discoveredAt: "2026-12-29T00:00:00.000Z",
    },
];

describe("filterDiscoveryItems", () => {
    it("filters by category, enabled provider, and searchable metadata", () => {
        expect(filterDiscoveryItems(items, "game", "WINDOWS", new Set(["itch.io"]))).toEqual([items[0]]);
        expect(filterDiscoveryItems(items, "asset", "3d", new Set(["kenney-assets"]))).toEqual([items[1]]);
        expect(filterDiscoveryItems(items, "game", "", new Set())).toEqual([]);
    });

    it("excludes unsafe links and non-displayable offer kinds from cached data", () => {
        expect(filterDiscoveryItems(items, "game", "", new Set(["itch.io"]))).toEqual([items[0]]);
    });
});
