# Free Digital Content Claimer - Integration Plan

## Goal

Turn the researched directory in `DIRECTORY.md` into a trustworthy, modular discovery and claiming platform
without changing the extension's privacy model or the existing zero-charge guarantees.

The result should add more verified sources, not add a single generic scraper. Each provider must declare
whether it supports discovery, manual handoff, or automation, and must pass the same free-only and host-safety
rules as existing providers.

## Evidence from the workspace

### Already implemented

- Epic Games Store: curated, sales GraphQL, mobile giveaways, region checks, checkout state, and mobile support.
- Steam: free-license discovery and claim flow, filtering, age checks, ownership verification, and Steam API integration.
- Fab: listing discovery, permanently free add, and Epic checkout assets.
- GOG: giveaway discovery and HTTP-marked claim state.
- IndieGala: freebies and a daily Wheel of Fortune with key activation.
- Prime Gaming: Luna discovery and redeems for Epic, GOG, Amazon Games, Microsoft, and Legacy Games.
- Popup: scheduled/manual checks, list-only mode, card picks, hide, notifications, history, pending redemptions,
  diagnostics, optional access, Android phone UI, and Safari support.
- Claim history records store/source, extension vs. unknown claim method, and success vs. unsuccessful attempts.
  Existing history is normalized without migration loss; failures remain separate from claimed ownership and are
  included with successes in the formula-safe CSV export.
- Infrastructure: storage queue, health state, keep-alive waits, localized catalogs, offline fixtures,
  live canaries, release checks, and browser-specific verification.

### Directory opportunities

`DIRECTORY.md` splits its sources into games, giveaways, console/mobile stores, development assets, audio,
UI resources, software, and tracking sites. The first implementation stage should add:

1. **Discovery-only game providers** (itch.io, Humble, GamerPower, SteamDB, gg.deals, IsThereAnyDeal).
2. **Asset directories** (Fab already has claim support; itch.io, Unity, Kenney, OpenGameArt, Poly Haven,
   ambientCG, Freesound, and Google Fonts are the highest-value metadata-first integrations).
3. **Source aggregators** (GitHub, GitLab, Hugging Face, Openverse, and Wikimedia Commons).
4. **Platform catalogs** (Microsoft/Xbox, Apple/Google mobile, PlayStation, Nintendo), only when content type
   and ownership are stated clearly.

## Product constraints

0. The project and all runtime features must be completely free to use; use only data sources available without paid services.
1. No unexpected charges: only `free` or `free-to-keep` offers may reach automation.
2. Paid, trial, free-weekend, free-to-play, and subscription items remain discoverable only if labeled correctly.
3. No credential, cookie, password, or payment-data exfiltration.
4. New hosts are optional origin groups, not required install-time hosts.
5. Every external link is verified against a store/provider host allowlist.
6. Read-only providers do not receive claim or checkout controls.
7. Provider automation is opt-in and independently fixture-tested.
8. Existing storage keys remain readable; settings and migrations preserve current behavior.
9. Android and Safari get narrower, account-aware UI rather than desktop-only assumptions.

## Architecture for integrations

### Provider contract

Create a provider module that describes:

- stable provider ID and display metadata;
- capability: `discover`, `link`, `handoff`, or `automate`;
- required account and optional host groups;
- offer kind: `free-to-keep`, `free-to-play`, `trial`, `free-weekend`, `subscription`, `paid`, or `unknown`;
- normalization, cache TTL, region behavior, and license metadata;
- health and stale-result policy;
- link allowlist and executable code boundaries.

Discovery providers should not import claim code. Claim providers must explicitly opt into the existing claim
orchestration and never access a generic DOM or paid checkout.

### Data model

Use immutable normalized records:

- `id`, `title`, `provider`, `category`, `kind`;
- `sourceUrl`, `imageUrl`, `claimUrl`, `deadline`, `regions`;
- `accountRequirement`, `platforms`, `license`;
- `providerState`, `discoveredAt`, `expiresAt`;
- `claimState` only for providers that support handoff or automation.

Keep provider cache and claims in existing storage conventions. Migrations must be backward-compatible.
Run shared read-modify-write operations through `updateStorageItem`.

### Optional access

Add new providers to `ACCESS_GROUP_ORIGINS` and `TOGGLE_ACCESS_GROUPS`, or add a provider discovery toggle
that has no host requirements. Do not add host permissions to `wxt.config.ts` unless the repository's existing
release policy explicitly requires the host on every install.

Safari and Firefox Android must receive provider-specific setup/limitations. Chrome and Firefox behavior must
remain separate where permission semantics differ.

### UI

Keep games and assets separate but share cards and filters:

- Game cards: store, offer kind, region, deadline, account state, claim/list action.
- Asset cards: provider, category, engine/format, license, commercial use, attribution, and open/download action.
- Provider setup: host and account requirements; no credential entry.
- Activity: discovery and action results, with diagnostics-safe text.

No license badge should imply legal clearance; it is a classification hint and must link to the source terms.

## Implementation phases

### Implemented foundation

- Typed provider definitions and normalized discovery records exist.
- The normalized discovery item is the shared offer record: it carries offer kind, ownership status, account requirement, explicit price, deadline, region, license name/URL, and provider/source URL metadata. Unknown values remain optional rather than guessed.
- The Discover tab shows each source's enabled/access state and latest successful cached check. It reports configuration and cache facts, not an unverified claim of live provider health.
- Epic free-game cards distinguish desktop, Android, and iOS offers; the iOS label retains its EU-only limitation. Existing country-blacklist and account-region gates still keep unavailable offers out of the claim list.
- Offer cards use their available start/end dates, and announced future promotions appear in the shared Upcoming section. Epic is currently the only claim source with a distinct upcoming-free-promotions feed; no upcoming offers are inferred for providers that expose only active listings.
- itch.io is the first read-only provider, behind optional host access.
- GamerPower is a read-only aggregator provider behind optional host access.
- Indie Game Bundles is a read-only RSS provider with category filtering and paid-post exclusion.
- Kenney is a read-only asset RSS provider; individual license metadata remains unknown until verified per asset.
- Poly Haven HDRIs are read-only asset metadata with the official CC0 license page linked.
- Provider refresh now checks the selected provider, enabled setting, granted optional access, and cache freshness.
- Provider enablement flags and discovery caches use separate storage keys; the Discover view migrates earlier colliding values without dropping cached results or opt-ins.
- Live canaries cover the integrated provider feeds and API responses; allowlisting is exact-host by default.
- itch.io games and free-assets listings are normalized separately with unknown/verified license fields.
- The popup has a dedicated Discover tab with provider toggles, searchable game/asset results, and read-only source/license links.
- Provider URL allowlisting and normalization unit tests pass.

### Safety follow-up verified

- Fab's direct add-to-library path refreshes the selected offer immediately before the POST and stops if that exact offer is no longer zero-priced or a challenge blocks the listing.
- Microsoft's cross-origin redemption handoff is routed through the background to its originating tab, then consumed once so unrelated open redeem pages cannot reuse the same code.
- GOG, Windows, and Legacy redemption handoff links expire after one hour; expired links no longer auto-fill, while their pending codes remain available for manual recovery.
- Audited all six active claim stores: Epic and Fab recheck zero-price checkout state before the order click; Steam requires the live `-100%` offer and submits only its first-party `/freelicense/` form; IndieGala posts only its freebies add-to-library endpoint; GOG uses its giveaway claim endpoint; Prime requires an eligible Prime offer and then uses the store-specific handoff. No paid-cart write path was found.
- Prime regional and destination coverage, including the handoff expiry cases, passes in offline fixtures (18 Prime cases; 42 total offline cases). The complete unit suite (3,373 tests), release checks (29 tests), TypeScript, and Chrome/Firefox production builds pass.
- Future store integrations still require their own free-only review, fixture, and verification gates before automation.

### Phase 1 - Baseline and contracts

1. Replace stale source analysis docs with the verified implementation inventory.
2. Add the normalized discovery/offer contract and provider registry.
3. Add provider health, cache, URL allowlist, and diagnostics helpers.
4. Add unit tests for paid/trial/subscription/unknown rejection.
5. Add an in-extension support matrix and provider status display.

Exit criteria: no provider can render an unsafe claim action, and all provider links validate.

### Phase 2 - High-value read-only game discovery

itch.io, GamerPower, and Indie Game Bundles currently cover free indie games and key announcements in the Discover tab.
Add SteamDB/gg.deals/IsThereAnyDeal as link-based discovery, then Humble.

Exit criteria: list-only discovery works, URLs are allowlisted, offers are deduplicated, deadlines are
represented, and no provider claims or adds to cart.

### Phase 3 - Asset discovery

Add Fab-adjacent asset discovery and then itch.io assets, Kenney, OpenGameArt, Poly Haven, ambientCG,
Freesound, and Google Fonts. Normalize license and account metadata before adding secondary sources.

Exit criteria: assets are separate from games, source/license details are visible, filters work, and
commercial-use ambiguity is surfaced.

### Phase 4 - Broader catalog discovery

Add Microsoft/Xbox, mobile, console, and free-to-play catalog links. Use explicit labels for:

- free-to-keep;
- free-to-play;
- free weekend/trial;
- subscription included;
- account required;
- region or device restricted.

Exit criteria: no subscription or trial is shown as a free claim.

### Phase 5 - Optional claim integrations

Only providers with stable public or account-specific evidence proceed:

1. Add offline fixture and canary.
2. Add permission/host group.
3. Add account and sign-out detection.
4. Add fail-closed free-only gating.
5. Add handoff or claim content script.
6. Add unit, offline, canary, release, and first live validation.

Potential candidates include itch.io account download handoff and Humble key handoff, but neither
should enter claiming without a provider-specific security review.

Exit criteria: a claim can be reproduced offline, its free status is rechecked, and live tests pass.

### Phase 6 - Cross-store UX

Add unified search, sorting, saved searches, deadlines, notifications, provider setup, history, export,
Android/Safari layouts, and all locale/parity updates.

Exit criteria: provider setup and cards are understandable with no hover; desktop and narrow layouts pass.

### Phase 7 - Polish and release

- update store images and localized listings;
- add provider support matrix;
- run both browser builds and all release gates;
- roll claiming integrations to Chrome at 10% for one day;
- run live claims only on an isolated signed-in test profile;
- stop and ask for any CAPTCHA, sign-in code, missing account, or purchase prompt.

## Verification matrix

| Change                          | Compile | Unit | Build Chrome/Firefox |  Offline |   Canary |            Release |
| ------------------------------- | ------: | ---: | -------------------: | -------: | -------: | -----------------: |
| Provider pure helper/data model |     yes |  yes |                  yes |       no |       no |           optional |
| Popup/provider UI               |     yes |  yes |                  yes |       no |       no |                yes |
| Host/access change              |     yes |  yes |                  yes |      yes |      yes |                yes |
| Discovery provider              |     yes |  yes |                  yes |      yes |      yes |                yes |
| Asset provider                  |     yes |  yes |                  yes | optional |      yes |                yes |
| Claim automation                |     yes |  yes |                  yes | required | required |           required |
| Live store claim                |     yes |  yes |                  yes | required | required | live isolated only |

## Sequencing rules

- Build provider infrastructure before provider-specific UI.
- Ship read-only discovery before executable automation.
- Add tests and fixtures before live claim support.
- Add one new host origin at a time.
- Keep new providers opt-in for at least the first release.
- Preserve existing defaults and storage values.
- Do not present a resource library or tracker as a game with owned-library state.
- Remove providers that cannot be verified or maintain safely.
