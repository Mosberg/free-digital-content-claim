// Redeems a prepaid code without a captcha in a signed-in session, like GOG's redeem
// page.
export const MICROSOFT_REDEEM_URL = "https://account.microsoft.com/billing/redeem";
export const MICROSOFT_REDEEM_STASHES_KEY = "pendingMicrosoftRedeemCodesByTab";

export interface MicrosoftRedeemStash {
    code: string;
    title: string;
    redeemUrl: string;
    stashedAt: number;
}

export function isMicrosoftRedeemPage(url: string): boolean {
    try {
        const parsed = new URL(url);
        return parsed.origin === new URL(MICROSOFT_REDEEM_URL).origin && parsed.pathname === "/billing/redeem";
    } catch {
        return false;
    }
}

// The redeem form's frame (www.microsoft.com/store/purchase/buynowui/redeemnow,
// confirmed live). The rest of /buynowui/ is Microsoft's purchase interface,
// where a code would land in a checkout's own fields.
const REDEEM_FRAME_PATH = /\/store\/purchase\/buynowui\/redeemnow(?:\/.*)?$/i;

export function isMicrosoftRedeemFrame(pathname: string): boolean {
    return REDEEM_FRAME_PATH.test(pathname);
}

export function isMicrosoftRedeemFrameUrl(url: string): boolean {
    try {
        const parsed = new URL(url);
        return parsed.origin === "https://www.microsoft.com" && isMicrosoftRedeemFrame(parsed.pathname);
    } catch {
        return false;
    }
}

// A code the redeem page saved for its form, read within seconds. An older
// one was left by a form that never read it (a sign-in redirect, a closed
// tab), and is kept for the user rather than filled into a later visit.
export const REDEEM_STASH_MAX_AGE_MS = 5 * 60_000;

export function isFreshRedeemStash(value: unknown, now: number): value is MicrosoftRedeemStash {
    const stash = value as Partial<MicrosoftRedeemStash> | null;
    if (typeof stash?.code !== "string" || !stash.code
        || typeof stash.title !== "string" || typeof stash.redeemUrl !== "string"
        || !isMicrosoftRedeemPage(stash.redeemUrl) || typeof stash.stashedAt !== "number") return false;
    const age = now - stash.stashedAt;
    return age >= 0 && age <= REDEEM_STASH_MAX_AGE_MS;
}

export function readMicrosoftRedeemStashes(value: unknown, now: number): Record<string, MicrosoftRedeemStash> {
    if (!value || typeof value !== "object" || Array.isArray(value)) return {};
    return Object.fromEntries(
        Object.entries(value).filter((entry): entry is [string, MicrosoftRedeemStash] => isFreshRedeemStash(entry[1], now)),
    );
}
