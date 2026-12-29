# Feature Status, Technical Debt & Roadmap

> Verified against the current workspace on December 29, 2026.
> Backlog integrations from `DIRECTORY.md` are in `TODO.md` and `PLAN.md`; they are not current features.

## Feature status

| Feature                        | Status         | Notes                                                                                                                                             |
| ------------------------------ | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Epic auto-claim                | ✅ Implemented | Curated giveaways, 100%-off sales, mobile giveaways, region checks, checkout free-price guards, and claim recovery.                               |
| Steam auto-claim               | ✅ Implemented | Search discovery, free-license flow, ownership checks, review/tag/AI/maturity filters, and age-check handling.                                    |
| Fab asset claims               | ✅ Implemented | Permanently free add and Epic checkout handoff; requires explicit Fab host access.                                                                |
| GOG giveaways                  | ✅ Implemented | Giveaway discovery and HTTP-verified claim state.                                                                                                 |
| IndieGala freebies             | ✅ Implemented | Freebie discovery/claims and optional daily wheel code handling.                                                                                  |
| Prime Gaming                   | ✅ Implemented | Luna offer discovery and Epic, GOG, Amazon Games, Microsoft, and Legacy Games redemption handoff.                                                 |
| Configurable frequency         | ✅ Implemented | Browser start, hourly, 6h, 12h, daily, and Epic unlock schedules via alarms.                                                                      |
| Manual claim                   | ✅ Implemented | "Claim now" popup action is routed through the background orchestrator.                                                                           |
| Store controls                 | ✅ Implemented | Per-store toggles, list-only mode, card picks, hidden games, and optional host access.                                                            |
| Free-games list UI             | ✅ Implemented | React popup with current/upcoming data, store filters, history, and pending redemptions.                                                          |
| Notifications                  | ✅ Implemented | Optional browser notifications and notified-game tracking.                                                                                        |
| Diagnostics                    | ✅ Implemented | Health state, active problems, store sign-in status, safe diagnostics, and GitHub problem reports.                                                |
| Android / Safari               | ✅ Implemented | Firefox for Android popup support and a Safari build documented in `docs/safari.md`.                                                              |
| Automated tests                | ✅ Extensive   | Vitest unit, DOM, offline claim, canary, release, and locale suites cover many of the implemented flows.                                          |
| Additional directory discovery | 🟡 Partial      | The Discover tab searches opted-in read-only listings from itch.io, GamerPower, Indie Game Bundles, Kenney, and Poly Haven; more directory sources are planned. |
| Searchable discovery UI        | ✅ Implemented | Games and development assets have separate filters, shared search, per-provider opt-in toggles, and source/license links only.                     |
| itch.io discovery              | 🟡 Implemented | Read-only game and free-assets discovery/provider caches exist behind optional itch.io host access; license and claim automation remain separate. |
| GamerPower discovery | 🟡 Implemented | Read-only public-API discovery is behind optional host access; active offers remain unclassified until provider-specific verification. |
| Indie Game Bundles discovery | 🟡 Implemented | Read-only RSS discovery filters to free posts behind optional host access; paid bundles and unknown offer terms stay excluded or unclassified. |
| Kenney asset discovery | 🟡 Implemented | Read-only feed behind optional host access; individual asset license is not inferred and remains unknown pending verification. |
| Poly Haven asset discovery | 🟡 Implemented | Read-only HDRI API discovery links its official CC0 policy; no downloads are automated. |
| Directory provider canaries | ✅ Implemented | Separate network canaries cover the integrated feeds/APIs; a blocked provider can still require skip handling. |
| Additional claim providers     | 🟡 Planned     | No claim implementation exists until provider-specific discovery, fixtures, access, and free-only tests are complete.                             |

## Technical debt & known issues (prioritized by impact)

### HIGH

- Continue minimizing claim-flow regressions through fixture, canary, and offline coverage.
- Keep new providers fail-closed: unknown offer kind or uncertain checkout state must not become executable claims.
- Keep storage migrations backward-compatible as provider data grows.

### MEDIUM

- Consolidate provider-specific discovery and normalization into a shared provider contract.
- Add provider cache limits and stale-result recovery.
- Continue improving pure-helper extraction and deterministic testability for background orchestration.

### LOW

- Maintain the nested `wxt-dev-wxt/` layout instead of flattening it, because WXT and store tooling depend on it.
- Keep new code typed; avoid broad `any` types in provider and message contracts.

## Security & safety notes

- The extension **automates purchase/claim UI** and injects into `MAIN` world on Steam. This is
  intentional but inherently sensitive: a selector/logic bug could interact with paid items.
  Free-game gating relies on `discountPrice === 0` / `-100%` checks — verify these stay correct.
- Relies on the user's **existing logged-in sessions**; it stores no credentials. Good.
- No secrets in the codebase (confirmed — no `.env`, no API keys).
- The claim flows use bounded waits and page-level interactions; they must remain provider-reviewed,
  fail-closed, and free-only. No CAPTCHA solver or anti-bot bypass is implemented.

### Roadmap

See [`TODO.md`](../TODO.md) and [`PLAN.md`](../PLAN.md) for implementation-ready priorities.
The next roadmap stage is additional verified read-only providers and asset-license metadata, followed
by provider-specific optional claim flows.
