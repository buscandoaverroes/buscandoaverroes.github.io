# Personal Landing Page

A clean, minimal personal landing page built with Astro. Features dark/light mode support, responsive design, and accessibility-first approach.

## Tech Stack

- **Framework**: Astro (latest stable)
- **Styling**: Plain CSS with custom properties
- **Deployment**: GitHub Pages via GitHub Actions
- **Accessibility**: Semantic HTML, skip links, keyboard navigation

## Project Structure

```
/
├── public/
│   ├── favicon.svg          # Site favicon (blossom)
│   ├── fonts/               # Self-hosted web fonts + licences
│   └── images/              # Photos referenced from settings.json
├── src/
│   ├── components/          # Reusable Astro components
│   │   ├── Hero.astro
│   │   ├── WorkHistory.astro
│   │   ├── About.astro
│   │   ├── Essays.astro
│   │   ├── Links.astro
│   │   └── Footer.astro
│   ├── layouts/
│   │   └── Layout.astro     # Base HTML layout
│   ├── pages/
│   │   └── index.astro      # Homepage (assembles all components)
│   └── styles/
│       └── global.css       # Design tokens & global styles
├── scripts/
│   └── check-settings.mjs   # Used by `npm run check`
├── settings.json            # All site content
├── .github/
│   └── workflows/
│       ├── deploy.yml       # GitHub Actions deployment
│       └── secret-scan.yml  # Secret-scanning CI check
├── docs/
│   ├── design.md                 # Design principles
│   ├── BLOG.md                   # How to write/publish an essay
│   └── VISUAL_CUSTOMIZATION.md   # How to customize colors/photos
└── astro.config.mjs         # Astro configuration
```

## Development Commands

All commands are run from the root of the project:

| Command           | Action                                      |
| :---------------- | :------------------------------------------ |
| `npm install`     | Install dependencies                        |
| `npm run dev`     | Start dev server at `localhost:4321`        |
| `npm run build`   | Build production site to `./dist/`          |
| `npm run preview` | Preview production build locally            |
| `npm run check`   | Validate `settings.json`, then build        |

## Updating Content

All site content lives in **`settings.json`** (repo root). Blog posts live in `src/content/essays/` (see [`docs/BLOG.md`](docs/BLOG.md)). You shouldn't need to touch component code to update content.

| Field | What it controls |
| --- | --- |
| `site` | Name (header and footer), browser tab title, page language |
| `hero.name`, `hero.location` | Big name and the small label above it |
| `hero.headline` | The one-sentence serif line under your name |
| `hero.summary` | The short muted paragraph under the headline |
| `hero.photo` | The specimen card: `src` (file in `public/images/`), `alt` text, `label` (italic name), `details` (lines under it) |
| `features` | Show or hide sections (`workHistory`, `about`, `essays`, `links`) |
| `theme.colorScheme` / `colorSchemes` | Timeline bud colours per category (`garden` is the default) |
| `workHistory[]` | `role`, `organization`, `location`, `description`, `category` (`work`, `education`, or `teaching`), `current: true` for the blossom |
| `about.intro` | The serif paragraph at the top of About |
| `about.humanLanguages`, `programmingLanguages`, `interests` | The label table |
| `about.sideProjects[]`, `currentInterests[]`, `favoriteLibraries[]` | The lists (`url` is optional for side projects) |
| `links[]` | `name`, `url`, `description` |

### Editing workflow

1. Run `npm run dev` and open `http://localhost:4321`. The page reloads on every save.
2. Edit `settings.json`.
3. Before committing, run `npm run check`. It validates `settings.json` (reports the line of a JSON syntax error, missing fields, unknown categories, missing image files) and then runs a full build.


## Styling

The look is a "field guide": paper and ink colours, a Fraunces serif for headings, IBM Plex Mono for small labels, and the work history drawn as a branch. Design tokens live in `src/styles/global.css`:
- **Colours**: CSS custom properties in `:root` (day), plus two matching night-garden blocks (OS preference and the manual toggle). Keep those two in sync.
- **Fonts**: self-hosted in `public/fonts/` (SIL Open Font License, licences included). If they fail to load, the system serif, mono, and sans fonts are used.
- **Spacing and widths**: `--space-*`, `--max-width`, `--measure`

See [`docs/VISUAL_CUSTOMIZATION.md`](docs/VISUAL_CUSTOMIZATION.md) for more.

## Deployment

### First-Time Setup

**1. Configure GitHub Pages:**
   - Go to your repository on GitHub
   - Navigate to **Settings** > **Pages** (in the left sidebar)
   - Under "Source", select **GitHub Actions**
   - Save (GitHub will now use the workflow in `.github/workflows/deploy.yml`)

**2. Verify workflow file exists:**
   - Check that `.github/workflows/deploy.yml` is present in your repository
   - This file is already configured for GitHub Pages deployment

**3. Push to main branch:**
   ```bash
   git add .
   git commit -m "Deploy Astro site to GitHub Pages"
   git push origin main
   ```

**4. Monitor the deployment:**
   - Go to the **Actions** tab in your GitHub repository
   - You should see a "Deploy to GitHub Pages" workflow running
   - Wait for both "build" and "deploy" jobs to complete (usually 1-2 minutes)
   - Green checkmark = successful deployment

**5. Access your live site:**
   - Once deployed, visit: `https://buscandoaverroes.github.io`
   - First deployment may take a few extra minutes to propagate

### Continuous Deployment

After initial setup, updates are automatic:

1. **Edit content** (usually just `settings.json`)
2. **Test locally** (optional but recommended):
   ```bash
   npm run build
   npm run preview
   # Visit http://localhost:4321
   ```
3. **Commit and push:**
   ```bash
   git add .
   git commit -m "Update hero subtitle"
   git push origin main
   ```
4. **GitHub Actions automatically builds and deploys** - check the Actions tab to monitor progress

### Troubleshooting Deployment

**Build fails:**
- Check the Actions tab for error messages
- Common issues:
  - Syntax error in `settings.json` (run `npm run check` locally to find the line)
  - Missing image files referenced in settings
  - Typo in color scheme name

**Site doesn't update:**
- Hard refresh your browser (Cmd+Shift+R on Mac, Ctrl+Shift+R on Windows)
- Check that the workflow completed successfully in Actions tab
- Verify you pushed to the `main` branch

**404 error:**
- Confirm GitHub Pages source is set to "GitHub Actions" in repository settings
- Check that the `site` and `base` values in `astro.config.mjs` match your repository name

## Security

This is a public repository, so a couple of safeguards are in place:

- **Secret scanning in CI:** `.github/workflows/secret-scan.yml` runs [gitleaks](https://github.com/gitleaks/gitleaks) on every push and pull request, flagging things like API keys, tokens, or private key material before they land in history.
- **`.gitignore`** already excludes `.env` / `.env.production`.
- Consider also turning on GitHub's own repo-level secret scanning (**Settings → Code security**) — that's a manual toggle in the repo settings, not something a commit can set for you.

If a secret is ever committed, rotating the credential is the fix — removing it from a later commit does not remove it from git history.

## Design Principles

- **Simplicity**: Clean, minimal design with simple colors
- **Adaptability**: Responsive (mobile/tablet/desktop), dark/light mode
- **Accessibility**: Semantic HTML, keyboard navigation, WCAG AA contrast
- **Performance**: No external dependencies, optimized assets
- **Universal Design**: Language-agnostic aesthetics

## Features

- ✅ CSS-only dark/light mode (respects system preference)
- ✅ Responsive design (mobile-first)
- ✅ Accessibility (skip links, focus indicators, semantic HTML)
- ✅ Timeline visualization for work history
- ✅ Minimal JavaScript (only what Astro needs)
- ✅ Fast builds and deployments

## Version History

### Version 0.1 ✅ (Completed)
- ✅ Added hero background image with automatic overlay
- ✅ Removed SEO metadata and analytics (site is minimal by default)
- ✅ Comprehensive deployment documentation
- ✅ Color scheme system with 3 pre-defined palettes
- ✅ Centralized `settings.json` for all content and configuration
- ✅ Removed "Learn more about my work" CTA button (controlled by `hero.showCTA`)

### Version 0.1.1 ✅ (Completed)
- Docs revamp: removed stale migration docs, added `docs/BLOG.md` and `docs/VISUAL_CUSTOMIZATION.md`
- Added secret-scanning CI workflow (gitleaks)
- Enabled the Essays (blog) system
- Minor accessibility/performance fixes (image alt text, compressed hero image, explicit image dimensions)

### Version 0.2 ✅ (Completed)
- Redesign: "field guide" look with serif/mono type, paper and night-garden palettes, specimen-card hero, branch timeline
- Site header with section nav; theme toggle uses SVG icons
- New content fields: `hero.headline`, `hero.summary`, `hero.photo`, `about.intro`, `about.sideProjects`
- `npm run check` for validating `settings.json` locally

### Version 0.3 (Future)
- Internationalization (language switcher)



## License

See LICENSE file for details.

## Acknowledgements
Thanks to Claude 4.5!
