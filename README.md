# Motion Atlas

[![Vercel ready](https://img.shields.io/badge/Vercel-ready-000000?logo=vercel&logoColor=white)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FFYI88%2FMITION-ATLAS)
![Static site](https://img.shields.io/badge/site-static-2ea44f)
![No build step](https://img.shields.io/badge/build-none-2ea44f)
[![GitHub stars](https://img.shields.io/github/stars/FYI88/MITION-ATLAS)](https://github.com/FYI88/MITION-ATLAS/stargazers)
[![Last commit](https://img.shields.io/github/last-commit/FYI88/MITION-ATLAS)](https://github.com/FYI88/MITION-ATLAS/commits/main)

Motion Atlas is a visual glossary of 102 creative web development terms. Each entry pairs an interactive study with a definition, an implementation reference and a brief you can copy into a design or development project.

## Run the gallery

Serve the repository with a static file server. There is no dependency install or build step.

```sh
python -m http.server 3000
```

Open [the gallery](http://localhost:3000). Use the search field to find a term, or open **Index** to browse alphabetically. Bookmarks are stored locally in your browser.

The **Anatomy of a knot** story follows the hero sculpture through a macro close-up, a pullback and an exploded assembly. Jump between chapters, scrub the timeline, change the finish or select an arc in the Assembly chapter.

**Spatial studies** contains three scroll-driven WebGL scenes with touch and keyboard scrubbing. Lightwell ray marches concrete frames with directional lighting, contact shading and distance fog. Afterimage morphs a point cloud with a vertex shader and shades each point as a lit sphere. Threshold intersects a portal plane and renders a landscape from a separate camera. Scroll-driven camera easing settles when scrolling ends. The scrubber seeks directly, and reduced-motion mode keeps camera movement under manual control. A Canvas renderer covers devices without WebGL.

The **Material studies** panel runs three original WebGL fragment shaders. Switch between iridescence, contours and caustics, then drag the scrubber or adjust it with the arrow keys. The gallery pauses automatic motion for visitors who prefer reduced motion. The material studies use Canvas previews when WebGL is unavailable.

## Deploy on Vercel

Import the repository into Vercel with the **Other** framework preset, no build command and `.` as the output directory, or deploy from the CLI:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FFYI88%2FMITION-ATLAS)

```sh
vercel --prod
```

[`vercel.json`](vercel.json) enables clean URLs, sets basic security headers and caches the Inter font immutably.

## Field guide

The [PDF](motion-atlas.pdf) includes the full repertoire, briefs for WaveG, Vault and Stride, and a studio reading list. Rebuild it from [the LaTeX source](motion-atlas.tex) with pdfLaTeX and TikZ.

## Research references

The Awwwards MCP shortlist for Spatial studies includes [Yogi Suria’s One Thread](https://www.awwwards.com/sites/yogi-suria-one-thread) for its continuous 3D scroll narrative, [Loopsii](https://www.awwwards.com/sites/loopsii) for its typography and WebGL, and [The Content Architecture](https://www.awwwards.com/sites/the-content-architecture) for its listed Hero Dive. [Venus Aurelia 105](https://www.awwwards.com/sites/venus-aurelia-105) also stood out for the camera journey described in its nominee entry. The studies use original geometry, type and scenes.

The sculpture story uses a close crop, a pullback and a separated assembly as distinct views of one object. Apple’s [product close-up](https://mobbin.com/sites/sections/59514a44-5eff-4d00-bef5-4ebc45f88af0) and [isolated three-quarter view](https://mobbin.com/sites/sections/80cb9fed-b65f-489a-9dba-553e002b3623) informed the framing. The community Awwwards MCP surfaced [Autopilot](https://www.awwwards.com/sites/autopilot), whose award entry lists a scroll sequence, 360° visuals and WebGL.

| What to study | Reference |
| --- | --- |
| Use the edge between a hero and a second section as an animated surface | [Codrops Seam Transitions](https://github.com/codrops/SeamTransitions) |
| Use fragments of an outgoing image to expose the next image | [Codrops Breaking Glass Transitions](https://github.com/codrops/BreakingGlassTransitions) |
| Give columns different scroll offsets and return them to a shared grid | [Codrops Elastic Grid Scroll](https://github.com/codrops/ElasticGridScroll) |
| Introduce project images in perspective around a shared axis | [Codrops On-Scroll 3D Carousel](https://github.com/codrops/3DCarousel) |
| Use pointer distance and time to space and fade a trail | [Codrops Image Motion Trail Animations](https://github.com/codrops/MotionTrailAnimations) |
| Let a sticky control visually merge with the artwork beneath it | [Codrops Gooey Sticky Menu](https://github.com/codrops/GooeyStickyMenu) |
| Reveal images along irregular edges and animate text character by character | [Codrops Lookbook Hover Effects](https://github.com/codrops/LookbookHoverEffects) and [Text Character Animations](https://github.com/codrops/TextCharacterAnimations) |
| Check native scroll timelines, view transitions and WebGPU support | [Web Platform DX Web Features](https://github.com/web-platform-dx/web-features) |

The gallery uses original artwork and implementations for its visual studies. The references show related techniques in other projects.
