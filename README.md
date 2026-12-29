# Free Digital Content Claimer

![Free Digital Content Claimer: free games, claimed on your schedule](docs/readme/banner.png)

A browser extension that automatically checks stores on a schedule and claims free games for the accounts you're signed in to. Supports **Epic Games Store**, **Steam**, **GOG**, **IndieGala**, and **Prime Gaming**.

**Created and maintained by [Mosberg](https://github.com/Mosberg).** Free games, claimed on your schedule. See the [brand guidelines](docs/brand-guidelines.md).

The extension and its integrated features are free to use and have no paid runtime dependencies. Individual stores may still require an account or membership.

[Chrome Web Store](https://chromewebstore.google.com/detail/free-game-claimer-for-ste/mndghaafpgiinfecbbbcppppiblmjepk?utm_source=free-digital-content-claimer-readme) · [Firefox Add-ons](https://addons.mozilla.org/firefox/addon/free-game-claime-steam-epic/?utm_source=free-digital-content-claimer-readme) · [Browse Free Digital Content](https://mosberg.github.io/free-digital-content/)

> **Mobile support:** Works on **Android** via Firefox for Android (v4.2.0+, install from the Firefox Add-ons link above). Chrome on Android and iOS are not supported.

<p align="center">
  <img src="docs/readme/claim.webp" width="420" alt="A real claim on a test account: Claim now is pressed in the popup, Epic's checkout opens at 0.00, and the game shows as in the library.">
</p>

## Features

### Supported Stores

- **Epic Games Store:** Weekly free games, 100%-off sales, and free mobile games for Android and iOS _(iOS is EU only)_.
- **Steam:** Free-to-keep games, with an optional minimum review score filter.
- **GOG:** Store giveaways.
- **IndieGala:** Freebies and the daily Wheel of Fortune (won Steam keys are activated automatically).
- **Prime Gaming:** Claims offers and redeems codes on Amazon Games, Epic Games, GOG, Microsoft Store, or Legacy Games _(requires Amazon Prime)_.
- **Fab:** Limited-time free assets on Epic's asset store _(off by default; automatically accepts Fab's license agreement if you haven't already)_.

### Scheduling & Management

- **Flexible scheduling:** Checks on browser start, every 1, 6, or 12 hours, daily at a set hour, or when a new Epic free game drops. Includes a **Claim now** button for immediate checks.
- **List-only mode:** Tracks and lists free games without auto-claiming, letting you claim only the ones you want from their cards.
- **Game library view:** Lists current and upcoming free games, filterable by store. Hidden games are still claimed in the background.
- **Manual code queue:** Keeps codes that couldn't be redeemed automatically in the popup, ready to copy.
- **Diagnostics & localization:** Shows sign-in status per store, explains store errors, lets you report issues to GitHub directly from the popup, and is available in **21 languages**.
- **Read-only discovery:** The popup's **Discover** tab searches optional listings from itch.io games/assets, GamerPower, Indie Game Bundles, Kenney, and Poly Haven. Listings are source links only; unknown offer and asset-license terms stay unclassified.

### Directory integrations roadmap

The research-backed directory in [`DIRECTORY.md`](DIRECTORY.md) identifies additional discovery sources for games,
game keys, development assets, audio, UI resources, software, and open-source repositories.

Future integrations are grouped into two modes:

- **Discovery:** Additional read-only links for Humble, SteamDB, gg.deals, IsThereAnyDeal,
  asset libraries, and public software/resource catalogs.
- **Opt-in automation:** Provider-specific flows only after sign-in, host access, free-only gating, offline
  fixtures, canaries, and live verification are available.

Subscriptions, trials, free weekends, paid bundles, and free-to-play content are not represented as
free-to-keep claims. See [`TODO.md`](TODO.md) and [`PLAN.md`](PLAN.md) for the full implementation backlog.

<p>
  <img src="docs/readme/screenshot-2-settings.png" width="49%" alt="Settings: stores and schedule">
  <img src="docs/readme/screenshot-3-prime.png" width="49%" alt="Prime Gaming: where each code is redeemed">
</p>
<p>
  <img src="docs/readme/screenshot-4-library.png" width="49%" alt="Current and upcoming free games">
  <img src="docs/readme/screenshot-5-pending.png" width="49%" alt="Codes waiting for a manual redeem">
</p>

## Setup

1. Sign in to the stores you use in this browser.
2. Open the extension popup and choose your stores and schedule.
   - **Steam** and **Epic Games** are enabled by default.
   - **GOG**, **IndieGala**, **Prime Gaming**, and **Fab** will ask for site access when you toggle them on.

The first automatic claim runs **30 minutes** after installation.

> **Background behavior:** Claims only run while the browser is open. On Android, Firefox pauses in the background and runs checks the next time you open it. To claim while your PC is off, run the browser on an always-on machine in a normal window _(Epic blocks headless browsers)_, or consider a server-friendly CLI alternative like [vogler/free-games-claimer](https://github.com/vogler/free-games-claimer).

## Permissions

The extension uses your existing browser sessions and clicks the same claim buttons you would.

| Permission                                      | Purpose                                                                                                            |
| :---------------------------------------------- | :----------------------------------------------------------------------------------------------------------------- |
| **Steam & Epic Games**                          | Find and claim free games                                                                                          |
| **Other stores** _(GOG, IndieGala, Prime, Fab)_ | Requested only when you enable that store                                                                          |
| **Tabs**                                        | Open a store page in the background and close it after claiming _(browsers label this as "Read browsing history")_ |
| **Scripting**                                   | Click the claim button on the opened store page                                                                    |
| **Alarms**                                      | Trigger checks on your schedule                                                                                    |
| **Storage**                                     | Save your settings and claimed games locally                                                                       |
| **Request headers**                             | Ensure requests to Amazon Luna succeed                                                                             |

## Privacy

- **Local only:** Your sign-ins, settings, and claimed games stay in your browser. There is no backend server, no analytics, and no tracking.
- **No credential access:** The extension never sees your passwords and cannot read unrelated websites.
- **Legacy Games:** If you enter a Legacy Games email, it is sent directly to Legacy Games and nowhere else.
- **Uninstall feedback:** Uninstalling opens a feedback page on `svitspindler.com` with the extension version and browser in the URL _(on Chrome, also browser language and install date)_.
- **Bug reports:** Clicking **Report a problem** opens a GitHub issue form with diagnostic info. Nothing is posted until you submit it. On Chrome, diagnostics are pre-filled via the URL; on Firefox, they are copied to your clipboard to paste.

## Compared to `free-games-claimer`

[vogler/free-games-claimer](https://github.com/vogler/free-games-claimer) is a command-line tool built for Node or Docker. **Free Digital Content Claimer** runs directly in your browser with no server required, and adds support for Steam and IndieGala.

## Development

Built with [WXT](https://wxt.dev/), React, and TypeScript. A single codebase outputs both Chrome (MV3) and Firefox (MV2) builds. Requires **Node.js 20+**.

```bash
git clone https://github.com/Mosberg/free-digital-content-claim.git
cd free-digital-content-claim/wxt-dev-wxt
npm install

npm run dev              # Chrome (hot reload)
npm run dev:firefox      # Firefox (hot reload)
npm run compile          # Type check
npm test                 # Unit tests (Vitest)
npm run build            # Output: dist/chrome-mv3
npm run build:firefox    # Output: dist/firefox-mv2
npm run zip              # Package store zip (use zip:firefox for Firefox)

```

### Loading a local build

- **Chrome:** Open `chrome://extensions`, enable **Developer mode**, click **Load unpacked**, and select `dist/chrome-mv3`.
- **Firefox:** Open `about:debugging`, select **This Firefox**, click **Load Temporary Add-on**, and select `dist/firefox-mv2/manifest.json`.
