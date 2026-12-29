# CLAUDE.md

Guidance for Claude Code when working in the **Free Digital Content Claimer** repository.

## Overview

A cross-browser (Chrome + Firefox) **WebExtension** that automatically checks stores on a schedule and claims free games for the accounts the user is signed in to: **Epic Games Store**, **Fab** (Epic's asset store, under Epic), **GOG**, **IndieGala**, and **Prime Gaming**, plus free **Steam** games. Built with **WXT** (Web Extension Toolkit), **React 19**, and **TypeScript**.

- **Repository layout:** The extension project lives in **`wxt-dev-wxt/`**, not the repo root. Run all `npm` commands from there (`cd wxt-dev-wxt`). The root holds `README.md`, `SECURITY.md`, docs/images, and `store-assets/` (listing assets and build scripts; see `store-assets/README.md`).
- **Package manager:** `npm` only. `wxt-dev-wxt/package-lock.json` is the sole lockfile (`npm ci` in CI). Do not add pnpm or yarn lockfiles.
- **Mobile support:** Firefox for Android is supported from `4.2.0` (`gecko_android` in `wxt.config.ts`, min 120). The popup opens as a full-screen page (`main.tsx` adds `.phone`, `style.css` drops the 360px width / 600px cap). Verified Dec 12, 2026 on Android 16 emulator with Firefox 162 (`web-ext run -t firefox-android`) for signed-out flows (popup, Free Games list, GOG permission prompt, "Claim now"); signed-in claims were not tested on Android. Android stops Firefox in the background, so scheduled claims run when Firefox is reopened. Test UI changes on narrow screens with no hover.

## Security & Privacy Invariants

These mirror `SECURITY.md` and `README.md` — never regress them:

- **Zero unexpected charges:** Only free items may be claimed.
  - **Epic / Fab checkout:** Read only the checkout document (`epicOrderTotal.ts`). Click only when an enabled button has a free label, no paid button is visible (disabled included), and no readable `Total` row is non-zero. Re-check with `isStillFreeOrder` immediately before clicking.
  - **Fab direct add:** `add` is sent only when `priceTier.discountedPrice === 0` was read from the listing fetched just before in the same tab.
- **No credential or data exfiltration:** Never handle passwords, session cookies (except reading `fab_csrftoken` in Fab's own page world for CSRF), or payment details. No backend server, analytics, or tracking.
- **Strict message & link boundaries:**
  - `POPUP_ACTIONS` in `background.ts` must reject web-page senders (checked by sender URL, since Firefox for Android opens the popup as a tab).
  - Listed game links must match their store's own host (`utils/storeLinks.ts`).
  - Redeem pages (`microsoft.content.ts`, `legacygames.content.ts`, GOG) act only on codes handed over via `utils/redeemHandoff.ts` (`?extRedeem=<id>`, or legacy `?extCode=` saved through 4.4.1).
- **Minimal permissions:** Never add a new required permission, host, or content-script match (`RELEASING.md`). New hosts go into optional groups (`docs/optional-host-access.md`). `declarativeNetRequestWithHostAccess` is required solely to set Luna's `Origin` header on its GraphQL lookup.
- **Firefox technical-data consent:** `data_collection_permissions: none`. Uninstall feedback on Firefox sends only `extension`, `v`, and `browser` (no `lang` or `installed`); `siteLanguage.ts` skips `lang=` on Firefox; problem reports copy diagnostics to the clipboard instead of putting them in the URL.
- **Diagnostics hygiene:** `diagnosticText.ts` (`scrubText`, `describeError`) strips links, emails, extension IDs, account names, codes, and prices from reports and activity logs.

## Commands (run inside `wxt-dev-wxt/`)

| Task                      | Command                                                                                                                                                                                       |
| :------------------------ | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Install deps              | `npm ci`                                                                                                                                                                                      |
| Dev (Chrome / Firefox)    | `npm run dev` / `npm run dev:firefox`                                                                                                                                                         |
| Build (Chrome / Firefox)  | `npm run build` / `npm run build:firefox`                                                                                                                                                     |
| Safari app                | `npm run safari-app` (requires Xcode; see [docs/safari.md](docs/safari.md))                                                                                                                   |
| Type-check                | `npm run compile` (`tsc --noEmit`) — **must stay at 0 errors**                                                                                                                                |
| Unit tests                | `npm test` (Vitest; `npm run test:watch` for watch mode)                                                                                                                                      |
| Offline claims            | `npm run offline-claims` (after `npm run build`; optional store arg: `epic`, `steam`, `gog`, `indieGala`, `prime`; the local paid-checkout safety case waits ~2 min and never completes an order) |
| Release checks            | `npm run release-check` (after both builds; needs network, Chromium, Firefox; see `RELEASING.md`)                                                                                             |
| Live store canary         | `npm run canary` (needs network + Chromium; opens a visible browser)                                                                                                                          |
| Live claim (release gate) | `npm run live-claim` (plain Chrome on `~/.fgc-test/chrome-profile`, no debugger; prints `live-claim: PASS <version> build <hash>` required by `release-gate.yml` via `release/buildHash.mjs`) |
| Unattended claim          | `npm run unattended-claim -- --profile <dir> --loaded <dir>` (after `npm run build`; plain Chrome on signed-in test profile; replaces `--loaded`)                                             |
| Capture build             | `npm run build:capture` (`dist/chrome-mv3-capture`; saves free/stalled checkouts without ordering for `entrypoints/tests/fixtures/epic-checkout/`)                                            |
| Package zip               | `npm run zip` / `npm run zip:firefox`                                                                                                                                                         |
| Store images              | `npm run store-images` (all languages, or `-- pl it`; see `store-assets/README.md`)                                                                                                           |

> **Repo-root CI script tests:** `node --test .github/scripts/*.test.mjs` (runs in `checks.yml`).

### Verification Gates & CI

- **Required green:** `npm run compile`, `npm test`, `npm run build` (no linter is configured).
- **`.github/workflows/checks.yml`:** Runs the above plus `build:firefox` and `release-checks` (no new permissions vs. store versions, popup checks in Chromium/Firefox and every catalog language in `release/popupLanguages.release.ts`, Firefox update test with `release/userState.ts`).
- **Vitest setup:** Uses `WxtVitest` (mocks `#imports`, `browser`, `storage`). DOM tests use `jsdom`; storage tests use `// @vitest-environment node` to avoid an esbuild/jsdom `TextEncoder` clash. Tests live next to sources as `*.test.ts`.

### Testing Order & Rules

Run browser suites **sequentially** (running them together causes claim timeouts). Run steps 1–3 autonomously without asking the user:

1. `npm run offline-claims` — for any claim change (single store while iterating, all stores before PR). Local stand-in servers in `release/offline/` (`epicStore.ts`, `steamStore.ts`, `gogStore.ts`, `indieGalaStore.ts`, `primeStore.ts`, `redeemStores.ts`). Unknown requests fail the test. Update stand-ins when claim code or store markup changes. (Epic checkout fixture is captured live; others are hand-written; Firefox not covered.)
2. `npm run release-check` — for popup, manifest, and update changes.
3. `npm run canary` — verifies live store markup/APIs (`canary/stores.canary.ts`, runs daily in `.github/workflows/canary.yml` under headed Chromium + `xvfb-run`). Update canary when a store changes.
4. **Live claim (releases only, once per build):** Ask once before the first run of a release, then run `npm run unattended-claim` on a signed-in test profile (never the user's own). `npm run live-claim` is only for the release gate's `PASS` line. Firefox live claims are run by the user.

- **Browser tool selection:** Prefer the scripts above. For ad-hoc UI checks use `playwright-cli` or `chrome-devtools` on a throwaway profile — never with a live store open during a claim (Epic detects the debugger). Do **not** use Claude in Chrome (uses the user's real accounts and cannot open extension popups/`chrome://extensions`).
- **When to stop and ask:** Only on a captcha/security check, sign-in/email code prompt, or missing test account/purchase. Never retry past a check or use a solver.

### GitHub Automation

- **Scam comment guard (`.github/workflows/scam-comments.yml`):** `.github/scripts/scamCommentGuard.mjs` checks new/edited comments from non-writers against `scamCommand.mjs` (download-and-run PowerShell "fixes" like #136/#138/#140). Matches get deleted with one warning from `github-actions[bot]`. Account blocking stays manual.
- **Problem report watch (`.github/workflows/problem-report-watch.yml`):** `.github/scripts/problemReportWatch.mjs` opens a `report-alert` issue when 3 reports within 48h share the same active problem and `Extension:` version. Fixtures in `.github/scripts/fixtures/`.

## Architecture (`wxt-dev-wxt/entrypoints/`)

### Background & Claim Orchestration (`background.ts`)

- **Tracks:** `runFreeGamesChecks` runs **Epic** and **`runOtherStores`** (Steam → Fab → GOG → IndieGala wheel → IndieGala → Prime Gaming) in parallel. Errors in one track never stop the other; logs follow `RUN_STORE_RANK` order.
- **List-only mode (`utils/listOnly.ts`, key `listOnly`, default off):** Lists all enabled stores with `shouldClaim = false`. Recorded sign-outs do not warn (`isSignOutShown`) unless a card's Claim was clicked within the past day (`cardClaimAt`). Switching it on mid-run stops remaining claims (first game of a list checks only list-only).
- **Card picks (`claimListedGame`):** Accepts only games in `PICKABLE_GAME_LISTS` (Epic, Steam, Fab, GOG, IndieGala — never Prime Gaming) from `pickablePlatforms`. Queued via `pickQueue`, answered immediately (`answerMessage`), routed through `recordListedClaim` → `claimGames([game], …, { pickedByUser: true })` (or `runFabClaimTab` for Fab). Never call `claimEpicGames`/`claimIndieGalaFreebies`/`claimFabFreebies` directly (they prune claimed records).
- **MV3 Keep-alive rule:** Chrome stops idle workers after ~30s and ignores timers. Every long wait calls a cheap API every 3s (`tabs.get` during tab waits, `runtime.getPlatformInfo` in `pauseWithKeepAlive`, 20s gate heartbeats). `tabs.onRemoved` stays attached only while a tab wait is active (`syncTabRemovalListener`). `clearUnfinishedRun` clears stale `isClaiming`, `claimProgress`, and `epicNextClaimAt` on startup.
- **Storage concurrency (`utils/storageQueue.ts`):** All shared read-modify-write keys (`epicClaimed`, `epicUnavailable`, attempts, `indieGalaClaimed`, `indieGalaGames` marks, `pendingRedemptions`, health) must go through `updateStorageItem`.

### Store-Specific Flows

- **Epic Games (`epicGames.ts`, `epicStoreSearch.ts`, `epicMobileGiveaways.ts`, `epicExtras.ts`, `epicRegion.ts`):**
  - Combines curated `freeGamesPromotions`, GraphQL `-100%` sales (excluding mobile slugs via `isEpicMobileSlug`), and mobile giveaways (Android, EU-only iOS). Each extra source runs independently (15s timeout); failed sources keep prior entries (`keptFromFailedSources`) and report health without dropping the curated list.
  - Region blocking: `epicRegion.ts` reads `x-egs-edge-ip-country` via a `HEAD` request; blocked sales get `unavailable: true`. Region-gate pages (`epicUnavailable`) are skipped by runs/picks and hidden from Free Games unless claimed.
  - **Page & checkout state (`epicPageState.ts`, `epicLabels.ts`, `epicPageLabels.ts`, `epicOrderTotal.ts`, `epicPurchaseDone.ts`, `epicCheckoutTrace.ts`, `claimResume.ts`, `epicClaimEnd.ts`):**
    - Labels matched in Epic's 16 store languages, supplemented by inline script keys (`add.to.library`, `pay.now`, `i.accept`) via `withCheckoutLabels`.
    - `unknown` (no buy button) or `pageError` reloads once (`markButtonReload`/`takeButtonReload`), then waits `LOADING_TIMEOUT_MS` (45s) and reports `after a reload`.
    - `priced` ("Buy Now") logs with no warning and retries after `epicRetryIntervalMs` (1 day, or 3h if ending within a day).
    - Signed-out header (`isloggedin="false"`) records sign-out and clears the attempt; scheduled runs do one recheck every 12h (`EPIC_SIGN_IN_RECHECK_MS`).
    - Content gates release the checkout slot (`epicGateWaiting` heartbeat every 20s) and re-request a turn (`epicCheckoutTurn`) once passed. Only one Epic tab needing the user is shown at a time (`changeFront`, `isStillWaitingForUser`).
    - Pacing (`claimPacing.ts`): One checkout slot (`epicCheckoutHolder`), 15s spacing (`EPIC_CLAIM_SPACING_MS`) after tabs that clicked "Get" (3s otherwise), max 3 orders per 5 min (`EPIC_ORDERS_PER_WINDOW`, `EPIC_ORDER_WINDOW_MS`). Stalled hidden tabs (30s after "Get", `CHECKOUT_STALL_MS`) call `showStalledCheckout` if user-started or no window is focused.
    - Checkout fixtures use `entrypoints/tests/reactDom.ts` to mirror React's split text nodes.
- **Fab (`utils/fabGiveaway.ts`, `fabLicense.ts`, `fabPageRequest.ts`, `fabClaim.ts`, `fabCheckout.ts`, `fabCheckoutTab.ts`):**
  - Effective only when `epicCheck !== false && fabCheck === true` and optional `fab` host group (`https://www.fab.com/*`) is granted. No content script; injects `/fabCheckoutTab.js` only into its own claim tab.
  - Lists via `/i/blades/free_content_blade` (403 falls back to `readFabPeriodInTab`). `fabRequestInMainWorld` runs in `world: "MAIN"` (must stay self-contained).
  - Permanently free listings (`isListedFree`) use form-encoded `add-to-library` (accepting `/i/eula/fab_eula` once per run if `hasAcceptedBuyerTos !== "accepted"`). `-100%` sales go through Epic's checkout (`checkoutFabAsset`, sharing Epic's slot and order window).
  - Waits up to 60s for Cloudflare (`FAB_CHALLENGE_WAIT_MS`). Confirmed via `listings-states` (re-read after 3s if lagging).
- **Steam (`steamReviews.ts`, `steamTraits.ts`, `skipRules.ts`, `steamFreeLicense.ts`, `steamAgeCheck.ts`):**
  - Search rows with `data-price-final > 0` (`isPricedSearchRow`) are excluded. 403 stores `steamRefusedAt` and pauses scheduled checks for 23h (`steamPausedUntil`).
  - `skipRules.ts`: AI disclosure (requires `steamApi` optional group + `country_code`), mature content (descriptors 1–5), min rating, tags.
  - `steamFreeLicense.ts` submits the free-license form in `world: "MAIN"` (self-contained); verifies ownership via `dynamicstore/userdata` (`cache: "no-store"`).
  - `steamAgeCheck.ts` auto-submits `/agecheck/app/<id>/` with an adult DOB and resumes via `sessionStorage`.
- **GOG (`gogGiveaway.ts`, `gog.content.ts`):** Only HTTP 200 decides `claimed` mark; 401/404 preserves prior marks (`withKnownGogMark`). `gog.content.ts` checks session on every `gog.com` load via `readGogSession`.
- **IndieGala (`indieGalaGiveaway.ts`, `indieGala.content.ts`):** `indieGalaClaimed` (by slug) tracks completed freebies; `{"status":"login"}` records sign-out, stops remaining tabs, and clears attempts. Freebies page 404 is treated as `network` (no fallback tab).
- **Prime Gaming (`primeGamingGiveaway.ts`, `primeGamingApi.ts`, `primeClaimChecks.ts`, `primegaming.content.ts`, `microsoft.content.ts`, `legacygames.content.ts`):**
  - Background Luna GraphQL lookup (lists offers even signed out). Regional Luna redirects are detected and offered as optional access (`recheckPrimeLogin`, `dropLunaSiteIfNotRedirected`, `recheckOnOpenLunaSite`).
  - Failed auto-redemptions land in `pendingRedemptions` (`PendingRedemptions` UI, `?extRedeem=<id>`).

### Core Utilities & Popup

- **Health & badges (`utils/health.ts`, `utils/runResult.ts`, `utils/badge.ts`):**
  - `activeProblem` is the single source of truth for popup warnings, `"!"` badge, and problem reports.
  - Grace periods before surfacing: `NETWORK_PROBLEM_GRACE_MS` (20h), `MISSING_BUTTON_GRACE_MS` (2h, 72h streak), `ODD_ANSWER_GRACE_MS` (2h for list-check `changed` on a previously working store).
  - Set-aside (`setAsideHealth` with `dismissed`/`gameGone`/`update`/`storeOff`) hides errors up to `dismissedAt` without recording an OK.
  - `network.ts`: 60s timeout via `fetchStore`. 403/407/429/5xx are `network` (`StoreRefusedError` still tries fallback tab); only Luna GraphQL keeps 403 as `changed`.
- **Scheduling & onboarding (`utils/scheduling.ts`, `utils/welcome.ts`):**
  - Periodic checks allow `PERIODIC_CHECK_SLACK_MINUTES` (5m) early firing.
  - One-shot `EPIC_UNLOCK_ALARM` fires 1–6 min after an upcoming Epic game's `startDate` (retrying every 15m up to 1h).
  - Fresh installs wait `FIRST_CLAIM_DELAY_MINUTES` (30m) before claiming (`firstClaimAt`, `welcomePending`); install only lists Epic.
- **UI (`popup/`, `components/`, `hooks/`):**
  - `hooks/useStorage.ts`: live `useStorage` / `useStorageValue`; setters write only edited keys; defaults must match background defaults.
  - `hooks/useOptionalAccess.ts`: live optional-host access checks and toggle helper.
  - `components/DiscoveryView.tsx`: opt-in read-only game/asset sources, category filtering, search, and validated source/license links; never adds discovery items to claim flows.
  - `GameCard` / `ClaimedList` (`utils/claimHistory.ts`, `utils/confirmedClaims.ts`): shared layout, `translate="no"` on titles/store names, no `"·"` separators, `Icon.tsx` SVGs (no emojis/glyphs), `InfoTip` instead of hint lines.
  - **Hide (`utils/hiddenGames.ts`, `hooks/useHiddenGames.ts`):** Popup-only display filter (capped at 2000). Hidden games are still claimed, notified, and exported.
  - **Notifications (`utils/newGameNotice.ts`, `NotifySwitch`):** Optional `notifications` permission; tracks `notifiedGames` (capped at 300).
  - **Card images (`utils/cardImage.ts`, `hooks/usePreloadImages.ts`):** Requests 320px Epic CDN thumbnails.
  - **Problem reports (`utils/problemReport.ts`):** Keep field IDs in sync with `.github/ISSUE_TEMPLATE/problem-report.yml`.
- **Content scripts & config:**
  - `epic.content.ts`, `steam.content.ts`, `gog.content.ts`, `indiegala.content.ts`, `primegaming.content.ts`, `microsoft.content.ts`, `legacygames.content.ts`.
  - `wxt.config.ts`: manifest, permissions, browser targets (`@/*` alias → `wxt-dev-wxt/`).

## Conventions

- **Imports:** Use `@/entrypoints/...` alias.
- **Browser APIs:** Use `browser` from `wxt/browser`, not raw `chrome`.
- **Immutability:** Create new objects/arrays rather than mutating state in place.
- **Commits & PRs:** Use Conventional Commits (`feat:`, `fix:`, `refactor:`, `docs:`, `chore:`). Work on feature branches (`feat/<topic>`) and squash-merge (`gh pr merge <n> --squash --delete-branch`) with a Conventional Commits title ending in `(#<n>)`.
- **Translations:** `public/_locales/<catalog>/messages.json` (21 catalogs: `ar`, `cs`, `de`, `en`, `es`, `es_419`, `fr`, `id`, `it`, `ja`, `pl`, `pt_BR`, `ru`, `sk`, `sl`, `th`, `tr`, `uk`, `vi`, `zh_CN`, `zh_TW`). Add new keys to all catalogs with English `description`, then run `npx wxt prepare`. `localeParity.test.ts` checks parity and plural forms (`_one`/`_other` plus language-specific `_zero`/`_two`/`_few`/`_many`). Slovenian uses formal address.
- **Existing users (20,000+):** Preserve `RELEASING.md` rules — no new required permissions/hosts/content-script matches, keep stored data readable (add new keys to `release/userState.ts` once shipped), default new settings to current behavior, and test popup changes in Firefox. Roll out claiming/feature releases to Chrome at 10% for a day first (critical bug fixes go to 100%).
- **Console logging:** `console.warn` and `console.error` appear on `chrome://extensions` Errors — use them only for real failures. Expected states (signed out, no Prime, unavailable, waiting on user) use `console.info`. Route store errors through `health.ts`'s `logStoreFailure`.

## Directory Integrations

- [`DIRECTORY.md`](DIRECTORY.md) is a product research catalog, not an approved claim-provider list.
- [`TODO.md`](TODO.md) is the implementation backlog; [`PLAN.md`](PLAN.md) is the rollout design.
- Start new sources with read-only discovery/link capability. Add automation only after provider-specific
  account, free-only, host-access, fixture, canary, and live tests.
- Provider refresh messages must name the requested provider; the background verifies the stored opt-in,
  current optional host access, and cache freshness before making requests.
- Do not classify paid, trial, free-weekend, free-to-play, or subscription content as free-to-keep.
- Add assets as a separate category with source, creator, license URL, attribution, engine/format, and
  commercial-use metadata; never infer that a free download permits redistribution or AI training.
- Every new origin belongs in `utils/optionalAccess.ts`; never add a required host to `wxt.config.ts`.
