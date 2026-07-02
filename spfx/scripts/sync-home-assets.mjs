#!/usr/bin/env node
/**
 * Copies design assets from repo-root assets/ into spfx/src/shared/assets/
 * so webpack can bundle them. Prefers user-provided SVGs; falls back to PNG/JPG.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoAssets = path.resolve(__dirname, '../../assets');
const homeDest = path.resolve(__dirname, '../src/shared/assets/home');
const headerDest = path.resolve(__dirname, '../src/shared/assets');
const figmaDir = path.resolve(__dirname, '../../references/finalfigmadesign');

/** @type {{ from: string; to: string; destDir?: 'home' | 'header' }[]} */
const mappings = [
  // Hero background — user SVG (topographic map)
  { from: 'hero/herobg.svg', to: 'herobg.svg' },
  { from: 'hero/exec-photo.png', to: 'exec-photo.png' },
  { from: 'hero/exec-signature.svg', to: 'exec-signature.svg' },
  { from: 'hero/exec-signature.png', to: 'exec-signature.png' },
  { from: 'hero-background.jpg', to: 'hero-background.jpg' },

  // Featured video carousel slides — user SVGs
  { from: 'hero/hero1.svg', to: 'hero-slide-1.svg' },
  { from: 'hero/hero2.svg', to: 'hero-slide-2.svg' },
  { from: 'hero/hero3.svg', to: 'hero-slide-3.svg' },
  { from: 'featured-video-thumb.jpg', to: 'featured-video-thumb.jpg' },

  // Quick link tile textures — user SVGs (+ png fallback for tile 3)
  { from: 'quickLinks/quickLink1.svg', to: 'quick-link-1.svg' },
  { from: 'quickLinks/quickLink2.svg', to: 'quick-link-2.svg' },
  { from: 'quickLinks/quickLink4.svg', to: 'quick-link-4.svg' },
  { from: 'quickLinks/quickLink3.png', to: 'quick-link-3.png' },
  { from: 'quick-link-texture.jpg', to: 'quick-link-texture.jpg' },

  // Events
  { from: 'event-card-photo-1.png', to: 'event-card-photo-1.png' },
  { from: 'event-card-photo-2.png', to: 'event-card-photo-2.png' },

  // Header nav background — Figma image.svg (earth from space, 1600×140)
  { from: 'header/header-background.svg', to: 'header-background.svg', destDir: 'header' },
];

fs.mkdirSync(homeDest, { recursive: true });

let copied = 0;

function copyMapping({ from, to, destDir = 'home' }) {
  const srcPath = path.join(repoAssets, from);
  const destPath = path.join(destDir === 'header' ? headerDest : homeDest, to);
  if (!fs.existsSync(srcPath)) return false;
  fs.copyFileSync(srcPath, destPath);
  console.log(`✓ ${from} → ${to}`);
  copied++;
  return true;
}

for (const mapping of mappings) {
  copyMapping(mapping);
}

// Header bg fallback: copy Figma image.svg when user has not added assets/header/header-background.svg
const headerBgDest = path.join(headerDest, 'header-background.svg');
if (!fs.existsSync(headerBgDest)) {
  const figmaHeaderBg = path.join(figmaDir, 'image.svg');
  if (fs.existsSync(figmaHeaderBg)) {
    fs.copyFileSync(figmaHeaderBg, headerBgDest);
    console.log('✓ references/finalfigmadesign/image.svg → header-background.svg');
    copied++;
  }
}

if (copied === 0) {
  console.log('No assets synced — check assets/ folder.');
} else {
  console.log(`\nSynced ${copied} asset(s).`);
}
