# Cinematic AI Universe — redesign PR

This is the TypeScript/React implementation of the approved portfolio concept. **Do not merge before checking the preview and confirming GitHub Pages deployment settings.**

## Local verification

```bash
npm install
npm test
npm run build
npm run dev
```

Core sections: cinematic 3D R3F hero (with CSS/reduced-motion fallback), six evidence-backed project cards, interactive deterministic AI testing lab, international work schematic, career timeline and contact.

The historical CI run **conclusions** on 13 December 2026 were independently checked as `success`. The **test counts** are historical statements from the previous published website and must be reconfirmed from artifacts/logs before being marketed as independently audited figures. None are presented as live production measurements.

## Deployment / backward compatibility

The root `index.html` is a Vite entrypoint and should not be served directly from source until the build workflow is enabled and configured. The workflow deploys the compiled `dist` directory when merged to `main`, and checks PRs without deployment. Existing `/consulting/`, `/resources/` and `/old-portfolio.html` are copied into `dist` by `scripts/preserve-pages.mjs`.

If repo Pages source is currently "deploy from branch", switch it to GitHub Actions **immediately before merging**, not while reviewing this PR. `main` remains unchanged while the PR is open.

## Build and performance notes

3D is lazy-loaded only for WebGL-capable devices without reduced-motion preferences; a CSS diagram remains visible otherwise. Further performance audits and screen-reader validation are required on the actual preview. No performance score is asserted without measurement.

## Resume and photograph

The prior site used an embedded image inside its monolithic `index.html`, which remains accessible as `old-portfolio.html` in the final build. A separate current PDF resume is not present in this repository; no dummy "Download resume" link is provided. Add an approved CV as `public/documents/resume.pdf` only after confirming the file.
