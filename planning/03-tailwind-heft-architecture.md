# 03 — Tailwind-on-SPFx-with-Heft Architecture, SCSS Removal & Design Tokens

> This is the defining technical document of the engagement (finding F-3). It specifies exactly how Tailwind is added to an SPFx 1.23.1 solution built with **Heft** (no Gulp), how all SCSS is removed, how style bleed with SharePoint is prevented in both directions, and the concrete design-token set extracted from the Figma SVGs.

---

## 1. Why this is hard (the problem, precisely)

SPFx 1.23.1 uses the **Rushstack Heft** rig (`@microsoft/spfx-heft-plugins`, `@microsoft/spfx-web-build-rig`) over webpack 5. Relevant facts:

1. The rig compiles `*.module.scss` with its own SASS + CSS-modules loader and emits a `.module.scss.ts` typing; styles are injected at runtime via `@microsoft/loader-load-themed-styles` (`loadStyles`), **not** a static `<link>`. **There is no PostCSS/Tailwind stage.**
2. SPFx renders **inside the live SharePoint DOM** (suite bar, command bars, panels, canvas). It is **not** an isolated app. Global CSS is shared.
3. Tailwind's **Preflight** (its base reset) sets `margin:0`, `box-sizing`, `border:0`, heading/list resets, `button`/`img` normalization on bare element selectors. Injected globally, **it will reset SharePoint's own chrome** and break stock controls.
4. Conversely, SharePoint ships high-specificity global styles that will **override un-scoped utilities**.
5. There are **multiple bundles** (1 extension + 4 web parts), each a separate entry; CSS must be emitted per bundle.

Naive `npm i tailwindcss` + a global `@tailwind` import fails on all five points. The design below solves each.

---

## 2. Chosen approach (Decision D-1) — PostCSS in the Heft pipeline, prefixed + scoped + Preflight-off

### 2.1 Shape
- Add **Tailwind + PostCSS + Autoprefixer** as dev deps.
- Author one **Tailwind preset** (`config/tailwind.preset.js`) holding the BAT design tokens; each bundle's `tailwind.config.js` extends it and sets its own `content` globs.
- Wire PostCSS into the Heft/webpack build via a **custom webpack config** (`gulpfile`-free; SPFx 1.23.1 exposes webpack customization through `heft.json` / the build rig's config, applying `postcss-loader` to the CSS chain). Tailwind runs as a PostCSS plugin.
- Tailwind is configured with three isolation switches:
  - `prefix: 'kh-'` → every utility becomes `kh-flex`, `kh-p-4`, etc. (no collision with SP or Fluent classes).
  - `corePlugins: { preflight: false }` → **no global reset** injected.
  - `important: '.kh-root'` **and** all app markup rendered under a single `<div class="kh-root">` wrapper per React tree → utilities compile to `.kh-root .kh-p-4 {…}`, giving them the specificity to win over SharePoint globals **without** `!important` on every rule, and scoping them so they never touch SP's DOM.
- A tiny, hand-written **scoped reset** (`kh-reset.css`, ~15 lines) applies `box-sizing`, font, and margin normalization **only within `.kh-root`** — replacing Preflight safely.
- Output CSS is imported so the rig injects it via `loadStyles` like today's SCSS (keeps the CDN/`ClientSideAssets` delivery model unchanged — no new hosting).

### 2.2 Concrete config sketches
`config/tailwind.preset.js` (tokens live here — see §6):
```js
module.exports = {
  prefix: 'kh-',
  important: '.kh-root',
  corePlugins: { preflight: false },
  theme: { extend: { colors: {/* §6 */}, borderRadius: {/* §6 */}, fontFamily: { sans: ['Inter','Segoe UI','system-ui','sans-serif'] }, /* spacing, shadow, screens */ } },
  plugins: [/* @tailwindcss/forms scoped, custom kh- component classes via addComponents */],
};
```
Per-bundle `src/webparts/khHome/tailwind.config.js`:
```js
module.exports = { presets: [require('../../../config/tailwind.preset')], content: ['./src/webparts/khHome/**/*.{ts,tsx}', './src/shared/**/*.{ts,tsx}'] };
```
Entry CSS `src/shared/styles/tailwind.css`:
```css
@import './kh-reset.css';   /* scoped, replaces Preflight */
@tailwind components;
@tailwind utilities;
```
Root wrapper (every web part root + chrome root):
```tsx
export const KhRoot = ({children}) => <div className="kh-root kh-font-sans kh-text-ink">{children}</div>;
```

### 2.3 Why each switch
| Switch | Prevents | 
|---|---|
| `prefix: 'kh-'` | class-name collisions with SharePoint/Fluent |
| `preflight:false` + scoped `kh-reset` | Tailwind resetting SharePoint's DOM (F-3.3) |
| `important:'.kh-root'` + wrapper | SharePoint globals overriding utilities (F-3.4); no `!important` spam |
| PostCSS in Heft (not Gulp) | second build system; honors your "no Gulp" constraint |
| per-bundle `content` | dead-CSS; each `.sppkg` bundle ships only used utilities |

---

## 3. Alternatives considered (and why not)

| Option | Pros | Cons | Verdict |
|---|---|---|---|
| **A. Prefixed + scoped PostCSS (D-1)** | One build; safe isolation; keeps CDN delivery; incremental | Requires webpack-config wiring in the rig | **Chosen** |
| B. Shadow DOM per web part | Perfect isolation | React 17 + Fluent 8 + portals (panels/dialogs) break out of shadow roots; event/theming pain; heavy | Rejected |
| C. Build Tailwind **separately** (standalone CLI) and ship a static CSS asset | Simplest mentally | Second toolchain; manual asset hosting; loses per-bundle tree-shaking; drifts from build | Rejected (also smells of the Gulp-era side-pipeline you forbade) |
| D. Tailwind via `@apply` **inside** the existing `.module.scss` | Minimal pipeline change | **Keeps SCSS** — violates "remove SCSS completely" | Rejected |
| E. Twin / CSS-in-JS with Tailwind tokens | No global CSS | Runtime cost; new paradigm; not "Tailwind classes throughout" | Rejected |

---

## 4. SCSS-free scaffold plan (greenfield — F-1 confirmed, no migration)

There is **no existing SCSS to remove** (build is from scratch, D-8). The SPFx Yeoman generator still emits `.module.scss` by default, so the job is to **strip that once at scaffold time and never reintroduce it.** Order matters so the build never goes red for long.

1. **Scaffold** — `yo @microsoft/sharepoint` (SPFx 1.23.1, React, no framework CSS extras). This produces a web part with a `.module.scss` + its generated `.d.ts` import.
2. **Stand up the Tailwind pipeline** — add Tailwind/PostCSS/autoprefixer, `tailwind.preset.js` (tokens §6), `postcss.config.js`, Heft/webpack wiring, `.kh-root` + `kh-reset.css`; verify a `kh-` utility emits in a throwaway `PipelineProbe` **before** deleting the generated SCSS.
3. **Strip the generated SCSS** — delete the scaffolded `*.module.scss` + its typing import; render everything through `KhRoot` + utilities. Remove `sass`/scss-loader config paths from the rig.
4. **Author tokens once** — `tailwind.preset.js` (§6) + a TS `tokens.ts` re-export (for charts/SVG/Fluent). No SCSS variables ever created.
5. **Guardrail from commit #1** — CI grep gate: build fails if **any** `.scss` file or `.module.scss` import appears anywhere. ESLint rule bans inline `style={{}}` except an allowlist (charts/SVG/dynamic transforms). This keeps the codebase SCSS-free permanently, not just at start.
6. **Repeat per bundle** — each new web part/extension is generated, its SCSS stripped, and its `tailwind.config.js` (extends preset) added, as part of that bundle's first task.
7. **Visual diff** — pixel-diff each section against its Figma frame (QA-8) before done.

**Definition of done for "SCSS-free":** zero `.scss` files in the repo, no `loadStyles(styles…)` from SCSS modules, no `sass` dependency, CI gate active from the first commit, all sections pixel-diff-approved.

---

## 5. Fluent UI coexistence (Decision D-2)
- Keep Fluent **only** for: `PeoplePicker`/Graph people control, `DatePicker` (or the SME/insights bespoke date control if we rebuild), `Dialog`/`Panel` primitives where accessibility/portaling is load-bearing, **Fluent charting (`@fluentui/react-charting`) for the Insights pie/bar (D-4)**, and any control tightly coupled to Graph.
- **Charts** render as SVG within our React tree (under `.kh-root`); our prefixed/scoped utilities don't interfere with Fluent charting's own class names. Feed chart colors from `tokens.ts`; supply custom label/legend renderers to match Figma (leader-line pie, gradient bars) — see fidelity note in D-4.
- Fluent renders through React portals to `document.body` — **outside `.kh-root`**. So: (a) our utilities won't leak into Fluent (good), and (b) to *style* Fluent we use its `styles`/`theme` props with our **TS token export**, not Tailwind classes. 
- Provide a `batFluentTheme` built from the same tokens so the thin Fluent surface matches the palette.
- Everything else (buttons, inputs, cards, chips, dropdowns, carousels, tabs, star rating, KPI tiles) is **custom + Tailwind**, matching Figma exactly (Fluent's defaults don't match these designs anyway).

---

## 6. Design tokens (extracted from the Figma SVGs — authoritative)

Colors below are measured frequencies/gradient stops from `references/**/*.svg`. These seed `tailwind.preset.js` (`theme.extend.colors`) and the TS `tokens.ts`.

### 6.1 Brand & semantic colors
| Token | Hex | Usage (observed) |
|---|---|---|
| `navy.900` (primary) | `#0E2B63` | Suite bar, buttons, headings, footer, nav — dominant (2570 hits) |
| `navy.950` | `#161B3B` | Gradient dark stop (hero) |
| `blue.700` | `#004F9F` | Word icon, links, gradient |
| `blue.600` | `#1C57C9` | Hero gradient stop |
| `gold.400` (accent) | `#FFD75E` | Accent, highlight text, chart slice |
| `gold.500` | `#FFB900` | Accent solid |
| `gold.600` | `#F6BD00` | Deeper gold |
| `cyan.400` (info) | `#00B1EB` | KPI icon gradient, accents |
| `cyan.300` | `#4DD3FF` | KPI gradient light stop |
| `green.500` | `#27A437` | Market bar chart |
| `green.400` | `#99C425` | Bar gradient stop |
| `magenta.500` | `#E72582` / `#EE278F` | Chart slice, quick-link |
| `purple.500` | `#9E27EE` | Chart slice, quick-link |
| `purple.700` | `#300098` | Quick-link gradient |
| `orange.500` | `#F58321` / `#E86400` | Quick-link, PPT icon |

### 6.2 Neutrals / surfaces / borders
| Token | Hex | Usage |
|---|---|---|
| `ink.900` | `#222222` / `#323130` | Primary text |
| `ink.700` | `#333334` | Body text |
| `ink.500` | `#605E5C` | Secondary text (Fluent neutral) |
| `slate.400` | `#9198A5` | Muted text/meta (863 hits) |
| `border.200` | `#E1E6EC` | Card/table borders (614 hits) |
| `border.300` | `#D7DBE4` | Dividers |
| `surface.50` | `#F2F5F9` | Section background |
| `surface.25` | `#F9F7F7` / `#FAFAFA` | Subtle background |
| `white` | `#FFFFFF` | Cards, header light band |

### 6.3 Office file-type icon colors (for `FileTypeIcon`)
Word `#004F9F` (blue) · Excel `#03787C`/green · PowerPoint `#C43E1C`→`#FF8F6B`→`#ED6C47`→`#FFC7B5` (orange gradient) · PDF red · folder `#FFB900`/gold. Generic fallback grey.

### 6.4 Radius scale (from `rx` values)
| Token | px | Source (rx freq) |
|---|---|---|
| `sm` | 4 | rx=4/4.5 |
| `md` | 8 | rx≈8/9.5 |
| `lg` | 12 | rx=12 (126) |
| `xl` | 16 | rx=16 (272) |
| `2xl` | 20 | rx=20 (710 — cards/buttons) |
| `pill` | 9999 | tall pills rx=20–32 |

### 6.5 Borders / strokes
Widths observed: `1` (default), `1.5` (`kh-border-[1.5px]`), `2` (emphasis). Default border color `border.200`.

### 6.6 Typography (derived — see G-8)
Font **Inter** (Tech-Stack §3; weights 400/500/600/700), fallback `Segoe UI, system-ui`. Text is outlined in the SVGs (no `font-size`), so the scale is derived from measured cap-heights and standard practice, then **validated by pixel-diff**:

| Token | size / line-height | Use |
|---|---|---|
| `display` | 40/48 700 | Page hero titles |
| `h1` | 28/36 700 | Page titles ("Library", "SME Finder") |
| `h2` | 22/30 600 | Section titles, chart titles, KPI numbers |
| `h3` | 18/26 600 | Card titles |
| `body` | 14/22 400 | Default text |
| `sm` | 13/20 400 | Meta, secondary |
| `xs` | 12/16 500 | Chips, badges, labels (uppercase nav uses `xs`/`sm` 600 tracked) |

> Type scale is the **one token group not directly measurable**; it is a proposal to be confirmed against Figma inspect values and locked in Sprint 2 (G-8).

### 6.7 Spacing / container
- Spacing: Tailwind default 4-px scale (matches observed 8/12/16/20/24 rhythm). 
- Container: content max ~1512 px at `2xl`; capped + centered at `3xl` (1920) with wider gutters (D-7).
- Shadows: card `0 1px 3px rgba(14,43,99,.08)`, elevated/panels `0 8px 24px rgba(14,43,99,.12)` (tuned to Figma soft shadows).

---

## 7. Delivery & performance notes
- CSS still ships inside each bundle → served from **Public CDN / ClientSideAssets** exactly as today (CON-1 unchanged); no new hosting, no OPC-unsafe filenames (CON-2, keep kebab-case).
- Per-bundle `content` globs keep utility CSS small; shared components' classes appear in each bundle that imports them (acceptable; still tree-shaken to used utilities).
- First-paint budget (NFR-PERF-1 < 500 ms) is helped by dropping runtime SASS theming; verify no regression.

## 8. Validation checklist for the pipeline (before building any real component)
- [ ] A `kh-`-prefixed utility renders in a test component inside `.kh-root`.
- [ ] SharePoint suite bar / command bar / panels **visually unchanged** (Preflight off proven).
- [ ] A SharePoint global style does **not** override a `kh-` utility (specificity via `.kh-root` proven).
- [ ] All five bundles build green under Heft; `.sppkg` packages; asset names OPC-safe.
- [ ] Fluent controls (portal) unaffected by our utilities; `batFluentTheme` colors correct.
- [ ] No `.scss` exists anywhere; CI grep gate passes.
