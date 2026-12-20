# Jonathan Pestana · JP OS

[Portfolio](https://jonathanpestana.github.io/) · [Technical drawing](https://jonathanpestana.github.io/#onda) · [Projects](https://jonathanpestana.github.io/#projetos)

An interactive portfolio in Brazilian Portuguese. The Industrial Premium design uses a fixed light palette on every device. Native scrolling moves the JP01 phone between the opening scene, a technical drawing and the Eleva Finance demo.

The phone frame is modeled in Blender. Three.js renders the device and light filaments on demand. Visitors with reduced motion or without WebGL 2 can explore the same projects through static scenes and HTML controls. The demos use fictional data.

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
- `node tests/posters.mjs` regenerates the six fallback images and social preview from the running development server. Rebuild afterward.
- Fonts are served locally. License notices are in `public/licencas/`.

## Deployment

The Portfolio workflow verifies changes on pull requests and pushes to main. After checks pass on main, GitHub Actions deploys only `dist/` to GitHub Pages. Former résumé URLs remain available in both languages. The legacy English page redirects to the main portfolio.
