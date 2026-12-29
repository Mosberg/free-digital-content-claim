import { describe, expect, it } from "vitest";
import { parseKenneyFeed } from "@/entrypoints/utils/kenneyDiscovery.ts";

describe("Kenney asset discovery", () => {
    it("parses asset metadata without inferring an item license", () => {
        const xml = `
            <rss><channel><item>
                <title>Brick Kit</title>
                <link>https://kenney.nl/assets/brick-kit</link>
                <guid>brick-kit</guid>
                <pubDate>Mon, 28 Dec 2026 00:00:00 +0000</pubDate>
                <category>3D</category>
                <enclosure type="image/png" url="https://kenney.nl/media/brick-preview.png" />
                <description><![CDATA[This pack contains 300 files.]]></description>
            </item></channel></rss>`;
        const items = parseKenneyFeed(xml, new Date("2026-12-29T00:00:00Z"));
        expect(items).toHaveLength(1);
        expect(items[0]).toMatchObject({
            id: "brick-kit",
            providerId: "kenney-assets",
            title: "Brick Kit",
            kind: "unknown",
            tags: ["3D"],
            publishedAt: "Mon, 28 Dec 2026 00:00:00 +0000",
        });
        expect(items[0].licenseName).toBeUndefined();
    });

    it("rejects links outside Kenney's asset pages", () => {
        const xml = `<rss><channel><item><title>Invalid</title><link>https://example.com/assets/foo</link></item></channel></rss>`;
        expect(parseKenneyFeed(xml)).toEqual([]);
    });
});
