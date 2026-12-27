# Motion Atlas

Motion Atlas is a visual glossary of 90 creative web development terms. Each entry pairs an interactive study with a definition, an implementation reference and a brief you can copy into a design or development project.

## Run the gallery

Serve the repository with a static file server. There is no dependency install or build step.

```sh
python -m http.server 3000
```

Open [the gallery](http://localhost:3000). Use the search field to find a term, or open **Index** to browse alphabetically. Bookmarks are stored locally in your browser.

The **Material studies** panel runs three original WebGL fragment shaders. Switch between iridescence, contours and caustics, then drag the scrubber or adjust it with the arrow keys. The gallery pauses automatic motion for visitors who prefer reduced motion. The material studies use Canvas previews when WebGL is unavailable.

## Field guide

The [PDF](motion-atlas.pdf) includes the full repertoire, briefs for WaveG, Vault and Stride, and a studio reading list. Rebuild it from [the LaTeX source](motion-atlas.tex) with pdfLaTeX and TikZ.

## Research references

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
