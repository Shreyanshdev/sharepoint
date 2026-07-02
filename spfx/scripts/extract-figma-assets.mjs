#!/usr/bin/env node
/**
 * Extracts embedded JPEG/PNG images from Figma-export SVGs in references/finalfigmadesign.
 * Output → repo-root assets/ (then run npm run sync:home-assets in spfx/).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '../..');
const figmaDir = path.join(repoRoot, 'references/finalfigmadesign');
const cdlDir = path.join(repoRoot, 'references/commonsharedcomponent');
const outDir = path.join(repoRoot, 'assets');

/** @type {{ svg: string; imageId: string; outName: string; baseDir?: string }[]} */
const EXTRACTIONS = [
  { svg: 'Homepage/Header.svg', imageId: 'image0_978_32102', outName: 'hero-background.jpg' },
  { svg: 'image.svg', imageId: 'image0_2068_70295', outName: 'hero-background-alt.jpg' },
  { svg: 'Homepage/Header.svg', imageId: 'image1_978_32102', outName: 'bat-logo-header.png' },
  { svg: 'Homepage/Carousel.svg', imageId: 'image0_978_30159', outName: 'featured-video-thumb.jpg' },
  { svg: 'Homepage/Carousel.svg', imageId: 'image1_978_30159', outName: 'featured-video-slide-2.png' },
  { svg: 'Homepage/Carousel.svg', imageId: 'image2_978_30159', outName: 'featured-video-slide-3.png' },
  { svg: 'Homepage/QuickLinks.svg', imageId: 'image0_980_33959', outName: 'quick-link-texture.jpg' },
  { svg: 'Homepage/Event.svg', imageId: 'image0_1041_31704', outName: 'event-card-photo-1.png' },
  { svg: 'Homepage/Event Type.svg', imageId: 'image1_980_34176', outName: 'event-card-photo-2.png' },
  // Hero executive row — CDL Homepage composite (64px avatar + 114×47 signature)
  {
    svg: 'Centralised Document Library.svg',
    imageId: 'image5_1858_69378',
    outName: 'hero/exec-photo.png',
    baseDir: cdlDir,
  },
  {
    svg: 'Centralised Document Library.svg',
    imageId: 'image6_1858_69378',
    outName: 'hero/exec-signature.png',
    baseDir: cdlDir,
  },
];

function extractImage(svgPath, imageId) {
  const content = fs.readFileSync(svgPath, 'utf8');
  const re = new RegExp(
    `<image[^>]+id="${imageId.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"[^>]+xlink:href="(data:image/[^;]+;base64,[^"]+)"`,
    'i'
  );
  const match = content.match(re);
  if (!match) {
    const alt = content.match(
      new RegExp(`id="${imageId}"[^>]+href="(data:image/[^;]+;base64,[^"]+)"`, 'i')
    );
    if (!alt) return null;
    return alt[1];
  }
  return match[1];
}

function writeDataUri(dataUri, outPath) {
  const [, meta, b64] = dataUri.match(/^data:([^;]+);base64,(.+)$/s) ?? [];
  if (!b64) throw new Error(`Invalid data URI for ${outPath}`);
  fs.writeFileSync(outPath, Buffer.from(b64, 'base64'));
  const kb = Math.round(fs.statSync(outPath).size / 1024);
  return { mime: meta, kb };
}

fs.mkdirSync(outDir, { recursive: true });

console.log('Extracting embedded images from Figma SVGs...\n');

let ok = 0;
let fail = 0;

for (const { svg, imageId, outName, baseDir = figmaDir } of EXTRACTIONS) {
  const svgPath = path.join(baseDir, svg);
  if (!fs.existsSync(svgPath)) {
    console.log(`✗ ${outName} — missing ${svg}`);
    fail++;
    continue;
  }

  const dataUri = extractImage(svgPath, imageId);
  if (!dataUri) {
    console.log(`✗ ${outName} — ${imageId} not found in ${svg}`);
    fail++;
    continue;
  }

  const outPath = path.join(outDir, outName);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  const { mime, kb } = writeDataUri(dataUri, outPath);
  console.log(`✓ ${outName} (${mime}, ${kb} KB) ← ${svg}`);
  ok++;
}

// Vector signature from Figma (references/finalfigmadesign/Homepage.svg) — white on hero
const signatureSvgSrc = path.join(figmaDir, 'Homepage.svg');
const signatureSvgDest = path.join(outDir, 'hero/exec-signature.svg');
if (fs.existsSync(signatureSvgSrc)) {
  const whiteSig = fs
    .readFileSync(signatureSvgSrc, 'utf8')
    .replace('fill="black"', 'fill="white"');
  fs.mkdirSync(path.dirname(signatureSvgDest), { recursive: true });
  fs.writeFileSync(signatureSvgDest, whiteSig);
  console.log('✓ hero/exec-signature.svg ← Homepage.svg (white fill)');
  ok++;
}

console.log(`\nDone: ${ok} extracted, ${fail} failed.`);
console.log(`Output: ${outDir}`);
console.log('\nNext: cd spfx && npm run sync:home-assets && npm run build');
