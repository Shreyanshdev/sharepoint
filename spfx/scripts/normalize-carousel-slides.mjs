#!/usr/bin/env node
/**
 * Crops Figma-export carousel slide SVGs to the inner 680×390 card region so they
 * fill the React card box edge-to-edge (no shadow/border padding in viewBox).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '../..');
const heroDir = path.join(repoRoot, 'assets/hero');

/** @type {{ inName: string; outName: string }[]} */
const slides = [
  { inName: 'hero1.svg', outName: 'hero-slide-1.svg' },
  { inName: 'hero2.svg', outName: 'hero-slide-2.svg' },
  { inName: 'hero3.svg', outName: 'hero-slide-3.svg' },
];

function normalizeSlide(inputPath, outputPath) {
  let svg = fs.readFileSync(inputPath, 'utf8');

  const maskMatch = svg.match(
    /maskUnits="userSpaceOnUse"\s+x="(\d+(?:\.\d+)?)"\s+y="(\d+(?:\.\d+)?)"\s+width="(\d+(?:\.\d+)?)"\s+height="(\d+(?:\.\d+)?)"/,
  );
  if (!maskMatch) {
    throw new Error(`Could not find card mask rect in ${inputPath}`);
  }

  const [, x, y, w, h] = maskMatch;
  const offsetX = -parseFloat(x);
  const offsetY = -parseFloat(y);

  // Drop outer drop-shadow wrapper and duplicate gradient stroke (React renders border).
  svg = svg.replace(/<g filter="url\(#filter[^"]+\)">\s*/i, '');
  svg = svg.replace(
    /<rect x="[\d.]+" y="[\d.]+" width="681" height="391" rx="40\.5" stroke="url\(#paint[^"]+\)"[^/]*\/>/g,
    '',
  );
  svg = svg.replace(/<filter id="filter[^"]+"[\s\S]*?<\/filter>/g, '');

  // Remove one closing </g> that wrapped the filter group (before <defs>).
  svg = svg.replace(/<\/g>\s*(?=<defs>)/, '');

  const openMatch = svg.match(/^<svg[^>]*>/);
  if (!openMatch) throw new Error(`Invalid SVG in ${inputPath}`);
  const inner = svg.slice(openMatch[0].length, svg.lastIndexOf('</svg>'));

  const normalized = `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" fill="none" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g transform="translate(${offsetX} ${offsetY})">
${inner.trim()}
</g>
</svg>`;

  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, normalized);
  console.log(`✓ ${path.basename(inputPath)} → ${path.basename(outputPath)} (viewBox 0 0 ${w} ${h})`);
}

console.log('Normalizing carousel slide SVGs...\n');

let ok = 0;
for (const { inName, outName } of slides) {
  const inputPath = path.join(heroDir, inName);
  const outputPath = path.join(heroDir, outName);
  if (!fs.existsSync(inputPath)) {
    console.log(`✗ ${inName} — not found`);
    continue;
  }
  normalizeSlide(inputPath, outputPath);
  ok++;
}

console.log(`\nDone: ${ok} slide(s) normalized.`);
