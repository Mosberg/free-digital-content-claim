import type { ProviderDefinition, ProviderDiscoveryCache } from "@/entrypoints/types/provider.ts";
import type { AccessGroup } from "@/entrypoints/utils/optionalAccess.ts";
import { hasAccessFor } from "@/entrypoints/utils/optionalAccess.ts";

export type ProviderFetcher = () => Promise<ProviderDiscoveryCache>;

export type ProviderRefreshDependencies = {
    registry: readonly ProviderDefinition[];
    requestedIds: readonly string[];
    enabled: (storageKey: string) => Promise<boolean>;
    cached: (storageKey: string) => Promise<ProviderDiscoveryCache | null>;
    granted: ReadonlySet<AccessGroup>;
    now?: Date;
    fetchers: Readonly<Record<string, ProviderFetcher>>;
    save: (storageKey: string, value: ProviderDiscoveryCache) => Promise<void>;
    reportFailure: (providerId: string, error: unknown) => Promise<void>;
};

export async function refreshRequestedProviders({
    registry,
    requestedIds,
    enabled,
    cached,
    granted,
    now = new Date(),
    fetchers,
    save,
    reportFailure,
}: ProviderRefreshDependencies): Promise<void> {
    const definitions = registry.filter((provider) =>
        requestedIds.includes(provider.id)
        && provider.capability === "discover"
        && Boolean(fetchers[provider.id])
    );
    await Promise.all(definitions.map(async (provider) => {
        if (!await enabled(provider.enabledStorageKey) || !hasAccessFor(provider.accessToggle, granted)) return;
        const previous = await cached(provider.cacheStorageKey);
        const checkedAt = previous ? Date.parse(previous.checkedAt) : NaN;
        const cacheAge = now.getTime() - checkedAt;
        if (previous?.providerId === provider.id && cacheAge >= 0 && cacheAge < provider.cacheTtlMs) return;
        try {
            const result = await fetchers[provider.id]();
            if (result.providerId !== provider.id) {
                throw new Error(`Provider ${provider.id} returned cache for ${result.providerId}`);
            }
            await save(provider.cacheStorageKey, result);
        } catch (error) {
            await reportFailure(provider.id, error);
        }
    }));
}
