import { describe, expect, it } from "vitest";
import { fetchItchIoAssetsDiscovery, fetchItchIoDiscovery } from "@/entrypoints/utils/itchIoDiscovery.ts";
import { fetchGamerPowerDiscovery } from "@/entrypoints/utils/gamerPowerDiscovery.ts";
import { fetchIndieGameBundlesDiscovery } from "@/entrypoints/utils/indieGameBundlesDiscovery.ts";
import { fetchKenneyDiscovery } from "@/entrypoints/utils/kenneyDiscovery.ts";
import { fetchPolyHavenDiscovery } from "@/entrypoints/utils/polyHavenDiscovery.ts";
import type { ProviderDiscoveryCache } from "@/entrypoints/types/provider.ts";

function expectProviderResponse(cache: ProviderDiscoveryCache, providerId: string): void {
    expect(cache.providerId).toBe(providerId);
    expect(Number.isNaN(Date.parse(cache.checkedAt))).toBe(false);
    expect(Array.isArray(cache.items)).toBe(true);
    for (const item of cache.items) {
        expect(item.providerId).toBe(providerId);
        expect(item.sourceUrl.startsWith("https://")).toBe(true);
    }
}

describe("Directory provider canaries", () => {
    it("itch.io game discovery responds with normalized records", async () => {
        expectProviderResponse(await fetchItchIoDiscovery(), "itch.io");
    });

    it("itch.io asset discovery responds with normalized records", async () => {
        expectProviderResponse(await fetchItchIoAssetsDiscovery(), "itch.io-assets");
    });

    it("GamerPower responds with normalized giveaway records", async () => {
        expectProviderResponse(await fetchGamerPowerDiscovery(), "gamerpower");
    });

    it("Indie Game Bundles RSS responds with normalized records", async () => {
        expectProviderResponse(await fetchIndieGameBundlesDiscovery(), "indie-game-bundles");
    });

    it("Kenney RSS responds with normalized asset records", async () => {
        expectProviderResponse(await fetchKenneyDiscovery(), "kenney-assets");
    });

    it("Poly Haven API responds with normalized catalog assets", async () => {
        expectProviderResponse(await fetchPolyHavenDiscovery(), "poly-haven");
    });
});
