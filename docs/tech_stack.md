# Tech Stack

> Consolidated ECC doc. Covers technology stack, build/tooling, and coding standards.

## Stack

| Layer | Choice | Version | Notes |
|-------|--------|---------|-------|
| Language | TypeScript | ^5.8.3 | Strictness follows WXT's generated `tsconfig.json`; compile must remain green. |
| Extension framework | WXT | ^0.20.x | Web Extension Toolkit — entrypoint conventions, `browser` polyfill, storage, MV3 build. |
| UI | React | ^19.1.0 | Popup only, via `@wxt-dev/module-react`. |
| HTML parsing | node-html-parser | ^9.0.22 | Store and Steam HTML parsing in background and provider helpers. |
| Build / dev | WXT CLI (`wxt`) | | `dev`, `build`, `zip`, per-browser (`-b firefox`). |
| Package manager | npm | | `wxt-dev-wxt/package-lock.json` is the only lockfile; CI runs `npm ci`. |

## Build & tooling

- **Required verification gates:** `npm run compile` (`tsc --noEmit`), `npm test` (Vitest), and `npm run build` (`wxt build`). Browser and release gates are listed in `CLAUDE.md`.
- **Tests:** Vitest via WXT's `WxtVitest` plugin (mocks `#imports`/`browser`/`storage`). Suites live beside sources as `*.test.ts`; DOM suites use `jsdom`, storage suites pin `// @vitest-environment node`.
- **Build:** `npm run build` (Chrome) / `build:firefox`. Output → `wxt-dev-wxt/dist/`.
- **Package:** `npm run zip` / `zip:firefox` for store submission.
- **No linter or formatter** is configured. Vitest is the test runner.
- **Targets:** Chrome (MV3), Firefox (MV2), Firefox for Android (gecko min 120), and Safari MV3.

## Repository layout

```
free-digital-content-claim/     # git root — README, CLAUDE.md, docs/
└── wxt-dev-wxt/                # the actual project
    ├── wxt.config.ts           # manifest, permissions, browser targets
    ├── tsconfig.json           # extends .wxt/tsconfig.json; @/* → project root
    └── entrypoints/
        ├── background.ts       # service worker (orchestrator)
        ├── *.content.ts        # runtime store content scripts
        ├── popup/              # React popup (App, main, html/css)
        ├── components/         # React components
        ├── hooks/useStorage.ts # storage abstraction
        ├── utils/              # helpers, oncePerPageRun
        ├── types/              # shared TS models
        └── enums/              # ClaimFrequency, Platforms, StorageValues, ActiveTabs
```

## Conventions

- **Imports:** absolute via `@/entrypoints/...` (alias `@` → `wxt-dev-wxt/`). Note: imports
  include the `.ts` extension (`allowImportingTsExtensions`).
- **Browser APIs:** import `browser` from `wxt/browser`; storage via `#imports`.
- **Immutability:** prefer new objects/state over in-place mutation (per ECC coding-style).
- **Commits:** Conventional Commits (`feat:`, `fix:`, `refactor:`, `docs:`, `chore:`).
- **No `console.log`** in production code. Use `console.info` for expected states and health/error helpers for real failures.
- Global ECC TypeScript rules apply: `~/.claude/rules/ecc/typescript/{coding-style,testing,security}.md`.
