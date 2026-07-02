# BAT Knowledge Hub — Software Requirements Specification (SRS)

| | |
|---|---|
| **Project** | BAT Knowledge Hub — Custom SharePoint Online Portal |
| **Document type** | Software Requirements Specification (SRS) / Master Requirements Baseline |
| **Platform** | SharePoint Online (Microsoft 365), SPFx 1.23.1, React 17, TypeScript (strict), PnPjs v3, Fluent UI 8 |
| **Classification** | Confidential — Internal Use Only |
| **Status** | Baseline v1.0 (Implementation in progress — Sprint 2 complete) |
| **Owner** | Solution Architecture Team |
| **Last updated** | 30 Jun 2026 |
| **Sources consolidated** | `PROJECT.md` (master spec), `docs/sprint-plan.md`, `docs/khHome-implementation-plan.md`, approved Figma mockups (Home, Library, SME Finder, Insights + panel/modal/dev-note frames), and deployment working sessions (App Catalog + CDN). |

> **Purpose of this document.** This is the single, consolidated, industry-grade requirements baseline for building, deploying, and operating the BAT Knowledge Hub. It is written to ISO/IEC/IEEE 29148-style conventions: every requirement is uniquely identified, prioritized (MoSCoW), testable, and traceable. It merges the approved design intent (Figma) with the technical specification and the real operational lessons captured during deployment.

---

## Table of Contents

1. [Introduction](#1-introduction)
2. [Glossary & Definitions](#2-glossary--definitions)
3. [Business Objectives & Success Metrics](#3-business-objectives--success-metrics)
4. [Scope](#4-scope)
5. [Stakeholders & RACI](#5-stakeholders--raci)
6. [User Personas & Roles (RBAC)](#6-user-personas--roles-rbac)
7. [Technology Stack & Constraints](#7-technology-stack--constraints)
8. [System Architecture](#8-system-architecture)
9. [Information Architecture & Data Model](#9-information-architecture--data-model)
10. [Functional Requirements](#10-functional-requirements)
11. [Admin Mode & Shared CMS Framework](#11-admin-mode--shared-cms-framework)
12. [Document Lifecycle, Versioning & Search](#12-document-lifecycle-versioning--search)
13. [Non-Functional Requirements (NFR)](#13-non-functional-requirements-nfr)
14. [SPFx Solution Structure & Component Inventory](#14-spfx-solution-structure--component-inventory)
15. [DevOps: Git, CI/CD & Environments](#15-devops-git-cicd--environments)
16. [Deployment & Operations Runbook](#16-deployment--operations-runbook)
17. [Provisioning Requirements](#17-provisioning-requirements)
18. [Quality Assurance & Test Strategy](#18-quality-assurance--test-strategy)
19. [Acceptance Criteria & Definition of Done](#19-acceptance-criteria--definition-of-done)
20. [Risks, Assumptions, Dependencies & Constraints (RAID)](#20-risks-assumptions-dependencies--constraints-raid)
21. [Requirements Traceability Matrix](#21-requirements-traceability-matrix)
22. [Roadmap & Release Plan](#22-roadmap--release-plan)
23. [Appendix A — Figma-Derived UI States](#appendix-a--figma-derived-ui-states)
24. [Appendix B — Figma Developer Notes (Authoritative)](#appendix-b--figma-developer-notes-authoritative)

---

## 1. Introduction

### 1.1 Product overview
The BAT Knowledge Hub is a centralized, governed Knowledge Management Portal on SharePoint Online. It gives every BAT employee a single, branded, role-aware entry point to the organization's collective knowledge: a metadata-driven document library, an expert (SME) directory, an events feed, engagement signals (ratings/comments), and a leadership analytics dashboard. All content is editable in-browser by admins via an in-page CMS, without SPFx redeployment.

### 1.2 Problem statement
As BAT scales past 100 team members, knowledge fragmentation (duplicate assets, untraceable versions, no reliable way to find an internal expert) grows faster than headcount. The Hub is the structural answer: one source of truth, sub-60-second discoverability, enforced governance, and leadership visibility.

### 1.3 Document conventions
- **Requirement IDs:** `FR-<AREA>-<n>` (functional), `NFR-<CAT>-<n>` (non-functional), `DR-<n>` (data), `OPS-<n>` (operations).
- **Priority (MoSCoW):** **M** = Must, **S** = Should, **C** = Could, **W** = Won't (this release).
- **Keywords:** *MUST / SHALL*, *SHOULD*, *MAY* per RFC 2119.
- Every functional requirement carries at least one acceptance criterion; full traceability is in §21.

---

## 2. Glossary & Definitions

| Term | Definition |
|---|---|
| **SPFx** | SharePoint Framework — Microsoft's client-side extensibility model for web parts and extensions. |
| **Application Customizer** | SPFx extension that injects custom UI into page placeholders (Top/Bottom) — used for the Hub chrome (header/footer). |
| **Web Part** | SPFx component placed in the page canvas (Home, Library, SME Finder, Insights). |
| **Chrome** | The custom header (logo, nav, utilities) and footer rendered by the `khChrome` Application Customizer. |
| **CMS (in-page)** | The Admin-only editing experience: an "Edit" toggle + per-page slide-out config panels. |
| **Hybrid storage** | Config persistence pattern: typed SharePoint columns for flat values + a single `ConfigJson` multiline column for complex/nested data. |
| **SME** | Subject Matter Expert (record in the SME Directory list). |
| **RBAC** | Role-Based Access Control (Admin / Contributor / Reader). |
| **App Catalog** | Tenant site that hosts deployed `.sppkg` packages and the `ClientSideAssets` library. |
| **Public CDN** | Office 365 Public CDN that serves SPFx static assets (`ClientSideAssets`). |
| **`.sppkg`** | The SharePoint solution package produced by the SPFx build. |
| **OPC** | Open Packaging Conventions — `.sppkg` part-URI rules (no spaces/special chars in bundled asset filenames). |

---

## 3. Business Objectives & Success Metrics

| ID | Strategic goal | Success metric (KPI) | Target |
|---|---|---|---|
| OBJ-1 | Single source of truth | Reduction in duplicate/stale docs across OneDrive/Teams/email | Qualitative + admin audit |
| OBJ-2 | Discoverability | Time to find the right document or person | < 60 seconds |
| OBJ-3 | Governance | % of documents with complete required metadata + version history | 100% of new uploads |
| OBJ-4 | Engagement | Ratings + comments activity; contributor leaderboard movement | Month-over-month growth |
| OBJ-5 | Leadership visibility | Insights dashboard adoption (active leadership viewers) | Real-time KPIs available |

---

## 4. Scope

### 4.1 In scope (Phase 1)
- Four pages: **Home, Library, SME Finder, Insights** + global **Chrome** (header/footer).
- **Knowledge Library** with full managed-metadata schema, grid/list views, search, filters, upload flow.
- **SME Directory** with search/filter, profile CRUD, bulk actions, Teams/email deep links.
- **Events** list + Home "Upcoming Events" carousel + "Add to Calendar".
- **RBAC** (Admin / Contributor / Reader) via SharePoint groups.
- **Document rating, commenting, version history & rollback**.
- **Admin Mode + per-page CMS** (Chrome, Home, Library, SME, Insights) on the shared CMS framework.
- **Insights dashboard** (KPI tiles, category/market charts, top-download/highest-rating/top-contributor carousels) with telemetry capture.

### 4.2 Out of scope (Phase 1 — candidates for Phase 2+)
Power BI embedded analytics; Microsoft Copilot; AI search/recommendations; Power Automate approval workflows (notification flows are a late-phase add); external/guest (B2B) sharing; multi-language/localization.

### 4.3 Scope control
Any change to §4.1 requires a logged change request, impact assessment (schedule/effort/risk), and sponsor sign-off (§5).

---

## 5. Stakeholders & RACI

| Activity | Sponsor | Site Owner/Admin | SPFx Dev | Contributors | IT/M365 | QA |
|---|---|---|---|---|---|---|
| Business case / budget | **A/R** | C | I | I | I | I |
| Tenant provisioning (CDN, App Catalog) | I | C | C | — | **A/R** | I |
| Site/list/library provisioning | I | **A** | **R** | I | C | I |
| SPFx build & CMS | I | C | **A/R** | I | I | C |
| Content authoring (docs/SME/events) | I | C | I | **A/R** | — | I |
| Page configuration (CMS) | I | **A/R** | C | — | I | C |
| Release & deployment | I | **A** | **R** | I | C | C |
| QA sign-off / UAT | C | C | C | C | I | **A/R** |

A=Accountable, R=Responsible, C=Consulted, I=Informed.

---

## 6. User Personas & Roles (RBAC)

### 6.1 Roles → SharePoint groups → permission levels
| Role | SharePoint group | Permission level | Summary |
|---|---|---|---|
| **Admin** | BAT Knowledge Hub — Admins | Full Control | Full CRUD on all lists/libraries; manage config (page CMS), permissions, navigation, theming, telemetry. |
| **Contributor** | BAT Knowledge Hub — Contributors | Edit (refined) | Upload docs, add/edit events & SME profiles, comment, rate. **Cannot** edit page config or site settings. |
| **Reader** | BAT Knowledge Hub — Readers | Read | View, search, download, rate, comment. No create/edit/delete. |

### 6.2 Authoritative permission matrix (v1)
| Capability | Admin | Contributor | Reader |
|---|---|---|---|
| See **EDIT** in nav / enter Admin Mode | ✅ | ❌ | ❌ |
| Open & save **page CMS** panels | ✅ | ❌ | ❌ |
| Edit list **DATA** (docs, events, SMEs) | ✅ | ✅ | ❌ |
| Upload documents | ✅ | ✅ | ❌ |
| Delete any document | ✅ | Own only* | ❌ |
| Rate & comment | ✅ | ✅ | ✅ |
| View Insights | ✅ | ✅ | ✅ |

\* Contributors edit/version documents where `Author = [Me]`, or any document granted explicit item-level Edit.

**FR-RBAC-1 (M):** Edit affordances (nav "Edit", CMS edit buttons, inline toolbars) SHALL be gated by `list.effectiveBasePermissions` against the relevant config list, not by hard-coded role names.
*Acceptance:* A user with Full Control on `KhChromeConfig` sees the chrome Edit toggle even without site `manageWeb`; a Reader never sees any edit affordance.

**FR-RBAC-2 (M):** Server-side authorization SHALL rely on native SharePoint permissions (no client-only enforcement).

**FR-RBAC-3 (M):** Role-dependent UI (e.g., "Add Profile", "Create or Upload" options) SHALL render per the Figma dev notes in §Appendix B.

---

## 7. Technology Stack & Constraints

### 7.1 Mandated stack
| Layer | Technology | Constraint |
|---|---|---|
| Hosting | SharePoint Online (Modern Communication Site) | No external hosting/DB. |
| Framework | SPFx **1.23.1** | Pinned; matches CI build rig (Heft). |
| UI | React **17**, Fluent UI **8** | Functional components + hooks. |
| Language | TypeScript (strict) | Zero implicit `any` in models/services. |
| Data access | PnPjs **v3** | All list/library/search ops. |
| Identity/Graph | `MSGraphClientV3` | People search, photos, presence, Teams deep links. |
| Storage | SharePoint Lists + Libraries | SharePoint is system of record. |
| Node runtime | Node ≥ 22.14 < 23 (per `package.json` engines) | **See NFR-OPS-2** (CI/runtime alignment). |

### 7.2 Browser/device support
Edge (Chromium, primary), Chrome, Firefox, Safari (macOS), Mobile Safari/Chrome (responsive). IE11 **not supported**.

### 7.3 Platform constraints (lessons captured)
- **CON-1 (Hard):** SPFx static assets are served from the **Office 365 Public CDN** (`includeClientSideAssets: true`). The Public CDN with origin `*/ClientSideAssets` MUST be enabled or pages fail with `MIME type ('text/html') is not executable` / `Script error for ...Strings`. (See §16.)
- **CON-2 (Hard):** Bundled asset filenames MUST be **OPC-safe** (no spaces/special characters) or `.sppkg` upload is rejected. A build-time validator (`scripts/validate-sppkg-assets.mjs`) enforces this.
- **CON-3:** Custom chrome replaces native SharePoint chrome **on the Home page only** in Phase 1; other pages keep stock chrome until their sprint.
- **CON-4:** The SPFx Bottom placeholder is viewport-fixed; the footer MUST be re-parented into the page content flow to appear at the end of the page.

---

## 8. System Architecture

### 8.1 Logical architecture
```
┌──────────────────────────────────────────────────────────────┐
│                     SharePoint Online (M365)                    │
│                                                                │
│  ┌── khChrome (Application Customizer) ──────────────────────┐ │
│  │  HeaderBanner • TopNavigation • Utilities • Footer • CMS   │ │
│  └───────────────────────────────────────────────────────────┘ │
│  ┌── Web Parts (page canvas) ────────────────────────────────┐ │
│  │  khHome • khLibrary • khSme • khInsights                   │ │
│  └───────────────────────────────────────────────────────────┘ │
│  ┌── shared/ ────────────────────────────────────────────────┐ │
│  │  cms/ (framework) • services/ (PnPjs) • models • hooks •   │ │
│  │  context • components • theme/tokens • utils • constants   │ │
│  └───────────────────────────────────────────────────────────┘ │
│  ┌── Data (system of record) ────────────────────────────────┐ │
│  │  KnowledgeLibrary • KhEvents • KhSmeDirectory •            │ │
│  │  KhDocumentComments/Ratings • KhUserActivity •            │ │
│  │  KhDocumentEvents • Kh*Config (5 CMS lists)               │ │
│  └───────────────────────────────────────────────────────────┘ │
│  Microsoft Graph (photos/presence/Teams) • Search (managed props)│
└──────────────────────────────────────────────────────────────┘
```

### 8.2 Architectural principles
- **AP-1:** SharePoint is the only data store (compliance boundary, no external DB).
- **AP-2:** All visible content is config-driven; components hold no production copy — only seeded defaults.
- **AP-3:** Each page = one config list + one config service (extending `CmsService`) + one schema + one CMS panel.
- **AP-4:** Chrome and web parts render in **separate React trees**; Admin Mode state is bridged via `sessionStorage` + a `window` event (`adminModeBridge`).
- **AP-5:** Views are queries, not copies — every document surface is a filtered/sorted view over the single Knowledge Library.

---

## 9. Information Architecture & Data Model

### 9.1 Site
| Attribute | Value |
|---|---|
| Template | Modern Communication Site |
| Classification | Confidential |
| Theme | BAT navy primary + gold/amber accent; gradient hero |
| Site collection admins | ≥ 2 (business continuity) |

### 9.2 Top navigation (custom chrome)
`[BAT Logo]  HOME  LIBRARY  SME FINDER  INSIGHTS  EDIT` — Edit visible to Admins only.

### 9.3 Document Library — `KnowledgeLibrary`
**DR-LIB-1 (M):** Major + Minor versioning enabled. Default view = grid (cards); list view toggle available.

| Field | Internal name | Type | Required | Drives |
|---|---|---|---|---|
| Title | `Title` | Text | ✅ | Card title / "Document name" |
| Category | `Category` | Choice | ✅ | CATEGORIES filter; card tag |
| Content Type | `KhContentType` | Choice | ✅ | DOCUMENT TYPE filter; card subtitle |
| Capability | `Capability` | Choice | ✅ | CAPABILITIES filter; SME/Insights tabs |
| Market | `Market` | Choice | ✅ | MARKET filter; Insights "by Markets" |
| Author | `Author` (Created By) | Person | auto | Card avatar + name |
| Modified | `Modified` | DateTime | auto | Sort + relative time |
| Rating | `KhRating` | Number (agg.) | auto | Star average + count |
| Pinned | `KhPinned` | Yes/No | — | Library "Pinned" rail |
| Featured | `KhFeatured` | Yes/No | — | Home "Library Preview" |
| Notes | `KhNotes` | Multiline | — | Edit Properties form |

Supported file types & icon mapping: PDF (red), Word (blue), Excel (green), PowerPoint (orange), images (thumbnail), video `.mp4` (play overlay), generic fallback (grey). The generic icon is the **fallback renderer** so cards never show a broken icon state.

### 9.4 Content lists
**`KhEvents`** — `Title`, `KhEventDate` (✅), `KhLocation`, `KhDescription`, `KhRegistrationLink`, `KhThumbnail`. Default view filtered `KhEventDate >= Today`, ascending.

**`KhSmeDirectory`** — `Title` (name ✅), `KhDesignation` (✅), `KhDepartment` (✅), `KhMarket` (✅), `KhExpertise` (multi ✅), `KhEmail` (✅), `KhTeamsLink` (✅), `KhProfilePhoto`, `KhLocation`.

**Child/telemetry lists** — `KhDocumentComments`, `KhDocumentRatings`, `KhUserActivity`, `KhDocumentEvents` (telemetry feeding Insights).

### 9.5 CMS configuration lists (hybrid storage)
Common columns on all five: `Title`, `IsActive` (Yes/No), `ConfigJson` (multiline), built-in Modified/ModifiedBy, version history enabled.

| List | Service | Typed columns (beyond common) | `ConfigJson` holds |
|---|---|---|---|
| `KhChromeConfig` | `HeaderConfigService` | `LogoUrl`, `HeaderBackgroundUrl`, `SiteTitle`, `ClassificationLabel`, `FooterCopyright` | `navItems[]`, `footerLinks[]` |
| `KhHomeConfig` | `HomeConfigService` | hero, video, executive signature, SME-CTA fields | quick links, curated events/docs/tags/experts, section modes |
| `KhLibraryConfig` | `LibraryConfigService` | `PageIntro`, `DefaultViewMode`, `DefaultSort` | filters, latest-release mode, upload settings, bulk actions |
| `KhSmeConfig` | `SmeConfigService` | `PageIntro`, `AddProfileButtonVisible`, `DefaultCardVariant` | filters, recently-viewed, card buttons |
| `KhInsightsConfig` | `InsightsConfigService` | `PageIntro`, `DefaultDateRange` | KPI tiles, chart toggles, carousels |

**DR-CMS-1 (M):** All five config lists break permission inheritance: Admins = Full Control; Contributors & Readers = Read.
**DR-CMS-2 (M):** Each config list is seeded with one `IsActive = true` default record on provisioning.

---

## 10. Functional Requirements

> IDs grouped by area. Each is testable; see §21 for traceability. Figma states are detailed in Appendix A.

### 10.1 Global Chrome (`khChrome`)
| ID | Pri | Requirement | Acceptance criterion |
|---|---|---|---|
| FR-CHR-1 | M | Render a custom header banner (logo centered, primary nav, utility links) via Application Customizer. | Header appears on Home with HOME/LIBRARY/SME FINDER/INSIGHTS + Edit. |
| FR-CHR-2 | M | Hide native SharePoint site header + hub nav where custom chrome is active (Home, Phase 1). | Native chrome not visible on Home; stock chrome remains on other pages. |
| FR-CHR-3 | M | Secondary bar shows site title "BAT Knowledge Hub" + "Confidential" classification badge. | Both visible per Figma. |
| FR-CHR-4 | M | Utility links (Follow / Site access) resolve to working SharePoint URLs (not stubs). | Clicking navigates to the correct `_layouts` pages. |
| FR-CHR-5 | M | Render a footer in the **page content flow** (not viewport-fixed) at page end. | Footer sits after page content; repositions correctly after scroll/route change. |
| FR-CHR-6 | M | Footer copyright text = "© 2026 Knowledge Hub. All rights reserved." | Exact string renders. |
| FR-CHR-7 | M | Responsive nav collapses to a hamburger at ≤ 768px, preserving active-state + Edit. | Mobile menu exposes all nav items + Edit (admins). |
| FR-CHR-8 | M | Logo & header background are CMS-overridable (`LogoUrl`, `HeaderBackgroundUrl`); bundled assets are fallbacks. | Setting URLs in CMS overrides bundled assets without redeploy. |
| FR-CHR-9 | S | Nav item URLs support full URLs, tenant-root, and web-relative paths (no 404 from path concatenation). | Each nav item resolves correctly on the target tenant/site. |

### 10.2 Home page (`khHome`)
| ID | Pri | Requirement | Acceptance criterion |
|---|---|---|---|
| FR-HOM-1 | M | Hero banner: title, rich description, executive signature block, background image — all CMS-driven. | Matches Figma; edits via Home CMS persist. |
| FR-HOM-2 | M | Featured video card ("Q2 2026 Hub Orientation") with "WATCH VIDEO" opening a modal player. | Modal opens/plays from `KhVideoUrl`. |
| FR-HOM-3 | M | Quick Links grid: 4 tiles (Launch Plans, Best Practices, Strategic Guidance, Case Study) with label, color, file count, target URL. | Tiles render from config; file counts reflect library. |
| FR-HOM-4 | M | Upcoming Events carousel: date-badge cards sorted ascending by `KhEventDate`, "Add to Calendar", pagination, "See all". | Events show future-first; calendar link generated; no duplication. |
| FR-HOM-5 | M | "Add Event" action visible **only to Admins** (per dev note), opens create form incl. thumbnail upload. | Reader/Contributor do not see Add Event per config; admins create events. |
| FR-HOM-6 | M | Home document listings show **files only — no folders** (per dev note). | Folder items excluded from Home document surfaces. |
| FR-HOM-7 | S | Library Preview section: curated (`KhFeaturedDocuments`) else auto (`KhFeatured = Yes`). | Mode switch honored. |
| FR-HOM-8 | S | Populars: "Most Viewed" ranked list + Trending Tags. | Ranking derives from telemetry. |
| FR-HOM-9 | M | Top Experts strip with capability tabs (All Capabilities + per-capability) and Email/Teams actions. | Tab filter works; cards paginate. |
| FR-HOM-10 | M | SME Finder CTA card ("FIND AN EXPERT") links to SME Finder. | CTA navigates to `KhSme`. |

### 10.3 Library page (`khLibrary`)
| ID | Pri | Requirement | Acceptance criterion |
|---|---|---|---|
| FR-LIB-1 | M | "All Documents" grid/list toggle over `KnowledgeLibrary`. | Both views render; toggle persists per session. |
| FR-LIB-2 | M | Search bar + filter groups: CATEGORIES, DOCUMENT TYPE, MARKET, CAPABILITIES, DATE; active filters shown as removable chips + "Clear all". | Filters re-render grid in place (no separate results page). |
| FR-LIB-3 | M | Sort options: Date (Newest/Oldest), Modified (Latest/Oldest), Alphabetical (A–Z/Z–A). | All six sorts apply correctly. |
| FR-LIB-4 | M | "Create or Upload" is **role-aware** (per dev note): Admin = Create folder + Files + Folder upload; Contributor = Files upload; Reader = no button. | Button options match role. |
| FR-LIB-5 | M | Latest Release carousel (curated/auto mode). | Mode honored; carousel paginates. |
| FR-LIB-6 | M | Pinned rail (`KhPinned`) and Last Viewed rail (from `KhUserActivity`), each with "See all". | Rails populate; "See all" expands. |
| FR-LIB-7 | M | Document Detail Panel (right slide-in): thumbnail, Properties, Document Rating (stars + count), Activity (comments + reply), Version history (current + prior + "Expand more"). | Panel overlays in place; all sections render. |
| FR-LIB-8 | M | Edit Properties (inline in panel): Document name, Category, Content type, Capabilities, Market, Notes/Comments + Save/Cancel. | Edits persist to library item. |
| FR-LIB-9 | S | Document preview overlay (Office/PDF) alongside the detail panel. | Preview opens for supported types. |
| FR-LIB-10 | M | Contextual action bar on selection — 1 item: Copy Link, Edit Properties, Download, Delete, Move to, Copy to, Details; 2+ items: Edit Properties, Download, Delete, Move to, Copy to, Details (bulk). | Action bar matches selection count per Figma. |
| FR-LIB-11 | M | Ratings (1–5) aggregate to `KhRating`; comments persist to `KhDocumentComments`. | Average + count update; comments thread renders. |

### 10.4 SME Finder page (`khSme`)
| ID | Pri | Requirement | Acceptance criterion |
|---|---|---|---|
| FR-SME-1 | M | Profile card grid (3-col) from `KhSmeDirectory` with avatar, name, designation, location, expertise chips, Email/Teams. | Cards match Figma. |
| FR-SME-2 | M | Search + filters: ROLE, EXPERTISE, MARKET, DRBU, CATEGORIES with chips + "Clear all". | Filters re-query in place. |
| FR-SME-3 | M | "ADD PROFILE" visible **only to Admins** (per dev note); opens create modal/panel. | Reader/Contributor do not see it (per config). |
| FR-SME-4 | M | Profile CRUD: Add, Edit, Delete (delete = Admin/Owner, via confirm dialog). | Records created/updated/removed; no silent delete. |
| FR-SME-5 | M | Email button → mailto/Outlook compose; Teams button → Teams chat deep link. | Deep links open correctly. |
| FR-SME-6 | M | Contextual action bar — 1 selected: Copy Profile Link, Email, Edit, Delete, Details; 2+ selected: Email, Delete, Details. | Matches Figma; Edit/Copy hidden on multi-select. |
| FR-SME-7 | M | Recently Viewed rail (visibility + max items configurable). | Rail populates from activity. |

### 10.5 Insights page (`khInsights`)
| ID | Pri | Requirement | Acceptance criterion |
|---|---|---|---|
| FR-INS-1 | M | KPI tiles: Active Users, Total Views, Total Documents, Total Downloads. | Values compute from telemetry. |
| FR-INS-2 | M | Date-range filter: All Time, Today, Last 7/15/30 days, Select a duration (start/end). | Filter recalculates all widgets. |
| FR-INS-3 | M | "Documents by Categories" pie chart with %s. | Reflects category distribution. |
| FR-INS-4 | M | "Document by Markets" bar chart (EMEA/APAC/LATAM/NA/AMER). | Reflects market distribution. |
| FR-INS-5 | M | Carousels: Top Download Document, Highest Rating Documents, Top Contributors — each with "See all". | Carousels render + expand. |
| FR-INS-6 | M | Telemetry writes to `KhDocumentEvents`/`KhUserActivity` on view/download/rate. | Events recorded and aggregated. |

---

## 11. Admin Mode & Shared CMS Framework

### 11.1 Framework (Sprint 1.5 — built before any page CMS)
| ID | Pri | Requirement |
|---|---|---|
| FR-CMS-1 | M | `CmsContext` tracks edit mode, dirty fields, save/error state, pending changes. |
| FR-CMS-2 | M | `CmsService` abstract base: `getConfig()`, `updateConfig()`, `canEditConfig()`, caching, hybrid storage (typed cols + `ConfigJson`). |
| FR-CMS-3 | M | `ICmsSchema` types: each page declares its editable surface as sections + fields + field types. |
| FR-CMS-4 | M | `permissionCheck` via `list.effectiveBasePermissions` (cached) gates every Edit affordance. |
| FR-CMS-5 | M | `useCmsConfig` hook returns `{ config, save, isDirty, isSaving, canEdit }`. |
| FR-CMS-6 | M | `CmsEditorShell` (right slide-out, full height) + `CmsEditButton` + `CmsInlineToolbar` + unsaved-changes confirm. |
| FR-CMS-7 | M | Field registry: Text, RichText, Url, Toggle, ColorPicker, ImagePicker (upload to Site Assets), SortableList, NavItemList, QuickLinkTile, Document/Event/SME pickers. |
| FR-CMS-8 | S | Every CMS panel includes "Reset to defaults". |
| FR-CMS-9 | M | Save & Publish writes synchronously, shows success toast, re-renders page; other users see change on next load (no live cross-user sync v1). |

### 11.2 Admin Mode behavior
- **FR-AM-1 (M):** Two-step activation — (1) click "Edit" in nav → `isAdminMode = true`; (2) per-page Edit buttons appear → open that page's CMS panel.
- **FR-AM-2 (M):** Admin Mode is a **state overlay** on the live page (WYSIWYG) — no separate admin URL.
- **FR-AM-3 (M):** Admin Mode state is bridged across the chrome and web-part React trees via `sessionStorage` + a `window` event.
- **FR-AM-4 (M):** Destructive actions (Delete Event/SME/Document) route through `ConfirmDialog`.

---

## 12. Document Lifecycle, Versioning & Search

| ID | Pri | Requirement |
|---|---|---|
| FR-DOC-1 | M | Upload → metadata capture (required: Category, Content Type, Capability, Market) → governed storage. |
| FR-DOC-2 | M | Major + Minor versioning with full history view and rollback from the Detail Panel. |
| FR-DOC-3 | S | Check-out recommended for Contributor-edited documents to prevent overwrite conflicts. |
| FR-SCH-1 | M | Promote `Category`, `Capability`, `Market` as **managed properties** in the Search schema (filters depend on them). |
| FR-SCH-2 | M | Library search + filters operate via PnPjs/Search (CAML/OData), re-rendering results in place. |

---

## 13. Non-Functional Requirements (NFR)

### 13.1 Performance
- **NFR-PERF-1 (M):** Custom chrome first paint < **500 ms** on a warm page load.
- **NFR-PERF-2 (S):** CMS editor panel opens in < **300 ms**.
- **NFR-PERF-3 (M):** List/library queries use batching, server-side filtering/paging; no client-side full-list scans on large libraries.

### 13.2 Accessibility
- **NFR-A11Y-1 (M):** WCAG 2.1 AA — keyboard operability, focus management (panels/modals), color contrast on BAT navy/gold, ARIA roles/labels.
- **NFR-A11Y-2 (S):** Automated axe-core checks integrated into QA.

### 13.3 Responsive
- **NFR-RWD-1 (M):** Verified layouts at **1920, 1366, 1024, 768, 375** px (Figma breakpoints 1536/1280/1024/768/375).

### 13.4 Security & compliance
- **NFR-SEC-1 (M):** All data within the M365 compliance boundary (residency, retention, DLP, eDiscovery) — no external store.
- **NFR-SEC-2 (M):** Authorization enforced by native SharePoint permissions; client gating is UX only.
- **NFR-SEC-3 (M):** No secrets in source; `.sppkg` and build artifacts excluded from VCS via `.gitignore`.
- **NFR-SEC-4 (S):** `requiresCustomScript: false` on all components.

### 13.5 Reliability & maintainability
- **NFR-MNT-1 (M):** Strict TypeScript; zero `any` in models/services.
- **NFR-MNT-2 (M):** ESLint clean (`--max-warnings 0`) as a CI gate.
- **NFR-MNT-3 (S):** Components hold no production copy — content lives in config lists.

### 13.6 Operations (deployment-derived)
- **NFR-OPS-1 (M):** Office 365 **Public CDN** enabled with origin `*/ClientSideAssets` (else SPFx assets 404 as HTML). (§16)
- **NFR-OPS-2 (S):** Align Node runtime between local/CI and `package.json` engines (current mismatch: CI Node 20 vs engines ≥ 22.14) to prevent build drift.
- **NFR-OPS-3 (M):** Bundled asset filenames OPC-safe; enforced by `validate-sppkg-assets.mjs` pre/post package.
- **NFR-OPS-4 (M):** `.sppkg` produced only on `main`/`develop` builds; uploaded artifact is the **inner `.sppkg`**, never the CI ZIP wrapper.

---

## 14. SPFx Solution Structure & Component Inventory

### 14.1 Bundles (`config/config.json`)
- Application Customizer: **khChrome**
- Web parts: **khHome, khLibrary, khSme, khInsights**

### 14.2 Folder structure (target)
```
spfx/src/
├── extensions/khChrome/        # header, footer, chrome CMS, utils
├── webparts/
│   ├── khHome/                 # hero, quick links, events, top experts, home CMS
│   ├── khLibrary/              # grid/list, filters, detail panel, library CMS
│   ├── khSme/                  # cards, filters, profile CRUD, sme CMS
│   └── khInsights/             # KPI, charts, carousels, insights CMS
└── shared/
    ├── cms/                    # framework: context, service base, editor shell, fields
    ├── services/               # PnPjs services (Document, Sme, Events, *Config, Graph, ...)
    ├── models/ hooks/ context/ components/ theme/ utils/ constants/ stores/
```

### 14.3 Build status snapshot (baseline)
| Area | Status |
|---|---|
| Shared layer (models/services/components/hooks/theme) | Implemented |
| Shared CMS framework | Implemented (tests/runbook pending — see §18) |
| khChrome (header/footer/CMS/admin mode/mobile) | Implemented |
| khHome (hero/quick links/events/top experts + CMS) | Implemented; Library-Preview/Popular/Featured placeholders pending |
| khLibrary / khSme / khInsights | Scaffold — to be implemented in Sprints 3–6 |

---

## 15. DevOps: Git, CI/CD & Environments

### 15.1 Branching
- `main` — production, always deployable, tagged releases.
- `develop` — integration; feature branches merge here first.
- `feature/*`, `fix/*` — short-lived; PR into `develop`.
- **OPS-1 (M):** No direct pushes to `main`; changes flow via PR (feature → develop → main). Protected branches.

### 15.2 CI pipeline (`.github/workflows/build.yml`)
Trigger on push to `main`/`develop`/`feature/**` and PRs to `main`/`develop`:
`npm ci` → **lint** → **test (coverage)** → **build** → **package** (`.sppkg`, only on `main`/`develop`) → upload artifact.

- **OPS-2 (M):** Lint and test are blocking gates.
- **OPS-3 (S):** Coverage thresholds enforced in `jest.config.json`; raise toward the ≥ 70% target over Sprints (current global threshold is interim).
- **OPS-4 (M):** `.sppkg` is a build artifact (git-ignored); released via App Catalog, not committed.

### 15.3 Environments
| Env | SharePoint site | Purpose |
|---|---|---|
| Dev/workbench | `_layouts/15/workbench.aspx` | Component dev (chrome only shows on real Home). |
| Staging | `…/sites/BATStaging` | UAT / integration verification. |
| Production | BAT Knowledge Hub site | Go-live. |

---

## 16. Deployment & Operations Runbook

> This section captures the **must-do operational steps** learned during deployment. Treat as mandatory release procedure.

### 16.1 One-time tenant setup — enable Public CDN (OPS-CDN, Must)
Run in **Windows PowerShell 5.1** as SharePoint/Global Admin (any working directory):
```powershell
Install-Module -Name Microsoft.Online.SharePoint.PowerShell -Scope CurrentUser -Force -AllowClobber
Import-Module Microsoft.Online.SharePoint.PowerShell
Connect-SPOService -Url "https://<tenant>-admin.sharepoint.com"

Set-SPOTenantCdnEnabled -CdnType Public -Enable $true
Add-SPOTenantCdnOrigin  -CdnType Public -OriginUrl "*/ClientSideAssets"
Get-SPOTenantCdnEnabled -CdnType Public      # expect: True
Get-SPOTenantCdnOrigins -CdnType Public      # expect: */ClientSideAssets
```
> Notes: parameter is `-Enable` (not `-EnableCdn`); `Set-SPOTenant -EnablePublicCDN` is deprecated. Allow **15–30 min** propagation.

### 16.2 Build the package
```powershell
cd spfx
npm ci
npm run package    # validates OPC-safe assets, builds production, emits .sppkg
```
Output: `spfx/sharepoint/solution/*.sppkg`.

### 16.3 Release to App Catalog
1. Open **tenant App Catalog** → **Apps for SharePoint**.
2. Upload the **inner `.sppkg`** (not the CI artifact ZIP). On replace, choose **Replace**.
3. Complete the **Deploy / trust** dialog; choose "make available to all sites" (or deploy explicitly).
4. Verify `ClientSideAssets` (open `…/<appcatalog>/ClientSideAssets/Forms/AllItems.aspx`) contains the `kh-*` JS + `*Strings_*` files. (The library is often hidden from Site contents — use the direct URL.)

### 16.4 Install on the target site
1. Target site → **Site contents → New → App** → add **bat-knowledge-hub**.
2. Open **Home.aspx**; add the **khHome** web part to the canvas; remove broken stock web parts if any.
3. Hard refresh (Ctrl+Shift+R) / InPrivate.

### 16.5 Troubleshooting matrix (observed symptoms)
| Symptom | Root cause | Fix |
|---|---|---|
| `MIME type ('text/html') is not executable` / `Script error for …Strings` | Public CDN not enabled / asset not served | §16.1 enable CDN; wait; re-check ClientSideAssets |
| `.sppkg` upload rejected (invalid package) | CI ZIP uploaded, or OPC-invalid asset name | Upload inner `.sppkg`; rename assets kebab-case |
| ClientSideAssets "missing" in Site contents | Library hidden by default | Use direct `ClientSideAssets` URL; not an error by itself |
| App valid in catalog but page blank | App not installed on site / web part not added | §16.4 install + add web part |
| Footer fixed to viewport | Bottom placeholder is viewport-fixed | Re-parent footer into page content flow (implemented) |

### 16.6 Version bump (cache-bust)
If a redeploy doesn't take effect, bump `version` in `config/package-solution.json`, rebuild, re-upload.

---

## 17. Provisioning Requirements

Provisioning is scripted (PnP PowerShell), idempotent, and ordered:

| Script | Provisions |
|---|---|
| `01-site-setup` | Site title, classification, BAT theme |
| `02-knowledge-library` | `KnowledgeLibrary` + metadata cols + major/minor versioning + views/indexes |
| `03-lists` | Events, SME, Home config, comments, ratings, activity, doc-events |
| `04-permissions` | KH-Admins / Contributors / Readers + permission levels |
| `05-cms-config-lists` | `KhChromeConfig`, `KhLibraryConfig`, `KhSmeConfig`, `KhInsightsConfig` + Home CMS cols |
| `06-cms-config-permissions` | Break inheritance: Admins = Full Control, others = Read |
| `07-cms-config-seed` | Seed one `IsActive=true` default per config list |
| `08-sme-directory-seed` | Seed SME records (Top Experts) |

- **OPS-PROV-1 (M):** Promote `Category`, `Capability`, `Market` as managed properties post-provisioning (manual step documented).
- **OPS-PROV-2 (M):** Scripts MUST be re-runnable without duplicating columns/items.

---

## 18. Quality Assurance & Test Strategy

| ID | Pri | Requirement |
|---|---|---|
| QA-1 | M | Unit tests (Jest + RTL) for services, shared components, CMS framework, field components, and web-part utilities. |
| QA-2 | M | Lint + tests are CI gates; build must be green before merge to `develop`/`main`. |
| QA-3 | S | Coverage ramps to **≥ 70%** by Sprint 8 (interim threshold enforced now). |
| QA-4 | M | Permission-matrix QA: verify Admin/Contributor/Reader affordances on every page. |
| QA-5 | M | Responsive QA at 1920/1366/1024/768/375. |
| QA-6 | S | Accessibility audit (axe-core) — WCAG 2.1 AA. |
| QA-7 | M | Deployment smoke test on Staging before production (chrome paints, web parts load with HTTP 200 from CDN, no console errors). |
| QA-8 | S | Pixel-diff against Figma per section before sign-off. |

---

## 19. Acceptance Criteria & Definition of Done

**Per requirement:** acceptance criteria in §10–§12 met; covered by automated or documented manual test (§21).

**Per page/feature DoD:**
- Renders from live SharePoint data (no hard-coded production content).
- CMS round-trip (edit → save → re-render → persists) works for Admins; no edit affordance for Reader/Contributor.
- Responsive at all five breakpoints; no console errors; lint + build + tests green.
- Permission matrix verified; destructive actions confirm-guarded.
- `.sppkg` smoke-tested on Staging before promotion.

**Release DoD (v1.0.0):**
- All Phase-1 pages implemented and signed off; provisioning scripts executed on production; CDN enabled; documentation (admin/user/runbook) delivered; tagged release on `main`.

---

## 20. Risks, Assumptions, Dependencies & Constraints (RAID)

### 20.1 Risks
| ID | Risk | Impact | Likelihood | Mitigation |
|---|---|---|---|---|
| R-1 | Public CDN not enabled on tenant | High (site broken) | Medium | Pre-flight check §16.1; document as release gate. |
| R-2 | Node/CI runtime drift | Medium | Medium | Align versions (NFR-OPS-2). |
| R-3 | Low test coverage at scale | Medium | Medium | Ramp coverage; CMS/util tests prioritized. |
| R-4 | Figma scope creep (pixel-perfect across breakpoints) | Medium | Medium | Section-by-section delivery + pixel-diff gate. |
| R-5 | Large library performance | Medium | Low | Server-side paging/filtering; managed properties. |
| R-6 | Asset filenames with spaces break packaging | Low | Medium | `validate-sppkg-assets.mjs` gate. |

### 20.2 Assumptions
Tenant licensing supports SharePoint Online + (recommended) Business Premium; admins available for tenant-level config; Figma is the authoritative design source; English-only (Phase 1).

### 20.3 Dependencies
SharePoint Online availability; App Catalog access; Microsoft Graph permissions for people/photos/presence; PnP PowerShell for provisioning.

### 20.4 Constraints
SPFx 1.23.1 pinned; React 17; no external DB/hosting; IE11 unsupported; chrome Home-only in Phase 1.

---

## 21. Requirements Traceability Matrix

| Req area | Source (Figma/PROJECT.md) | Implementing component(s) | Config list | Verification |
|---|---|---|---|---|
| FR-CHR-* | Header/footer mockups; PROJECT §3 | `khChrome/*`, `HeaderConfigService` | `KhChromeConfig` | QA-4/5/7 |
| FR-HOM-* | Home mockup + dev notes | `khHome/*`, `HomeConfigService` | `KhHomeConfig` | QA-4/5/8 |
| FR-LIB-* | Library mockups + detail/edit/preview frames + dev notes | `khLibrary/*`, `DocumentService` | `KhLibraryConfig` | QA-4/5/8 |
| FR-SME-* | SME Finder mockups + action-bar/dev-note frames | `khSme/*`, `SmeService`, `GraphService` | `KhSmeConfig` | QA-4/5 |
| FR-INS-* | Insights mockup + date-filter frame | `khInsights/*`, `AnalyticsService` | `KhInsightsConfig` | QA-5/6 |
| FR-CMS-*/AM-* | PROJECT §7 | `shared/cms/*`, `adminModeBridge` | all `Kh*Config` | QA-1/4 |
| FR-DOC-*/SCH-* | PROJECT §9–11 | `DocumentService`, Search schema | — | QA-1/7 |
| NFR-OPS-* | Deployment sessions | CI, `validate-sppkg-assets.mjs`, CDN | — | QA-7 |

---

## 22. Roadmap & Release Plan

| Sprint | Deliverable | CMS |
|---|---|---|
| 1 | Foundation: scaffold, provisioning, shared layer, CI/CD | — |
| 1.5 | Shared CMS framework | Framework |
| 2 (P1) | Global Chrome (header/footer) | Chrome CMS |
| 2 (P2) | Home page | Home CMS |
| 3 | Knowledge Library — core (grid/list, search, filters, upload, rails) | Library CMS |
| 4 | Library — deep (detail panel, metadata edit, versions, ratings, comments) | inline |
| 5 | SME Finder (search/filter, profile CRUD, recently viewed) | SME CMS |
| 6 | Insights (KPIs, charts, carousels, telemetry) | Insights CMS |
| 7 | Notifications (Power Automate) + NFR polish (a11y, responsive, perf) + "Reset to defaults" | cross-page |
| 8 | QA, ≥70% coverage, docs, `v1.0.0` release, go-live | — |

---

## Appendix A — Figma-Derived UI States

**Chrome:** centered BAT logo; nav HOME/LIBRARY/SME FINDER/INSIGHTS + Edit; site title + "Confidential" badge; utilities (search/bell/settings/help/profile are stock); footer "© 2026 Knowledge Hub. All rights reserved." on navy.

**Home:** hero "Welcome to BAT Knowledge Hub" + paragraph + executive signature (Regional Executive Director); video card "Q2 2026 Hub Orientation" + WATCH VIDEO; Quick Links (Launch Plans / Best Practices / Strategic Guidance / Case Study, with file counts); Upcoming Events (date badges e.g. JUN 20 / JUL 16 / JUL 17, ADD TO CALENDAR, See all, pagination); Library section (Sort by, card grid, See all); Populars (Most Viewed ranked 1–7 + Trending Tags); Top Experts (capability tabs + cards + Email/Teams + pagination); SME Finder CTA (FIND AN EXPERT).

**Library:** CREATE OR UPLOAD; Latest Release carousel; All Documents grid/list toggle; search + filters (CATEGORIES, DOCUMENT TYPE, MARKET, CAPABILITIES, DATE) + chips + Clear all; sort DATE (NEWEST); Pinned + Last Viewed rails (See all); Detail Panel (thumbnail, Properties + Edit all, Document Rating 4.9/stars/24 ratings, Activity with replies, Version V3.4 Final Current / V3.3 / V3.2 / Expand more); Edit Properties form (Document name, Category, Content type, Capabilities, Market, Notes/Comments, SAVE/CANCEL); preview overlay (e.g., Q1 Launch Plans.docx); action bar — 1 selected (Copy Link, Edit Properties, Download, Delete, Move to, Copy to, Details), 2+ selected (bulk Edit/Download/Delete/Move/Copy, Details).

**SME Finder:** ADD PROFILE (admin); search + filters (ROLE, EXPERTISE, MARKET, DRBU, CATEGORIES) + chips + Clear all; cards (e.g., Michael Chen, Market Expansion Director, Singapore; expertise: Market Entry/Partnership/Strategy/Business Development; EMAIL/TEAMS); Recently Viewed rail (See all); action bar — 1 selected (Copy Profile Link, Email, Edit, Delete, Details), 2+ selected (Email, Delete, Details).

**Insights:** Insights & Analytics; Filter LAST 7 DAYS (All Time / Today / Last 7/15/30 days / Select a duration with start–end day/month/year, APPLY/CLEAR); KPI tiles (Active Users 842, Total Views 16,750, Total Documents 145, Total Downloads 4,650); Documents by Categories pie (Strategic Guidance ~30.1%, Launch Plans ~34.5%, Best Practices ~35.4%); Document by Markets bar (EMEA/APAC/LATAM/NA/AMER); carousels Top Download Document, Highest Rating Documents, Top Contributors (See all).

---

## Appendix B — Figma Developer Notes (Authoritative)

These dev-note callouts from the mockups are binding requirements:

1. **"Add Profile" button only shown to Admin** → FR-SME-3.
2. **"Create or Upload" dropdown is role-based** → FR-LIB-4:
   - Admin: Create folder · Files upload · Folder upload
   - Contributor: Files upload
   - Viewer (Reader): no button (read-only)
3. **Sorting options** → FR-LIB-3: Date (Newest/Oldest), Modified (Latest/Oldest), Alphabetical (A–Z / Z–A).
4. **Events** → FR-HOM-4: include Calendar of GCE-APMEA Forum and Best Practice Sharing; ensure smooth synchronization with **no duplication** of events in the calendar.
5. **Homepage document listing: files only, no folder display** → FR-HOM-6.
6. **Date filter component** → FR-INS-2: All Time / Today / Last 7 / Last 15 / Last 30 / Select a duration (start & end date pickers).
7. **Action bars** vary by selection count (1 vs 2+) on both Library and SME Finder → FR-LIB-10, FR-SME-6.

---

*End of baseline. Change control: any modification requires a versioned update to this document and sponsor/architect sign-off (§5, §4.3).*
