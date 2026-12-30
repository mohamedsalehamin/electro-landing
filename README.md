# Electro landing page

An Arabic-first, bilingual showcase for the Electro Salla theme. A separate, dependency-free static website, suitable for a public GitHub repository and GitHub Pages. It contains no theme application source, merchant sessions, API keys, or private store configuration.

## Preview locally

Requires Node.js 22 or newer. There are no packages to install.

```sh
npm run dev
```

Open http://localhost:4174. Re-run `npm run build` after editing source files; refresh the browser to see updates.

```sh
npm test
npm run build
```

The deployable website is generated in `dist/`.

## GitHub Pages deployment

Repository: https://github.com/mohamedsalehamin/electro-landing

Configured site address: https://mohamedsalehamin.github.io/electro-landing/

- `main` contains the source and original assets.
- `gh-pages` contains a generated static snapshot, including `.nojekyll`.
- **Settings → Pages** is configured to use GitHub Actions.
- `Deploy Electro from local runner` is a manual workflow for a macOS ARM64 runner labeled `electro-pages`. It accepts dispatches by the repository owner on `main` only and builds, checks, packages, and deploys in a single job.
- The original hosted-runner workflow, `Deploy Electro landing page`, remains disabled to prevent competing deployments.

To update the site, edit source on `main`, run `npm test`, and commit and push the changes. Register a temporary ephemeral macOS ARM64 runner for this repository with the label `electro-pages`, start it, then run `gh workflow run pages-local.yml --repo mohamedsalehamin/electro-landing --ref main`. Keep the runner online until the job completes. An ephemeral runner unregisters after one job. Pushing source changes alone does not deploy the site in this mode.

Local execution still depends on GitHub accepting and scheduling the workflow. An online runner cannot bypass account restrictions or a GitHub scheduling incident.

The final site URL is already set in `site.config.mjs`, so builds include canonical URLs, the social preview image URL, and `sitemap.xml`.

All page and asset paths are relative, so user sites and project subdirectories both work. The root page is Arabic; `/ar/` and `/en/` are the explicit language routes. Guides live at `/ar/guide/` and `/en/guide/`.

The original hosted-runner workflow remains available if you later re-enable it. See [GitHub's publishing-source documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Public destinations

Edit `site.config.mjs`:

- `themeStoreUrl`: the approved public marketplace listing URL.
- `demoUrl`: the working public demo URL after maintenance is disabled.
- `supportUrl`: your public support website or contact destination.
- `siteUrl`: the final landing page URL, including the repository path if applicable.

Blank values hide optional links. The page currently directs visitors to the screenshot gallery and setup guide. It does not claim that the theme is published, advertise an unconfirmed price, or link to a maintenance page.

## Editing

- Copy and translations: `scripts/content.mjs`.
- Layout: `scripts/build.mjs`.
- Colors, spacing, responsive styles: `src/style.css`.
- Preview tabs, gallery filters, image viewer, navigation: `src/app.js`.
- Component names and categories: `scripts/components.json`.
- Brand, theme previews, and component screenshots: `assets/`.

The gallery includes all 22 components, with category filters, text search, and an accessible image dialog. Its initial view shows six components. The setup guide is static HTML and can be linked as documentation after publishing.

## Fonts and assets

The page loads **PingARLT** from the same Salla stylesheet used by the demo store. The Ping font files are **not** included in this public repository. The theme's local **IBM Plex Sans Arabic** font is included as a fallback under its SIL Open Font License, preserved at `assets/fonts/OFL.txt`. If the Salla stylesheet is unavailable, the page remains usable with the local font. Set `fontStylesheet` to an empty string to use only the local font.

The Electro logo and screenshots are existing project assets. Product imagery inside screenshots is demonstration content, not a downloadable product-image library. No artwork, code, or copy from the reference websites is included. See `ASSETS.md`.

## Checks

`npm test` builds the website and checks every internal link, local asset, and anchor; unique IDs; language metadata; the 22-component inventory; fallback fonts; and accidental local/merchant-only URLs. Responsive and keyboard behavior should also be checked in a browser after layout changes.

Only the landing-page source and assets are published in this repository. The private theme application remains separate.
