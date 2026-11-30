# Chaitanya's Photo Gallery

A single-page photo gallery built with [Astro](https://astro.build/) and deployed on Cloudflare.

## Features

- **Justified grid in pure CSS.** The layout adapts to each photo's aspect ratio with no JavaScript.
- **Lightbox.** Photos open full screen with [Fancybox](https://fancyapps.com/fancybox/), with swipe, drag and pinch-to-zoom.
- **Optimized images.** Grid thumbnails and lightbox images are converted to WebP at build time. Only the first 6 thumbnails load right away; the rest load as you scroll.
- **Browser caching.** Optimized files in `/_astro/` are cached for 30 days (see `public/_headers`).

## Getting started

Requires Node.js 24.14+ and pnpm.

```sh
pnpm install
pnpm dev
```

## Adding photos

Put `.jpg`, `.jpeg`, `.png` or `.webp` files in `src/images/`. They're picked up automatically. There's no need to resize or compress them first, since Astro handles that during the build.

## Commands

| Command | What it does |
| --- | --- |
| `pnpm dev` | Start the local dev server |
| `pnpm build` | Type-check and build the site to `dist/` |
| `pnpm preview` | Preview the built site locally |
| `pnpm check` | Run Astro and Biome checks |
| `pnpm check:fix` | Run checks and auto-fix issues |

## Deploying

The site is deployed to Cloudflare from the `dist/` folder (configured in `wrangler.jsonc`):

```sh
pnpm build
pnpm wrangler deploy
```

## Credits

- Based on the Astro Photo Grid template
- CSS justified gallery layout from [Helmut Wandl](https://medium.com/@ehtmlu/css-image-grid-gallery-4ec8824560a1) and [SmolCSS](https://smolcss.dev/#smol-aspect-ratio-gallery)
- [Fancybox](https://fancyapps.com/fancybox/) lightbox
