# BAT Knowledge Hub

Enterprise SharePoint Online portal — **SPFx 1.23.1 · React 17 · TypeScript · Tailwind CSS (no SCSS) · PnPjs v3 · Heft**. Four pages (Home, Library, SME Finder, Insights) + global chrome + in-page CMS/Admin mode.

- **Planning suite:** [`planning/`](planning/) — read [`00-overview-and-findings.md`](planning/00-overview-and-findings.md) first.
- **Progress tracker:** [`progress.md`](progress.md).
- **Design source of truth:** `references/finalfigmadesign/` + `references/commonsharedcomponent/` (pixel-perfect).
- **Requirements:** `references/BAT-Knowledge-Hub-*.md`.

## Prerequisites
- **Node.js ≥ 22.14 < 23** (SPFx 1.23.1 requirement — **not Node 24**). With nvm: `nvm install 22 && nvm use 22`.
- SPFx generator (only if regenerating scaffolding): `npm i -g yo @microsoft/generator-sharepoint@1.23.1`.

## Setup
```bash
cd spfx
npm install
npm run verify     # lint + dependency-cruiser (boundaries) + scss-guard + tests
npm run build      # heft build
npm run package    # production .sppkg + OPC-safe asset validation
```

## Fast local development (no deploy)

Use the **webpack dev server** — bundles load from `https://localhost:4321` with hot reload. No `.sppkg` build or App Catalog upload until you are happy.

**First time only** (trust the local HTTPS cert):
```bash
cd spfx
npx heft trust-dev-cert
```

**Start dev** (Tailwind watch + SPFx hot reload):
```bash
./dev.sh
# or: cd spfx && npm run dev
```

Browser opens the SharePoint **hosted workbench**. Click **+** → add **KH Home**. Edit TSX/CSS — save — page refreshes automatically.

| Command | Use when |
|---------|----------|
| `npm run dev` | Workbench — web part only (fastest) |
| `npm run dev:site` | Real BAT home page + chrome extension |
| `npm start` | Same as dev but without Tailwind watch |
| `npm run storybook` | UI components only (no SharePoint) |

When satisfied, ship to production:
```bash
cd spfx && npm run deploy:package
cd .. && ./deploy.sh
```

## Architecture highlights
- **Tailwind isolation** (doc 03): `prefix: kh-`, `preflight: false`, all UI under `.kh-root` (see `KhRoot`). PostCSS wired into Heft/webpack — **no Gulp**.
- **Design tokens**: single source `spfx/src/shared/theme/design-tokens.json` → `tailwind.preset.js` (CSS) + `tokens.ts` (TS for charts/SVG).
- **Modular boundaries** enforced in CI by `dependency-cruiser` (`.dependency-cruiser.js`): no cycles, `shared/`↛features, features↛features, `ui/**` purity.
- **Charts**: `@fluentui/react-charting` (Microsoft-native), token-themed.
- **Permissions** (`planning/07-permission-model.md`, v2): standard SharePoint **Owner/Member/Visitor** (Full Control/Contribute/Read); **Insight page = Owner-only**; native SharePoint enforces (client gating = UX only).

## Structure
See [`planning/04-project-structure.md`](planning/04-project-structure.md). Top level: `spfx/` (solution), `provisioning/` (PnP PowerShell backend), `planning/` (docs), `references/` (Figma + specs), `.github/` (CI).

## Status
Greenfield — Sprint 0/1 foundation in place (structure, Tailwind pipeline, tokens, guards, CI). Build validation pending on Node 22 (`npm install`). Track everything in [`progress.md`](progress.md).
