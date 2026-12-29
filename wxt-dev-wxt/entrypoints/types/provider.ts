import type { AccessToggle } from "@/entrypoints/utils/optionalAccess.ts";

export type ProviderCapability = "discover" | "link" | "handoff" | "automate";

export type OfferKind =
    | "free-to-keep"
    | "free-to-play"
    | "trial"
    | "free-weekend"
    | "subscription"
    | "paid"
    | "unknown";

export type ProviderCategory = "game" | "asset" | "software" | "source";

export type ProviderDefinition = {
    id: string;
    name: string;
    category: ProviderCategory;
    capability: ProviderCapability;
    hosts: readonly string[];
    allowSubdomains?: boolean;
    enabledStorageKey: string;
    accessToggle: AccessToggle;
    cacheStorageKey: string;
    cacheTtlMs: number;
};

export type ProviderDiscoveryItem = {
    id: string;
    providerId: string;
    title: string;
    sourceUrl: string;
    imageUrl?: string;
    kind: OfferKind;
    description?: string;
    licenseUrl?: string;
    licenseName?: string;
    platforms?: readonly string[];
    tags?: readonly string[];
    assetCategory?: string;
    region?: string;
    deadline?: string;
    publishedAt?: string;
    discoveredAt: string;
};

export type ProviderDiscoveryCache = {
    providerId: string;
    checkedAt: string;
    items: ProviderDiscoveryItem[];
};

