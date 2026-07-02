# Phase 3 — Project Folder Structure

Grounded in SRS §14.2 and adapted for the **Tailwind (no SCSS)** architecture (doc 03); greenfield build target (F-1/D-8). Modularity rules enforced by tooling (doc 02 §8): import direction `components → hooks → services → models/constants/utils` (FS-5); `shared/` imports no feature code and **features import only `shared/`, never sibling features** (FS-4); `components/ui/**` are pure — no models/services (FS-6); no cycles, verified by `dependency-cruiser` in CI (FS-7).

```
bat-knowledge-hub/
├── spfx/                                  # The SPFx solution (all frontend)
│   ├── config/                            # SPFx + build config
│   │   ├── config.json                    # Bundles: khChrome + khHome/khLibrary/khSme/khInsights
│   │   ├── package-solution.json          # .sppkg metadata, version (cache-bust)
│   │   ├── serve.json                     # Local workbench serve
│   │   ├── tailwind.preset.js             # ★ Single source of design tokens (doc 03 §6)
│   │   └── postcss.config.js              # ★ Tailwind + autoprefixer for the Heft webpack chain
│   ├── heft.json / .heft/                 # ★ Heft config incl. webpack customization for postcss-loader
│   ├── gulpfile.js                        # ❌ MUST NOT exist / not used (Heft only)
│   ├── src/
│   │   ├── extensions/
│   │   │   └── khChrome/                   # Application Customizer: header, nav, footer, chrome CMS, admin mode
│   │   │       ├── KhChromeApplicationCustomizer.ts
│   │   │       ├── components/             # TopChrome, HeaderBanner, PrimaryNav, Utilities, BottomChrome
│   │   │       ├── cms/                    # chromeCmsSchema.ts, ChromeCmsPanel
│   │   │       ├── tailwind.config.js      # extends preset; content = khChrome + shared
│   │   │       └── loc/                    # localized strings
│   │   ├── webparts/
│   │   │   ├── khHome/
│   │   │   │   ├── KhHomeWebPart.ts
│   │   │   │   ├── components/             # Hero, FeaturedVideo, QuickLinks, UpcomingEvents,
│   │   │   │   │                           #   LibraryPreview, Populars, TopExperts, SmeFinderCta
│   │   │   │   ├── cms/                    # homeCmsSchema.ts, HomeCmsPanel
│   │   │   │   ├── hooks/                  # useHomeConfig, useHomeEvents, useTopExperts
│   │   │   │   └── tailwind.config.js
│   │   │   ├── khLibrary/
│   │   │   │   ├── KhLibraryWebPart.ts
│   │   │   │   ├── components/             # LibraryToolbar(CreateOrUpload), LatestRelease,
│   │   │   │   │                           #   DocumentGrid, DocumentList, SearchFilterBar,
│   │   │   │   │                           #   DocumentDetailPanel, DocumentPreview,
│   │   │   │   │                           #   SelectionActionBar, PinnedRail, LastViewedRail,
│   │   │   │   │                           #   UploadModal, EditPropertiesForm
│   │   │   │   ├── cms/                    # libraryCmsSchema.ts, LibraryCmsPanel
│   │   │   │   ├── hooks/                  # useDocuments, useDocumentFilters, useSelection,
│   │   │   │   │                           #   useRatings, useComments, useVersions, useUpload
│   │   │   │   └── tailwind.config.js
│   │   │   ├── khSme/
│   │   │   │   ├── KhSmeWebPart.ts
│   │   │   │   ├── components/             # SmeToolbar(AddProfile), SmeGrid, SmeCard,
│   │   │   │   │                           #   SmeFilters, ProfileFormPanel, RecentlyViewedRail,
│   │   │   │   │                           #   SelectionActionBar (shared)
│   │   │   │   ├── cms/                    # smeCmsSchema.ts, SmeCmsPanel
│   │   │   │   ├── hooks/                  # useSmeDirectory, useSmeFilters
│   │   │   │   └── tailwind.config.js
│   │   │   └── khInsights/
│   │   │       ├── KhInsightsWebPart.ts
│   │   │       ├── components/             # InsightsHero, KpiTile, CategoryPie, MarketBar,
│   │   │       │                           #   DateRangeFilter, InsightsCarousel
│   │   │       ├── cms/                    # insightsCmsSchema.ts, InsightsCmsPanel
│   │   │       ├── hooks/                  # useAnalytics, useDateRange
│   │   │       └── tailwind.config.js
│   │   └── shared/                         # Reused by ≥2 bundles (FS-1). Imports NOTHING from features (FS-4).
│   │       ├── styles/
│   │       │   ├── tailwind.css            # ★ @import kh-reset; @tailwind components/utilities
│   │       │   └── kh-reset.css            # ★ scoped reset replacing Preflight (doc 03 §2)
│   │       ├── theme/
│   │       │   ├── tokens.ts               # ★ TS re-export of tokens (charts/SVG/Fluent)
│   │       │   └── batFluentTheme.ts       # Fluent theme built from tokens (thin Fluent surface)
│   │       ├── components/                 # Two tiers, boundary-enforced (FS-6). All Storybook'd (doc 05)
│   │       │   ├── ui/                      # PURE primitives — import tokens/utils ONLY (no models, no services)
│   │       │   │   ├── inputs/              #   Button SearchInput Input Checkbox Toggle Radio Dropdown DropdownMenu
│   │       │   │   ├── overlays/            #   Modal SlideOverPanel ConfirmDialog Tooltip Toast
│   │       │   │   ├── data-display/        #   Card Tag Chip Avatar UserBadge StarRating Tabs Carousel Pagination FileTypeIcon
│   │       │   │   └── feedback/            #   EmptyState ErrorState Skeleton* Spinner  (states kit, R-7/G-7)
│   │       │   └── composite/               # domain-aware (MAY import models/hooks); build on ui/*
│   │       │                                #   DocumentCard SmeCard KpiTile QuickLinkTile RailSection
│   │       │                                #   SelectionActionBar PageHeader FilterDropdown FilterChips
│   │       │                                #   SortDropdown DateRangeDropdown PermissionGate
│   │       ├── services/                   # All PnPjs/Graph classes → typed models. Grouped by concern
│   │       │   ├── integration/            #   pnpFactory.ts (spfi from SPFx ctx)  GraphService  SearchService
│   │       │   ├── data/                    #   DocumentService EventsService SmeService RatingsService
│   │       │   │                            #     CommentsService VersionService AnalyticsService UserActivityService
│   │       │   ├── config/                  #   CmsService (abstract base) + Header/Home/Library/Sme/InsightsConfigService
│   │       │   └── security/                #   permissions.ts (effectiveBasePermissions, cached)
│   │       ├── cms/                        # CMS *React framework* ONLY (FR-CMS-1..9). Depends DOWN → services (no cycle, D1)
│   │       │   ├── CmsContext.tsx           #   edit-mode / dirty / save state
│   │       │   ├── CmsEditorShell.tsx  CmsEditButton.tsx  CmsInlineToolbar.tsx
│   │       │   ├── fields/                  #   Text RichText Url Toggle ColorPicker ImagePicker SortableList
│   │       │   │                            #     NavItemList QuickLinkTile Event/Sme/Document pickers Choice
│   │       │   ├── hooks/                   #   useCmsConfig (framework hook lives WITH its framework)
│   │       │   ├── types.ts                 #   ICmsSchema ICmsField ICmsSection
│   │       │   └── adminMode/               #   adminModeBridge.ts + useAdminMode.ts (co-located, AP-4)
│   │       ├── hooks/                      # cross-cutting hooks: useAsync/queryClient useMediaQuery
│   │       │                               #   useDebounce useSessionState usePermissions useCanEditConfig
│   │       ├── context/                    # AppContext (SPFx ctx + service DI, SP-4)  ToastContext (+ useToast)
│   │       ├── models/                     # IDocument ISmeProfile IEvent IComment IRating IVersion IQuickLink INavItem IKpi I*Config
│   │       ├── constants/                  # fields.ts (internal names) lists.ts routes.ts fileTypes.ts filters.ts limits.ts
│   │       ├── utils/                      # cn.ts(clsx) date.ts(relative/ICS) format.ts url.ts(FR-CHR-9) logger.ts guards.ts teamsLink.ts
│   │       ├── icons/                      # single icon source + Office file-type icons
│   │       └── assets/                     # bundled fallbacks (logo, header bg, textures) — OPC-safe names
│   ├── .storybook/                        # Storybook config (pixel-diff surface, DS-4)
│   ├── scripts/                           # validate-sppkg-assets.mjs, scss-guard, inline-style-guard
│   ├── .dependency-cruiser.js             # ★ boundary/cycle rules (FS-4/5/6/7) — CI gate
│   ├── jest.config.json  .eslintrc / eslint.config.mjs
│   ├── package.json  package-lock.json  tsconfig.json
│   └── sharepoint/solution/*.sppkg        # build artifact (git-ignored)
├── provisioning/                          # PnP PowerShell (built + run in S0 Ops track; greenfield backend)
│   └── 01..08-*.ps1
├── docs/                                  # sprint-plan, git-strategy, runbook, this planning pack (or /planning)
├── .github/workflows/build.yml            # CI: npm ci → lint → test → build → package
└── PROJECT.md                             # master spec
```

---

## Folder-by-folder rationale

| Folder | Purpose / responsibility | Key files | Why it exists | Depends on | Owner |
|---|---|---|---|---|---|
| `spfx/config/` | SPFx bundle + build config; **now also Tailwind preset + PostCSS** | `config.json`, `package-solution.json`, `tailwind.preset.js`, `postcss.config.js` | Bundle boundaries + the single token source (doc 03) | — | Build/Platform lead |
| `spfx/.heft/` + `heft.json` | Heft pipeline incl. webpack customization to inject `postcss-loader` | `heft.json` | Emit Tailwind without Gulp (F-3) | config | Build/Platform lead |
| `extensions/khChrome/` | Global header/nav/footer + chrome CMS + admin-mode host | customizer, `components/`, `cms/` | FR-CHR-*; owns the shared chrome tree | shared/* | Chrome squad |
| `webparts/khHome/` | Home sections (hero, video, quick links, events, experts, CTA) | `components/`, `cms/`, `hooks/` | FR-HOM-* | shared/* | Home squad |
| `webparts/khLibrary/` | Library grid/list, filters, detail panel, preview, upload, rails | `components/`, `cms/`, `hooks/` | FR-LIB-*, FR-DOC-* — largest surface | shared/* | Library squad |
| `webparts/khSme/` | SME grid, filters, profile CRUD, recently-viewed | `components/`, `cms/`, `hooks/` | FR-SME-* | shared/*, Graph | SME squad |
| `webparts/khInsights/` | KPIs, charts, date filter, carousels, telemetry read | `components/`, `cms/`, `hooks/` | FR-INS-* | shared/*, `@fluentui/react-charting` | Insights squad |
| `shared/styles/` | Tailwind entry + scoped reset | `tailwind.css`, `kh-reset.css` | Isolation strategy (doc 03) | preset | Design-system owner |
| `shared/theme/` | TS token export + Fluent theme | `tokens.ts`, `batFluentTheme.ts` | charts/SVG/Fluent need JS tokens (D-3) | preset | Design-system owner |
| `shared/components/ui/` | **PURE** primitives (inputs/overlays/data-display/feedback) | one folder/component (+story+test) | DS-2/DS-4; **imports tokens/utils only — no models/services (FS-6)** so they're fully reusable | tokens, utils | Design-system owner |
| `shared/components/composite/` | Domain-aware reusable components (cards, KPI, action bar, filters, `PermissionGate`) | `DocumentCard`, `SmeCard`, … | reuse across ≥2 bundles; may import models/hooks; built on `ui/*` | ui/*, models, hooks | Design-system owner |
| `shared/services/` | All PnPjs/Graph classes → typed models, grouped `integration/ · data/ · config/ · security/` | `*Service.ts`, `CmsService`(base), `permissions.ts`, `pnpFactory.ts` | AP-6; single data layer; **holds the `CmsService` base so `cms/` doesn't — breaks the D1 cycle** | models, constants | Data/Platform squad |
| `shared/cms/` | CMS **React framework** only: context, editor shell, field registry, bridge, `useCmsConfig` | `CmsContext`, `CmsEditorShell`, `fields/`, `adminMode/` | FR-CMS-*/AM-*; used by all pages | services (down), `ui/*` (down) — **one-way, no cycle** | CMS/Platform squad |
| `shared/hooks/` | Cross-feature hooks (config, permissions, async, media query) | `useCmsConfig`, `usePermissions`, `useAsync` | R-4; bridges services→UI | services | Platform squad |
| `shared/context/` | App/service/toast providers | `AppContext`, `ToastContext` | DI of SPFx context/services (SP-4) | services | Platform squad |
| `shared/models/` | TypeScript domain models | `IDocument`, `ISmeProfile`, `I*Config` | TS-5; typed boundary | — | Data squad |
| `shared/constants/` | Field internal names, list names, routes, limits, file-type map | `fields.ts`, `lists.ts`, `fileTypes.ts` | TS-4; no scattered string literals | — | Data squad |
| `shared/utils/` | Pure helpers (cn, date/ICS, url resolve, logger, format) | `cn.ts`, `date.ts`, `url.ts`, `logger.ts` | DRY; url.ts fixes FR-CHR-9 | — | Platform squad |
| `shared/icons/` + `assets/` | One icon source + OPC-safe bundled fallbacks | office icons, logo, header bg | DS-5, CON-2 | — | Design-system owner |
| `.storybook/` | Component workshop + pixel-diff | config | DS-4, QA-8 | components | Design-system owner |
| `scripts/` + `.dependency-cruiser.js` | Asset validator, SCSS/inline-style guards, **boundary/cycle rules** | `validate-sppkg-assets.mjs`, `scss-guard.mjs`, `.dependency-cruiser.js` | CON-2, doc 03 §4 gate, FS-7 | — | Build lead |
| `provisioning/` | Lists/libraries + RBAC groups + config-list perms + seed | `01..08-*.ps1` | Greenfield backend; built + run in S0 Ops track (SharePoint = system of record) | — | Ops/Site owner |
| `docs/` or `planning/` | This pack + runbooks | md | Onboarding, governance | — | Architect |
| `.github/workflows/` | CI gates | `build.yml` | OPS-2/4, doc 02 §13 | — | Build lead |

**Conventions recap (all in doc 02 §8):** each shared component is a folder with `index.ts` barrel + story + test (FS-2); path aliases `@shared/* @ui/* @services/*` (FS-3, verified under Heft in S0); layering FS-5; `shared/`↛features **and** features↛sibling-features (FS-4); `ui/**` purity (FS-6); `dependency-cruiser` CI gate for cycles/layers/boundaries (FS-7); components tiered `ui` vs `composite` and services grouped `integration/data/config/security` (FS-8).

**Module dependency graph (must stay acyclic — FS-7 enforced):**
```
features (webparts/*, khChrome)
   └→ shared/cms ─┐
   └→ shared/components/composite ─┐
                                   ├→ shared/components/ui → theme, utils
   └→ shared/hooks ────────────────┤
                                   └→ shared/services (integration→data→config→security) → models, constants
   everything → theme/tokens, utils   (leaf layers; import nothing app-level)
```
No arrows point upward or sideways between features. `services` never imports `cms`/`components`; `ui` never imports `models`/`services`.

---

## Appendix — `.dependency-cruiser.js` rule sketch (FS-7, copy-ready for S1)
Encodes the boundaries above; `depcruise src` runs in CI (Q-8).
```js
module.exports = {
  forbidden: [
    { name: 'no-circular', severity: 'error', from: {}, to: { circular: true } },
    // FS-4: shared/ must not import feature code
    { name: 'shared-no-features', severity: 'error',
      from: { path: '^src/shared' }, to: { path: '^src/(webparts|extensions)' } },
    // FS-4: a feature must not import a sibling feature
    { name: 'no-cross-feature', severity: 'error',
      from: { path: '^src/(webparts|extensions)/([^/]+)' },
      to:   { path: '^src/(webparts|extensions)/([^/]+)', pathNot: '^src/(webparts|extensions)/$1' } },
    // FS-6: ui primitives are pure — no models/services/hooks/cms
    { name: 'ui-purity', severity: 'error',
      from: { path: '^src/shared/components/ui' },
      to:   { path: '^src/shared/(services|models|hooks|cms|context)' } },
    // FS-5: services must not import cms or components (keeps CmsService base one-way)
    { name: 'services-no-up', severity: 'error',
      from: { path: '^src/shared/services' },
      to:   { path: '^src/shared/(cms|components|context)' } },
    { name: 'no-orphans', severity: 'warn', from: { orphan: true, pathNot: '\\.(d\\.ts|stories|test)\\.tsx?$' }, to: {} },
  ],
  options: { doNotFollow: { path: 'node_modules' }, tsConfig: { fileName: 'tsconfig.json' } },
};
```
