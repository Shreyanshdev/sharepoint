# BAT Knowledge Hub — CMS Customization Guide

| | |
|---|---|
| **Project** | BAT Knowledge Hub — SharePoint Online Portal |
| **Document type** | Content Management System (CMS) Reference |
| **Audience** | Site Admins · Content Stewards · Developers |
| **Status** | Baseline v1.0 |
| **Last updated** | 30 Jun 2026 |

> **Purpose.** This document lists **everything that can be customized** on the Knowledge Hub without redeploying code — branding, navigation, page layout, filters, upload rules, and curated content. It covers what is **live today** and what is **planned** for upcoming sprints.

---

## Table of Contents
1. [CMS overview](#1-cms-overview)
2. [How to open the CMS editor](#2-how-to-open-the-cms-editor)
3. [What is CMS vs what is list data](#3-what-is-cms-vs-what-is-list-data)
4. [Storage model (all config lists)](#4-storage-model-all-config-lists)
5. [Chrome CMS — Header & Footer](#5-chrome-cms--header--footer)
6. [Home CMS — Home page](#6-home-cms--home-page)
7. [Library CMS — Library page (planned)](#7-library-cms--library-page-planned)
8. [SME CMS — SME Finder page (planned)](#8-sme-cms--sme-finder-page-planned)
9. [Insights CMS — Insights page (planned)](#9-insights-cms--insights-page-planned)
10. [Field types reference](#10-field-types-reference)
11. [Image uploads & assets](#11-image-uploads--assets)
12. [Save, reset, rollback & staging](#12-save-reset-rollback--staging)
13. [Permissions](#13-permissions)
14. [Known gaps & code mismatches](#14-known-gaps--code-mismatches)
15. [Admin quick-reference checklist](#15-admin-quick-reference-checklist)

---

## 1. CMS overview

The Knowledge Hub uses an **in-page CMS** — admins edit the live site directly, not a separate admin portal.

| Concept | Description |
|---|---|
| **Config lists** | Five SharePoint lists (`Kh*Config`) store page configuration |
| **Schemas** | TypeScript files declare editable sections and fields per page |
| **CmsEditorShell** | Right-side slide-out panel with form fields |
| **Admin Mode** | Global toggle (EDIT in nav) that reveals edit buttons |
| **Hybrid storage** | Simple values in typed columns; complex arrays in `ConfigJson` |

```mermaid
flowchart LR
  A[Admin clicks EDIT] --> B[Admin Mode ON]
  B --> C[Edit chrome / Edit home / etc.]
  C --> D[CmsEditorShell panel]
  D --> E[Admin changes fields]
  E --> F[Save & Publish]
  F --> G[ConfigService writes to Kh*Config list]
  G --> H[Page re-renders for all users on next load]
```

### Five configuration surfaces

| Page | Config list | Schema file | Status |
|---|---|---|---|
| Chrome (header + footer) | `KhChromeConfig` | `chromeCmsSchema.ts` | ✅ Live |
| Home | `KhHomeConfig` | `homeCmsSchema.ts` | ✅ Live (partial sections) |
| Library | `KhLibraryConfig` | `libraryCmsSchema.ts` | 📋 Sprint 3–4 |
| SME Finder | `KhSmeConfig` | `smeCmsSchema.ts` | 📋 Sprint 5 |
| Insights | `KhInsightsConfig` | `insightsCmsSchema.ts` | 📋 Sprint 6 |

---

## 2. How to open the CMS editor

### Prerequisites
- Member of **BAT Knowledge Hub — Admins** (`KH-Admins`)
- **Full Control** (or Edit) on the relevant `Kh*Config` list
- Site app **bat-knowledge-hub** installed and CDN enabled

### Two-step flow

| Step | Action | Result |
|---|---|---|
| **1** | Click **EDIT** in the header nav | Admin Mode turns **ON** globally |
| **2** | Click **Edit chrome**, **Edit home**, etc. (top-right or inline pencil) | CMS panel opens for that page |

### Entry points by page

| Page | How to open CMS | Panel title |
|---|---|---|
| Any page (Home chrome) | Admin Mode ON → **Edit chrome** | Edit Header & Footer |
| Home | Admin Mode ON → **Edit home** or section pencil | Edit Home Page |
| Library | Admin Mode ON → **Edit library** | Edit Library *(planned)* |
| SME Finder | Admin Mode ON → **Edit sme** | Edit SME Finder *(planned)* |
| Insights | Admin Mode ON → **Edit insights** | Edit Insights *(planned)* |

### Inline toolbars (Home — live)

When Admin Mode is on, hover these regions for a **pencil** icon:

| Region | Opens CMS section |
|---|---|
| Hero banner | Hero Banner |
| Quick Links grid | Quick Links |
| Upcoming Events carousel | Upcoming Events |
| Top Experts section | Top Experts |

### Panel actions

| Button | Behavior |
|---|---|
| **Save & Publish** | Writes to config list; page updates immediately |
| **Cancel** | Closes panel; prompts if unsaved changes |
| **Reset to defaults** | Restores seeded values *(Sprint 7 polish)* |
| Click outside / Escape | Close with unsaved-changes confirmation |

---

## 3. What is CMS vs what is list data

Understanding this split prevents permission confusion.

| CMS (page config) | List data (content) |
|---|---|
| Logo, nav links, hero headline | Documents in Knowledge Library |
| Quick link tile labels/colors | Event records in `KhEvents` |
| Which filters appear on Library | SME profiles in `KhSmeDirectory` |
| Default sort / view mode | Ratings, comments, analytics |
| Featured events **picker order** | The events themselves |
| Upload file-type rules | Individual uploaded files |

| Who edits CMS (v1) | Who edits list data |
|---|---|
| **Admins only** | Admins + Contributors (Readers: view only) |

**Example:** A Contributor can click **Add Event** on Home and create an event in `KhEvents`, but cannot change the hero banner or reorder nav links — those require Admin + CMS.

---

## 4. Storage model (all config lists)

Every `Kh*Config` list shares these columns:

| Column | Internal name | Type | Purpose |
|---|---|---|---|
| Config label | `Title` | Text | Human label (e.g. "Active", "Staging") |
| Active flag | `IsActive` | Yes/No | Only **one** active row drives the live site |
| Config JSON | `ConfigJson` | Multi-line text | Arrays, pickers, nested objects |
| Modified / Modified By | (built-in) | Audit | Who changed what and when |
| Version history | (enabled) | — | Rollback via SharePoint versions |

**Rule:** `CmsService.getConfig()` returns the **first row where `IsActive = true`**.

### Fallback editing
Admins can also edit simple typed columns directly in the SharePoint list UI (Site contents → `KhChromeConfig`, etc.) as a backup when the CMS panel is unavailable. Complex fields in `ConfigJson` should only be edited via the CMS panel or by developers.

### Provisioning scripts

| Script | Purpose |
|---|---|
| `provisioning/05-cms-config-lists.ps1` | Creates all five lists + columns |
| `provisioning/06-cms-config-permissions.ps1` | Admins = Full Control; Contributors/Readers = Read |
| `provisioning/07-cms-config-seed.ps1` | Seeds default Active row per list |

---

## 5. Chrome CMS — Header & Footer

**List:** `KhChromeConfig`  
**Service:** `HeaderConfigService`  
**Schema:** `spfx/src/extensions/khChrome/cms/chromeCmsSchema.ts`  
**Edit button label:** Edit chrome  
**Scope:** All pages using khChrome (Home today; other pages when chrome extends)

### Section: Branding

| Field | Type | Column / storage | Customizable value | Default (seed) |
|---|---|---|---|---|
| Logo | Image | `LogoUrl` | BAT logo in header center | *(empty — bundled asset fallback)* |
| Header background | Image | `HeaderBackgroundUrl` | Wide banner behind header | *(empty — bundled asset fallback)* |
| Site title | Text | `SiteTitle` | Text beside logo area | `BAT Knowledge Hub` |
| Classification label | Text | `ClassificationLabel` | Badge text (e.g. Confidential) | `Confidential` |

### Section: Navigation

| Field | Type | Storage | Customizable value | Default (seed) |
|---|---|---|---|---|
| Nav items | Nav item list (drag-reorder) | `ConfigJson.navItems[]` | Label + URL per link, max 8 | HOME, LIBRARY, SME FINDER, INSIGHT |

Each nav item:
- **Label** — display text (e.g. `LIBRARY`)
- **URL** — absolute or site-relative (e.g. `/SitePages/Library.aspx`)

### Section: Footer

| Field | Type | Column / storage | Customizable value | Default (seed) | UI status |
|---|---|---|---|---|---|
| Copyright | Text | `FooterCopyright` | Footer credit line | `© 2026 Knowledge Hub. All rights reserved.` | ⚠️ **Hardcoded in UI** — see §14 |
| Footer links | Nav item list | `ConfigJson.footerLinks[]` | Label + URL, max 6 | Support, Privacy, Terms | 📋 Links not rendered yet |

---

## 6. Home CMS — Home page

**List:** `KhHomeConfig`  
**Service:** `HomeConfigService`  
**Schema:** `spfx/src/webparts/khHome/cms/homeCmsSchema.ts`  
**Edit button label:** Edit home

### Section: Hero Banner ✅

| Field | Type | Column / storage | What you customize |
|---|---|---|---|
| Background image | Image | `KhBannerImage` | Hero background texture/photo |
| Headline | Text *(required)* | `KhBannerTitle` | Main welcome headline |
| Highlighted phrase | Text | `ConfigJson.bannerHighlightText` | Substring rendered in BAT yellow |
| Description | Rich text *(required)* | `KhBannerDescription` | Body copy under headline |
| Executive photo | Image | `ConfigJson` / upload | CEO/executive portrait |
| Executive role | Text | `ExecutiveRole` | e.g. `Regional Executive Director,` |
| Executive name | Text | `ExecutiveName` | Signatory name |
| Signature image | Image | `ExecutiveSignatureImage` | Handwritten signature PNG |

### Section: Quick Links ✅

| Field | Type | Storage | What you customize |
|---|---|---|---|
| Quick link tiles | Quick link tile (max 4) | `ConfigJson.quickLinks[]` | Per tile: label, icon, color, file count, target URL |

Default tiles (seed): Launch Plans, Best Practices, Strategic Guidance, Case Study — each with color, icon, count, and Library filter URL.

### Section: Upcoming Events ✅

| Field | Type | Storage | What you customize |
|---|---|---|---|
| Featured events | Event picker (multi) | `ConfigJson.featuredEvents[]` | Curate which events appear and in what order |

**Behavior:**
- **Empty picker** → auto-load upcoming events from `KhEvents` list
- **Populated picker** → only selected events, in picker order

> **Note:** Creating/editing event **records** is done via **Add Event** (Admin + Contributor), not CMS.

### Section: Top Experts ✅

| Field | Type | Storage | What you customize |
|---|---|---|---|
| Featured experts | SME picker (multi) | `ConfigJson.topExperts.curated[]` | Hand-pick SMEs for carousel |
| Capability tabs | Text (one per line) | `ConfigJson.topExperts.capabilityTabs[]` | Filter tab labels |

**Behavior:**
- **Empty featured list** → up to 24 profiles from `KhSmeDirectory`
- **Populated** → only picked SMEs, in order
- First tab line should be `All Capabilities`

### Section: SME Finder CTA ✅

| Field | Type | Column | What you customize |
|---|---|---|---|
| Background image | Image | `SmeFinderCtaImage` | CTA card background |
| Lead line | Text | `SmeFinderCtaTitle` | e.g. `Can't find what you need?` |
| Description | Text | `SmeFinderCtaDescription` | Supporting copy |
| Button label | Text | `SmeFinderCtaButtonLabel` | e.g. `FIND AN EXPERT` |
| Button link | URL | `SmeFinderCtaUrl` | Target page (relative OK) |

### Home sections in PROJECT.md but NOT in live schema yet 📋

These exist in seed `ConfigJson` and PROJECT.md §5.4.2 but **no CMS panel section** yet:

| Section | ConfigJson key | Planned controls |
|---|---|---|
| Featured Video / Hero slides | `heroSlides[]` | Slide picker, video URL, thumbnails |
| Library Preview | `libraryPreview` | Auto vs curated + document picker |
| Popular Documents | `popularDocs` | Auto vs curated + document picker |
| Trending Tags | `trendingTags` | Auto vs manual tag list |

---

## 7. Library CMS — Library page (planned)

**List:** `KhLibraryConfig`  
**Service:** `LibraryConfigService` *(planned)*  
**Schema:** `libraryCmsSchema.ts` *(planned — Sprint 3)*  
**Status:** List provisioned + seeded; UI not wired

### Typed columns (editable today via list UI)

| Field | Internal name | Type | Options / default |
|---|---|---|---|
| Page intro | `PageIntro` | Rich text | Optional banner above grid |
| Default view mode | `DefaultViewMode` | Choice | Grid *(default)* · List |
| Default sort | `DefaultSort` | Choice | Modified desc *(default)* |

### ConfigJson sections (planned CMS panel)

| Section | ConfigJson path | What admins will customize |
|---|---|---|
| **Filters** | `visibleFilters[]` | Which filters show: Category, ContentType, Capability, Market |
| | `defaultSelectedFilters{}` | Pre-selected filter chips per group |
| **Latest Release** | `latestRelease.mode` | `auto` or `curated` |
| | `latestRelease.curated[]` | Hand-picked documents for carousel |
| **Pinned rail** | `pinnedRailVisible` | Show/hide right-rail Pinned section |
| **Upload settings** | `upload.allowedFileTypes[]` | e.g. `.pdf`, `.docx`, `.pptx`, `.xlsx` |
| | `upload.maxSizeBytes` | Max file size (default 50 MB) |
| | `upload.requiredMetadata[]` | Required fields on upload modal |
| **Bulk actions** | `bulkActions[]` | Which actions appear on selection bar |

### Seed defaults

```json
{
  "visibleFilters": ["Category", "ContentType", "Capability", "Market"],
  "latestRelease": { "mode": "auto", "curated": [] },
  "pinnedRailVisible": true,
  "bulkActions": ["download", "share"],
  "upload": {
    "allowedFileTypes": [".pdf", ".docx", ".pptx", ".xlsx"],
    "maxSizeBytes": 52428800,
    "requiredMetadata": ["Category", "KhContentType", "Capability", "Market"]
  }
}
```

---

## 8. SME CMS — SME Finder page (planned)

**List:** `KhSmeConfig`  
**Service:** `SmeConfigService` *(planned)*  
**Schema:** `smeCmsSchema.ts` *(planned — Sprint 5)*  
**Status:** List provisioned + seeded; UI not wired

### Typed columns

| Field | Internal name | Type | Default |
|---|---|---|---|
| Page intro | `PageIntro` | Rich text | *(empty)* |
| Add Profile button visible | `AddProfileButtonVisible` | Yes/No | **Yes** |
| Default card variant | `DefaultCardVariant` | Choice | `default` · `compact` |

### ConfigJson sections (planned CMS panel)

| Section | ConfigJson path | What admins will customize |
|---|---|---|
| **Filters** | `visibleFilters[]` | Role, Expertise, Market, DRBU, Categories |
| | `filterLabels{}` | Override display labels per filter |
| **Recently viewed rail** | `recentlyViewed.visible` | Show/hide rail |
| | `recentlyViewed.maxItems` | Max cards (default 5) |
| **Card buttons** | `cardButtons.email` | Show/hide Email |
| | `cardButtons.teams` | Show/hide Teams |

### Seed defaults

```json
{
  "visibleFilters": ["Role", "Expertise", "Market", "DRBU", "Categories"],
  "recentlyViewed": { "visible": true, "maxItems": 5 },
  "cardButtons": { "email": true, "teams": true }
}
```

---

## 9. Insights CMS — Insights page (planned)

**List:** `KhInsightsConfig`  
**Service:** `InsightsConfigService` *(planned)*  
**Schema:** `insightsCmsSchema.ts` *(planned — Sprint 6)*  
**Status:** List provisioned + seeded; UI not wired

### Typed columns

| Field | Internal name | Type | Default |
|---|---|---|---|
| Page intro | `PageIntro` | Rich text | *(empty)* |
| Default date range | `DefaultDateRange` | Choice | `30d` · `7d` · `90d` · All Time |

### ConfigJson sections (planned CMS panel)

| Section | ConfigJson path | What admins will customize |
|---|---|---|
| **KPI tiles** | `kpiTiles[]` | Visibility, order, label overrides |
| **Charts** | `charts{}` | Pie/bar chart visibility + label overrides |
| **Carousels** | `carousel[]` | Top Download, Highest Rating, Top Contributors — visibility, order, See all URLs |

---

## 10. Field types reference

The CMS framework supports these field types (from `ICmsSchema`):

| Type | UI control | Used for |
|---|---|---|
| `text` | Single-line input | Headlines, labels, tab names |
| `richtext` | Rich text editor | Hero description, page intros |
| `url` | URL input (relative allowed) | Links, button targets |
| `image` | Image picker + upload | Logos, backgrounds, photos |
| `navItemList` | Sortable label + URL rows | Nav links, footer links |
| `quickLinkTile` | Tile editor (label, icon, color, count, URL) | Home quick links |
| `eventPicker` | Search + multi-select from `KhEvents` | Featured events |
| `smePicker` | Search + multi-select from `KhSmeDirectory` | Featured experts |
| `documentPicker` | Search library docs | Library preview, popular docs *(planned)* |
| `toggle` | On/off | Visibility flags *(planned)* |
| `choice` | Dropdown | View mode, sort, date range *(planned)* |

---

## 11. Image uploads & assets

| Setting | Value |
|---|---|
| Upload folder | `SiteAssets/CmsImages` |
| Formats | PNG, SVG, JPG recommended |
| Header background size | 1600×140 px or larger |
| Behavior | Uploaded file URL stored in config column; served from site |

Images bundled in the SPFx package (logo fallback, textures) are used when CMS image fields are empty.

---

## 12. Save, reset, rollback & staging

### Save & Publish
- Synchronous write to the active config list item
- Success toast shown to admin
- Other users see changes on **next page load** (no live cross-user sync in v1)

### Staging future config (advanced)
1. Create a **second** row in the config list with `IsActive = false`
2. Edit the inactive row (via list UI or future staging workflow)
3. When ready, set current Active row to `IsActive = false` and new row to `IsActive = true`

### Rollback
1. Open the config list → select the Active item → **Version history**
2. Restore a previous version

### Reset to defaults
- CMS panel **Reset to defaults** button *(Sprint 7)* restores seed values from `07-cms-config-seed.ps1`
- Manual alternative: run `07-cms-config-seed.ps1 -Overwrite` on the site

---

## 13. Permissions

### Config list permissions (all five lists)

| SharePoint group | Permission | Can use CMS? |
|---|---|---|
| KH-Admins | Full Control | ✅ Yes |
| KH-Contributors | Read | ❌ No (v1) |
| KH-Readers | Read | ❌ No |

The framework checks `list.effectiveBasePermissions` before showing Edit buttons.

### v1 policy (PROJECT.md §7.6)

> **Page configuration = Admin only.**  
> Contributors edit **content** (documents, events, SME profiles), not page layout or branding.

Future phases may grant Contributors edit on selected lists (e.g. Home hero only) by changing list permissions — no code change required.

---

## 14. Known gaps & code mismatches

Track these when customizing or testing:

| Item | CMS / schema | Live UI | Action needed |
|---|---|---|---|
| Footer copyright | `FooterCopyright` column + CMS field | Hardcoded in `BottomChrome.tsx` | Re-wire UI to config OR remove CMS field |
| Footer links | `ConfigJson.footerLinks[]` | Not rendered | Implement footer link row |
| Home hero slides / video | In seed `ConfigJson` | Partial / bundled defaults | Add CMS section |
| Library Preview | In seed `ConfigJson` | Placeholder on Home | Sprint 2 completion |
| Popular Documents | In seed `ConfigJson` | Placeholder on Home | Sprint 2 completion |
| Library / SME / Insights CMS panels | Lists exist | No Edit button on those pages yet | Sprints 3–6 |
| Chrome on non-Home pages | Config applies globally | Stock SP header on Library/SME/Insights | Extend khChrome |

---

## 15. Admin quick-reference checklist

Use this when onboarding a new site steward:

- [ ] Confirm membership in **KH-Admins**
- [ ] Run provisioning scripts 05–07 if lists are missing
- [ ] Upload logo + header background via **Edit chrome → Branding**
- [ ] Verify nav URLs point to correct `SitePages/*.aspx`
- [ ] Set hero headline, executive block via **Edit home → Hero Banner**
- [ ] Configure 4 quick link tiles (labels, colors, URLs)
- [ ] Optionally curate featured events and top experts
- [ ] Set SME Finder CTA text and button URL
- [ ] Test as Contributor: confirm **no EDIT** in nav
- [ ] Test as Reader: confirm view-only experience
- [ ] Document any custom `ConfigJson` changes in your runbook

---

## Related documents

| Document | Location |
|---|---|
| Full requirements (SRS) | `BAT-Knowledge-Hub-Requirements.md` |
| Site setup & permissions | `BAT-Knowledge-Hub-Site-Requirements.md` |
| User flows by role | `BAT-Knowledge-Hub-User-Flows.md` |
| Master spec | `bat-knowledge-hub/PROJECT.md` |
| Sprint plan | `bat-knowledge-hub/docs/sprint-plan.md` |

---

*All CMS schema source files live under `spfx/src/**/cms/*CmsSchema.ts`. Config services live under `spfx/src/shared/services/`.*
