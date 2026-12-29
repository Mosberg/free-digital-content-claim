# Free Digital Content Claimer - Implementation TODO

> Source: workspace analysis, `DIRECTORY.md`, and the current `wxt-dev-wxt/` implementation.
> This is a product and engineering backlog, not a claim that every listed website is safe or practical to automate.
> Cost policy: the project and its runtime features must be completely free to use; do not add integrations that require paid services.

## P0 - Keep claiming safe and reliable

- [x] Added the root MIT `LICENSE`; the Chrome build now includes it in extension output.
- [x] Audit every active checkout and add-to-library path against the zero-charge rules before new store work.
- [x] Add a shared, typed "free offer" model with ownership, deadline, region, account, price, license, and source metadata.
- [x] Strengthen Epic checkout tests for paid buttons, disabled paid controls, split React text, total rows, reloads, and stale-page rechecks.
- [x] Strengthen Fab tests for listing-to-add price rechecks, Cloudflare, EULA, and Epic checkout handoff.
- [x] Expand Prime tests for regional redirects, handoff expiry, and each redemption destination.
- [x] Bind Microsoft redeem-code handoffs to the originating tab and consume each handoff once.
- [ ] Add store-specific offline fixtures for every future claim integration before it reaches live automation.
- [x] Add live canary coverage for every active discovery provider; claim-provider gates remain per integration.
- [x] Publish a provider status matrix in the popup or diagnostics page.
- [x] Replace remaining stale core documentation references and "Needs Verification" markers with source-backed status.
- [x] Run compile, unit, build, offline, and release verification gates after this implementation phase.

## P1 - First-party discovery improvements

- [x] Replace the temporary discovery-provider switches/results under Settings with a dedicated, searchable Games/Assets discovery view.
- [x] Improve the existing Epic mobile and region handling with explicit desktop/mobile offer labels.
- [x] Show upcoming games consistently across all stores that expose dates.
- [x] Preserve and export game history with store, source, claim method, and success/error status.
- [ ] Add a global search across the Free Games and claimed lists.
- [ ] Add sorting by deadline, date added, title, store, and claim status.
- [ ] Add per-store search and discovery toggles instead of a monolithic feature toggle.
- [ ] Add `list-only` support for every new discovery provider.
- [ ] Add optional desktop notifications for deadlines and newly discovered offers.
- [ ] Add a "verify again" action for offers that changed or became unavailable.
- [ ] Surface which optional hosts are granted and whether a provider is blocked, paused, or healthy.

## Implemented provider foundation

- [x] Added typed provider capabilities, offer kinds, normalized discovery items, and provider host allowlisting.
- [x] Added an itch.io read-only discovery provider with optional host access and cached results.
- [x] Added provider settings in the popup with the itch.io count and top result links.
- [x] Added parser, allowlist, and normalization unit coverage for itch.io discovery.
- [x] Added itch.io free-assets discovery as unknown-license, metadata-first results.
- [x] Added GamerPower public-API discovery with active-status filtering and unknown offer-kind classification.
- [x] Added Indie Game Bundles RSS discovery, free-category filtering, and paid-bundle exclusion.
- [x] Added provider refresh gating by selected provider, user setting, and current optional permission.
- [x] Added cache TTL checks so popup opens do not re-fetch fresh provider data.
- [x] Added Kenney's read-only asset RSS feed with unknown-license metadata.
- [x] Added network canaries for the integrated directory providers.
- [x] Restricted provider link validation to exact provider hosts except itch.io publisher subdomains.
- [x] Added Poly Haven HDRI metadata discovery with its verified CC0 policy link.
- [x] Added a dedicated searchable Games/Assets view with per-provider optional-access toggles.
- [x] Added fail-closed filtering for cached discovery links and non-displayable offer kinds.

## P1 - Safe secondary game-store discovery

These entries should start as verified, read-only discovery. Claim automation requires separate sign-in, host,
offer, checkout, and fixture evidence.

- [x] Add itch.io discovery for free games and demos.
- [x] Add itch.io free asset discovery; keep license unknown until item-level terms are verified.
- [ ] Add Humble Bundle discovery for genuinely free promotions, excluding paid bundles.
- [x] Add GamerPower discovery and normalize external-provider links.
- [x] Add Indie Game Bundles discovery for announcements and key promotions.
- [ ] Add SteamDB free-package discovery that links back to Steam, never keys or claims directly.
- [ ] Add gg.deals discovery and link through to the original seller.
- [ ] Add IsThereAnyDeal discovery for tracked offers and wishlists.
- [ ] Add Reddit giveaway discovery only through official APIs or opt-in ingestion, with independent verification.
- [ ] Add Metacritic free-game roundups as a source of editorial links, not as executable claim records.
- [ ] Add Microsoft Store and Xbox discovery for free applications and free-to-play content; do not treat subscriptions as ownership.
- [ ] Add EA, Ubisoft, Blizzard, Riot, and Rockstar free-to-play discovery; do not classify subscriptions or trials as free-to-keep.
- [ ] Add Legacy Games and Big Fish catalog discovery only where page conditions can distinguish free offers from paid trials.
- [ ] Add Google Play and Amazon Appstore mobile-free listings as read-only links where browser/OS automation is not possible.
- [ ] Add F-Droid and itch.io open-source mobile discovery.
- [ ] Add Apple, PlayStation, Xbox, Nintendo, and Google Play discovery cards that clearly identify platform, region, account, and subscription requirements.
- [ ] Never classify PlayStation Plus, Xbox Game Pass, Nintendo Switch Online, free weekends, demos, trials, or subscription catalogs as free-to-keep games.

## P1 - Development-asset directory

- [ ] Add an opt-in Assets tab separate from games.
- [ ] Add provider support for Fab, Unity Asset Store, itch.io, Kenney, OpenGameArt, and CraftPix.
- [ ] Add provider support for GameDev Market, Game Art 2D, Quaternius, KayKit, ansimuz, 0x72, and Game-icons.net.
- [ ] Add 3D providers for Poly Haven, ambientCG, Sketchfab, Blend Swap, CGTrader, TurboSquid, Free3D, Poly Pizza, and 3DTextures.
- [ ] Add Mixamo/Adobe account-aware discovery while preserving its usage restrictions.
- [ ] Add audio providers for Freesound, Pixabay, Sonniss, Incompetech, Free Music Archive, OpenGameArt, ZapSplat, BBC Rewind, Musopen, and Mixkit.
- [ ] Add UI and font providers for Google Fonts, Font Squirrel, Fontello, SVG Repo, Iconduck, Lucide, Flaticon, Freepik, Figma Community, and OpenMoji.
- [ ] Add software discovery for Godot, Unity, Unreal Engine, Blender, GDevelop, Defold, Phaser, Tiled, LibreSprite, Piskel, Krita, Inkscape, Audacity, LMMS, and Blockbench.
- [ ] Add source-repository discovery for GitHub, GitLab, Hugging Face, Kaggle, Archive.org, Wikimedia Commons, Openverse, Pexels, and Unsplash.
- [ ] Store the original license and attribution text or URL for every asset result.
- [ ] Detect and label CC0, CC BY, CC BY-SA, GPL, commercial, proprietary, attribution, remix, redistribution, and AI-training restrictions.
- [ ] Warn before commercial use when the provider/license classification is uncertain.
- [ ] Add filters for engine, format, category, art style, license, commercial use, attribution, and account requirement.
- [ ] Add project presets for Pokémon-style RPG, GBA pixel art, Minecraft/Blockbench, OSRS-style RPG, Phaser, Unity, Unreal, 3D editing, character generation, sound design, and UI/UX.
- [ ] Add saved searches and bookmarks; keep downloaded or bookmarked assets local to the browser.
- [ ] Add an exportable asset-list manifest with source, license URL, creator, version, and download date.
- [ ] Do not train AI models, redistribute source assets, or automate license acceptance without an explicit, provider-reviewed flow.

## P1 - Provider framework

- [ ] Create provider interfaces for discovery-only, account link, redeem handoff, and optional automation.
- [ ] Create provider health records independent of game-claim health.
- [x] Create source/cache metadata and per-provider TTL; stale results remain cached until refreshed.
- [ ] Create normalization for title, store, category, type, offer kind, region, image, URL, deadline, and license.
- [x] Validate provider URLs against an allowlist; keep store-link checks in `utils/storeLinks.ts`.
- [x] Refuse unknown providers and external links that do not match the configured host allowlist.
- [x] Use optional host access for every new origin; never add install-time required hosts.
- [x] Keep provider data and cache in `browser.storage.local`; no backend or remote telemetry.
- [ ] Add a provider canary and offline fixture pattern under `canary/` and `release/offline/`.
- [x] Add provider unit tests alongside implementation files.

## P2 - Cross-store user experience

- [ ] Add unified deadline reminders and "expires soon" indicators.
- [ ] Add region and availability badges for desktop, console, mobile, and EU-only offers.
- [ ] Add account/sign-in status for all automation providers.
- [ ] Add provider setup cards for optional access and account requirements.
- [ ] Add a detailed Activity view for discovery, claim, handoff, and license actions.
- [ ] Add export/import for settings and bookmarks, with privacy-safe diagnostics.
- [ ] Improve Android and Safari layouts for larger provider and asset lists.
- [ ] Add keyboard navigation and complete accessible labels for all provider controls.
- [ ] Add localization keys to all catalogs, with screenshot and parity updates where UI text changes.
- [ ] Add user-selectable result density and compact cards.

## P2 - Reliability and test infrastructure

- [ ] Consolidate background pure helpers for testability.
- [ ] Replace brittle ad-hoc waits with a shared, keep-alive-safe timeout primitive.
- [ ] Add browser-profile fixture isolation for each integration test.
- [ ] Add a fail-closed provider contract test for paid, subscription, region-blocked, and unknown offers.
- [ ] Add coverage for storage migration, concurrent storage writes, stale alarms, and worker restart.
- [ ] Add visual regression checks for the popup at desktop and phone widths.
- [ ] Add all catalog locale release checks for new UI text.
- [ ] Add a deterministic diagnostics event schema for provider failures.
- [ ] Add memory and storage-size limits for provider cache and asset bookmarks.
- [ ] Define deprecation and removal rules for providers that are no longer verifiable.

## P2 - Release and documentation

- [ ] Keep `README.md`, `docs/architecture.md`, `docs/feature_status.md`, `docs/onboarding.md`, `docs/tech_stack.md`, `CLAUDE.md`, `SECURITY.md`, `TODO.md`, and `PLAN.md` synchronized.
- [ ] Add a provider addition checklist for permissions, security, fixtures, canaries, locales, and release gates.
- [ ] Document optional host/access prompts in `docs/optional-host-access.md`.
- [ ] Document Safari and Firefox Android limits for each provider.
- [ ] Add a public provider and integration support matrix.
- [ ] Add translated store-image and listing updates for major UI releases.
- [ ] Add a first-release 10% Chrome rollout and one-day observation period for each claiming integration.
- [ ] Ask before the first signed-in live claim for a new provider.
- [ ] Record verified research dates and provider availability in provider documentation.
- [ ] Remove stale claims from old feature-status and architecture documents.

## Explicitly out of scope unless the product model changes

- [ ] No backend account, cloud sync, credential database, or analytics service.
- [ ] No password or cookie exfiltration.
- [ ] No paid-cart additions or paid checkout automation.
- [ ] No subscription benefit represented as permanent ownership.
- [ ] No cryptocurrency payments, account resale, key scraping, or bypassing access controls.
- [ ] No CAPTCHA/anti-bot solving.
