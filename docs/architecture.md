# Architecture

> Consolidated ECC architecture doc. Covers overall architecture, module responsibilities,
> data flow, state management, networking, and persistence.

## Overall shape

A standard **WXT / Manifest V3 WebExtension** with three runtime surfaces that communicate
via `browser.runtime` message passing. There is **no server** — all logic is client-side.

```
┌─────────────────┐   messages    ┌──────────────────────┐   messages   ┌──────────────────┐
│  Popup (React)  │◀────────────▶│  Background (SW)      │◀───────────▶│  Store surfaces  │
│  Settings/List  │   target:     │  scheduler + claim    │   target:     │  6 existing stores│
│                 │   background   │  orchestrator         │  content      │  + future sources │
└─────────────────┘               └──────────────────────┘               └──────────────────┘
```

## Provider expansion model

`DIRECTORY.md` is a discovery catalog, not a guarantee that a source is claimable or legally redistributable.
New providers should implement an explicit capability model:

- **discover:** normalized read-only offers or resources;
- **link:** user-directed page/link handoff;
- **handoff:** an existing destination with a code or asset URL;
- **automate:** provider-specific, fail-closed claim automation.

The existing Epic, Steam, Fab, GOG, IndieGala, and Prime flows implement provider-specific automation.
Future itch.io, Humble, Fanatical, GamerPower, SteamDB, gg.deals, IsThereAnyDeal, asset libraries, and
source catalogs should begin with discovery/link capability.

## Major modules & responsibilities

| Module | File | Responsibility |
|--------|------|----------------|
| **Background** | `entrypoints/background.ts` | Core orchestrator for schedules, store checks, claim tracks, tabs, health, badges, card picks, and pending redemptions. |
| **Epic flow** | `epic.content.ts`, `utils/epic*.ts` | Epic discovery, region/mobile filtering, checkout state, free-order rechecks, pacing, stall recovery, and claim reporting. |
| **Steam flow** | `steam.content.ts`, `utils/steam*.ts` | Steam discovery, filters, free-license ownership, age checks, and key activation. |
| **Fab flow** | `fabCheckoutTab.ts`, `utils/fab*.ts` | Fab listings, Cloudflare/EULA handling, permanent-free adds, and Epic checkout handoff. |
| **GOG/IndieGala flow** | `gog.content.ts`, `indiegala*.ts` | Optional-host runtime scripts, discovery, sign-in state, claim, wheel, and key handoff. |
| **Prime flow** | `primegaming.content.ts`, `microsoft.content.ts`, `legacygames.content.ts` | Luna discovery and account-aware redemption handoff. |
| **Popup UI** | `entrypoints/popup/` + `components/` | React 19 popup: settings, current/claimed games, and a searchable read-only `DiscoveryView` for games/assets, with optional per-provider host access. |
| **Storage layer** | `hooks/useStorage.ts`, `utils/storageQueue.ts` | React storage hooks, shared read-modify-write queue, migrations, and live storage updates. |
| **Health / diagnostics** | `utils/health.ts`, `utils/runResult.ts`, `utils/diagnosticText.ts` | Active problems, grace periods, safe diagnostics, badges, and problem reports. |
| **Types / enums** | `entrypoints/types/`, `entrypoints/enums/` | Shared models and enums for offers, claims, storage, platforms, tabs, and frequencies. |

## Data flow — a claim cycle

1. **Trigger:** `browser.alarms` fires (`checkFreeGames`) or `onStartup`, or the user clicks
   "Manually claim" (popup → background `action: "claim"`).
2. **Due check:** `checkAndClaimIfDue()` compares `lastOpened` against the frequency
   (`ClaimFrequencyMinutes`) using an `isChecking` re-entrancy guard.
3. **Fetch:** Epic and provider APIs/listings are checked independently with health and stale-result behavior.
4. **Normalize/diff:** Provider games are normalized and compared with provider-specific claimed/known records.
5. **Claim:** The background routes to a provider flow, with pacing and fail-closed free-only checks.
6. **Record/report:** Success, sign-out, unavailable, network, missing-button, and pending-handoff state update storage and the popup.

## State management & persistence

- **Single source of truth:** `browser.storage.local`, keyed `local:<name>`.
- Existing keys include store enablement/frequency, claimed and unavailable records, game history,
  health, pending redemptions, optional host state, hidden games, notifications, and UI state.
- **Popup ↔ storage:** the `useStorage<T>` hook mirrors a storage key into React state and
  writes back on change (after an init guard to avoid clobbering on first mount).
- **Discovery:** provider results remain in local storage and are filtered by selected category,
  search text, enabled provider, offer kind, and provider URL allowlist before rendering. Discovery
  links never route into the claim orchestration. Provider opt-in flags use separate keys from
  result caches; the view migrates earlier shared keys and preserves valid cache entries.
- **Background ↔ storage:** direct `get/setStorageItem(s)` calls.
- No external DB, no auth of its own — it **relies on the user's existing logged-in browser
  sessions** on the stores the user enables.

## Networking & external dependencies

- **Epic:** `store-site-backend-static-ipv4.ak.epicgames.com/freeGamesPromotions` (public JSON).
- **Steam:** `store.steampowered.com/search/...` (HTML, scraped).
- **Host permissions** (`wxt.config.ts`): required hosts are Steam and Epic's backend API; other providers use optional host groups.
- **Manifest permissions:** `storage`, `tabs`, `scripting`, `alarms`, and `declarativeNetRequestWithHostAccess`.

## Notable design decisions (observed)

- **Dual acquisition strategy** per platform: fast path = direct fetch/scrape from background;
  fallback = open the real store page and let the content script scrape. Resilient to API/DOM drift.
- Provider flows use bounded waits and real page interactions, with keep-alive heartbeats for MV3 workers.
- **MAIN-world injection** for Steam `addToCart` to call the page's own cart function, working
  around CSP restrictions on `javascript:` URLs.
