# Phase 5 — Development Sprint Plan (14 sprints)

Sequenced to **minimize refactoring**: the Tailwind/Heft pipeline and the design system come **before** any page work, so nothing built later needs re-styling. This is a **greenfield build** (F-1/D-8) — SCSS-free from the first commit; backend/provisioning/data model follow the reference specs (A-3, A-7).

Assumed cadence: 2-week sprints (adjust to team). "DoD" is in addition to the global DoD (doc 02 §13: lint+test+build green, Storybook + pixel-diff for UI, a11y checked, no `.scss`/inline-style regressions).

---

## Sprint 0 — Scaffold the SPFx solution + repo/CI foundation + **provisioning** 🔴 gate
- **Goal:** Stand up the empty-but-correct SPFx 1.23.1 solution from scratch (D-8), git repo, CI skeleton, **and provision the SharePoint backend** (site, lists, libraries, RBAC groups) — because greenfield has none of it yet. Lock remaining defaults (Q-3 responsive, Q-4b nav/header, Q-5 Fluent) — none block starting.
- **Scope:** `yo @microsoft/sharepoint` (Heft, React 17, TS strict); `git init` + branch strategy (main/develop); solution/package-solution.json (name, GUID, `includeClientSideAssets`, `requiresCustomScript:false`); `.github/workflows/build.yml` (npm ci→lint→test→build→package); `.gitignore` (`.sppkg`, node_modules); folder skeleton per doc 04; token table validated against Figma inspect (locks G-8 type scale).
- **Deliverables:** solution builds/packages green; empty `khChrome` extension + `khHome` web part scaffolded; repo + CI live; confirmed token table.
- **Dependencies:** Node ≥22.14<23 (or CI Node 20 alignment, NFR-OPS-2); Yeoman + SPFx generator; tenant/site-collection admin + PnP PowerShell for the provisioning track.
- **Risks:** generator/Node version drift (mitigate: pin versions, README, align CI); provisioning permissions gap blocks later data-bound sprints (mitigate: run provisioning as a **parallel Ops track from day one**).
- **DoD:** `heft build`/`package` succeed; `.sppkg` emits; CI green on first PR; structure matches doc 04.

### Sprint 0 — Parallel Ops track: SharePoint provisioning (relaxes A-3 for greenfield)
Backend RBAC + data stores are **Layer 1 of permissions** (per `07-permission-model.md`, v2) and must exist before Chrome (S3) and data-bound pages (S4+). Run the PnP PowerShell scripts (idempotent, ordered):
- `01-site-setup` (Communication Site, Confidential classification, BAT theme) → `02-knowledge-library` (metadata cols + major/minor versioning + views/indexes) → `03-lists` (Events, SME [secondary — prefer M365, Δ5], comments, ratings, activity, doc-events) → **`04-permissions` (use standard **Site Owners / Site Members / Site Visitors** = Full Control / Contribute / Read — do NOT create custom KH-* groups)** → `05-cms-config-lists` (5 `Kh*Config` lists) → **`06-cms-config-permissions` (break inheritance: Owners = Full Control, Members & Visitors = Read)** → **`07-insight-permissions` (break inheritance on Insight/telemetry lists → Owners only; Members/Visitors no access — enforces Insight = Owner-only, Δ3)** → `08-cms-config-seed` (one `IsActive=true` per list).
- Enable **Public CDN** (`*/ClientSideAssets`) per SRS §16.1 (CON-1) — release gate.
- **Owner:** Ops/Site owner. **Deliverable:** all lists/libraries exist; standard Owner/Member/Visitor groups populated; config-list inheritance verified (**Member/Visitor = Read**); Insight/telemetry lists Owner-only. **Gate:** must complete before **S3**.

## Sprint 1 — Tailwind × Heft pipeline + tokens + SCSS-free guardrail 🔴 foundation
- **Goal:** Prove doc 03 end-to-end and make the repo permanently SCSS-free.
- **Scope:** add Tailwind/PostCSS/autoprefixer; `tailwind.preset.js` (tokens §6), `postcss.config.js`, Heft/webpack wiring; `.kh-root` + `kh-reset.css`; `tokens.ts` + `batFluentTheme`; per-bundle `tailwind.config.js`; **strip generated `.module.scss`** (doc 03 §4); path aliases verified under Heft (FS-3); SCSS-guard + inline-style-ban + **`dependency-cruiser` boundary gate** (FS-7) CI gates active from commit #1.
- **Components:** none (a throwaway `PipelineProbe` only).
- **Deliverables:** all bundles build green with Tailwind emitting; zero `.scss` in repo; doc 03 §8 validation checklist passed on the probe.
- **Risks:** 🟠 highest technical risk (F-3). Heft webpack customization, Preflight/scope proof. Mitigation: time-boxed spike here; fallback = standalone CSS build (doc 03 alt C) only if wiring fails.
- **DoD:** `kh-` utility renders under `.kh-root`; SharePoint chrome visually unchanged; specificity beats a SP global; OPC-safe assets; CDN delivery intact; SCSS/inline-style gates enforced.

## Sprint 2 — Design system primitives + **platform & permission foundation** + Storybook 🔴 foundation
Two parallel tracks (design-system squad + platform squad); both must land before pages so nothing is re-invented or ad-hoc-gated later.

**Track A — Design system primitives (design-system squad)**
- **Goal:** Build the reuse hot-spots so pages just compose them.
- **Scope/Components:** `Button, Tag, Chip, Card, Avatar/UserBadge, Input/SearchInput, Dropdown/DropdownMenu, Checkbox/Toggle/Radio, Modal, SlideOverPanel, ConfirmDialog, Toast, Tooltip, Tabs, Carousel, Pagination, StarRating, FileTypeIcon, states/* (Empty/Error/Skeleton/Spinner)` + `cn` util.
- **DoD:** Storybook with all variants; visual-diff CI step (QA-8); every primitive has story + test + a11y notes.

**Track B — Platform & permission foundation (platform squad)** 🔑 *first consumer = S3 Chrome*
- **Goal:** Establish the data + **permission-gating layer (Layer 2)** per `07-permission-model.md` (**Owner/Member/Visitor**) as named, tested deliverables.
- **Scope:** PnPjs `spfi.ts` factory (from SPFx context) + `AppContext` (context/service DI, SP-4); `useAsync`/query client (ST-1); **`permissions.ts`** service — resolves the user's **role (Owner/Member/Visitor)** from native permission level / group membership, **cached**, never hard-coded role strings; **`useRole` / `useCan(capability)`** hooks; **`<PermissionGate>`** (`role`/`can` props, show/hide/disable); `logger.ts`.
- **Requirements:** doc 07 §1–§5; NFR-SEC-2 (client gating = UX only; server enforces).
- **Dependencies:** S0 provisioning (standard groups + config-list & Insight inheritance breaks must exist to test against); S1.
- **Risks:** permission checks scattered per-page → drift. Mitigation: **all gating goes through `<PermissionGate>`/`useCan`**; lint/PR rule flags hard-coded role strings.
- **DoD:** `permissions.ts` unit-tested (**Owner/Member/Visitor** resolution, cached); `<PermissionGate>`/`useCan` documented + Storybook'd with mocked roles; probe proves Owner-only gating (incl. Insight) end-to-end before Chrome consumes it in S3.

## Sprint 3 — Global Chrome build (header/nav/footer) + Admin-Mode bridge
- **Goal:** Chrome in Tailwind across both trees; hamburger; footer in flow.
- **Scope:** `TopChrome, HeaderBanner, PrimaryNav, Utilities, BottomChrome, MobileNavDrawer, AdminModeToggle`; wire `FooterCopyright`+`footerLinks` (G-5); `adminModeBridge` under `.kh-root` in both trees.
- **Pages:** Chrome (Home; extend to all pages if G-6=yes).
- **Requirements:** FR-CHR-1..9, FR-AM-1..4.
- **Dependencies:** S1, S2.
- **Risks:** two-tree Tailwind (C-CHR-1); Preflight-off must not regress SP chrome. Mitigation: covered by S1 proof.
- **DoD:** chrome pixel-matches Figma light-band; hamburger ≤768; footer in content flow; Edit gated on `KhChromeConfig` perms; admin-mode toggles both trees.

## Sprint 4 — Home build (all sections)
- **Goal:** Full Home per Figma — all sections built from scratch (G-4).
- **Scope/Components:** `Hero, FeaturedVideo+VideoPlayer, QuickLinks(QuickLinkTile), UpcomingEvents(EventCard+AddToCalendar), TopExperts(Tabs+SmeCard), SmeFinderCta` + **complete** `LibraryPreview, Populars(MostViewed+TrendingTags)`.
- **Pages:** Home.
- **Requirements:** FR-HOM-1..10; ICS dedup (dev note 4); files-only (dev note 5).
- **Dependencies:** S2 (`Carousel, Card, Tabs, SmeCard, Modal`), services (Events/Sme/Document/Analytics).
- **Risks:** Home is section-heavy (8 sections); Library-Preview/Populars/Trending depend on Library + telemetry services. Mitigation: sequence after S2 primitives; stub data sources behind services so Home isn't blocked by S5.
- **DoD:** all Home sections render from live config/data; video modal a11y; events future-first no-dup; pixel-diff signed.

## Sprint 5 — Library core (grid/list, toolbar, filters, sort, rails)
- **Goal:** Browse experience over `KnowledgeLibrary`.
- **Scope/Components:** `LibraryToolbar(CreateOrUpload role-based), LatestRelease(Carousel), DocumentGrid, DocumentList, SearchFilterBar(FilterDropdown/SortDropdown/FilterChips/DateRangeDropdown), PinnedRail, LastViewedRail, DocumentCard variants, FileTypeIcon`.
- **Pages:** Library.
- **Requirements:** FR-LIB-1..6, FR-SCH-1..2; server-side filter/page (NFR-PERF-3).
- **Dependencies:** S2 primitives; `DocumentService/SearchService/UserActivityService`.
- **Risks:** grid/list+filter statefulness (C-LIB-2/4); large-lib perf. Mitigation: `useDocuments`+`useDocumentFilters`, virtualization.
- **DoD:** six sorts; filters re-render in place with chips+Clear all; role-based Create-or-Upload (dev note 2); rails+See all; pixel-diff signed.

## Sprint 6 — Library deep (detail panel, edit properties, preview, ratings, comments, versions)
- **Goal:** The document detail experience.
- **Scope/Components:** `DocumentDetailPanel(Properties/Rating/Activity/Version), EditPropertiesForm, DocumentPreview(dark viewer), StarRating(interactive), CommentThread, VersionHistory, SelectionActionBar(1 vs 2+)`.
- **Pages:** Library.
- **Requirements:** FR-LIB-7..11, FR-DOC-1..3.
- **Dependencies:** S5; `RatingsService/CommentsService/VersionService`; `SlideOverPanel/Modal`.
- **Risks:** panel+preview coexistence + focus/z-order (C-LIB-3); write flows. Mitigation: layered overlay model; optimistic-with-reconcile.
- **DoD:** panel matches `Document Detail-*`; ratings aggregate to `KhRating`; threaded comments persist; version rollback works; action bar switches on selection; deletes confirm-guarded.

## Sprint 7 — Library upload + Library CMS panel
- **Goal:** Governed upload + admin config for Library.
- **Scope/Components:** `UploadModal` (required metadata, allowed types from config), `LibraryCmsPanel` + schema (filters/latest-release/pinned/upload/bulk).
- **Pages:** Library.
- **Requirements:** FR-LIB-4 (upload variants), FR-DOC-1, FR-CMS-* for Library, CMS guide §7.
- **Dependencies:** S6; `shared/cms/*` (S10 fields — see note), `LibraryConfigService`.
- **Risks:** CMS field dependency ordering (see S10). Mitigation: build the specific fields Library needs here; generalize in S10.
- **DoD:** upload enforces metadata + file-type rules; Library CMS round-trips; Admin-only.

## Sprint 8 — SME Finder (grid, filters, profile CRUD, recently-viewed) + SME CMS
- **Goal:** Full SME page.
- **Scope/Components:** `SmeToolbar(AddProfile), SmeGrid, SmeCard(default/compact), SmeFilters(Role/Capabilities/Market/DRBU/Categories), ProfileFormPanel, RecentlyViewedRail, SelectionActionBar, SmeCmsPanel`; Graph photo/presence + Teams/mailto links.
- **Pages:** SME Finder.
- **Requirements:** FR-SME-1..7; label `CAPABILITIES`↔field `KhExpertise` (G-3). **Permissions (doc 07):** Add Profile = **Owner + Member** (Member adds; Owner add/edit/remove/approve); prefer **M365 profile data via Graph** over a maintained list (Δ5, governance-without-overhead).
- **Dependencies:** S2, `GraphService` (primary), `SmeService` (secondary/curation), `SmeConfigService`.
- **Risks:** Graph throttling/permissions; SmeCard reuse parity with Home. Mitigation: `GraphService` cache; single `SmeCard`.
- **DoD:** cards match `SME Finder-*`; **Member can add / Owner add-edit-remove** (confirm delete); deep links open; action bar 1 vs 2+; recently-viewed configurable.

## Sprint 9 — Insight (KPIs, charts, date filter, carousels) — **Owner-only** + Insight CMS
- **Goal:** Analytics dashboard, chart-accurate to Figma. **🔒 Entire page is Owner-only** (doc 07 Δ3): Members & Visitors get **no access** (web part renders a "no access" state / is not surfaced). Enforced server-side (Insight/telemetry lists Owner-only) + client gate.
- **Scope/Components:** `InsightAccessGate(Owner-only), InsightsHero, KpiTile, CategoryPie, MarketBar, DateRangeFilter(presets+custom), InsightsCarousel(Top Download/Highest Rating/Top Contributors), InsightsCmsPanel`; charts via **Microsoft Fluent charting (`@fluentui/react-charting`)** themed from tokens (D-4).
- **Pages:** Insight.
- **Requirements:** FR-INS-1..6; date filter (dev note 6); doc 07 §3 (Owner-only).
- **Dependencies:** S2 (incl. `<PermissionGate role="owner">`), `AnalyticsService/UserActivityService`, `@fluentui/react-charting`.
- **Risks:** pixel-matching charts (C-INS-1) — Fluent charting label/legend defaults need overrides for Figma's leader-line pie + gradient bars; telemetry aggregation perf (C-INS-3); **must not leak data to non-Owners**. Mitigation: token-injected colors + custom label renderers; server-side aggregation/paging; server-side Owner-only list perms (not just client gate).
- **DoD:** page loads **only for Owners** (Member/Visitor blocked, verified client + server); KPIs+charts+carousels match `Insight-*`; date range recalcs all widgets; charts responsive.

## Sprint 10 — Shared CMS framework build/consolidation (all field components + panels)
- **Goal:** Unify/re-skin the CMS field registry + editor shell in Tailwind across all five surfaces (avoids per-page CMS drift, C-CMS-1).
- **Scope/Components:** `CmsEditorShell, CmsEditButton, CmsInlineToolbar`, and fields: `Text, RichText, Url, Toggle, ColorPicker, ImagePicker(SiteAssets upload), SortableList, NavItemList, QuickLinkTile, Event/Sme/Document pickers, Choice`; dashed edit outlines + hover pencils.
- **Pages:** all (Chrome/Home/Library/SME/Insights CMS panels).
- **Requirements:** FR-CMS-1..9.
- **Dependencies:** S3–S9 (panels wired per page; this sprint hardens the shared shell/fields). *Note:* pages built earlier consume interim field components; this sprint consolidates them — schedule field generalization here, page-specific fields inline earlier (S7 note).
- **Risks:** rework if fields diverged per page. Mitigation: field API frozen in S2/S3; pages import from `shared/cms/fields` from the start.
- **DoD:** one field registry; all panels use it; Reset-to-defaults (FR-CMS-8); unsaved-changes guard; Admin-only gating consistent.

## Sprint 11 — Responsive pass (all breakpoints) 🟡 needs Q-3 sign-off
- **Goal:** Verified layouts at 1920/1366/1024/768/375 (NFR-RWD-1) using doc 01 §5 reflow rules (fills G-1).
- **Scope:** chrome hamburger + drawer; grids 3→2→1; rails → below content ≤lg; detail panel → full-screen sheet ≤md; charts stack ≤lg; action bar → bottom sheet on mobile; `3xl` ultrawide capping.
- **Pages:** all.
- **Dependencies:** S3–S10.
- **Risks:** no mobile Figma → interpretation. Mitigation: design-system-consistent reflow, per-breakpoint sign-off (Q-3).
- **DoD:** all five breakpoints pass QA-5; no horizontal scroll; touch targets ≥44px; sign-off recorded.

## Sprint 12 — Accessibility + performance hardening
- **Goal:** WCAG 2.1 AA + perf budgets.
- **Scope:** axe-core pass (QA-6); focus/ARIA audit on overlays, dropdowns, carousels, star rating, tabs; contrast on navy/gold; keyboard flows. Perf: chrome <500ms, panel <300ms; virtualization, image lazy-load, code-split charts/video, debounce search.
- **Pages:** all.
- **Dependencies:** S3–S11.
- **Risks:** late a11y findings costly. Mitigation: a11y baked into primitives (doc 02 §11) since S2 — this is verification, not first pass.
- **DoD:** axe clean; NFR-PERF-1/2/3 met; keyboard-only walkthrough per page.

## Sprint 13 — QA, coverage, pixel-diff sign-off, docs, release
- **Goal:** Ship-ready v1.
- **Scope:** raise coverage ≥70% (QA-3); permission-matrix QA per page (QA-4); full pixel-diff sign-off (QA-8); Staging smoke test (QA-7); update admin/user/runbook + this pack; `.sppkg` version bump; tagged release on `main`.
- **Dependencies:** all prior.
- **Risks:** CDN/deploy gotchas (R-1). Mitigation: SRS §16 runbook; Staging gate before prod.
- **DoD:** Release DoD (SRS §19): all pages signed off; no console errors; bundles 200 from CDN; SCSS gate green (0 `.scss`); tagged release.

---

## Cross-sprint dependency map
```
S0 scaffold + CI ────────────────┐
S0 Ops: provisioning (lists,      │  (groups + config-list perms must exist)
   RBAC groups, CDN) ─────────────┤
S1 Tailwind pipeline ─────────────┤
                                  ▼
                 S2 ┌ Track A: design system primitives ┐
                    └ Track B: platform + PERMISSION layer ┘ ─┬─→ S3 Chrome (1st perm consumer)
                                                              ├─→ S4 Home
                                                              ├─→ S5 Library core → S6 deep → S7 upload+CMS
                                                              ├─→ S8 SME
                                                              └─→ S9 Insights
S3..S9 ─→ S10 CMS consolidation ─→ S11 Responsive ─→ S12 A11y/Perf ─→ S13 QA/Release (perm-matrix QA-4)
```
*Gate: S0 provisioning + S2 Track B must complete before S3.*

## Refactor-avoidance guarantees
1. **Pipeline + tokens before any component** (S1) → no re-styling later.
2. **Design system before pages** (S2) → pages compose, never re-invent (kills duplication that causes refactors).
3. **Permission gating centralized in one layer** (`permissions.ts` + `<PermissionGate>`/`useCanEditConfig`, S2 Track B) → no per-page role logic drift; verified page-by-page (QA-4) in S13.
4. **CMS field API frozen early, consolidated once** (S2/S3 → S10) → no per-page CMS drift.
5. **A11y in primitives from S2** → S12 verifies, not rebuilds.
6. **Backend provisioned once, up front** (S0 Ops track) → no data-model/permission churn mid-stream.

## Traceability
Every sprint lists its FR/NFR IDs; the SRS §21 RTM + doc 05 (Figma frame → component) complete the trace from **design → requirement → component → sprint → test**.
