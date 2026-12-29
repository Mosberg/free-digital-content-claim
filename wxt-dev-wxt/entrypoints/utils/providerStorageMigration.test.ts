import { describe, expect, it, vi } from "vitest";
import { migrateProviderDiscoveryStorage } from "@/entrypoints/utils/providerStorageMigration.ts";

describe("migrateProviderDiscoveryStorage", () => {
    it("separates legacy enablement values from cached provider results", async () => {
        const legacyCache = {
            providerId: "itch.io",
            checkedAt: "2026-12-29T00:00:00.000Z",
            items: [],
        };
        const values = new Map<string, unknown>([
            ["itchIoDiscovery", legacyCache],
            ["itchIoAssetsDiscovery", {
                providerId: "itch.io-assets",
                checkedAt: "2026-12-29T00:00:00.000Z",
                items: [],
            }],
            ["gamerPowerDiscovery", true],
        ]);
        const get = vi.fn(async (key: string) => values.get(key));
        const set = vi.fn(async (key: string, value: unknown) => { values.set(key, value); });

        await migrateProviderDiscoveryStorage({ get, set });

        expect(values.get("itchIoDiscoveryEnabled")).toBe(true);
        expect(values.get("gamerPowerDiscoveryEnabled")).toBe(true);
        expect(values.get("itchIoGamesDiscoveryCache")).toEqual(legacyCache);
        expect(values.get("itchIoAssetsDiscoveryCache")).toMatchObject({ providerId: "itch.io-assets" });
    });

    it("preserves an explicit new opt-out while retaining valid cached data", async () => {
        const legacyCache = {
            providerId: "gamerpower",
            checkedAt: "2026-12-29T00:00:00.000Z",
            items: [],
        };
        const values = new Map<string, unknown>([
            ["gamerPowerDiscoveryEnabled", false],
            ["gamerPowerDiscovery", legacyCache],
        ]);
        const get = vi.fn(async (key: string) => values.get(key));
        const set = vi.fn(async (key: string, value: unknown) => { values.set(key, value); });

        await migrateProviderDiscoveryStorage({ get, set });

        expect(values.get("gamerPowerDiscoveryEnabled")).toBe(false);
        expect(values.get("gamerPowerDiscoveryCache")).toEqual(legacyCache);
    });

    it("does not migrate malformed or mismatched cached records", async () => {
        const values = new Map<string, unknown>([
            ["gamerPowerDiscovery", { providerId: "wrong-provider", checkedAt: "invalid", items: [] }],
        ]);
        const get = vi.fn(async (key: string) => values.get(key));
        const set = vi.fn(async (key: string, value: unknown) => { values.set(key, value); });

        await migrateProviderDiscoveryStorage({ get, set });

        expect(values.get("gamerPowerDiscoveryEnabled")).toBe(false);
        expect(values.has("gamerPowerDiscoveryCache")).toBe(false);
    });
});
