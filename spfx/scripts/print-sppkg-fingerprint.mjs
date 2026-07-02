#!/usr/bin/env node
/**
 * Prints a deploy fingerprint for bat-knowledge-hub-solution.sppkg so you can
 * confirm the file you upload matches what was just built (avoids uploading an
 * old copy from Downloads/Desktop).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execSync } from 'node:child_process';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const sppkg = path.resolve(__dirname, '../sharepoint/solution/bat-knowledge-hub-solution.sppkg');

if (!fs.existsSync(sppkg)) {
  console.error('Missing sppkg — run: npm run build && npm run package');
  process.exit(1);
}

const stat = fs.statSync(sppkg);
const manifest = execSync(`unzip -l "${sppkg}"`, { encoding: 'utf8' });
const appManifest = execSync(`unzip -p "${sppkg}" AppManifest.xml`, { encoding: 'utf8' });
const versionMatch = appManifest.match(/Version="(\d+\.\d+\.\d+\.\d+)"/g);
const solutionVersion = versionMatch?.[1]?.match(/(\d+\.\d+\.\d+\.\d+)/)?.[1] ?? 'unknown';

function findAsset(prefix) {
  const re = new RegExp(`ClientSideAssets/${prefix}[^\\s]*\\.js`);
  const match = manifest.match(re);
  return match?.[0]?.replace('ClientSideAssets/', '') ?? null;
}

const homeFile = findAsset('kh-home-web-part');
const chromeFile = findAsset('kh-chrome-application-customizer');

if (!homeFile || !chromeFile) {
  console.error('Missing bundle(s) in sppkg ClientSideAssets:');
  console.error(`  home:   ${homeFile ?? 'NOT FOUND'}`);
  console.error(`  chrome: ${chromeFile ?? 'NOT FOUND'}`);
  process.exit(1);
}

const homeJs = execSync(`unzip -p "${sppkg}" ClientSideAssets/${homeFile}`, { encoding: 'utf8' });
const chromeJs = execSync(`unzip -p "${sppkg}" ClientSideAssets/${chromeFile}`, { encoding: 'utf8' });

const homeBuild = homeJs.match(/KH_HOME_BUILD = '([^']+)'/)?.[1] ?? 'missing';
const chromeBuild = chromeJs.match(/KH_CHROME_BUILD = '([^']+)'/)?.[1] ?? 'missing';
const hasProbe = /Tailwind pipeline probe|kh- utilities OK/.test(homeJs);
const hasSecondaryBar = /SecondaryBar/.test(chromeJs);
const hasHero = /heroHighlightText|Welcome to/.test(homeJs) && /BAT Knowledge Hub/.test(homeJs);
const hasHeaderBg = /header-background/.test(chromeJs);
const hasHeroSvg = /herobg\.svg|hero-slide-1/.test(homeJs);
const hashedNames = /_[a-f0-9]{8}\.js$/.test(homeFile) && /_[a-f0-9]{8}\.js$/.test(chromeFile);

console.log('');
console.log('BAT Knowledge Hub — deploy fingerprint');
console.log('=====================================');
console.log(`File:     ${sppkg}`);
console.log(`Size:     ${stat.size} bytes`);
console.log(`Modified: ${stat.mtime.toISOString()}`);
console.log(`Solution: ${solutionVersion}`);
console.log(`Home file:   ${homeFile}`);
console.log(`Chrome file: ${chromeFile}`);
console.log(`Home build:   ${homeBuild}`);
console.log(`Chrome build: ${chromeBuild}`);
console.log('');
console.log('Sanity checks (must all be OK before upload):');
console.log(`  Hashed bundle names:    ${hashedNames ? 'OK' : 'FAIL (CDN cache risk!)'}`);
console.log(`  Sprint 4 Home (Hero):     ${hasHero ? 'OK' : 'FAIL'}`);
console.log(`  No Sprint 2 probe card: ${hasProbe ? 'FAIL (old bundle!)' : 'OK'}`);
console.log(`  No SecondaryBar:          ${hasSecondaryBar ? 'FAIL (old bundle!)' : 'OK'}`);
console.log(`  Header bg wired:        ${hasHeaderBg ? 'OK' : 'FAIL'}`);
console.log(`  Home SVG assets wired:  ${hasHeroSvg ? 'OK' : 'FAIL'}`);
console.log('');

if (hasProbe || hasSecondaryBar || !hasHero || !hashedNames || !hasHeroSvg) {
  process.exit(1);
}
