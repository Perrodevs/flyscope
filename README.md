# FlyScope

**Explore the mind of a fly.** An interactive, bilingual atlas of the adult female *Drosophila melanogaster* brain. Day 03 / 30 by poshoDEV. Version **1.0.0-beta.1**.

![FlyScope overview with the interactive FAFB specimen](docs/screenshots/overview.png)

## Inside the atlas

- **Overview** pairs an interactive specimen with the published FlyWire whole-brain counts. Selecting anatomy opens the explorer.
- **Brain Explorer** renders 78 atlas surfaces and 19 traced cells. Inspect five region groups, change their appearance, inspect a directed pair, or compare 176 sampled chemical contacts across 12 pairs. Cyan identifies the sending cell, pink the receiving cell and pale yellow the contacts when a pair is isolated.
- **Neural Activity** animates illustrative signals with visual, olfactory and motor examples, speed and intensity controls, pause and restart. The pulses do not predict firing or behavior.
- **Brain Atlas** locates each of five region groups in the specimen and explains a known function with a primary reference.
- **Gallery** includes six real scientific plates with individual credits, licenses and links to the original material.
- **About & Sources** explains the specimen, sampling and design references.

English is the initial language. Language and motion preferences are saved in the browser. The app serves all assets locally, including the fonts. It needs no backend, credentials or paid service.

## Run locally

Use Node.js 22.12 or later and npm. From the project root:

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite, including the `/flyscope/` path. For a production preview:

```sh
npm run build
npm run preview
```

For the repeatable regression suite:

```sh
npx playwright install chromium
npm run build
npm test
```

Vite bundles React, TypeScript and Three.js. The renderer loads on demand. Camera gestures use OrbitControls. Static anatomy, plates, photos and legal notices live in `public/`. Scientific credits are copied from their owning Markdown files at build time.

## Camera controls

Drag to orbit and use the wheel to zoom. Right-drag pans. On touch screens, drag with one finger to orbit and use two fingers to pan or pinch. Focus the viewer with Tab to use the arrow keys, Shift + arrows for pan, + / − for zoom and R for the initial view. A button beside EN / ES toggles reduced motion. Atlas plates and scientific images remain available if WebGL2 cannot start.

## Evidence and reuse

The data describe one specimen. The rendered surfaces are simplified atlas domains registered into its coordinate system. Cell traces and sample contacts are reconstructed from electron microscopy. Display colors, surface contours and activity pulses are visual encodings. FlyScope is an independent project.

| Resource | Contents |
| --- | --- |
| [Scientific basis](docs/SCIENCE.md) | Primary papers, verified counts, FlyBrain, FlyWire, FlyBrainLab and Virtual Fly Brain research |
| [Anatomy](docs/ANATOMY.md) | Data provenance, fields, known approximations and optional subset regeneration |
| [Gallery credits](docs/GALLERY.md) | Creators, source images, derivatives and individual image licenses |
| [Third-party notices](THIRD_PARTY_NOTICES.md) | Rights applicable to scientific data, images, fonts and software |
| [Beta validation](docs/QA.md) | Browser checks, local measurements and limitations |
| [GitHub Pages](docs/DEPLOYMENT.md) | Approval, build, deployment and anonymous verification |

Original application code is [MIT](LICENSE). The FlyWire data subset and its rendered atlas plates are **CC BY-NC 4.0**. The underlying BrainName atlas labels are CC BY 4.0. The gallery includes CC BY 2.0 and CC BY 4.0 images. Screenshots incorporating third-party materials retain their terms.

## Screenshots

[Overview](docs/screenshots/overview.png) · [Brain Explorer](docs/screenshots/explorer.png) · [Neural Activity](docs/screenshots/activity.png) · [Brain Atlas](docs/screenshots/atlas.png) · [Gallery](docs/screenshots/gallery.png) · [Mobile overview](docs/screenshots/mobile.png)
