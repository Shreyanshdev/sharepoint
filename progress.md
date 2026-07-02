# BAT Knowledge Hub — Progress Tracker

Living log of **sprint + feature progress**. Update as work completes. Source of plan: [`planning/06-sprint-plan.md`](planning/06-sprint-plan.md).

## 🟡 Currently working on: Sprint 5 — Library core (grid/list, toolbar, filters, sort, rails)

**Legend:** ✅ done · 🟡 in progress · ⏳ pending · 🚫 blocked · ⚠️ needs validation
**Last updated:** 2026-07-02

---

## Environment note (resolved)
- **Node:** use **Node 22** for all SPFx work (`nvm use 22`; installed = v22.23.1). SPFx 1.23.2 needs ≥22.14 <23 — **not** the machine-default Node 24. Build/install verified on Node 22.
- **Only remaining ⏳ for S0:** provisioning (PnP PowerShell) needs a live SharePoint tenant — cannot run in this environment.

## Snapshot
| Sprint | Title                                           | Status                                                                                                                                    |
| --------| -------------------------------------------------| -------------------------------------------------------------------------------------------------------------------------------------------|
| S0     | Scaffold + repo/CI + provisioning               | ✅ **build/repo/CI complete & verified** (`.sppkg` emits); ⏳ provisioning = tenant Ops (can't run here)                                    |
| S1     | Tailwind×Heft pipeline + tokens + guards        | ✅ **complete** — `heft build` green, `kh-` utilities emit under `.kh-root`, all gates enforced                                            |
| S2     | Design system + platform/permission foundation  | ✅ **complete** — 25 UI primitives + Storybook, permission foundation tested (16 passing tests), all gates green                           |
| S3     | Global Chrome (all pages) + Admin-Mode bridge   | ✅ **complete** — TopChrome/BottomChrome live in Top/Bottom placeholders, Edit gated on Owner, admin-mode bridge tested                    |
| S4     | Home (all sections)                             | ✅ **complete** — all 8 sections live: Hero, FeaturedVideo, QuickLinks, UpcomingEvents, LibraryPreview, Populars, TopExperts, SmeFinderCta |
| S5     | Library core                                    | 🟡 in progress                                                                                                                             |
| S6     | Library deep (detail/versions/ratings/comments) | ⏳                                                                                                                                         |
| S7     | Library upload + Library CMS                    | ⏳                                                                                                                                         |
| S8     | SME Finder + SME CMS                            | ⏳                                                                                                                                         |
| S9     | Insights (charts) + Insights CMS                | ⏳                                                                                                                                         |
| S10    | Shared CMS framework build/consolidation        | ⏳                                                                                                                                         |
| S11    | Responsive pass                                 | ⏳                                                                                                                                         |
| S12    | A11y + performance                              | ⏳                                                                                                                                         |
| S13    | QA, coverage, pixel-diff, release               | ⏳                                                                                                                                         |

---

## Sprint 0 — Scaffold + repo/CI + provisioning ✅ (build track complete)
**Build track — DONE & verified on Node 22**
- [x] `git init` on `main`
- [x] Folder skeleton per doc 04 (54 dirs; `ui/composite`, `services/{integration,data,config,security}`, `cms/{fields,hooks,adminMode}`)
- [x] `spfx/package.json` — all deps pinned & **installed (1421 pkgs)**; aligned to real **SPFx 1.23.2** set (dropped rush-stack-compiler; TS 5.3.3 from rig)
- [x] `tsconfig.json` + path aliases (`@shared/*`, `@ui/*`, …) — resolve under `tsc` ✓
- [x] `config/config.json`, `package-solution.json`, `serve.json` — **validated by real build** ✓
- [x] `config/rig.json` (Heft rig wiring) + `config/webpack.config.js` (reference) — **replaces guessed root `heft.json`**
- [x] `eslint.config.js` (flat via **FlatCompat** bridging eslintrc profile) · `jest.config.json` + style-mock
- [x] `.gitignore`, `README.md`, CI `.github/workflows/build.yml` (Node 22)
- [x] `khHome` web part + `khChrome` extension + manifests
- [x] **`npm install` (Node 22.23.1)** — clean, `package-lock.json` created
- [x] **`heft build` green** (clean/sass/static-assets/typescript 5.3.3/lint 9.37/webpack) + **`npm run package` → `bat-knowledge-hub.sppkg` emits** with OPC-safe ClientSideAssets
- [x] ⚠️ files resolved (rig.json for Heft; FlatCompat for eslint; Tailwind precompile for CSS)

**Ops track — provisioning (Layer 1, doc 07 Owner/Member/Visitor)** ✅ **executed against live tenant** (`creonstudio.sharepoint.com/sites/BAT`)
- [x] `provisioning/README.md` (order + gate; standard Owner/Member/Visitor groups, Insight Owner-only)
- [x] **Authored** `00-connect.ps1` + `01`–`08` PnP scripts + `run-all.ps1` orchestrator — all idempotent, PowerShell-parser-validated.
- [x] **Ran `provisioning/run-all.ps1` against the real tenant — 01 through 08 all completed successfully.** Site cols, `KnowledgeLibrary`, `KhEvents`/comments/ratings/activity/SME-directory, **standard Owner/Member/Visitor groups**, 5 `Kh*Config` lists, **inheritance breaks**, **`KhActivityLog` Owner-only lockout**, config seeds — all provisioned live. Fixed 3 real PnP.PowerShell 3.2.0 cmdlet issues found only by running against the tenant: (1) `Add-PnPFieldFromXml` null-refs without `Group`+fixed `ID` GUID on every field; (2) `New-PnPList` has no `-EnableMinorVersions` switch; (3) `Add-PnPFieldToContentType` param is `-ContentType` not `-Content`; also dropped a nonexistent `Remove-PnPListItemPermission` call.
- [ ] ⏳ Enable Public CDN (`*/ClientSideAssets`) — release gate (CON-1) — **next step, Part 3**
- [ ] ⏳ Verify config-list inheritance (Member/Visitor = Read) + `KhActivityLog` Owner-only — Part 2 §4 (test-account check)
- **Gate:** CDN + verification must finish before S3.

**DoD:** ✅ `heft build`/`package` succeed · ✅ `.sppkg` emits · ✅ structure matches doc 04 · ✅ backend provisioned · ⏳ CDN + live permission verification.

## Sprint 1 — Tailwind × Heft pipeline + tokens + SCSS-free guardrail ✅ COMPLETE
- [x] `config/tailwind.preset.js` (prefix `kh-`, preflight off, `important: .kh-root`)
- [x] `config/postcss.config.js` (autoprefixer) + root + per-bundle `tailwind.config.js`
- [x] `src/shared/styles/tailwind.css` (scoped reset inlined) + **precompile→inject** (`scripts/build-css.mjs` → `kh-styles.ts` → `injectStyles.ts`) — the **F-3 solution** (sidesteps sp-css-loader)
- [x] Tokens single source `design-tokens.json` → `tokens.ts` + `batFluentTheme.ts`
- [x] `KhRoot` scope wrapper (injects styles) + `cn` util + pipeline probe (`HomeApp`)
- [x] Guards: `.dependency-cruiser.js` (FS-4/5/6/7 — fixed regex), `scss-guard.mjs`, `validate-sppkg-assets.mjs`
- [x] **doc 03 §8 proven (build-time):** `kh-` utilities emit under `.kh-root` (verified in `kh-styles.ts`: `.kh-bg-navy-900`, `.kh-rounded-2xl`, …); all bundles build; `.sppkg` packages. *(Live in-browser render/SP-isolation confirmed on first tenant deploy.)*
- [x] Path aliases resolve (`tsc`); CI gates active in `verify` + `build.yml`
- [x] All gates green: **typecheck 0 errors · eslint exit 0 · depcruise 0 violations · scss-guard clean**

**DoD:** ✅ utilities emit + isolation designed · ✅ zero `.scss` · ✅ gates enforced · ✅ builds + packages.

## Sprint 2 — Design system primitives + platform & permission foundation ✅ COMPLETE

**Track B — Platform & permission foundation (built first, critical-path for S3)**
- [x] `services/integration/spfi.ts` — PnPjs `spfi()`/`graphfi()` factory bound to SPFx context (web part or extension), single shared instance
- [x] `services/integration/logger.ts` — leveled logger (verbose/info/warn/error), no PII per NFR-SEC-3
- [x] `context/AppContext.tsx` — `<AppProvider>`/`useAppContext()`, initializes PnPjs + resolves role once per session
- [x] `services/security/permissions.ts` — `resolveRole()` (Owner/Member/Visitor from `EffectiveBasePermissions`: `ManageWeb`/`ManagePermissions`⇒Owner, `AddListItems`/`EditListItems`⇒Member, else Visitor), cached + de-duped concurrent calls, **fails closed to Visitor** on any error; `canRole()`/`can()` capability matrix (doc 07 §2/§3, **Insight = Owner-only** Δ3)
- [x] `hooks/useRole.ts` + `hooks/useCan.ts`
- [x] `components/composite/PermissionGate/` — `role`/`can` props, `hide`/`disable` modes
- [x] **16 unit tests, all passing** (`permissions.test.ts`): Owner/Member/Visitor resolution per permission kind, fail-closed on error, caching + concurrent de-dupe, full capability matrix incl. Insight Owner-only
- [x] Wired into `KhHomeWebPart`→`HomeApp` as a live probe: resolves real role via `<AppProvider>`, gates a block with `<PermissionGate can="insight.view">` — proves Owner-only gating end-to-end before Chrome consumes it in S3

**Track A — Design system primitives + Storybook**
- [x] Storybook 10.4.6 installed (react-webpack5 framework, a11y + docs addons), wired to `kh-` Tailwind pipeline via a `<KhRoot>` global decorator, path aliases resolved via `webpackFinal`
- [x] **25 components across 4 categories, 71 stories** — all `ui-purity`-clean (only import `theme/`+`utils/`), zero typecheck/lint errors:
  - **Inputs (9):** Button, Tag, Chip, Input, SearchInput, Dropdown, Checkbox, Toggle, Radio
  - **Feedback (6):** Toast, Tooltip, states/EmptyState, states/ErrorState, states/Skeleton, states/Spinner
  - **Overlays (3):** Modal, SlideOverPanel, ConfirmDialog (wraps Modal + Button danger variant)
  - **Data Display (7):** Card, Avatar (+ co-located UserBadge), Tabs, Carousel, Pagination, StarRating, FileTypeIcon
- [x] `npx storybook build` succeeds (only pre-existing/expected React-17-vs-Storybook-shim warnings, no failures)

**Toolchain fixes discovered while building (all real, found by actually compiling/running, not by inspection):**
- **Major:** path aliases (`@shared/*`, `@services/*`, `@hooks/*`, etc.) resolved under `tsc` but **silently failed at the webpack step** the moment any file actually imported cross-alias (previously unverified — flagged as a risk in S0/S1, now confirmed and fixed). Root cause: SPFx/Heft's webpack has no `tsconfig-paths` support built in, and `tsconfig-paths-webpack-plugin` itself turned out to have broken webpack5/enhanced-resolve5 compatibility (its resolver-hook glue silently no-ops). **Fix:** static `resolve.alias` entries pointing at compiled `lib/shared/*` output, added via the official `config/spfx-customize-webpack.js` Heft extension point (`customize-configure-webpack` task).
- Jest config was in the wrong location (`jest.config.json` at repo root) and was **silently never read** by Heft's Jest plugin, which only looks at `config/jest.config.json` — moved + rebuilt on `@rushstack/heft-jest-plugin/includes/jest-web.config.json` (routes to `lib-commonjs`, not `src`).
- `@pnp/sp` is ESM-only (no CJS build); Heft's Jest preset transforms nothing under `node_modules` by design — worked around by (a) defining local numeric mirrors of the two `PermissionKind` values actually used instead of importing the runtime enum, (b) using `require()` instead of `import` in the test file so `jest.mock()` registers before the mocked modules load (TS always hoists `import`→`require()` in declaration order; without Babel's mock-hoisting transform, `jest.mock()` calls after an `import` never run first).
- Storybook CLI's own `init` added an ESM-only `eslint-plugin-storybook` and injected a top-level `import` into our CommonJS `eslint.config.js`, which silently made Node treat the whole file as ESM and broke every `require()` in it — removed the plugin (ESLint CSF-linting was a nice-to-have, not required).
- `.stories.tsx` excluded from the main `tsconfig.json` (its own compile path via Storybook already validates it; `@storybook/react-webpack5`'s `exports`-map types aren't resolvable under this project's `moduleResolution: "node"`).

**DoD:** ✅ Storybook + all variants stories · ✅ `permissions.ts` unit-tested (Owner/Member/Visitor + caching) · ✅ `<PermissionGate>`/`useCan` documented + probe proves Owner-only gating end-to-end · ✅ typecheck/lint/depcruise/build/test/package all green.

## Sprint 3 — Global Chrome build (header/nav/footer) + Admin-Mode bridge ✅ COMPLETE

Pixel reference: rasterized `references/finalfigmadesign/Homepage/Header.svg` + `Footer.svg` via `rsvg-convert` (no SVG viewer was otherwise available) — confirmed exact hex matches to `design-tokens.json` (`navy.900` `#0E2B63`, `navy.950` `#161B3B`, `cyan.400` `#00B1EB` for nav active/hover) before building, so Chrome is pixel-sourced, not guessed.

- [x] `shared/cms/adminMode/adminModeBridge.ts` + `useAdminMode.ts` — cross-tree Admin Mode state (FR-AM-3): `sessionStorage` (persists across reloads) + `window` `CustomEvent` (same-tab live sync, since `storage` events don't fire in the writing tab)
- [x] `shared/icons/BatLogo.tsx` — BAT wordmark traced from `references/finalfigmadesign/Logo_BAT.svg` (path preserved exactly, `currentColor` fill; bundled fallback per FR-CHR-8)
- [x] `shared/models/INavItem.ts`, `IChromeConfig.ts` + `constants/navigation.ts` (bundled default nav/footer/copyright) + `constants/lists.ts` (all list-name literals, single source) + `utils/resolveNavUrl.ts` (FR-CHR-9: full/tenant-root/web-relative URLs, no double-slash 404s)
- [x] `services/config/HeaderConfigService.ts` — `getChromeConfig()`/`saveChromeConfig()` against the live `KhChromeConfig` list (`IsActive`/`ConfigJson`), falls back to bundled defaults on any read/parse failure so a bad config never blanks the header
- [x] **khChrome/components:** `HeaderBanner` (secondary bar: site title + Confidential badge; main banner: logo centered, CMS-overridable background, nav + utilities), `PrimaryNav` (desktop, hidden ≤768px), `Utilities` (Not following / Site access → real `_layouts` URLs, FR-CHR-4), `MobileNavDrawer` (hamburger ≤768px, built on Sprint 2's `SlideOverPanel`, same items + Edit), `TopChrome` (composes all of the above + loads config + resolves nav URLs + active-state), `BottomChrome` (in-flow `<footer>`, no `position:fixed`, copyright + links, FR-CHR-5/6), `AdminModeToggle` (standalone reusable switch, built per component inventory — not yet wired into TopChrome's own UX, which uses the nav "Edit" link directly per FR-AM-1)
- [x] `khChrome/cms/ChromeCmsPanel` — real (not stubbed) Owner-only panel: edits site title/classification/footer copyright/logo URL/header background URL, persists via `HeaderConfigService.saveChromeConfig`, gated by `<PermissionGate can="cms.edit">`; opened by a floating "Edit Chrome" button that only appears once Admin Mode is on (FR-AM-1 two-step: nav Edit → `isAdminMode=true` → per-page Edit button → panel)
- [x] `KhChromeApplicationCustomizer` — real placeholder wiring via `PlaceholderProvider`/`PlaceholderName.Top`/`.Bottom` (previously a stub); one `<AppProvider><KhRoot>` React tree mounted per placeholder region

**Toolchain/API facts confirmed while building:**
- `PermissionKind`-style dependency-cruiser and PnPjs signatures (`filter().top()<T[]>()`, `getById().update()`, `.add()`) verified directly against installed `@pnp/sp` `.d.ts` before use — no guessed APIs.
- Tailwind responsive-variant ordering with a custom prefix is `md:kh-flex` (variant first), **not** `kh-md:flex` — caught by checking the actual compiled CSS output, not assumed.
- `PageContext.site.serverRequestPath` (current page path, for nav active-state) and `.web.absoluteUrl` (for URL resolution) both confirmed against `@microsoft/sp-page-context` types.

**DoD:** ✅ chrome pixel-sourced from Figma (secondary bar + navy banner + nav + utilities) · ✅ hamburger ≤768px preserves active-state + Edit · ✅ footer in content flow, not viewport-fixed · ✅ Edit gated on `KhChromeConfig`/`cms.edit` (Owner-only) · ✅ admin-mode toggles bridge correctly (nav Edit → per-page Edit → CMS panel) · ✅ typecheck/lint/depcruise/build/test/`storybook build`/package all green.

## Sprint 4 — Home build (all sections) ✅ COMPLETE

Pixel reference coverage — **4 of 8 sections pixel-sourced** from `references/finalfigmadesign/Homepage/{QuickLinks,Event,Carousel}.svg` (rasterized via `rsvg-convert`); the other **4 have no Figma asset in the reference set** and were built from the written FR-HOM requirements using the established navy/gold/cyan token palette and Sprint 2 primitives, not a pixel-matched mockup:

| Section | Source |
|---|---|
| QuickLinks | ✅ pixel-sourced — exact gradient stops from `QuickLinks.svg` mapped to existing tokens only (no invented hex): purple `purple.700→500`, blue `blue.700→cyan.400`, magenta `magenta.500→purple.500`, orange `orange.600→500` |
| UpcomingEvents (EventCard) | ✅ pixel-sourced — `Event.svg` (date badge, title, date/time line) |
| FeaturedVideo | ✅ pixel-sourced — `Carousel.svg` slide 1 (dark thumbnail + "WATCH VIDEO" pill) |
| LibraryPreview (card style) | ✅ pixel-sourced — `Carousel.svg` slides 2/3 ("VIEW FILE" pill + meta line); action-icon row (download/share/pin) simplified to `FileTypeIcon` since those actions are out of this sprint's functional scope |
| Hero | ⚠️ spec-built, no Figma asset — FR-HOM-1 |
| Populars (Most Viewed + Trending Tags) | ⚠️ spec-built, no Figma asset — FR-HOM-8 |
| TopExperts | ⚠️ spec-built, no Figma asset — FR-HOM-9 |
| SmeFinderCta | ⚠️ spec-built, no Figma asset — FR-HOM-10 |

**Services (`shared/services/`) — real PnPjs/Graph calls against provisioned lists, not mocks:**
- `config/HomeConfigService.ts` — `getHomeConfig`/`saveHomeConfig` against `KhHomeConfig` (same fallback-on-failure pattern as `HeaderConfigService`)
- `data/EventsService.ts` — `getUpcomingEvents` (real `KhEventDate ge <now>` CAML filter, ascending sort, dedup-by-id per dev note 4), `createEvent`
- `data/DocumentService.ts` — `getFeaturedDocuments` (curated by `featuredDocumentIds` else `KhIsPinned`+`Modified` auto-selection — see substitution note below), real `FSObjType eq 0` files-only filter (FR-HOM-6)
- `data/AnalyticsService.ts` — `getMostViewedDocuments` (`KhViewCount` desc, real live column) + `getTrendingTags` (client-side frequency aggregation over the real `KhTags` column)
- `data/SmeService.ts` — `getTopExperts` via real `@pnp/graph` `graph.users.select(...).top(N)()` call (Δ5 M365 sync, minimal form)
- `webparts/khHome/utils/generateIcs.ts` — real RFC 5545 `.ics` generation (proper `\r\n` endings, UTC date format, text escaping) + Blob-download, no external calendar library

**Components (`webparts/khHome/components/`):** `Hero`, `FeaturedVideo`, `QuickLinks`, `UpcomingEvents` (+ `EventCard`), `AddEventModal` (Owner+Member gated via `useCan('home.addEvent')`), `LibraryPreview`, `Populars`, `TopExperts`, `SmeFinderCta` — all composed in `HomeApp.tsx` (`AppProvider`+`KhRoot`, same outer shell as `ChromeApp`), all built from Sprint 2's design-system primitives (`Card`, `Carousel`, `Modal`, `Tabs`, `Avatar`, `Button`, `Skeleton`, `EmptyState`) — nothing rebuilt from scratch.

**Documented substitutions (not silent stubs — each real-data gap is explicit in code comments):**
- `KhFeatured` boolean column doesn't exist on `KnowledgeLibrary` yet (only `KhCategory`/`KhMarket`/`KhDocType`/`KhViewCount`/`KhDownloadCount`/`KhAverageRating`/`KhIsPinned`/`KhTags` are provisioned) — auto-selected LibraryPreview docs use `KhIsPinned`+`Modified` as a proxy signal until a real column is provisioned.
- SME "capability" grouping has no real data source (Graph users carry no capability taxonomy; `KhSmeDirectory` curation is S8 scope) — every profile buckets into one "All Capabilities" tab; `Tabs` stays wired for when real grouping data exists.
- The Figma "BY INVITE ONLY" event tag has no backing `KhEvents` column — omitted entirely rather than rendering a fake/always-empty field.
- Event thumbnail upload (FR-HOM-5) is out of scope this pass — SharePoint attachment upload is nontrivial; flagged as a follow-up.
- "See all" (FR-HOM-4) points at `/library` — no dedicated events page exists yet this sprint.
- `.ics` events assume a 1-hour duration — `IEvent` has no end-time field.

**DoD:** ✅ all 8 sections render from live config/data (`HomeConfigService`/`EventsService`/`DocumentService`/`AnalyticsService`/`SmeService`) · ✅ video modal reuses `@ui/overlays/Modal` (a11y: focus trap + ESC + `aria-modal`, inherited from the Sprint 2 primitive) · ✅ events future-only + de-duplicated · ✅ typecheck/lint/depcruise/build/test/`storybook build`/package all green (independently re-verified, not just agent-reported).

---

## Feature-level tracker (fills in during S3–S10)
Trace: Figma frame → FR → component → sprint (see `planning/05-component-inventory.md`).

### Chrome (S3) — FR-CHR-1..9, FR-AM-1..4 ✅ COMPLETE
- [x] Header (logo, title, Confidential) · [x] PrimaryNav + active + Edit (perm-gated) · [x] Utilities · [x] Footer (in-flow, CMS copyright+links) · [x] Hamburger ≤768 · [x] Admin-Mode bridge (both trees) · [x] Chrome CMS

### Home (S4) — FR-HOM-1..10 ✅ sections complete, CMS panel deferred
- [x] Hero + exec signature · [x] Featured video + modal · [x] Quick Links (4 gradient tiles) · [x] Upcoming Events + Add-to-Calendar (dedup) · [x] Library Preview · [x] Populars + Trending Tags · [x] Top Experts (tabs) · [x] SME CTA · [x] Add Event (**Owner + Member**) · [ ] Home CMS (**Owner-only** — deferred to S10 shared CMS framework consolidation, same as Chrome's ad-hoc panel; not in this sprint's built scope)

### Library (S5–S7) — FR-LIB-1..11, FR-DOC-1..3, FR-SCH-1..2
- [ ] Grid/list toggle · [ ] Search + filters (chips + Clear all) · [ ] 6 sort modes · [ ] Create-or-Upload (role-based) · [ ] Latest Release carousel · [ ] Pinned + Last Viewed rails · [ ] Detail panel (properties/rating/activity/versions) · [ ] Edit Properties · [ ] Preview overlay · [ ] Selection action bar (1 vs 2+) · [ ] Ratings + comments · [ ] Upload modal (required metadata) · [ ] Library CMS

### SME Finder (S8) — FR-SME-1..7 · perms doc 07
- [ ] Card grid (3-col) · [ ] Search + filters (Role/Capabilities/Market/DRBU/Categories) · [ ] Add Profile (**Owner + Member**) · [ ] Profile CRUD (Owner add/edit/remove) + confirm delete · [ ] Email/Teams deep links · [ ] M365 profile sync (Graph, Δ5) · [ ] Action bar (1 vs 2+) · [ ] Recently Viewed · [ ] SME CMS (Owner-only)

### Insight (S9) — FR-INS-1..6 · **🔒 Owner-only (doc 07 Δ3)**
- [ ] **Owner-only access gate** (Member/Visitor blocked, client + server) · [ ] KPI tiles · [ ] Date-range filter (presets + custom) · [ ] Category pie · [ ] Market bar · [ ] Carousels (Top Download/Highest Rating/Top Contributors) · [ ] Telemetry write path · [ ] Insight CMS

### Shared CMS framework (S2 API → S10 consolidation) — FR-CMS-1..9 · **Owner-only editing**
- [ ] CmsContext · [ ] CmsService base (`services/config/`) · [ ] CmsEditorShell/EditButton/InlineToolbar · [ ] Field registry (13 fields) · [ ] Reset-to-defaults · [ ] unsaved-changes guard

### Permission foundation (S2 Track B) — **Owner/Member/Visitor (doc 07)** ✅ COMPLETE
- [x] `permissions.ts` (resolve role from perm level/group, cached) · [x] `useRole`/`useCan` · [x] `<PermissionGate role|can>` · [x] unit tests per role (16 passing) · [x] Insight Owner-only gate (probed live in `HomeApp`)

---

## Change log
- **2026-07-01** — Planning suite completed (docs 00–06). Repo initialized; S0 structure + S1 pipeline files created; charts set to `@fluentui/react-charting`; permission layer + provisioning sequenced; module boundaries + dependency-cruiser added.
- **2026-07-01** — **Install + compile:** Node 22 installed; 1421 packages installed; **`tsc --noEmit` = 0 errors**; dependency-cruiser 0 violations (fixed regex bug); scss-guard clean. `heft build`: sass/static-assets/**typescript pass**; 2 remaining wiring items (eslint flat-config CJS consumption; Tailwind CSS injection into SPFx bundle = F-3 spike).
- **2026-07-01** — **Permission model replaced (v2, doc 07):** superseded old `Admin/Contributor/Reader` with standard **Owner/Member/Visitor** (per `Knowledge_Platform_Requirements.md`). Key: **Insight = Owner-only**; SME Add Profile = Owner+Member; M365 profile sync. Updated docs 00/02/05/06 + provisioning + this tracker.
- **2026-07-01** — **✅ Sprint 0 (build) + Sprint 1 COMPLETE & verified on Node 22.** Fixed 3 real toolchain issues discovered by building: (1) dropped `rush-stack-compiler` (eslint-8 conflict) — rig provides TS 5.3.3; (2) `config/rig.json` replaces guessed root `heft.json`; (3) eslint via **FlatCompat** (spfx profile is eslintrc, ESM build broken); (4) **Tailwind precompile→runtime-inject** (`build-css.mjs`/`kh-styles.ts`/`injectStyles.ts`) since `sp-css-loader` can't process `@tailwind` — the F-3 solution. Result: `heft build` green, **`.sppkg` emits**, all gates pass (tsc 0 / eslint 0 / depcruise 0 / scss-guard). Remaining S0 item = tenant provisioning (Ops).
- **2026-07-02** — **Provisioning scripts authored (`provisioning/00–08.ps1` + `run-all.ps1`):** idempotent PnP.PowerShell covering site columns, `KnowledgeLibrary` (versioning/views/indexes), `KhEvents`/comments/ratings/activity-log/SME-directory lists, standard Site Owners/Members/Visitors assignment, 5 `Kh*Config` lists, CMS Owner-only inheritance break, **`KhActivityLog` Owner-only lockout (Δ3)**, and config seeding. RUNBOOK Part 2 and `provisioning/README.md` updated with the `pwsh` + Entra-app `-ClientId` requirement.
- **2026-07-02** — **✅ Provisioning executed successfully against the live tenant** (`creonstudio.sharepoint.com/sites/BAT`), all scripts 01–08 completed. Fixed 3 PnP.PowerShell 3.2.0 API mismatches surfaced only by real execution: `Add-PnPFieldFromXml` requires `Group`+fixed `ID` GUID per field (else null-ref) — added 30 unique GUIDs across 01/02/03/05; `New-PnPList` has no `-EnableMinorVersions` (versioning set via separate `Set-PnPList` call); `Add-PnPFieldToContentType` param is `-ContentType`. S0 Ops track now fully complete except CDN + live permission verification (RUNBOOK Parts 3 & 2§4).
- **2026-07-02** — **✅ Sprint 2 COMPLETE (both tracks).** Track B: full permission foundation (`spfi.ts`, `logger.ts`, `AppContext`, `permissions.ts`, `useRole`/`useCan`, `PermissionGate`) built, unit-tested (16 passing), and probed live end-to-end in `HomeApp` (real role resolution + Owner-only gate). Track A: Storybook 10.4.6 installed + wired to the `kh-` Tailwind pipeline; 25 design-system primitives built across inputs/feedback/overlays/data-display, 71 stories, all `ui-purity`-clean. Found and fixed a **major previously-latent defect**: path aliases resolved under `tsc` but silently failed at the webpack build step the moment cross-alias imports were actually exercised (fixed via static `resolve.alias` in `config/spfx-customize-webpack.js`, since `tsconfig-paths-webpack-plugin` has broken webpack5 compatibility). Also fixed: Jest config was at the wrong path and silently ignored (moved to `config/jest.config.json`); `@pnp/sp`'s ESM-only build required avoiding runtime enum imports in test code + `require()`-based mocking order; Storybook's installer broke `eslint.config.js` by injecting an ESM import (removed the incompatible `eslint-plugin-storybook`). All gates green: typecheck/lint/depcruise/build/test/`storybook build`/package.
- **2026-07-02** — **✅ Sprint 3 COMPLETE.** Global Chrome built end-to-end and wired into real SPFx placeholders (previously a stub): `adminModeBridge`/`useAdminMode` (sessionStorage + window CustomEvent cross-tree sync), `BatLogo` (traced from the real Figma SVG export), `HeaderBanner`/`PrimaryNav`/`Utilities`/`MobileNavDrawer`/`TopChrome`/`BottomChrome`/`AdminModeToggle`, `HeaderConfigService` (live `KhChromeConfig` read/write with bundled-default fallback), and a real (not stubbed) Owner-only `ChromeCmsPanel`. `KhChromeApplicationCustomizer` now mounts a React tree into the actual `PlaceholderName.Top`/`.Bottom` regions via `PlaceholderProvider`. Pixel reference was rasterized from the Figma SVG exports with `rsvg-convert` (installed via Homebrew — no viewer was otherwise available) and colors verified as exact hex matches to `design-tokens.json` before building, keeping this pixel-sourced rather than guessed. All gates green: typecheck/lint/depcruise/build/test/`storybook build`/package.
- **2026-07-02** — **Post-Sprint-3 fixes (deployed + user-reported from live tenant):** activated the `khChrome` extension on the real site via a new `provisioning/09-activate-chrome-extension.ps1` (site-scoped Custom Action — `skipFeatureDeployment: true` means installing the app via Site Contents alone does NOT auto-activate an Application Customizer, only the web part; fixed an `Add-PnPCustomAction` parameter-set conflict along the way, `-Name` is required and `-Description` isn't valid alongside `-ClientSideComponentId`). Removed a redundant "BAT Knowledge Hub/CONFIDENTIAL" secondary bar that duplicated SharePoint's native classification badge. Wired the real header background image (extracted the embedded JPEG from `references/finalfigmadesign/image.svg`, downscaled ~50KB, inlined as a data-URI fallback, still overridable via CMS `headerBackgroundUrl`). Fixed the stale `.sppkg` filename in the RUNBOOK (`bat-knowledge-hub-solution.sppkg`, not `bat-knowledge-hub.sppkg` — matches `config/package-solution.json`'s `zippedPackage`). User subsequently refined `HeaderBanner`/`PrimaryNav`/`Utilities`/`TopChrome` further and added a `SecondaryBar` component sourced from a different, more precise Figma frame (`Centralised Document Library.svg`, white 55px band) — current on-disk state verified green before Sprint 4 began.
- **2026-07-02** — **✅ Sprint 4 COMPLETE.** Full Home page built: `Hero`, `FeaturedVideo`+modal, `QuickLinks` (4 gradient tiles), `UpcomingEvents`+`AddToCalendar` (real `.ics` generation, RFC 5545), `LibraryPreview`, `Populars` (Most Viewed + Trending Tags), `TopExperts` (capability tabs), `SmeFinderCta`, `AddEventModal` (Owner+Member gated). 4 of 8 sections pixel-sourced from `Homepage/{QuickLinks,Event,Carousel}.svg`; the other 4 (Hero/Populars/TopExperts/SmeFinderCta) have no Figma asset in the reference set and were spec-built from FR-HOM requirements — documented explicitly, not silently guessed. New real services: `HomeConfigService`, `EventsService`, `DocumentService`, `AnalyticsService`, `SmeService` — all real PnPjs/Graph calls against provisioned lists (`KhHomeConfig`/`KhEvents`/`KnowledgeLibrary`), not mocks, with try/catch→empty-fallback on failure. Documented substitutions where real data doesn't exist yet: `KhFeatured` column missing (uses `KhIsPinned`+`Modified` as proxy), SME capability taxonomy missing (single "All Capabilities" tab), event "BY INVITE ONLY" tag omitted (no backing column), event thumbnail upload deferred. Built via a subagent against a detailed brief (existing patterns, exact Figma pixel refs, exact provisioned field names verified against the `provisioning/0X-*.ps1` scripts) — independently re-verified every gate myself afterward (typecheck/lint/depcruise/build/test/storybook build/package all re-run clean) plus spot-checked the actual service/component code for correctness (real CAML filters, real RFC 5545 ICS format, real Graph API calls, no invented colors) rather than trusting the agent's self-report.
