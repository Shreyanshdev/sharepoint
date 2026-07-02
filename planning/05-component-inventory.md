# Phase 4 — Component Inventory

Complete inventory with ownership, reuse, source Figma frame, and requirement trace. "Owner" = the squad/role accountable (see doc 04). Reuse count drives whether something is `shared/` (≥2 bundles) or feature-local.

Legend: 🟢 build new (everything — greenfield, F-1/D-8).

---

## 1. Pages (web parts) & the extension

| Surface | Bundle | Status | Requirements | Owner |
|---|---|---|---|---|
| Global Chrome | `khChrome` (ext) | 🟢 build (all 4 pages, D-9) | FR-CHR-1..9, FR-AM-* | Chrome squad |
| Home | `khHome` (wp) | 🟢 build | FR-HOM-1..10 | Home squad |
| Library | `khLibrary` (wp) | 🟢 build | FR-LIB-1..11, FR-DOC-*, FR-SCH-* | Library squad |
| SME Finder | `khSme` (wp) | 🟢 build | FR-SME-1..7 | SME squad |
| Insights | `khInsights` (wp) | 🟢 build | FR-INS-1..6 | Insights squad |

---

## 2. Layout / structural components

| Component | Location | Responsibility | Used by | Figma |
|---|---|---|---|---|
| `KhRoot` | shared/components | `.kh-root` wrapper (Tailwind scope + base font) | all trees | — |
| `TopChrome` | khChrome | Suite-bar-adjacent custom header container | chrome | Header, full pages |
| `HeaderBanner` | khChrome | Logo + title + Confidential badge + header bg | chrome | Header.svg, image.svg |
| `PrimaryNav` | khChrome | Nav items + active state + Edit + hamburger (≤768) | chrome | Header, full pages |
| `Utilities` | khChrome | Not-following / Share / (stock utilities) | chrome | full pages |
| `BottomChrome` (Footer) | khChrome | In-flow footer, copyright + links (wire CMS, G-5) | chrome | Footer.svg |
| `PageHeader` | shared/components | Page title + primary action slot | Library, SME, Insights | all pages |
| `PageSection` | shared/components | Section title + "See all" + edit-outline slot | Home, Library, Insights | all pages |

---

## 3. Shared UI primitives (design system — `shared/components/`)

All are 🟢, Storybook'd (DS-4), token-driven, `kh-`-prefixed.

| Component | Variants | Reused by | Figma source | A11y |
|---|---|---|---|---|
| `Button` | primary(filled navy), outline, small, icon, ghost, danger | everywhere | Button.svg, Button-small.svg | focus ring, aria-label (icon) |
| `Tag` | category, doc-type, tag | cards, panel | Tags.svg | — |
| `Chip` | filter-chip (removable), expertise-chip | filter bars, SME cards | Tags.svg | removable = button |
| `Card` | base, elevated, interactive | all card types | list/detail frames | — |
| `Avatar` / `UserBadge` | sizes; avatar+name+meta | cards, comments, versions | all pages | alt text |
| `Input` / `SearchInput` | text, search (w/ SEARCH button) | forms, filter bars | Search.svg, Field.svg | label assoc |
| `Dropdown` / `DropdownMenu` | select, action-menu | sort, create-or-upload, row actions | Dropdown*.svg, Dropdown-Create-or-upload | menu roles, arrow nav |
| `FilterDropdown` | checkbox-list | Library/SME filters | Dropdown-Filter-*.svg | listbox, multi-select |
| `DateRangeDropdown` | presets + custom day/month/year | Insights, Library DATE | Dropdown-InsightDate*, Dropdown-Date | keyboard date entry |
| `FilterChips` | removable set + Clear all | Library, SME | filtered-with-duration | — |
| `SortDropdown` | 6 sort modes | Library | Dropdown-Sort.svg | — |
| `Checkbox`/`Toggle`/`Radio` | — | forms, CMS, filters, row-select | Button/Check*, Toggle, Radio, Row select | native semantics |
| `Modal` | video, upload, generic | Home video, upload | Interactions.svg | focus trap, ESC |
| `SlideOverPanel` | right slide-in (detail, CMS) | Detail panel, all CMS | Document Detail-* | focus trap, aria-modal |
| `ConfirmDialog` | destructive confirm | deletes (FR-AM-4) | — | focus, labelled |
| `Toast` | success/error | CMS save, writes | — | aria-live |
| `Tooltip` | — | icon buttons | — | describedby |
| `Tabs` | capability tabs | Home Top Experts, SME | (Top Experts) | tablist |
| `Carousel` | arrows + dots, autoplay opt | events, latest-release, insights | Carousel.svg, Pagination_with arrow | roledescription |
| `Pagination` | numbered + arrows / dots | grids, carousels | Pagination_with arrow.svg | — |
| `StarRating` | display (4.9+count), interactive | Detail panel | StarRating.svg | radiogroup |
| `FileTypeIcon` | Word/Excel/PPT/PDF/OneNote/Visio/img/video/folder/**generic fallback** | Library, rails, cards | list icons in frames | aria-hidden + label |
| `DocumentCard` | grid, rail, carousel, compact | Library, Home, Insights | Document Listing-*, Insight-* | — |
| `SmeCard` | default, compact | Home Top Experts, SME grid | SME Finder-*, Homepage | — |
| `KpiTile` | icon+label+number | Insights | Insight-1 | — |
| `QuickLinkTile` | 4 gradient colors + file count | Home | QuickLinks.svg | contrast scrim |
| `RailSection` | titled rail + See all | Library Pinned/LastViewed, SME Recent | full pages | — |
| `SelectionActionBar` | 1-item vs 2+-item config | Library, SME | Action Bar-*.svg (many) | keyboard |
| `states/*` | EmptyState, ErrorState, Skeleton(Card/List/Grid), Spinner | every data surface | — (G-7) | aria-live/labels |
| `PermissionGate` | `role="owner\|member\|visitor"` / `can="<capability>"`; show / show-disabled / hide | every role-gated affordance (Home section edits, Create-or-Upload, Add Profile, Delete, CMS, **entire Insight page = Owner-only**) — per `07-permission-model.md` | dev-note callouts | hidden = not focusable; disabled = `aria-disabled` |

---

## 4. Feature components (per bundle)

**khChrome:** ChromeCmsPanel, MobileNavDrawer, AdminModeToggle.
**khHome:** Hero, FeaturedVideo(+VideoPlayer), QuickLinks, UpcomingEvents(+EventCard+AddToCalendar), LibraryPreview 📋, Populars(MostViewed+TrendingTags) 📋, TopExperts(Tabs+SmeCard), SmeFinderCta, HomeCmsPanel, AddEventModal.
**khLibrary:** LibraryToolbar(CreateOrUpload role-based), LatestRelease(Carousel), DocumentGrid, DocumentList, SearchFilterBar, DocumentDetailPanel(Properties/Rating/Activity/Versions), DocumentPreview(dark viewer), EditPropertiesForm, UploadModal, PinnedRail, LastViewedRail, CommentThread, VersionHistory, LibraryCmsPanel, SelectionActionBar(shared).
**khSme:** SmeToolbar(AddProfile), SmeGrid, SmeFilters, ProfileFormPanel(add/edit), RecentlyViewedRail, SmeCmsPanel, SelectionActionBar(shared).
**khInsights:** InsightsHero, KpiTile row, CategoryPie, MarketBar, DateRangeFilter, InsightsCarousel(Top Download/Highest Rating/Top Contributors), InsightsCmsPanel.

---

## 5. CMS framework (`shared/cms/` — React framework only)

`CmsContext`, `CmsEditorShell`, `CmsEditButton`, `CmsInlineToolbar`, `useCmsConfig` (in `cms/hooks/`), `adminMode/` (bridge + `useAdminMode`), and the **field registry**: TextField, RichTextField, UrlField, ToggleField, ColorPickerField, ImagePickerField, SortableListField, NavItemListField, QuickLinkTileField, EventPickerField, SmePickerField, DocumentPickerField, ChoiceField. Owner: CMS/Platform. (FR-CMS-1..9)

> Note: the abstract **`CmsService` base + the 5 `*ConfigService` classes live in `shared/services/config/`** (data layer), not here — so `services` never depends on `cms/` (D1 cycle fix, doc 04 FS-5).

---

## 6. Hooks

| Hook | Location | Returns / role |
|---|---|---|
| `useCmsConfig` | shared | `{config, save, isDirty, isSaving, canEdit}` (FR-CMS-5) |
| `useRole` / `useCan` | shared | resolve Owner/Member/Visitor + capability checks (doc 07); cached |
| `useAdminMode` | shared | admin-mode state via bridge (AP-4) |
| `useAsync` / query client | shared | server cache `{data,error,loading}` (ST-1) |
| `useMediaQuery` | shared | responsive branches (D-7) |
| `useSessionState` | shared | persist view mode/filters (FR-LIB-1) |
| `useDebounce`, `useToast` | shared | search debounce, toasts |
| `useDocuments`, `useDocumentFilters`, `useSelection`, `useRatings`, `useComments`, `useVersions`, `useUpload` | khLibrary | Library data + interactions |
| `useSmeDirectory`, `useSmeFilters` | khSme | SME data/filter |
| `useHomeConfig`, `useHomeEvents`, `useTopExperts` | khHome | Home data |
| `useAnalytics`, `useDateRange` | khInsights | telemetry aggregation + range |

---

## 7. Services (`shared/services/`) — all return typed models (AP-6, TS-5)

`spfi.ts`(PnPjs factory), `DocumentService`, `EventsService`, `SmeService`, `RatingsService`, `CommentsService`, `VersionService`, `AnalyticsService`, `UserActivityService`, `SearchService`, `GraphService`, `permissions.ts`, and config services extending `CmsService`: `HeaderConfigService`, `HomeConfigService`, `LibraryConfigService`, `SmeConfigService`, `InsightsConfigService`. Owner: Data/Platform.

---

## 8. Utilities (`shared/utils/`)

`cn.ts` (clsx classnames), `date.ts` (relative time + **ICS/Outlook calendar link, dedup** — dev note 4), `format.ts` (numbers/file size), `url.ts` (full/tenant-root/web-relative resolution — FR-CHR-9), `logger.ts` (@pnp/logging wrapper — ST-5), `guards.ts` (type guards), `teamsLink.ts` (Teams deep link — FR-SME-5).

---

## 9. Types / models (`shared/models/`, `shared/constants/`)

Models: `IDocument`, `ISmeProfile`, `IEvent`, `IComment`, `IRating`, `IVersion`, `IQuickLink`, `INavItem`, `IKpi`, `IChartDatum`, `IUserActivity`, and `I{Chrome,Home,Library,Sme,Insights}Config` + `ICmsSchema/ICmsField/ICmsSection`. Constants: `fields.ts` (all internal names, TS-4), `lists.ts` (list titles), `fileTypes.ts` (icon+color map, doc 03 §6.3), `filters.ts`, `routes.ts`, `limits.ts` (MAX_QUICK_LINKS=4, MAX_NAV=8, etc.).

---

## 10. Assets (`shared/assets/`, `shared/icons/`)

Bundled **fallbacks** only (CMS overrides win, AP-2): BAT logo(s) — square "B" + wordmark, header background texture, quick-link chart texture, particle hero bg, placeholder avatar/thumbnail, Office file-type icon set. **All OPC-safe kebab-case names** (CON-2). Icons from one source (DS-5); do not substitute Figma icons.

---

## 11. Key relationships (dependency sketch)

```
Pages (webparts/*, khChrome)
  └─ compose → Feature components (per bundle)
        └─ compose → Shared primitives (shared/components) + CMS fields (shared/cms/fields)
        └─ consume → Feature hooks → Shared hooks → Services (PnPjs/Graph)
                                                       └─ return → Models (typed)
  Primitives/charts/Fluent → read → Tokens (theme/tokens.ts ← tailwind.preset.js)
  Chrome ⇄ Web parts → share → adminModeBridge (sessionStorage + window event)
  All rendered under → KhRoot (.kh-root)  [Tailwind scope]
```

**Reuse hot-spots** (build first, Sprint 2): `Button`, `Card`, `Tag/Chip`, `DocumentCard`, `SmeCard`, `Carousel`, `SlideOverPanel`, `Modal`, `FilterDropdown`, `SelectionActionBar`, `StarRating`, `FileTypeIcon`, `states/*`. These appear on ≥2 pages and gate everything downstream — hence design-system-first sequencing (doc 06).
