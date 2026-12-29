import { describe, expect, it } from "vitest";
import { parsePolyHavenAssets, POLY_HAVEN_LICENSE_URL } from "@/entrypoints/utils/polyHavenDiscovery.ts";

describe("Poly Haven discovery", () => {
    it("normalizes catalog assets and preserves the official CC0 license reference", () => {
        const items = parsePolyHavenAssets({
            aarfontein_broken_dam: {
                name: "Aarfontein Broken Dam",
                description: "Dry broken dam under clear midday sun.",
                tags: ["desert", "water"],
                category: "Desert & Arid",
                thumbnail_url: "https://cdn.polyhaven.com/asset_img/thumbs/aarfontein_broken_dam.png",
                date_published: 1798184425,
            },
            "bad/slug": { name: "Invalid" },
            invalid: { name: "" },
            nullAsset: null,
        }, new Date("2026-12-29T00:00:00Z"));

        expect(items).toHaveLength(1);
        expect(items[0]).toMatchObject({
            id: "aarfontein_broken_dam",
            title: "Aarfontein Broken Dam",
            providerId: "poly-haven",
            sourceUrl: "https://polyhaven.com/a/aarfontein_broken_dam",
            kind: "unknown",
            licenseName: "CC0",
            licenseUrl: POLY_HAVEN_LICENSE_URL,
            tags: ["desert", "water"],
            assetCategory: "Desert & Arid",
        });
    });

    it("rejects malformed catalog payloads", () => {
        expect(parsePolyHavenAssets(null)).toEqual([]);
        expect(parsePolyHavenAssets([])).toEqual([]);
    });
});
