# Free Digital Content brand

**Brand author:** [Mosberg](https://github.com/Mosberg)  
**Project names:** Free Digital Content · Free Digital Content Claimer  
**Shared tagline:** Discover more. Keep it free.  
**Claimer tagline:** Free games, claimed on your schedule.

The directory helps people find games, tools, and creative resources. Free Digital
Content Claimer is its companion browser extension for eligible free game offers.
Use the full product names in headings, listings, support links, and press material.
The Claimer's store-facing name stays in English in every browser locale.

## Original artwork

The vector masters are in [`brand/`](../brand/):

- [`brand-mark.svg`](../brand/brand-mark.svg) — rounded-square F monogram and discovery spark.
- [`brand-wordmark.svg`](../brand/brand-wordmark.svg) — directory lockup and shared tagline.
- [`brand-wordmark-dark.svg`](../brand/brand-wordmark-dark.svg) — light-text lockup for dark surfaces.
- [`social-card.svg`](../brand/social-card.svg) — 1200 × 630 suite preview.

Generated PNG/WebP variants are in `docs/brand/assets/`; extension toolbar and store
icons are generated in `wxt-dev-wxt/public/icon/`. The directory site keeps matching
copies in `src/assets/branding/`. Re-render both projects' derivatives from
`wxt-dev-wxt/` with `npm run brand-assets -- ..\..\free-digital-content`.

The mark uses a bold F for “Free”, a small spark for discovery, and simple shapes that
remain legible at toolbar-icon sizes. Keep clear space around the mark equal to one
eighth of its width. Use the symbol alone below 180 px; use the wordmark at larger
sizes. Do not recolor the symbol, add effects, or place it on a busy photograph.

## Palette

| Name | Hex | Use |
| --- | --- | --- |
| Midnight | `#171A3A` | Brand mark, dark surfaces, store artwork |
| Cobalt | `#3438C4` | Links and secondary emphasis on light surfaces |
| Sunlight | `#FFD43B` | Primary accent, F monogram, dark-theme actions |
| Tide | `#43D6C5` | Discovery spark and restrained secondary accent |
| Mist | `#EEF1FB` | Light page background |
| White | `#FFFFFF` | Cards and contrast against Midnight |

Use the existing project-specific backgrounds for legibility; the palette is shared
across both projects, not a requirement that every surface use every color.

## Typography

- Directory headings: Bricolage Grotesque; body text: Atkinson Hyperlegible.
- Extension interface: native system UI fonts for platform consistency and compactness.
- Store artwork: Mona Sans (SIL Open Font License, included with the store-image source).
- Logo artwork uses an explicit system fallback and must remain readable without a
  network font.

## Voice

Be concise, calm, practical, and transparent. Distinguish free-to-keep offers from
trials, subscriptions, free weekends, and free-to-play listings. State account,
region, and license limits; do not promise availability or imply legal clearance.
Prefer “discover” for directory links and “claim” only for supported eligible offers.

## Asset and authorship policy

The brand identity and original SVG artwork were created by Mosberg and are covered by
the repository's MIT license. Keep third-party licenses, contributor credits, and
source citations intact; the brand credit does not claim authorship of provider
content, sponsor marks, fonts, or the open-source dependencies.

An audio identity, mascot, and promotional video are intentionally not part of this
release: they add weight and maintenance to two lightweight utility projects without
improving discovery or claiming. Use accessible static artwork instead.
