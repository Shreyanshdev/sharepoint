# Home page assets

## Option A — Extract from Figma SVGs (already in repo)

```bash
cd spfx
node scripts/extract-figma-assets.mjs   # pulls embedded JPEG/PNG from references/finalfigmadesign
npm run sync:home-assets
npm run build
```

## Option B — Drop your own PNGs here

Then run `npm run sync:home-assets` from `spfx/`.

| File | Used for | In Figma SVG? |
|---|---|---|
| `hero-background.jpg` | Hero + header background | ✅ `Homepage/Header.svg`, `image.svg` |
| `featured-video-thumb.jpg` | Featured video card | ✅ `Homepage/Carousel.svg` |
| `quick-link-texture.jpg` | Quick link tile texture | ✅ `Homepage/QuickLinks.svg` |
| `event-card-photo-1.png` | Event card photo | ✅ `Homepage/Event.svg` |
| `bat-logo-header.png` | BAT logo (optional) | ✅ `Homepage/Header.svg` |
| `exec-photo.png` | Executive portrait | ❌ not in SVG — export from Figma |
| `exec-signature.png` | Handwritten signature | ❌ not in SVG — export from Figma |

Extracted files land here automatically when you run `extract-figma-assets.mjs`.
