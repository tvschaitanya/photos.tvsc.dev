# Chaitanya's Photo Gallery

A single-page photo gallery built with [Astro](https://astro.build/) and deployed on Cloudflare.

## Features

- **Masonry layout in pure CSS.** 4 columns on large screens, 3 on medium and 2 on small, with no JavaScript.
- **Lightbox.** Photos open full screen with [Fancybox](https://fancyapps.com/fancybox/), with swipe, drag and pinch-to-zoom.
- **Optimized images.** Every image (grid thumbnails, lightbox images and the social preview) is exported as WebP at build time. Thumbnails come in several sizes so each screen downloads only what it needs. Only the first 6 load right away; the rest load as you scroll.
- **Cursor effects.** On devices with a mouse or trackpad, photos tilt toward the cursor and the other photos dim. A custom cursor and a soft light follow the pointer. These effects are turned off on touch screens and when reduced motion is on.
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
- [Fancybox](https://fancyapps.com/fancybox/) lightbox
