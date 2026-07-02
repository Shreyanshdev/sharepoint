# Phase 2 — Engineering Rules & Conventions

Enforceable rules for the BAT Knowledge Hub. Written for a team that will maintain this for years. Rules use **MUST / SHOULD / MAY** (RFC 2119). CI enforces the MUSTs where noted.

---

## 1. Architecture principles (inherit from SRS §8.2, extended)
- **AP-1** SharePoint is the only data store. No external DB/hosting.
- **AP-2** Components hold **no production copy** — content comes from config lists / list data; components ship only seeded defaults.
- **AP-3** One page = one config list + one config service (extends `CmsService`) + one schema + one CMS panel.
- **AP-4** Chrome and web parts are **separate React trees**; Admin-Mode state bridges via `sessionStorage` + `window` event. Both trees mount under `.kh-root`.
- **AP-5** Views are queries, not copies — every document surface is a filtered/sorted view over the single `KnowledgeLibrary`.
- **AP-6 (new)** **UI is presentational; data/permissions live in hooks + services.** Components receive data + callbacks; they never call PnPjs directly.
- **AP-7 (new)** **Styling is Tailwind utilities + a small set of `kh-` component classes.** No SCSS. No inline styles except the doc-03 allowlist.
- **AP-8 (v2)** **Permission gating is centralized** per the **Owner/Member/Visitor** model (`07-permission-model.md`, supersedes old RBAC). Roles resolved from native SharePoint permission level / group membership (cached), gated via `useRole`/`useCan`/`<PermissionGate>` — never hard-coded role strings scattered in components. **Insight is Owner-only.** Client gating = UX only; server enforces.

## 2. Design-system rules
- **DS-1** All color/spacing/radius/shadow/type come from **tokens** (`tailwind.preset.js` + `tokens.ts`). MUST NOT use raw hex in `.tsx` except token definitions and chart/SVG props sourced from `tokens.ts`.
- **DS-2** Primitives (`Button`, `Tag`, `Card`, `Input`, `Dropdown`, `Modal`, `SlideOverPanel`, `Carousel`, `StarRating`, `Avatar`, `Skeleton`, states) are the **only** places bespoke class combos live; feature code composes primitives.
- **DS-3** Every primitive has documented **variants** (via a `cva`-style variant map or explicit prop unions), not ad-hoc class strings at call sites.
- **DS-4** A **Storybook** story exists for every shared component with all variants + empty/loading/error where relevant. Stories are the pixel-diff surface (QA-8).
- **DS-5** Icons come from one source (`shared/icons`), re-exported; **do not** swap Figma icons for a different set (pixel-perfect rule). Office file-type icons follow the mapping in doc 03 §6.3 with a **generic fallback** (never a broken icon).

## 3. Tailwind guidelines
- **TW-1** Use utilities for layout/spacing/color/type. Group long class lists with a formatter; prefer `clsx`/`cn(...)` helper for conditional classes.
- **TW-2** Repeated utility clusters (≥3 uses) become a **`kh-` component class** via `addComponents` or a primitive prop variant — not copy-paste.
- **TW-3** All app markup renders under `.kh-root` (doc 03). New React roots (portals we own) MUST include `kh-root`.
- **TW-4** Prefix is `kh-`; never author unprefixed utilities. Preflight stays off; use the scoped `kh-reset`.
- **TW-5** Responsive is **mobile-first** with the breakpoints in doc 01 §5 / doc 03. Author base styles first, layer `md:`/`lg:`/`xl:`/`2xl:`/`3xl:`.
- **TW-6** No arbitrary values except when a token genuinely doesn't exist (`kh-border-[1.5px]`); if reused, promote to a token.

## 4. React best practices
- **R-1** Function components + hooks only. No class components (except SPFx-mandated base classes).
- **R-2** One component per file; the file name = component name (`PascalCase.tsx`).
- **R-3** Props typed with an exported `interface IXxxProps`. No `any`. Prefer discriminated unions for variants.
- **R-4** Side-effects/data in **custom hooks** (`useDocuments`, `useSmeDirectory`, `useCmsConfig`), never inline PnPjs in components (AP-6).
- **R-5** Memoize deliberately: `useMemo`/`useCallback` for expensive work or referential stability passed to memoized children; don't cargo-cult.
- **R-6** Lists MUST use stable keys (SharePoint item `Id`/`UniqueId`), never array index for dynamic lists.
- **R-7** Every data surface renders **loading (skeleton) → error → empty → data** states (G-7). No silent blank screens.
- **R-8** Controlled inputs; forms via a single `useForm`-style hook or explicit state; validate before write; surface server permission errors (SRS §6 defense-in-depth).
- **R-9** Effects cleaned up (abort in-flight requests on unmount) to avoid setState-after-unmount in SPFx navigation.

## 5. SPFx best practices (Heft, 1.23.1)
- **SP-1** Build with **Heft** scripts (`heft build/start/test`); **no Gulp** tasks or Gulp-era patterns.
- **SP-2** `requiresCustomScript: false` on all components (NFR-SEC-4).
- **SP-3** Bundled asset filenames **OPC-safe** (kebab-case, no spaces) — keep `validate-sppkg-assets.mjs` gate (CON-2).
- **SP-4** Web parts and the extension get their SPFx context via props/services; pass `context` down through a typed service factory, not globals.
- **SP-5** `.sppkg` is a build artifact — git-ignored; produced on `main`/`develop` only (NFR-OPS-4).
- **SP-6** Property-pane usage minimal; content is CMS-driven, not property-pane-driven (AP-2).
- **SP-7** Graph via `MSGraphClientV3` (people/photos/presence/Teams) — through `GraphService`, cached.

## 6. TypeScript conventions
- **TS-1** `strict` on; **zero implicit `any`** in models/services (NFR-MNT-1). `any` requires an inline justification comment or is banned by lint.
- **TS-2** Interfaces prefixed `I` (`IDocument`, `ISmeProfile`) per SPFx house style; types for unions/aliases.
- **TS-3** Enums avoided in favor of `as const` union maps where practical (tree-shaking, no runtime enum objects) — except where SPFx APIs expect enums.
- **TS-4** All list field internal names centralized in `constants/fields.ts` (`Category`, `KhContentType`, `KhRating`…) — never string-literal field names scattered in services.
- **TS-5** Service methods return typed models, not raw PnPjs shapes; mapping happens in the service.
- **TS-6** No `// @ts-ignore` without a linked issue.

## 7. Naming conventions
| Thing | Convention | Example |
|---|---|---|
| Component file/name | `PascalCase.tsx` | `DocumentCard.tsx` |
| Hook | `useX.ts` camelCase | `useDocuments.ts` |
| Service | `XService.ts` PascalCase | `DocumentService.ts` |
| Model/interface | `IX` | `IDocument`, `ICmsSchema` |
| Type/union | `TX` or descriptive | `SortMode`, `TFilterKey` |
| Constant | `SCREAMING_SNAKE` | `MAX_QUICK_LINKS` |
| Tailwind component class | `kh-<name>` | `kh-card`, `kh-btn-primary` |
| CSS token | `<group>.<step>` | `navy.900`, `radius.2xl` |
| Test file | `X.test.tsx` next to source | `DocumentCard.test.tsx` |
| Story | `X.stories.tsx` | `Button.stories.tsx` |
| Folder | `kebab-case` | `document-card/` (or PascalCase per repo norm — pick one, be consistent) |
| SharePoint field const | matches internal name | `FIELDS.CATEGORY = 'Category'` |

## 8. Folder & module conventions
- **FS-1** Feature code lives under its bundle (`webparts/khX` or `extensions/khChrome`); anything used by ≥2 bundles moves to `shared/`. Within `shared/`: components are tiered **`ui/` (pure) vs `composite/` (domain-aware)** and services are grouped **`integration/ · data/ · config/ · security/`** (see doc 04).
- **FS-2** Each shared component is a folder: `ComponentName/{ComponentName.tsx, index.ts, ComponentName.stories.tsx, ComponentName.test.tsx}`.
- **FS-3** Barrel `index.ts` per folder. Use path aliases (`@shared/*`, `@ui/*`, `@services/*`, `@models/*`) instead of deep `../../../` relatives; **aliases MUST be configured in `tsconfig.json` and verified to resolve under Heft/webpack in Sprint 0** — if the rig can't resolve them, fall back to barrels (no deep relative beyond 2).
- **FS-4** **Boundaries (MUST):** `shared/` MUST NOT import from `webparts/`/`extensions/`; and **a feature MUST NOT import another feature** — features import only `shared/`. Cross-feature reuse ⇒ promote to `shared/`.
- **FS-5** Layering (import direction): `components → hooks → services → models/constants/utils`. Never upward. `services/` MUST NOT import `cms/` or `components/` (the `CmsService` base lives in `services/config/`, not `cms/`, to keep this one-way).
- **FS-6** **`components/ui/**` purity (MUST):** pure primitives import only `theme/tokens` + `utils` — **no `models/`, no `services/`, no `hooks/`**. Domain-aware components belong in `components/composite/`.
- **FS-7** **No cycles + boundary enforcement (CI gate):** `dependency-cruiser` (or `eslint-plugin-boundaries`) runs in CI and fails the build on any cycle or violation of FS-4/FS-5/FS-6. Prose rules are not enough at this scale.
- **FS-8** Framework code co-locates with its framework: CMS hooks/bridge live in `shared/cms/`; only genuinely cross-cutting hooks live in `shared/hooks/`. One responsibility per folder.

## 9. Component conventions
- **CC-1** Presentational vs container split: containers (in features) wire hooks→data; presentational (in `shared/components`) are pure + storybookable.
- **CC-2** Props: data + callbacks + variant flags. No service calls, no PnPjs, no `context` inside presentational components.
- **CC-3** Accessibility props forwarded (`aria-*`, `role`, `id`); focus managed for overlays.
- **CC-4** Each primitive documents its variants and required a11y (§11).
- **CC-5** Reuse first: before adding a component, check the inventory (doc 05). New shared components need a one-line entry added there.

## 10. State, data & error handling
- **ST-1** Server data cached via TanStack Query (or `useAsync` wrapper) keyed by query params; invalidate on write. No manual global mutable caches beyond service-level memoization.
- **ST-2** Feature UI state (filters, selection, view mode) in feature Context or local state; persist view-mode/session prefs to `sessionStorage` per FR-LIB-1.
- **ST-3** All write paths (upload, rate, comment, CRUD, CMS save) go through services; optimistic UI only where safe, always reconciled.
- **ST-4** **Error handling:** services throw typed errors; hooks map to `{data,error,loading}`; UI shows `ErrorState` with retry; never swallow errors silently.
- **ST-5** **Logging:** one `logger` util wrapping `@pnp/logging`; levels (error/warn/info/verbose); telemetry writes (`KhDocumentEvents`) go through `AnalyticsService`, not scattered.
- **ST-6** **Env/config:** environment differences (dev workbench vs staging vs prod) resolved from SPFx context (`pageContext`, web URL), never hardcoded tenant URLs (FR-CHR-9 path handling).

## 11. Accessibility standards (WCAG 2.1 AA — NFR-A11Y-1)
- **A11Y-1** Keyboard operable: all interactive primitives reachable + operable; visible focus ring (token-based) never removed without replacement.
- **A11Y-2** Focus management: `Modal`/`SlideOverPanel` trap focus, restore on close, close on ESC + overlay click; `aria-modal`, labelled by title.
- **A11Y-3** Dropdowns/menus: `role="menu"/"listbox"`, arrow-key nav, `aria-expanded`, type-ahead where sensible.
- **A11Y-4** `StarRating` interactive = radiogroup semantics; display = `aria-label="4.9 of 5"`.
- **A11Y-5** Carousels: pause/controls, `aria-roledescription="carousel"`, buttons labelled; not keyboard-trapping.
- **A11Y-6** Color contrast checked on navy/gold combos; text on gradient tiles meets AA (add scrim if needed).
- **A11Y-7** Images have alt; decorative marked `aria-hidden`. Icon-only buttons have `aria-label`.
- **A11Y-8** axe-core automated pass in QA (NFR-A11Y-2, QA-6).

## 12. Performance guidelines
- **PERF-1** Chrome first paint < 500 ms (NFR-PERF-1); CMS panel < 300 ms (NFR-PERF-2).
- **PERF-2** Server-side filter/sort/page for lists; **no client full-list scans** (NFR-PERF-3). Use PnPjs `top`, `filter`, `orderby`, `select`, batching.
- **PERF-3** Virtualize long lists/grids if item counts are large; lazy-load images/thumbnails; `IntersectionObserver` for rails/carousels.
- **PERF-4** Code-split heavy, rarely-first-paint pieces (charts lib on Insights, video modal) via dynamic import.
- **PERF-5** Memoize expensive derived data (filtered/sorted sets); debounce search input.
- **PERF-6** Per-bundle Tailwind `content` to minimize CSS (doc 03 §7).

## 13. Testing & quality gates (SRS §18)
- **Q-1** Unit tests (Jest + RTL) for services, hooks, shared components, CMS field components. 
- **Q-2** Lint (`eslint --max-warnings 0`) + tests are **blocking CI gates** (NFR-MNT-2, OPS-2).
- **Q-3** Coverage ramps to ≥70% by the QA sprint (QA-3).
- **Q-4** Permission-matrix tests per page (**Owner/Member/Visitor** affordances; **Insight = Owner-only**) per doc 07 (QA-4).
- **Q-5** Responsive QA at 1920/1366/1024/768/375 (QA-5); visual/pixel-diff vs Figma per section (QA-8).
- **Q-6** New CI gate: **no `.scss`** and **no unallowlisted inline styles** (doc 03 §4.7).
- **Q-8** New CI gate: **`dependency-cruiser`** fails the build on any module cycle or boundary violation (FS-4/FS-5/FS-6/FS-7) — protects the modular hierarchy from erosion.
- **Q-7** Deployment smoke test on Staging before prod (QA-7): chrome paints, bundles load HTTP 200 from CDN, no console errors.

## 14. Git & workflow (SRS §15)
- `main` (prod) / `develop` (integration) / `feature|fix/*`. No direct push to `main`; PR into `develop`.
- Conventional commits SHOULD be used; PRs reference requirement IDs (FR-…/NFR-…).
- PR checklist: lint+test+build green, Storybook updated, pixel-diff attached for UI, a11y checked, no `.scss`/inline-style regressions, permission matrix considered.
