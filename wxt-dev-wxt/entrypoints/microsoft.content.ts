import {reportClaimConfirmed} from "@/entrypoints/utils/claimReport.ts";
import {Platforms} from "@/entrypoints/enums/platforms.ts";
import {oncePerPageRun} from "@/entrypoints/utils/oncePerPageRun.ts";
import {closeCurrentTab} from "@/entrypoints/utils/contentMessaging.ts";
import {browser} from "wxt/browser";
import {
    findButtonByAnyText,
    findInputByHint,
    setControlledInputValue,
    submitRedeemCode,
} from "@/entrypoints/utils/redeemCode.ts";
import {readRedeemCode} from "@/entrypoints/utils/redeemHandoff.ts";
import {recordRedeemFallback, removePendingRedemption} from "@/entrypoints/utils/pendingRedemptions.ts";
import {realClick, wait, waitForMatch, waitForPageLoad} from "@/entrypoints/utils/helpers.ts";
import {runtimeContentScriptOptions} from "@/entrypoints/utils/runtimeContentScripts.ts";
import {isFreshRedeemStash, isMicrosoftRedeemFrame} from "@/entrypoints/utils/microsoftRedeem.ts";

const { matches, runAt, allFrames, registration } = runtimeContentScriptOptions('microsoft');

// The code arrives on account.microsoft.com, but the redeem form is in a cross-origin
// www.microsoft.com iframe: the background routes the code to that tab's redeem frame.
export default defineContentScript({
    matches, runAt, allFrames, registration,
    main(_: any) {
        if (!oncePerPageRun('_myMicrosoftContentScriptInjected' as keyof Window)) {
            return;
        }

        if (location.hostname === 'account.microsoft.com') {
            void stashHandedOverCode();
        } else if (isMicrosoftRedeemFrame(location.pathname)) {
            void redeemStashedCode();
        }

        async function stashHandedOverCode() {
            const redeemUrl = location.href;
            const handedOver = await readRedeemCode("Windows", redeemUrl);
            if (!handedOver) return;
            await browser.runtime.sendMessage({
                target: "background",
                action: "stashMicrosoftRedeemCode",
                data: handedOver,
            });
        }

        // A code no redeem form read is the user's only copy: it goes to the popup's pending list, never
        // into a form it wasn't saved for.
        async function waitForStashedCode(timeoutMs = 10000, pollIntervalMs = 250) {
            const deadline = Date.now() + timeoutMs;
            while (Date.now() < deadline) {
                const stashed: unknown = await browser.runtime.sendMessage({
                    target: "background",
                    action: "takeMicrosoftRedeemCode",
                });
                if (isFreshRedeemStash(stashed, Date.now())) return stashed;
                await wait(pollIntervalMs);
            }
            return null;
        }

        async function redeemStashedCode() {
            const stashed = await waitForStashedCode();
            if (!stashed) {
                return;
            }
            const { code, title, redeemUrl } = stashed;

            try {
                await waitForPageLoad();
                const input = await waitForMatch(() => findInputByHint(document, /code/i));
                if (!input) {
                    // Signed out, a slow load or changed markup all look alike here; the code must not be lost.
                    await recordRedeemFallback(code, "Windows", title, redeemUrl);
                    return;
                }

                const outcome = await submitRedeemCode(
                    code,
                    input,
                    () => findButtonByAnyText(document, ['Next', 'Redeem', 'Confirm', 'Submit', 'Continue']),
                    setControlledInputValue,
                    realClick,
                    wait,
                );

                if (outcome === "redeemed") {
                    // First, so the badge the claim updates doesn't count a waiting code.
                    await removePendingRedemption(code);
                    await reportClaimConfirmed({platform: Platforms.PrimeGaming, title, store: "Microsoft Store"});
                    await closeCurrentTab();
                    return;
                }

                // The tab stays open so the user can finish it.
                await recordRedeemFallback(code, "Windows", title, redeemUrl);
            } catch (error: unknown) {
                console.error("[microsoft] redeem attempt failed:", error);
                await recordRedeemFallback(code, "Windows", title, redeemUrl);
            }
        }
    },
});
