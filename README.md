# Jonathan Pestana · JP OS

[Portfolio](https://jonathanpestana.github.io/) · [Technical drawing](https://jonathanpestana.github.io/#onda) · [Projects](https://jonathanpestana.github.io/#projetos)

An interactive portfolio in Brazilian Portuguese and English. The Industrial Premium design uses a fixed light palette on every device. Native scrolling moves the JP01 phone between the opening scene, a technical drawing and the Eleva Finance demo.

The phone frame is modeled in Blender. Three.js renders the device and light filaments on demand. Animations run regardless of the system motion preference. Visitors without WebGL 2 can explore the same projects through static scenes and HTML controls. The demos use fictional data.

## Development

Use Node.js 24, pnpm 11.25.0 and Google Chrome.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [the dev server](http://127.0.0.1:5182/). Run the production checks before pushing.

```sh
pnpm lint
pnpm build
pnpm test
pnpm start
```

The tests start a dedicated preview on port 4292. Set `CHROME` to override the Chrome binary and `URL` to test a running site. The production preview runs on [port 4173](http://127.0.0.1:4173/). With it running, use `node tests/final.mjs` to check scroll anchors, `node tests/matrix.mjs` to inspect responsive layouts and `node tests/audit.mjs` to check accessibility.

## Assets

- `art/JP01.blend` contains the editable phone. Export the meshes to `public/jp01.glb` with the Display object, Panel material and UV mapping intact.
- `blender -b --factory-startup -P art/phone.py` regenerates and overwrites both model files. Save manual edits first.
- `src/timeline.ts` defines the camera framing. The stage and shaders render the phone, reflections and wave.
- `node tests/posters.mjs` regenerates the fallback images and opening preview from the running development server. Rebuild afterward.
- Fonts are served locally. License notices are in `public/licencas/`.

## Deployment

The Portfolio workflow verifies changes on pull requests and pushes to main. After checks pass on main, GitHub Actions deploys only `dist/` to GitHub Pages. Former résumé URLs remain available in both languages. The English version lives at /en/.

## Portfolio stories

Edit the bilingual template in `pages/home.html` and the case study copy in `pages/stories.mjs`. The home template uses double braces around Portuguese and English text separated by a vertical bar. Run `node pages/render.mjs` after editing the template while Vite is running. Both development and production commands run this generator before Vite. It creates the two home pages, twelve case study pages, artwork and sitemap.

Run `node tests/stories.mjs` with the preview running to check the language switcher, demo links, accessible names and case studies. Use `node tests/share.mjs` after changing story covers or titles to regenerate the 1200 × 630 sharing cards. Rebuild before deployment.

The phone stays centered from Eleva Finance (`#projetos`) through InfinitePay (`#cloudwalk`) and Jim (`#jim`). Visitors can scroll or use the two product links. The CloudWalk chapters use original compositions in `src/productArt.ts` with public app icons credited in `public/licencas/Product-icons.txt`. Run `node tests/products.mjs` against the preview to test both languages, the product switcher, responsive layouts, accessibility and the static fallback.
