import { assertStoreOk, fetchWithRetry } from "@/entrypoints/utils/network.ts";
import type { ProviderDiscoveryCache, ProviderDiscoveryItem } from "@/entrypoints/types/provider.ts";
import { normalizeDiscoveryItems } from "@/entrypoints/utils/providerRegistry.ts";

export const GAMERPOWER_DISCOVERY_URL = "https://www.gamerpower.com/api/giveaways";
export const GAMERPOWER_DISCOVERY_CACHE_KEY = "gamerPowerDiscoveryCache";
export const GAMERPOWER_DISCOVERY_TTL_MS = 30 * 60 * 1000;

type GamerPowerGiveaway = {
    id?: number | string;
    title?: unknown;
    description?: unknown;
    thumbnail?: unknown;
    image?: unknown;
    gamerpower_url?: unknown;
    open_giveaway_url?: unknown;
    open_giveaway?: unknown;
    end_date?: unknown;
    platforms?: unknown;
    status?: unknown;
    type?: unknown;
};

export function parseGamerPowerGiveaways(
    value: unknown,
    now = new Date(),
    limit = 100,
): ProviderDiscoveryItem[] {
    if (!Array.isArray(value)) return [];
    const discoveredAt = now.toISOString();
    const items: ProviderDiscoveryItem[] = [];
    const seen = new Set<string>();
    for (const rawEntry of value) {
        if (typeof rawEntry !== "object" || rawEntry === null || Array.isArray(rawEntry)) continue;
        const entry = rawEntry as GamerPowerGiveaway;
        if (entry.status !== "Active") continue;
        const title = typeof entry.title === "string" ? entry.title.trim() : "";
        if (!title || title.length > 300) continue;
        const deadline = typeof entry.end_date === "string" ? entry.end_date : undefined;
        const deadlineAt = deadline ? Date.parse(deadline) : NaN;
        if (Number.isFinite(deadlineAt) && deadlineAt <= now.getTime()) continue;
        const sourceUrl = typeof entry.gamerpower_url === "string"
            ? entry.gamerpower_url
            : typeof entry.open_giveaway_url === "string"
                ? entry.open_giveaway_url
                : typeof entry.open_giveaway === "string"
                    ? entry.open_giveaway
                    : "";
        let normalizedUrl: URL;
        try {
            normalizedUrl = new URL(sourceUrl);
        } catch {
            continue;
        }
        if (normalizedUrl.protocol !== "https:" || (normalizedUrl.hostname !== "gamerpower.com" && normalizedUrl.hostname !== "www.gamerpower.com")) continue;
        const id = entry.id !== undefined ? String(entry.id) : normalizedUrl.toString();
        if (seen.has(id)) continue;
        seen.add(id);
        const imageUrl = typeof entry.image === "string"
            ? entry.image
            : typeof entry.thumbnail === "string"
                ? entry.thumbnail
                : undefined;
        items.push({
            id,
            providerId: "gamerpower",
            title,
            sourceUrl: normalizedUrl.toString(),
            imageUrl,
            kind: "unknown",
            description: typeof entry.description === "string" ? entry.description : undefined,
            platforms: typeof entry.platforms === "string" ? entry.platforms.split(",").map((platform) => platform.trim()).filter(Boolean) : undefined,
            deadline,
            discoveredAt,
        });
        if (items.length >= limit) break;
    }
    return normalizeDiscoveryItems("gamerpower", items);
}

export async function fetchGamerPowerDiscovery(now = new Date()): Promise<ProviderDiscoveryCache> {
    const response = await fetchWithRetry(GAMERPOWER_DISCOVERY_URL, { cache: "no-store" }, undefined, undefined);
    assertStoreOk(response, "GamerPower");
    const value = await response.json();
    return {
        providerId: "gamerpower",
        checkedAt: now.toISOString(),
        items: parseGamerPowerGiveaways(value, now),
    };
}
