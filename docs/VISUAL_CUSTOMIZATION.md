# Visual Customization

The site uses a "field guide" look: paper and ink colours by day, a "night garden" in dark mode, a serif for headings, small monospace labels, a specimen card in the hero, and the work history drawn as a branch. Normal changes need `settings.json` and/or `src/styles/global.css` only.

## Colours

All colours are CSS custom properties in `src/styles/global.css`:

| Token | Role |
| --- | --- |
| `--color-bg`, `--color-surface` | Page paper, and raised cards (specimen, link cards) |
| `--color-text`, `--color-text-muted` | Ink, and secondary text/labels |
| `--color-accent` | Links and focus rings (moss green) |
| `--color-bloom`, `--color-bloom-ink` | Blossom pink: the current-role flower, "Now" tag, hero location label |
| `--color-branch` | The work-history branch line |
| `--color-grid` | The faint dot grid on the page background |

Dark mode values are defined **twice**: once for visitors whose OS is set to dark, and once for the manual toggle (`[data-theme="dark"]`). Change both together. Text colours were chosen to pass WCAG AA contrast (4.5:1) on both backgrounds; recheck if you change them.

## Timeline buds

Each `workHistory` entry has a `category` (`work`, `education`, or `teaching`). Bud colours come from `settings.json` → `colorSchemes[theme.colorScheme]`. The default scheme is `garden`; `blue`, `purple`, and `green` are older alternatives. The entry with `"current": true` gets the blossom instead of a bud.

To add a new category, add a `timeline-<category>` colour to the scheme, a matching `--timeline-<category>` line in `Layout.astro`, and a `.bud-<category>` rule in `src/components/WorkHistory.astro`.

## Hero photo

`settings.json` → `hero.photo`: `src` (file in `public/images/`), `alt` (always describe the photo), `label` (shown in italics, like a specimen name), and `details` (lines in the small label). Set `enabled: false` to drop the card and let the text span the full width.

The card is shown about 270px wide on desktop. The photo itself is shown about 240px wide, so use one at least 480px wide (3:4 portrait works best) to stay sharp on high-density screens, compressed to roughly 100–250KB.

## Fonts

Self-hosted in `public/fonts/` and declared at the top of `global.css`:

- **Fraunces** (variable, with the "soft" axis): headings, hero headline, About intro
- **IBM Plex Mono** 400/500: labels, nav, metadata
- Body text uses the visitor's system sans-serif font

If a font file fails to load, the browser falls back to Georgia/system serif and system monospace, so the page still reads correctly.

## After any change

```bash
npm run check     # validates settings.json, then builds
npm run preview
```
