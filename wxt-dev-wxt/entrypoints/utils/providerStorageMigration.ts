import type { ProviderDiscoveryCache } from "@/entrypoints/types/provider.ts";

type CacheMigration = {
    legacyKey: string;
    cacheKey: string;
    providerId: string;
};

type SettingMigration = {
    enabledKey: string;
    legacySettingKey: string;
    caches: readonly CacheMigration[];
};

type ProviderStorage = {
    get: (key: string) => Promise<unknown>;
    set: (key: string, value: unknown) => Promise<void>;
};

const MIGRATIONS: readonly SettingMigration[] = [
    {
        enabledKey: "itchIoDiscoveryEnabled",
        legacySettingKey: "itchIoDiscovery",
        caches: [
            { legacyKey: "itchIoDiscovery", cacheKey: "itchIoGamesDiscoveryCache", providerId: "itch.io" },
            { legacyKey: "itchIoAssetsDiscovery", cacheKey: "itchIoAssetsDiscoveryCache", providerId: "itch.io-assets" },
        ],
    },
    {
        enabledKey: "gamerPowerDiscoveryEnabled",
        legacySettingKey: "gamerPowerDiscovery",
        caches: [
            { legacyKey: "gamerPowerDiscovery", cacheKey: "gamerPowerDiscoveryCache", providerId: "gamerpower" },
        ],
    },
    {
        enabledKey: "indieGameBundlesDiscoveryEnabled",
        legacySettingKey: "indieGameBundlesDiscovery",
        caches: [
            { legacyKey: "indieGameBundlesDiscovery", cacheKey: "indieGameBundlesDiscoveryCache", providerId: "indie-game-bundles" },
        ],
    },
    {
        enabledKey: "kenneyAssetsDiscoveryEnabled",
        legacySettingKey: "kenneyAssetsDiscovery",
        caches: [
            { legacyKey: "kenneyAssetsDiscovery", cacheKey: "kenneyAssetsDiscoveryCache", providerId: "kenney-assets" },
        ],
    },
    {
        enabledKey: "polyHavenDiscoveryEnabled",
        legacySettingKey: "polyHavenDiscovery",
        caches: [
            { legacyKey: "polyHavenDiscovery", cacheKey: "polyHavenDiscoveryCache", providerId: "poly-haven" },
        ],
    },
];

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isProviderCache(value: unknown, providerId: string): value is ProviderDiscoveryCache {
    return isRecord(value)
        && value.providerId === providerId
        && typeof value.checkedAt === "string"
        && Number.isFinite(Date.parse(value.checkedAt))
        && Array.isArray(value.items);
}

export async function migrateProviderDiscoveryStorage(storage: ProviderStorage): Promise<void> {
    for (const migration of MIGRATIONS) {
        const [enabled, legacySetting] = await Promise.all([
            storage.get(migration.enabledKey),
            storage.get(migration.legacySettingKey),
        ]);
        if (typeof enabled !== "boolean") {
            const legacyCacheForProvider = migration.caches.some((cache) =>
                cache.legacyKey === migration.legacySettingKey
                && isProviderCache(legacySetting, cache.providerId)
            );
            await storage.set(
                migration.enabledKey,
                typeof legacySetting === "boolean" ? legacySetting : legacyCacheForProvider,
            );
        }

        await Promise.all(migration.caches.map(async (cache) => {
            const [current, legacy] = await Promise.all([
                storage.get(cache.cacheKey),
                cache.legacyKey === migration.legacySettingKey
                    ? Promise.resolve(legacySetting)
                    : storage.get(cache.legacyKey),
            ]);
            if (!isProviderCache(current, cache.providerId) && isProviderCache(legacy, cache.providerId)) {
                await storage.set(cache.cacheKey, legacy);
            }
        }));
    }
}
