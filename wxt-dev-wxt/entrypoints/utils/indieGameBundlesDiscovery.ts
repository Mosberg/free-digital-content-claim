import { assertStoreOk, fetchWithRetry } from "@/entrypoints/utils/network.ts";
import type { ProviderDiscoveryCache, ProviderDiscoveryItem } from "@/entrypoints/types/provider.ts";
import { normalizeDiscoveryItems } from "@/entrypoints/utils/providerRegistry.ts";

export const IGB_DISCOVERY_URL = "https://www.indiegamebundles.com/feed/";
export const IGB_DISCOVERY_CACHE_KEY = "indieGameBundlesDiscoveryCache";
export const IGB_DISCOVERY_TTL_MS = 60 * 60 * 1000;

function stripXmlValue(value: string): string {
    return value
        .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
        .replace(/<[^>]+>/g, "")
        .replace(/&amp;/g, "&")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&quot;/g, '"')
        .replace(/&#039;|&apos;/g, "'")
        .replace(/\s+/g, " ")
        .trim();
}

function extractXmlTag(raw: string, tag: string): string {
    const match = raw.match(new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tag}>`, "i"));
    return match ? stripXmlValue(match[1]) : "";
}

export function parseIndieGameBundlesFeed(xml: string, now = new Date(), limit = 100): ProviderDiscoveryItem[] {
    const items: ProviderDiscoveryItem[] = [];
    const seen = new Set<string>();
    for (const match of xml.matchAll(/<item(?:\s[^>]*)?>([\s\S]*?)<\/item>/gi)) {
        const raw = match[1];
        const title = extractXmlTag(raw, "title");
        const link = extractXmlTag(raw, "link") || extractXmlTag(raw, "guid");
        if (!title || !link) continue;
        let url: URL;
        try {
            url = new URL(link);
        } catch {
            continue;
        }
        if (url.protocol !== "https:" || (url.hostname !== "indiegamebundles.com" && !url.hostname.endsWith(".indiegamebundles.com"))) continue;
        const categories = [...raw.matchAll(/<category(?:\s[^>]*)?>([\s\S]*?)<\/category>/gi)]
            .map((match) => stripXmlValue(match[1]).toLowerCase());
        const isFree = categories.some((category) =>
            category.includes("free game")
            || category.includes("free for a limited time")
            || category.includes("giveaway")
        );
        if (!isFree) continue;
        const id = extractXmlTag(raw, "guid") || url.toString();
        if (seen.has(id)) continue;
        seen.add(id);
        const description = stripXmlValue(extractXmlTag(raw, "description"));
        const publishedAt = extractXmlTag(raw, "pubDate");
        items.push({
            id,
            providerId: "indie-game-bundles",
            title,
            sourceUrl: url.toString(),
            kind: "unknown",
            description: description || undefined,
            discoveredAt: now.toISOString(),
            publishedAt: publishedAt || undefined,
        });
        if (items.length >= limit) break;
    }
    return normalizeDiscoveryItems("indie-game-bundles", items);
}

export async function fetchIndieGameBundlesDiscovery(now = new Date()): Promise<ProviderDiscoveryCache> {
    const response = await fetchWithRetry(IGB_DISCOVERY_URL, { cache: "no-store" }, undefined, undefined);
    assertStoreOk(response, "Indie Game Bundles");
    const xml = await response.text();
    return {
        providerId: "indie-game-bundles",
        checkedAt: now.toISOString(),
        items: parseIndieGameBundlesFeed(xml, now),
    };
}
