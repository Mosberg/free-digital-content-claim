import type { ProviderDefinition, ProviderDiscoveryItem } from "@/entrypoints/types/provider.ts";

export const PROVIDER_REGISTRY: readonly ProviderDefinition[] = [
    {
        id: "itch.io",
        name: "itch.io",
        category: "game",
        capability: "discover",
        hosts: ["itch.io"],
        allowSubdomains: true,
        enabledStorageKey: "itchIoDiscoveryEnabled",
        accessToggle: "itchIoDiscoveryEnabled",
        cacheStorageKey: "itchIoGamesDiscoveryCache",
        cacheTtlMs: 6 * 60 * 60 * 1000,
    },
    {
        id: "itch.io-assets",
        name: "itch.io assets",
        category: "asset",
        capability: "discover",
        hosts: ["itch.io"],
        allowSubdomains: true,
        enabledStorageKey: "itchIoDiscoveryEnabled",
        accessToggle: "itchIoDiscoveryEnabled",
        cacheStorageKey: "itchIoAssetsDiscoveryCache",
        cacheTtlMs: 6 * 60 * 60 * 1000,
    },
    {
        id: "gamerpower",
        name: "GamerPower",
        category: "game",
        capability: "discover",
        hosts: ["gamerpower.com", "www.gamerpower.com"],
        enabledStorageKey: "gamerPowerDiscoveryEnabled",
        accessToggle: "gamerPowerDiscoveryEnabled",
        cacheStorageKey: "gamerPowerDiscoveryCache",
        cacheTtlMs: 30 * 60 * 1000,
    },
    {
        id: "indie-game-bundles",
        name: "Indie Game Bundles",
        category: "game",
        capability: "discover",
        hosts: ["indiegamebundles.com", "www.indiegamebundles.com"],
        enabledStorageKey: "indieGameBundlesDiscoveryEnabled",
        accessToggle: "indieGameBundlesDiscoveryEnabled",
        cacheStorageKey: "indieGameBundlesDiscoveryCache",
        cacheTtlMs: 60 * 60 * 1000,
    },
    {
        id: "kenney-assets",
        name: "Kenney assets",
        category: "asset",
        capability: "discover",
        hosts: ["kenney.nl", "www.kenney.nl"],
        enabledStorageKey: "kenneyAssetsDiscoveryEnabled",
        accessToggle: "kenneyAssetsDiscoveryEnabled",
        cacheStorageKey: "kenneyAssetsDiscoveryCache",
        cacheTtlMs: 6 * 60 * 60 * 1000,
    },
    {
        id: "poly-haven",
        name: "Poly Haven",
        category: "asset",
        capability: "discover",
        hosts: ["polyhaven.com", "www.polyhaven.com"],
        enabledStorageKey: "polyHavenDiscoveryEnabled",
        accessToggle: "polyHavenDiscoveryEnabled",
        cacheStorageKey: "polyHavenDiscoveryCache",
        cacheTtlMs: 6 * 60 * 60 * 1000,
    },
] as const;

export function providerById(providerId: string): ProviderDefinition | undefined {
    return PROVIDER_REGISTRY.find((provider) => provider.id === providerId);
}

export function isProviderUrl(providerId: string, value: unknown): value is string {
    if (typeof value !== "string") return false;
    const provider = providerById(providerId);
    if (!provider) return false;
    try {
        const url = new URL(value);
        return url.protocol === "https:" && provider.hosts.some((host) =>
            url.hostname === host || (provider.allowSubdomains === true && url.hostname.endsWith(`.${host}`))
        );
    } catch {
        return false;
    }
}

export function normalizeDiscoveryItems(
    providerId: string,
    items: readonly ProviderDiscoveryItem[],
): ProviderDiscoveryItem[] {
    const seen = new Set<string>();
    return items.filter((item) => {
        if (item.providerId !== providerId || !isProviderUrl(providerId, item.sourceUrl)) return false;
        if (seen.has(item.id)) return false;
        seen.add(item.id);
        return item.kind === "free-to-keep" || item.kind === "free-to-play" || item.kind === "unknown";
    });
}
