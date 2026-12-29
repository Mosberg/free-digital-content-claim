import { assertStoreOk, fetchWithRetry } from "@/entrypoints/utils/network.ts";
import type { ProviderDiscoveryCache, ProviderDiscoveryItem } from "@/entrypoints/types/provider.ts";
import { normalizeDiscoveryItems } from "@/entrypoints/utils/providerRegistry.ts";

export const POLY_HAVEN_API_URL = "https://api.polyhaven.com/assets?type=hdris";
export const POLY_HAVEN_LICENSE_URL = "https://polyhaven.com/license";
export const POLY_HAVEN_DISCOVERY_CACHE_KEY = "polyHavenDiscoveryCache";
export const POLY_HAVEN_DISCOVERY_TTL_MS = 6 * 60 * 60 * 1000;

type PolyHavenAsset = {
    name?: unknown;
    description?: unknown;
    tags?: unknown;
    category?: unknown;
    thumbnail_url?: unknown;
    date_published?: unknown;
};

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isPolyHavenAsset(value: unknown): value is PolyHavenAsset {
    return isRecord(value);
}

export function parsePolyHavenAssets(
    value: unknown,
    now = new Date(),
    limit = 100,
): ProviderDiscoveryItem[] {
    if (!isRecord(value)) return [];
    const items: ProviderDiscoveryItem[] = [];
    for (const [slug, rawAsset] of Object.entries(value)) {
        if (!isPolyHavenAsset(rawAsset)) continue;
        const asset = rawAsset;
        if (!/^[a-z0-9_-]+$/.test(slug)) continue;
        const title = typeof asset.name === "string" ? asset.name.trim() : "";
        if (!title || title.length > 300) continue;
        const thumbnail = typeof asset.thumbnail_url === "string"
            && /^https:\/\/cdn\.polyhaven\.com\//.test(asset.thumbnail_url)
            ? asset.thumbnail_url
            : undefined;
        const timestamp = typeof asset.date_published === "number" && Number.isFinite(asset.date_published)
            ? asset.date_published * 1000
            : NaN;
        const publishedAt = Number.isFinite(timestamp) && Math.abs(timestamp) <= 8.64e15
            ? new Date(timestamp).toISOString()
            : undefined;
        items.push({
            id: slug,
            providerId: "poly-haven",
            title,
            sourceUrl: `https://polyhaven.com/a/${slug}`,
            imageUrl: thumbnail,
            kind: "unknown",
            description: typeof asset.description === "string" ? asset.description : undefined,
            licenseName: "CC0",
            licenseUrl: POLY_HAVEN_LICENSE_URL,
            tags: Array.isArray(asset.tags) ? asset.tags.filter((tag): tag is string => typeof tag === "string") : undefined,
            assetCategory: typeof asset.category === "string" ? asset.category : "HDRI",
            publishedAt,
            discoveredAt: now.toISOString(),
        });
        if (items.length >= limit) break;
    }
    return normalizeDiscoveryItems("poly-haven", items);
}

export async function fetchPolyHavenDiscovery(now = new Date()): Promise<ProviderDiscoveryCache> {
    const response = await fetchWithRetry(POLY_HAVEN_API_URL, { cache: "no-store" }, undefined, undefined);
    assertStoreOk(response, "Poly Haven");
    const data = await response.json();
    return {
        providerId: "poly-haven",
        checkedAt: now.toISOString(),
        items: parsePolyHavenAssets(data, now),
    };
}
