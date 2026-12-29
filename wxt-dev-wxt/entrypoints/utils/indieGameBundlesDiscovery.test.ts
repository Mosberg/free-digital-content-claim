import { describe, expect, it } from "vitest";
import { parseIndieGameBundlesFeed } from "@/entrypoints/utils/indieGameBundlesDiscovery.ts";

describe("Indie Game Bundles discovery", () => {
    it("parses only free-category RSS items", () => {
        const xml = `
            <rss><channel>
                <item>
                    <title>Free Game</title>
                    <link>https://www.indiegamebundles.com/free-game/</link>
                    <guid>https://www.indiegamebundles.com/?p=1</guid>
                    <category><![CDATA[Free Games]]></category>
                    <pubDate>Tue, 29 Dec 2026 16:08:55 +0000</pubDate>
                    <description><![CDATA[<p>Claim for your library.</p>]]></description>
                </item>
                <item>
                    <title>Paid Bundle</title>
                    <link>https://www.indiegamebundles.com/paid-bundle/</link>
                    <guid>https://www.indiegamebundles.com/?p=2</guid>
                    <category><![CDATA[Deals]]></category>
                    <description>Just $9.99.</description>
                </item>
            </channel></rss>`;
        const items = parseIndieGameBundlesFeed(xml, new Date("2026-12-29T00:00:00Z"));
        expect(items).toHaveLength(1);
        expect(items[0]).toMatchObject({
            id: "https://www.indiegamebundles.com/?p=1",
            providerId: "indie-game-bundles",
            title: "Free Game",
            kind: "unknown",
            publishedAt: "Tue, 29 Dec 2026 16:08:55 +0000",
        });
        expect(items[0].deadline).toBeUndefined();
    });

    it("rejects external RSS links", () => {
        const xml = '<rss><channel><item><title>External</title><link>https://example.com/free</link><category>Free Games</category></item></channel></rss>';
        expect(parseIndieGameBundlesFeed(xml)).toEqual([]);
    });
});
