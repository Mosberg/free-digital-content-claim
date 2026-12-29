# Onboarding

> Consolidated ECC onboarding doc. Covers **vision**, **purpose**, and **getting started**.
> Verified implementation status is recorded in `feature_status.md`; roadmap items are in `TODO.md` and `PLAN.md`.

## Purpose & vision

A cross-browser WebExtension that **discovers and claims free-to-keep games** across Epic,
Steam, Fab, GOG, IndieGala, and Prime Gaming.

- **Value proposition:** set-and-forget free-game claiming with configurable frequency.
- **Users:** individual gamers who own the relevant store accounts and stay signed in.
- **Non-goals:** no backend, no account database, no telemetry/analytics, no paid checkout automation.

## Getting started

⚠️ The project lives in the **`wxt-dev-wxt/`** subdirectory, not the repo root.

```bash
cd wxt-dev-wxt
npm install
npm run dev            # Chrome dev build + hot reload
npm run dev:firefox    # Firefox dev build
npm run build          # production build → dist/
npm run compile        # type-check (tsc --noEmit) — the only verification gate
```

Load the built `dist/` (or a `npm run zip` artifact) via your browser's
extension developer page.

## How it works (30-second version)

1. A **background service worker** schedules checks using `browser.alarms` (or on browser
   startup), based on a user-chosen frequency.
2. On each check, Epic and Steam run alongside Fab, GOG, IndieGala, and Prime providers as independent tracks.
3. Provider-specific discovery and free-only rules determine whether a game is listed or claimed.
4. The React popup exposes provider settings, optional access, scheduling, game/history views, and pending redemptions.

See [architecture.md](./architecture.md) for the full model and [feature_status.md](./feature_status.md)
for what works, known issues, and roadmap.

## Coding standards

This repo has no local lint/format config. Standards come from the globally-installed ECC
rules (`~/.claude/rules/ecc/typescript/*`) plus the repo's `CLAUDE.md`. Key points:
Conventional Commits, immutability, `@/entrypoints/...` path alias, `browser` namespace from
`wxt/browser`, no `console.log` in production. See [tech_stack.md](./tech_stack.md#conventions).
