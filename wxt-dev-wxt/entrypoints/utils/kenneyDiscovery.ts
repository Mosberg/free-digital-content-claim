import { assertStoreOk, fetchWithRetry } from "@/entrypoints/utils/network.ts";
import type { ProviderDiscoveryCache, ProviderDiscoveryItem } from "@/entrypoints/types/provider.ts";
import { normalizeDiscoveryItems } from "@/entrypoints/utils/providerRegistry.ts";

export const KENNEY_FEED_URL = "https://kenney.nl/feed";
export const KENNEY_DISCOVERY_CACHE_KEY = "kenneyAssetsDiscoveryCache";
export const KENNEY_DISCOVERY_TTL_MS = 6 * 60 * 60 * 1000;

function stripXmlValue(value: string): string {
    return value
        .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
        .replace(/<[^>]+>/g, " ")
        .replace(/&amp;/g, "&")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&quot;/g, '"')
        .replace(/&#039;|&apos;/g, "'")
        .replace(/\s+/g, " ")
        .trim();
}

function xmlTag(raw: string, tag: string): string {
    const match = raw.match(new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tag}>`, "i"));
    return match ? stripXmlValue(match[1]) : "";
}

export function parseKenneyFeed(xml: string, now = new Date(), limit = 100): ProviderDiscoveryItem[] {
    const items: ProviderDiscoveryItem[] = [];
    const seen = new Set<string>();
    for (const match of xml.matchAll(/<item(?:\s[^>]*)?>([\s\S]*?)<\/item>/gi)) {
        const raw = match[1];
        const title = xmlTag(raw, "title");
        const sourceUrl = xmlTag(raw, "link");
        if (!title || !sourceUrl) continue;
        let url: URL;
        try {
            url = new URL(sourceUrl);
        } catch {
            continue;
        }
        if (url.protocol !== "https:" || !["kenney.nl", "www.kenney.nl"].includes(url.hostname) || !url.pathname.startsWith("/assets/")) continue;
        const id = xmlTag(raw, "guid") || url.pathname;
        if (seen.has(id)) continue;
        seen.add(id);
        const enclosure = raw.match(/<enclosure\b[^>]*\burl=["']([^"']+)["']/i)?.[1];
        const description = xmlTag(raw, "description");
        const categories = [...raw.matchAll(/<category(?:\s[^>]*)?>([\s\S]*?)<\/category>/gi)]
            .map((match) => stripXmlValue(match[1]))
            .filter(Boolean);
        items.push({
            id,
            providerId: "kenney-assets",
            title,
            sourceUrl: url.toString(),
            imageUrl: enclosure ? new URL(enclosure, KENNEY_FEED_URL).toString() : undefined,
            kind: "unknown",
            description: description || undefined,
            tags: categories.length ? categories : undefined,
            discoveredAt: now.toISOString(),
            publishedAt: xmlTag(raw, "pubDate") || undefined,
        });
        if (items.length >= limit) break;
    }
    return normalizeDiscoveryItems("kenney-assets", items);
}

export async function fetchKenneyDiscovery(now = new Date()): Promise<ProviderDiscoveryCache> {
    const response = await fetchWithRetry(KENNEY_FEED_URL, { cache: "no-store" }, undefined, undefined);
    assertStoreOk(response, "Kenney");
    const xml = await response.text();
    return {
        providerId: "kenney-assets",
        checkedAt: now.toISOString(),
        items: parseKenneyFeed(xml, now),
    };
}
