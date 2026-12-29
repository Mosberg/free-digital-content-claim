import { describe, expect, it, vi } from "vitest";
import { PROVIDER_REGISTRY } from "@/entrypoints/utils/providerRegistry.ts";
import { refreshRequestedProviders } from "@/entrypoints/utils/providerRefresh.ts";
import type { ProviderDiscoveryCache } from "@/entrypoints/types/provider.ts";
import type { AccessGroup } from "@/entrypoints/utils/optionalAccess.ts";

const cache = (providerId: string): ProviderDiscoveryCache => ({
    providerId,
    checkedAt: "2026-12-29T00:00:00Z",
    items: [],
});

describe("provider refresh permissions", () => {
    it("keeps provider preference and result-cache keys separate", () => {
        expect(PROVIDER_REGISTRY.every((provider) =>
            provider.enabledStorageKey !== provider.cacheStorageKey
        )).toBe(true);
        const cacheKeys = PROVIDER_REGISTRY.map((provider) => provider.cacheStorageKey);
        expect(new Set(cacheKeys).size).toBe(cacheKeys.length);
    });

    it("refreshes only explicitly requested, enabled, and permitted providers", async () => {
        const fetchGame = vi.fn(async () => cache("itch.io"));
        const fetchOther = vi.fn(async () => cache("gamerpower"));
        const save = vi.fn(async () => {});

        await refreshRequestedProviders({
            registry: PROVIDER_REGISTRY,
            requestedIds: ["itch.io"],
            enabled: async (key) => key === "itchIoDiscoveryEnabled",
            cached: async () => null,
            granted: new Set<AccessGroup>(["itchIo", "gamerPower"]),
            now: new Date("2026-12-29T00:00:00Z"),
            fetchers: { "itch.io": fetchGame, gamerpower: fetchOther },
            save,
            reportFailure: vi.fn(async () => {}),
        });

        expect(fetchGame).toHaveBeenCalledOnce();
        expect(fetchOther).not.toHaveBeenCalled();
        expect(save).toHaveBeenCalledWith("itchIoGamesDiscoveryCache", expect.objectContaining({ providerId: "itch.io" }));
    });

    it("does not fetch when the preference or optional host permission is missing", async () => {
        const fetch = vi.fn(async () => cache("gamerpower"));
        const reportFailure = vi.fn(async () => {});

        await refreshRequestedProviders({
            registry: PROVIDER_REGISTRY,
            requestedIds: ["gamerpower"],
            enabled: async () => true,
            cached: async () => null,
            granted: new Set<AccessGroup>(),
            now: new Date("2026-12-29T00:00:00Z"),
            fetchers: { gamerpower: fetch },
            save: vi.fn(async () => {}),
            reportFailure,
        });

        expect(fetch).not.toHaveBeenCalled();
        expect(reportFailure).not.toHaveBeenCalled();
    });

    it("reports provider fetch failures without rejecting other refreshes", async () => {
        const error = new Error("offline");
        const reportFailure = vi.fn(async () => {});

        await refreshRequestedProviders({
            registry: PROVIDER_REGISTRY,
            requestedIds: ["gamerpower"],
            enabled: async () => true,
            cached: async () => null,
            granted: new Set<AccessGroup>(["gamerPower"]),
            now: new Date("2026-12-29T00:00:00Z"),
            fetchers: { gamerpower: vi.fn(async () => { throw error; }) },
            save: vi.fn(async () => {}),
            reportFailure,
        });

        expect(reportFailure).toHaveBeenCalledWith("gamerpower", error);
    });

    it("reuses a fresh cache rather than requesting a provider on every popup open", async () => {
        const fetch = vi.fn(async () => cache("gamerpower"));
        await refreshRequestedProviders({
            registry: PROVIDER_REGISTRY,
            requestedIds: ["gamerpower"],
            enabled: async () => true,
            cached: async () => cache("gamerpower"),
            granted: new Set<AccessGroup>(["gamerPower"]),
            now: new Date("2026-12-29T00:10:00Z"),
            fetchers: { gamerpower: fetch },
            save: vi.fn(async () => {}),
            reportFailure: vi.fn(async () => {}),
        });
        expect(fetch).not.toHaveBeenCalled();
    });
});
