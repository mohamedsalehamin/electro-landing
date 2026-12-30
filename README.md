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

## Publish on GitHub Pages

1. Create a **new public repository**, for example `electro-landing`.
2. Upload the contents of this folder to the repository root, including `.github/workflows/pages.yml`. Keep the theme application in its existing repository.
3. Use `main` as the default branch. If you choose a different branch, update the workflow trigger.
4. In the repository, open **Settings → Pages → Build and deployment → Source → GitHub Actions**.
5. Push the files or run **Actions → Deploy Electro landing page → Run workflow**.
6. After deployment, set `siteUrl` in `site.config.mjs` to the full Pages address, including `/electro-landing/` for a project repository. Push the change to generate canonical URLs, the social preview image URL, and `sitemap.xml`.

All page and asset paths are relative, so user sites and project subdirectories both work. The root page is Arabic; `/ar/` and `/en/` are the explicit language routes. Guides live at `/ar/guide/` and `/en/guide/`.

The deployment workflow follows [GitHub's custom Pages workflow documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).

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

This folder is ready to upload. Creating a public repository or uploading it is a separate action; the preparation does not publish the private theme application.
