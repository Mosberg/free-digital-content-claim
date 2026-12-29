import { parse } from "node-html-parser";
import { assertStoreOk, fetchWithRetry } from "@/entrypoints/utils/network.ts";
import type { ProviderDiscoveryCache, ProviderDiscoveryItem } from "@/entrypoints/types/provider.ts";
import { normalizeDiscoveryItems } from "@/entrypoints/utils/providerRegistry.ts";

export const ITCH_IO_DISCOVERY_URL = "https://itch.io/games/free";
export const ITCH_IO_DISCOVERY_CACHE_KEY = "itchIoGamesDiscoveryCache";
export const ITCH_IO_DISCOVERY_TTL_MS = 6 * 60 * 60 * 1000;
export const ITCH_IO_ASSETS_URL = "https://itch.io/game-assets/free";
export const ITCH_IO_ASSETS_CACHE_KEY = "itchIoAssetsDiscoveryCache";

export function parseItchIoFreeGames(html: string, now = new Date(), limit = 100): ProviderDiscoveryItem[] {
    const root = parse(html);
    const discoveredAt = now.toISOString();
    const items: ProviderDiscoveryItem[] = [];
    const seen = new Set<string>();

    for (const anchor of root.querySelectorAll("a.game_link, a[href]")) {
        const href = anchor.getAttribute("href");
        if (!href) continue;
        let url: URL;
        try {
            url = new URL(href, ITCH_IO_DISCOVERY_URL);
        } catch {
            continue;
        }
        if (url.hostname !== "itch.io" && !url.hostname.endsWith(".itch.io")) continue;
        const title = anchor.getAttribute("title")
            ?? anchor.getAttribute("data-title")
            ?? anchor.querySelector(".title")?.text.trim()
            ?? anchor.text.trim();
        if (!title || title.length > 300) continue;
        const id = `${url.hostname}${url.pathname}`.replace(/\/$/, "");
        if (seen.has(id)) continue;
        seen.add(id);
        const img = anchor.querySelector("img")?.getAttribute("src")
            ?? anchor.querySelector("img")?.getAttribute("data-src");
        items.push({
            id,
            providerId: "itch.io",
            title,
            sourceUrl: url.toString(),
            imageUrl: img ? new URL(img, url).toString() : undefined,
            kind: "unknown",
            description: anchor.querySelector(".description")?.text.trim() || undefined,
            discoveredAt,
        });
        if (items.length >= limit) break;
    }
    return normalizeDiscoveryItems("itch.io", items);
}

export async function fetchItchIoDiscovery(
    now = new Date(),
): Promise<ProviderDiscoveryCache> {
    const response = await fetchWithRetry(ITCH_IO_DISCOVERY_URL, { cache: "no-store" }, undefined, undefined);
    assertStoreOk(response, "itch.io");
    const html = await response.text();
    return {
        providerId: "itch.io",
        checkedAt: now.toISOString(),
        items: parseItchIoFreeGames(html, now),
    };
}

export async function fetchItchIoAssetsDiscovery(
    now = new Date(),
): Promise<ProviderDiscoveryCache> {
    const response = await fetchWithRetry(ITCH_IO_ASSETS_URL, { cache: "no-store" }, undefined, undefined);
    assertStoreOk(response, "itch.io assets");
    const html = await response.text();
    return {
        providerId: "itch.io-assets",
        checkedAt: now.toISOString(),
        items: parseItchIoAssets(html, now),
    };
}

export function parseItchIoAssets(html: string, now = new Date(), limit = 100): ProviderDiscoveryItem[] {
    const root = parse(html);
    const items: ProviderDiscoveryItem[] = [];
    const seen = new Set<string>();
    for (const anchor of root.querySelectorAll("a.game_link, a[href]")) {
        const href = anchor.getAttribute("href");
        if (!href) continue;
        let url: URL;
        try {
            url = new URL(href, ITCH_IO_ASSETS_URL);
        } catch {
            continue;
        }
        if (url.hostname !== "itch.io" && !url.hostname.endsWith(".itch.io")) continue;
        const title = anchor.getAttribute("title")
            ?? anchor.getAttribute("data-title")
            ?? anchor.querySelector(".title")?.text.trim()
            ?? anchor.text.trim();
        if (!title || title.length > 300) continue;
        const id = `${url.hostname}${url.pathname}`.replace(/\/$/, "");
        if (seen.has(id)) continue;
        seen.add(id);
        const img = anchor.querySelector("img")?.getAttribute("src")
            ?? anchor.querySelector("img")?.getAttribute("data-src");
        items.push({
            id,
            providerId: "itch.io-assets",
            title,
            sourceUrl: url.toString(),
            imageUrl: img ? new URL(img, url).toString() : undefined,
            kind: "unknown",
            discoveredAt: now.toISOString(),
        });
        if (items.length >= limit) break;
    }
    return normalizeDiscoveryItems("itch.io-assets", items);
}
