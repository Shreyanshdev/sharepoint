# Phase 1 — Requirement Analysis

Grounded in: the five SRS/site/flow/CMS/tech docs + first-hand review of the rendered Figma frames (Library `Document Listing-*`, `Centralised Document Library`, `Document Detail-*`, `SME Finder-*`, `Insight-*`, Home sections `Header/Carousel/QuickLinks`, action bars, dropdowns, dev-note callouts).

> ⚠️ **Permissions superseded:** any role/affordance mention below that uses `Admin/Contributor/Reader` reflects the *old* SRS model. **Permissions now follow `07-permission-model.md` (v2): Owner/Member/Visitor, Insight = Owner-only, SME Add Profile = Owner+Member.** Read role gating there; the analysis below stands for UI/behavior otherwise.

---

## 1. Surface inventory (what actually gets built)

Four pages + global chrome + a shared Admin/CMS layer. Each row is a bundle boundary.

| Surface | SPFx type | Figma frames (primary) | Data | CMS list |
|---|---|---|---|---|
| **Chrome** (header + footer) | Application Customizer `khChrome` | `Header.svg`, `Footer.svg`, `image.svg` (header bg), light-band variant inside every full-page composite | `KhChromeConfig` | `KhChromeConfig` |
| **Home** | Web part `khHome` | `Homepage/Header`, `Homepage/Carousel` (featured video), `Homepage/QuickLinks`, `Homepage/Event`, `Homepage/EventType`, `Carousel.svg` | `KhEvents`, `KhSmeDirectory`, `KnowledgeLibrary`, telemetry | `KhHomeConfig` |
| **Library** | Web part `khLibrary` | `Centralised Document Library` (full), `Document Listing-1..7` (grid/list/selection states), `Document Detail-1/2` (panel+preview), all `Dropdown-Filter-*`, `Action Bar-*`, `Dropdown-Sort`, `Dropdown - Create or upload` | `KnowledgeLibrary`, `KhDocumentComments`, `KhDocumentRatings`, `KhUserActivity` | `KhLibraryConfig` |
| **SME Finder** | Web part `khSme` | `SME Finder-1/2/3`, `Dropdown-AddProfile`, `Dropdown-Filter-Role/Expertise/Market/Capabilities`, SME `Action Bar-*` | `KhSmeDirectory`, Graph (photo/presence) | `KhSmeConfig` |
| **Insights** | Web part `khInsights` | `Insight-1/2`, `Dropdown-InsightDate*`, `Filtered with duration` | `KhDocumentEvents`, `KhUserActivity`, aggregates | `KhInsightsConfig` |

---

## 2. Screen-by-screen analysis

### 2.1 Global Chrome (`khChrome`)
**Observed (Figma):** SharePoint suite bar (stock navy) on top; below it the **custom light-band header**: square "B" logo tile (navy), `BAT Knowledge Hub` title + `Confidential` badge, primary nav (`Home · Library · SME Finder · Insights · Edit`) with active underline, utilities right (`Not following`, `Share`). A **navy full-bleed** header variant also exists (BAT wordmark). Footer = navy bar, centered `© 2026 Knowledge Hub. All rights reserved.`

**Requirements:** FR-CHR-1..9. Nav + branding CMS-driven (`LogoUrl`, `HeaderBackgroundUrl`, `navItems[]`). Hamburger ≤768 px (FR-CHR-7). Footer re-parented into content flow, **not** viewport-fixed (CON-4, FR-CHR-5). `Edit` visible to admins only, gated on `effectiveBasePermissions` of `KhChromeConfig` (FR-RBAC-1).

**Challenges:**
- **C-CHR-1** Two React trees (extension vs web parts) must share Admin-Mode state — via `sessionStorage` + `window` `adminModeBridge` event (AP-4). Tailwind must be present in **both** trees; each bundle needs the compiled CSS.
- **C-CHR-2** Hiding native chrome only on Home (CON-3) while custom chrome must **not** be broken by Tailwind Preflight (F-3). Header background is a wide image (`1600×140`) — must be responsive without distorting the logo.
- **C-CHR-3** Reconcile the two header treatments + label casing (F-4 / Q-4).

### 2.2 Home (`khHome`)
**Observed sections (top→bottom):** Hero (welcome + executive signature block + background) → **Featured video** card (`Q2 2026 Hub Orientation`, `Q2 2026 · MP4`, `WATCH VIDEO` → modal player) → **Quick Links** (4 gradient tiles: Launch Plans=purple, Best Practices=blue, Strategic Guidance=magenta, Case Study=orange; each with `N files` + external-link icon, horizontal scroll) → **Upcoming Events** (date-badge cards, `ADD TO CALENDAR`, pagination, `See all`) → **Library Preview** (📋 placeholder) → **Populars** (Most Viewed 1–7 + Trending Tags, 📋) → **Top Experts** (capability tabs + SME cards + Email/Teams + pagination) → **SME Finder CTA** (`FIND AN EXPERT`) → Footer.

**Requirements:** FR-HOM-1..10. Everything CMS-driven; **files only, no folders** on Home doc surfaces (FR-HOM-6, dev note 5); `Add Event` admin-facing (FR-HOM-5). Empty CMS picker → auto-load; populated → curated order (CMS guide §6).

**Challenges:**
- **C-HOM-1** Quick-link tiles carry a **data-chart texture** behind a color gradient + overlay — needs a reusable gradient-tile with background image slot and per-tile color token.
- **C-HOM-2** Video modal player (accessible, focus-trapped, ESC/overlay close) — reusable `Modal` + `VideoPlayer`.
- **C-HOM-3** Events "Add to Calendar" must generate an `.ics` / Outlook deep link with **no duplication** (dev note 4). Carousel + pagination is reused in ≥4 places (Home events, Library latest-release, Insights carousels) → one `Carousel` primitive.
- **C-HOM-4** Library Preview / Popular Docs / Trending Tags are **placeholders in the live build** (CMS guide §14) — Sprint scope must *complete* them, not assume they exist.

### 2.3 Library (`khLibrary`) — the largest surface
**Observed:** `Library` title + `CREATE OR UPLOAD` (role-based dropdown) → **Latest Release** carousel (folder cards, prev/next, dots) → `All Documents` + **grid/list toggle** → search bar + `SEARCH` + `Sort by: DATE (NEWEST)` + filter pills (`CATEGORIES · DOCUMENT TYPE · MARKET · CAPABILITIES · DATE`) → **list/grid** of documents (file-type icons: Word/Excel/PPT/OneNote/PDF/Visio/folder/generic) with columns (Name, Modified, Modified by, Category, + Add Column) → right rail **Pinned** + **Last Viewed** (each `See all`). **Detail panel** (right slide-in): thumbnail, Properties (+ `Edit all`), Document Rating (`4.9`, `Based on 24 ratings`, interactive stars), Activity (comment box + threaded replies), Version (`V3.4 Final` Current + prior + expand). **Preview overlay** (dark viewer) opens beside the panel. **Action bars** switch on selection count (1 vs 2+).

**Requirements:** FR-LIB-1..11, FR-DOC-1..3, FR-SCH-1..2. Role-based create/upload (dev note 2), six sort modes (dev note 3), server-side filter/paging (NFR-PERF-3), versioning + rollback (FR-DOC-2).

**Challenges:**
- **C-LIB-1** **File-type icon system** with a **generic fallback renderer** so cards never break (SRS §9.3). ~10 mapped types + thumbnails + video play overlay.
- **C-LIB-2** **Grid ↔ list** are two renderers over one dataset + one selection model; selection drives the contextual action bar. This is the most stateful component set.
- **C-LIB-3** **Detail panel + preview overlay coexisting** (two right-side layers) with correct focus/scroll management and z-order over the page.
- **C-LIB-4** Filters must **re-render in place** (no results page) with removable chips + `Clear all`; each filter is its own dropdown design (`Dropdown-Filter-*` — checkbox list, date has month/year pickers).
- **C-LIB-5** Ratings aggregate to `KhRating`; comments thread with replies persist to child lists; version history with rollback from the panel — all PnPjs write flows.
- **C-LIB-6** Upload modal enforces required metadata (Category, Content Type, Capability, Market) and allowed file types from `KhLibraryConfig`.

### 2.4 SME Finder (`khSme`)
**Observed:** `SME Finder` title + `ADD PROFILE` (admin) → search + filters (`ROLE · CAPABILITIES · MARKET · DRBU · CATEGORIES`) → **3-col card grid** (avatar, name, designation, location pin, expertise chips, `EMAIL` filled + `TEAMS` outline) → Recently Viewed rail → footer. Action bar: 1 selected (Copy Profile Link, Email, Edit, Delete, Details) vs 2+ (Email, Delete, Details).

**Requirements:** FR-SME-1..7. Profile CRUD, mailto + Teams deep links (FR-SME-5), delete via confirm dialog, recently-viewed configurable.

**Challenges:**
- **C-SME-1** SME **card** is reused on Home (Top Experts) and SME page — one component, two density variants (`DefaultCardVariant`).
- **C-SME-2** Graph integration for photo/presence + Teams deep-link construction (`https://teams.microsoft.com/l/chat/...`).
- **C-SME-3** Same selection/action-bar pattern as Library → shared `SelectionActionBar` with per-surface action config.
- **C-SME-4** Filter label `CAPABILITIES` (Figma) vs data field `KhExpertise` (specs) — map at the service layer.

### 2.5 Insights (`khInsights`)
**Observed:** blue **gradient hero** (particle bg) containing `Insights & Analytics` + `LAST 7 DAYS` filter → 4 **KPI tiles** (cyan-gradient circular icon + label + big navy number: 842 / 16,750 / 145 / 4,650) → two chart cards: **Documents by Categories** (pie, magenta/purple/gold, % + leader labels) and **Document by Markets** (green-gradient grouped bars, EMEA/APAC/LATAM/NA/AMER, axis titles) → carousels (Top Download / Highest Rating / Top Contributors, each `See all`, arrows + dots).

**Requirements:** FR-INS-1..6. Date-range filter (All Time / Today / 7 / 15 / 30 / custom start–end) recalculates all widgets (dev note 6); telemetry from `KhDocumentEvents`/`KhUserActivity`.

**Challenges:**
- **C-INS-1** **Charts** must match Figma exactly (colors, labels, leader lines, axis titles) — hence a token-driven chart lib (D-4), themed to the extracted palette, responsive.
- **C-INS-2** **Date-range custom picker** with day/month/year selectors + APPLY/CLEAR (`Dropdown-InsightDate*`, `Filtered with duration`) — a bespoke control.
- **C-INS-3** Aggregation over telemetry lists must be **server-side/paged** (NFR-PERF-3) — no client full-scan.
- **C-INS-4** Gradient hero with particle background image must stay crisp across breakpoints.

### 2.6 Cross-cutting: Admin Mode + CMS framework
Two-step activation (EDIT in nav → per-page Edit buttons), WYSIWYG overlay, right slide-out `CmsEditorShell`, field registry (Text, RichText, Url, Toggle, ColorPicker, ImagePicker, SortableList, NavItemList, QuickLinkTile, Event/SME/Document pickers), unsaved-changes guard, dashed-outline editable regions + hover pencils (seen as dashed purple outlines in QuickLinks/Carousel frames). FR-CMS-1..9, FR-AM-1..4.

**Challenge C-CMS-1:** The CMS editor UI is itself a large build target (10+ field components) and must not be forgotten in a "just the pages" mental model. It is reused across all five surfaces.

---

## 3. Reusable patterns (the heart of the component architecture)

The four pages are **80% the same primitives** in different arrangements. Identifying these now is what prevents refactoring later.

| Pattern | Appears on | → Shared component |
|---|---|---|
| Page header (title + primary action button) | Library, SME, Insights | `PageHeader` + `Button` |
| **Search bar + filter-pill row + Sort** | Library, SME | `SearchFilterBar` (+ `FilterDropdown`, `SortDropdown`, `FilterChips`) |
| Filter dropdown (checkbox list / date) | Library, SME, Insights | `FilterDropdown`, `DateRangeDropdown` |
| **Carousel with arrows + dots** | Home events/video, Library latest-release, Insights carousels | `Carousel` |
| **Content card** (thumbnail, tag label, title, tag pills, avatar+meta) | Library grid, Home library-preview, Insights carousels, rails | `DocumentCard` (variants) |
| **SME/person card** (avatar, name, role, chips, Email/Teams) | Home Top Experts, SME grid | `SmeCard` (variants) |
| Right-rail list ("See all") | Library Pinned/Last-Viewed, SME Recently-Viewed | `RailSection` + card |
| **Selection + contextual action bar** (1 vs 2+) | Library, SME | `SelectionActionBar` |
| Right slide-in panel | Detail panel, all CMS panels | `SlideOverPanel` |
| Modal / dialog (video, upload, confirm) | Home video, Library upload, deletes | `Modal`, `ConfirmDialog` |
| **Tag / chip** (category, expertise, filter chip) | everywhere | `Tag`, `Chip` |
| **Avatar + name + meta** | cards, comments, versions | `UserBadge` |
| **Star rating** (display + interactive) | Detail panel | `StarRating` |
| **File-type icon** (+ generic fallback) | Library, rails, Home | `FileTypeIcon` |
| Empty / error / loading / skeleton | every data surface | `EmptyState`, `ErrorState`, `Skeleton*` |
| KPI tile | Insights | `KpiTile` |
| Gradient link tile | Home Quick Links | `QuickLinkTile` |
| Buttons: filled / outline / small / icon | everywhere (`Button.svg`, `Button-small.svg`) | `Button` (variants) |
| Dropdown menu (Create-or-Upload, row actions) | Library, SME | `DropdownMenu` |
| Pagination (`Pagination_with arrow.svg`) | grids, carousels | `Pagination` |

**Consequence:** ~30 shared components cover all four pages. Full inventory in `05-component-inventory.md`.

---

## 4. Missing / under-specified requirements (gaps to close) 🟡

| # | Gap | Evidence | Proposed resolution |
|---|---|---|---|
| G-1 | **No mobile/tablet designs** | 375 px files are dev notes (F-5) | Design-system reflow rules (below), signed off per breakpoint (Q-3) |
| G-2 | **Figma label/casing/header inconsistencies** | F-4 | Canonical set via CMS; Figma pixels win, SRS behavior wins (Q-4) |
| G-3 | **SME filter naming** EXPERTISE vs CAPABILITIES | §9.4 vs SME frame | Label `CAPABILITIES`, field `KhExpertise` |
| G-4 | **Home Library-Preview / Popular / Trending are placeholders**, not built | CMS guide §14 | Explicit sprint scope (doc 06 Sprint 5) |
| G-5 | Reference spec notes footer copyright hardcoded + footer links unrendered | CMS guide §14 | Build footer wired to `FooterCopyright` + `footerLinks[]` from the start (S3) |
| G-6 ✅ | Chrome scope (Home-only vs all pages) | CON-3 | **Resolved (D-9): custom chrome on all four pages** |
| G-7 | **Empty/error/loading states not in Figma** | not present | Define a standard state kit as part of design system (doc 02) |
| G-8 | **Exact type scale / spacing not annotated** (text is outlined in SVGs, no `font-size`) | SVG inspection | Derive scale from measured glyph heights + BAT/Inter conventions; validate via pixel-diff (doc 03) |
| G-9 | **Accessibility of custom controls** (dropdowns, carousels, star rating, panels) unspecified beyond WCAG AA | NFR-A11Y-1 | Bake ARIA patterns into each primitive (doc 02 §A11y) |
| G-10 | **Search implementation** (PnP Search vs list REST) ambiguous for large libraries | FR-SCH-2 vs NFR-PERF-3 | Service abstraction that can switch REST↔Search; default REST+OData filter/paging, Search when managed props promoted |

## 5. Proposed responsive reflow rules (fills G-1; needs Q-3 sign-off)

Breakpoints (Tailwind, mobile-first) aligned to NFR-RWD-1 + Figma 1536/1280/1024/768/375:

| Token | Min-width | Layout intent |
|---|---|---|
| (base) | 0 | Mobile: single column; rails stack **below** content; chrome = hamburger; action bar becomes bottom sheet; cards full-width |
| `sm` | 640 | Larger mobile; 1-col cards, 2-col chips |
| `md` | 768 | Tablet portrait: 2-col card grids; filters wrap; **hamburger threshold** (FR-CHR-7) |
| `lg` | 1024 | Tablet landscape/laptop: main + right rail appears; 2–3 col grids; full nav |
| `xl` | 1280 | Laptop/desktop: 3-col SME, list columns full |
| `2xl` | 1536 | Desktop: **matches Figma 1600 canvas** (max content width ~1512 + gutters) |
| `3xl` (custom) | 1920 | Ultrawide: cap content width, center, widen gutters (no stretched line-lengths) |

Rules: grids 3→2→1; right rails → full-width sections below main ≤`lg`; Detail panel → full-screen sheet ≤`md`; Insights charts → stacked ≤`lg`; carousels keep arrows ≥`md`, swipe-only below.

## 6. Key implementation challenges (ranked)
1. **Tailwind × Heft × SharePoint isolation** (F-3, doc 03) — everything depends on it.
2. **Library grid/list + selection + action bar + detail panel + preview** (C-LIB-*) — largest stateful surface.
3. **CMS build across 10+ field components + 5 panels** (C-CMS-1) — easy to under-scope.
4. **Charts pixel-matching Figma** (C-INS-1).
5. **Responsive with no mobile frames** (G-1).
6. **Two-tree Admin-Mode bridge with Tailwind in both bundles** (C-CHR-1).

## 7. Clarification questions
Consolidated in `00-overview-and-findings.md` §4 (Q-1..Q-5) plus sub-question G-6 (extend chrome to all pages now?). These are the only items that change the shape of implementation; everything else proceeds on documented defaults.
