# Jonathan Pestana

[Portfolio](https://jonathanpestana.github.io/) · [English](https://jonathanpestana.github.io/en/)

A bilingual portfolio about my transition from technical support to mobile development at CloudWalk. It covers my work on InfinitePay onboarding and the launch of Jim for the U.S. market.

## Development

Use Node.js 24, pnpm 11.25.0 and Google Chrome.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

## Production preview and verification

```sh
pnpm lint
pnpm build
pnpm test
pnpm preview
```

The test suite starts a preview server on port 4292. Run the build first. Playwright checks both languages, mobile navigation, keyboard focus, responsive layouts, résumé downloads, clipboard feedback and timeline state. Axe checks both themes. A separate test verifies the English page without JavaScript.

## Architecture

- React, TypeScript and Vite generate two static HTML pages. React hydrates them for interaction.
- `src/content` holds translations and shared professional data. Update both languages together.
- `src/components` contains the page sections. Hooks in `src/hooks` manage theme, navigation and scroll progress.
- `src/styles` defines theme tokens, glass surfaces, responsive layout and motion. CSS handles glass without duplicating page content. Motion tracks scroll progress and animates navigation.
- `scripts/prerender.mjs` adds localized metadata, structured data, alternate URLs, sitemap and robots files. The public origin is defined in this script.
- `public` contains the Flutter artwork, logo, social preview and résumé PDFs.

## Accessibility and performance

The glass edges use two precomputed textures adapted from [Liqui](https://github.com/leefanv/liqui-design) 0.8.0 ([MIT license](public/Liqui-LICENSE.txt)). The light and dark textures use 64-pixel corner slices. CSS scales them to fit the surface. Only the light under the pointer moves, without recalculating refraction or cloning the page during scrolling.

The site respects reduced motion, reduced transparency and increased contrast. Verify keyboard navigation and Safari on a physical device alongside automated checks. Run Lighthouse against the production preview, using its URL in place of the example below.

```sh
pnpm exec lighthouse http://localhost:4173/ --view
```

## Deployment

The source lives on `main`. Pull requests run lint, the production build and Playwright. Every push to `main` runs the same checks before GitHub Actions uploads `dist/` and deploys it to GitHub Pages. Generated files stay out of Git.

For a manual redeploy, run the **Portfolio** workflow on `main` in GitHub Actions. Keep the Pages source set to **GitHub Actions**. To roll back a change, revert the source commit on `main` and let the workflow publish the verified build.
