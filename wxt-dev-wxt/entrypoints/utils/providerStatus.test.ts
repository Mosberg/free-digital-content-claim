import { describe, expect, it } from "vitest";
import { discoveryProviderStatus } from "@/entrypoints/utils/providerStatus.ts";

describe("discovery provider status", () => {
    it("distinguishes disabled, enabled, and missing host access", () => {
        expect(discoveryProviderStatus(false, true)).toBe("off");
        expect(discoveryProviderStatus(true, true)).toBe("on");
        expect(discoveryProviderStatus(true, false)).toBe("access-missing");
    });
});
