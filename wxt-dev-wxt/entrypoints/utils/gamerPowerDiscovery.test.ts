import { describe, expect, it } from "vitest";
import { parseGamerPowerGiveaways } from "@/entrypoints/utils/gamerPowerDiscovery.ts";

describe("GamerPower discovery", () => {
    it("keeps only active active giveaway records and normalizes them", () => {
        const items = parseGamerPowerGiveaways([
            {
                id: 12,
                title: "Free Game",
                description: "A verified giveaway.",
                gamerpower_url: "https://www.gamerpower.com/free-game",
                platforms: "PC, Epic Games Store",
                end_date: "2027-01-10 23:59:00",
                status: "Active",
                type: "Game",
            },
            {
                id: 13,
                title: "Expired",
                gamerpower_url: "https://www.gamerpower.com/expired",
                status: "Expired",
            },
            {
                id: 14,
                title: "External",
                gamerpower_url: "https://example.com/external",
                status: "Active",
            },
            {
                id: 15,
                title: "Expired despite API status",
                gamerpower_url: "https://www.gamerpower.com/expired-date",
                end_date: "2026-12-28 23:59:00",
                status: "Active",
            },
            null,
        ], new Date("2026-12-29T00:00:00Z"));

        expect(items).toHaveLength(1);
        expect(items[0]).toMatchObject({
            id: "12",
            providerId: "gamerpower",
            title: "Free Game",
            kind: "unknown",
            platforms: ["PC", "Epic Games Store"],
        });
    });

    it("rejects non-array API answers", () => {
        expect(parseGamerPowerGiveaways({ error: "bad" })).toEqual([]);
    });

    it("does not allow lookalike or nested provider domains", () => {
        const items = parseGamerPowerGiveaways([{
            id: 20,
            title: "Lookalike",
            gamerpower_url: "https://sub.www.gamerpower.com/giveaway",
            status: "Active",
        }]);
        expect(items).toEqual([]);
    });

    it("preserves an unknown deadline rather than treating it as expired", () => {
        const items = parseGamerPowerGiveaways([{
            id: 21,
            title: "No Deadline",
            gamerpower_url: "https://www.gamerpower.com/no-deadline",
            end_date: "N/A",
            status: "Active",
        }]);
        expect(items[0].deadline).toBe("N/A");
    });
});
