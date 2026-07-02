# BAT Knowledge Hub — User Flows by Role

| | |
|---|---|
| **Project** | BAT Knowledge Hub — SharePoint Online Portal |
| **Document type** | User Flow & UI Affordance Guide |
| **Roles covered** | Admin · Contributor · Reader |
| **Status** | Baseline v1.0 |
| **Last updated** | 30 Jun 2026 |

> **Purpose.** This document describes **what each role sees, what they do not see, and which buttons/actions are available** on every page. Use it for UAT scripts, stakeholder walkthroughs, and training.

---

## Table of Contents
1. [How the site works (all users)](#1-how-the-site-works-all-users)
2. [Admin Mode — two-step editing flow](#2-admin-mode--two-step-editing-flow)
3. [Global chrome — what everyone sees](#3-global-chrome--what-everyone-sees)
4. [Role comparison — buttons at a glance](#4-role-comparison--buttons-at-a-glance)
5. [Home page flows](#5-home-page-flows)
6. [Library page flows](#6-library-page-flows)
7. [SME Finder page flows](#7-sme-finder-page-flows)
8. [Insights page flows](#8-insights-page-flows)
9. [End-to-end journey maps](#9-end-to-end-journey-maps)
10. [UAT smoke-test scripts (per role)](#10-uat-smoke-test-scripts-per-role)

**Legend**
| Symbol | Meaning |
|---|---|
| ✅ | Visible and works for this role |
| ❌ | Hidden or blocked |
| ⚠️ | Visible but write fails with permission message (if applicable) |
| 🔒 | Admin-only (page config / site settings) |
| 📋 | Planned (Sprint 3–6 — not live yet) |

---

## 1. How the site works (all users)

```mermaid
flowchart LR
  A[Sign in to M365] --> B[Open BAT Knowledge Hub site]
  B --> C{Which page?}
  C --> D[Home]
  C --> E[Library]
  C --> F[SME Finder]
  C --> G[Insights]
  D & E & F & G --> H[Browse / search / filter content]
  H --> I{Role?}
  I -->|Reader| J[View · download · rate · comment]
  I -->|Contributor| K[Upload · edit own · add events/SMEs]
  I -->|Admin| L[Everything + page config CMS]
```

**All authenticated users can:**
- Navigate HOME · LIBRARY · SME FINDER · INSIGHTS (via header nav on Home)
- Use **Not following** / **Site access** utility links (Home chrome)
- See the **Confidential** classification badge
- See the footer: `© 2026 Knowledge Hub. All rights reserved.`

**Nobody sees (Phase 1):**
- External/guest access
- A separate “admin site” URL — editing happens on the live page

---

## 2. Admin Mode — two-step editing flow

> **Only Admins** (members of **KH-Admins** with edit on config lists) enter Admin Mode.

```mermaid
flowchart TD
  A[Admin opens site] --> B[Sees EDIT in header nav]
  B --> C[Clicks EDIT]
  C --> D[Admin Mode ON — session synced across chrome + web parts]
  D --> E[Per-page Edit buttons appear]
  E --> F{Which page?}
  F -->|Home| G[Edit chrome · Edit home]
  F -->|Library| H[Edit chrome · Edit library]
  F -->|Other| I[Edit chrome only until page CMS ships]
  G --> J[Slide-out CMS panel opens]
  J --> K[Change fields · Save & Publish]
  K --> L[Page re-renders · toast success]
  D --> M[Clicks EDIT again]
  M --> N[Admin Mode OFF — edit buttons hidden]
```

| Step | What Admin sees | Contributor / Reader |
|---|---|---|
| 1 | **EDIT** link in primary nav (after INSIGHTS) | ❌ Not shown |
| 2 | After clicking EDIT: **Edit chrome** (top-right of header) | ❌ |
| 3 | On Home: **Edit home** button + dashed outlines on Hero, Quick Links, Events, Top Experts (inline pencil on hover) | ❌ |
| 4 | CMS slide-out panel (right side): sections + Save / Cancel | ❌ |
| 5 | Unsaved-changes dialog if closing panel with dirty form | ❌ |

**Important:** Contributors **do not** see EDIT or any CMS buttons in v1. They edit **list data** (documents, events, SME records), not **page layout/branding**.

---

## 3. Global chrome — what everyone sees

### 3.1 Header (Home page — custom chrome)

| UI element | Admin | Contributor | Reader |
|---|---|---|---|
| BAT logo (center) | ✅ | ✅ | ✅ |
| Nav: HOME · LIBRARY · SME FINDER · INSIGHTS | ✅ | ✅ | ✅ |
| Nav: **EDIT** | ✅ | ❌ | ❌ |
| **Not following** / **Site access** | ✅ | ✅ | ✅ |
| **Edit chrome** (Admin Mode only) | ✅ | ❌ | ❌ |
| Active nav underline (current page) | ✅ | ✅ | ✅ |
| Mobile hamburger menu (≤768px) | ✅ | ✅ | ✅ |

### 3.2 Footer

| UI element | All roles |
|---|---|
| Copyright line | ✅ `© 2026 Knowledge Hub. All rights reserved.` |

> **Note:** Footer copyright is currently **hardcoded in code** (`BottomChrome.tsx`). The CMS field `FooterCopyright` exists in `KhChromeConfig` but is not wired to the UI yet.

### 3.3 Native SharePoint chrome

| UI element | Home (Phase 1) | Other pages |
|---|---|---|
| Suite bar (app launcher, search, profile) | ✅ (stock M365) | ✅ |
| Native site header / hub nav | ❌ Hidden on Home | ✅ Stock SP chrome |

---

## 4. Role comparison — buttons at a glance

### 4.1 Master button matrix

| Button / action | Admin | Contributor | Reader | Page |
|---|---|---|---|---|
| **EDIT** (nav → Admin Mode) | ✅ | ❌ | ❌ | All (Home chrome) |
| **Edit chrome** | ✅* | ❌ | ❌ | Home |
| **Edit home** | ✅* | ❌ | ❌ | Home |
| **Edit library** | ✅* | ❌ | ❌ | Library 📋 |
| **Edit sme** / **Edit insights** | ✅* | ❌ | ❌ | SME / Insights 📋 |
| **+ CREATE OR UPLOAD** | ✅ Full menu | ✅ Files only | ❌ | Library 📋 |
| **+ ADD PROFILE** | ✅ | ⚠️ Figma: admin-facing; code allows Contributor+ | ❌ | SME 📋 |
| **Add Event** | ✅ | ✅ | ❌ | Home |
| **SEARCH** (library/SME) | ✅ | ✅ | ✅ | Library / SME 📋 |
| **Filters** (chips + Clear all) | ✅ | ✅ | ✅ | Library / SME 📋 |
| **Sort by** dropdown | ✅ | ✅ | ✅ | Library 📋 |
| **Copy Link** | ✅ | ✅ | ✅ | Library 📋 |
| **Edit Properties** | ✅ Any doc | ✅ Own docs | ❌ | Library 📋 |
| **Download** | ✅ | ✅ | ✅ | Library 📋 |
| **Delete** | ✅ Any | ✅ Own | ❌ Hidden | Library / SME 📋 |
| **Move to / Copy to** | ✅ | ✅ | ❌ | Library 📋 |
| **Details** (panel) | ✅ | ✅ | ✅ | Library / SME 📋 |
| **Email / Teams** (SME card) | ✅ | ✅ | ✅ | Home / SME |
| **Rate / Comment** | ✅ | ✅ | ✅ | Library 📋 |
| **Add to Calendar** | ✅ | ✅ | ✅ | Home |
| **Insights date filter** | ✅ | ✅ | ✅ | Insights 📋 |
| **Manage permissions** | ✅ | ❌ | ❌ | Site settings |

\* Visible only when **Admin Mode is ON** and user has edit on the relevant `Kh*Config` list.

### 4.2 Selection action bars (Library & SME)

**When 1 item is selected:**

| Action | Admin | Contributor | Reader |
|---|---|---|---|
| Copy Link / Copy Profile Link | ✅ | ✅ | ✅ |
| Edit Properties / Edit | ✅ | ✅ (own) | ❌ |
| Download | ✅ | ✅ | ✅ |
| Delete | ✅ | ✅ (own) | ❌ |
| Move to / Copy to | ✅ | ✅ | ❌ |
| Email | — | — | ✅ (SME only) |
| Details | ✅ | ✅ | ✅ |

**When 2+ items selected:**

| Action | Admin | Contributor | Reader |
|---|---|---|---|
| Copy Link | ❌ | ❌ | ❌ |
| Edit Properties / Edit | ✅ | ✅ | ❌ |
| Download / Delete / Move / Copy | ✅ | ✅ | ❌ |
| Email (bulk) | — | ✅ (SME) | ❌ |
| Details | ✅ | ✅ | ✅ |

---

## 5. Home page flows

### 5.1 What each role sees on Home

| Section | Admin | Contributor | Reader |
|---|---|---|---|
| Hero (welcome, signature, background) | ✅ | ✅ | ✅ |
| Featured video / WATCH VIDEO | ✅ | ✅ | ✅ |
| Quick Links (4 tiles) | ✅ | ✅ | ✅ |
| Upcoming Events carousel | ✅ | ✅ | ✅ |
| Library Preview | 📋 Placeholder | 📋 | 📋 |
| Popular Documents | 📋 Placeholder | 📋 | 📋 |
| Top Experts + capability tabs | ✅ | ✅ | ✅ |
| SME Finder CTA card | ✅ | ✅ | ✅ |
| Footer | ✅ | ✅ | ✅ |

### 5.2 Admin flow — Home

```mermaid
flowchart TD
  A[Land on Home.aspx] --> B[Custom header + khHome web part]
  B --> C[Click EDIT in nav]
  C --> D[Admin Mode ON]
  D --> E[Click Edit home or section pencil]
  E --> F[CMS panel: Hero · Quick Links · Events · Top Experts · SME CTA]
  F --> G[Save & Publish]
  G --> H[Hero/tiles/carousel update live]
  D --> I[Optional: Add Event]
  I --> J[Add Event dialog → saves to KhEvents list]
  D --> K[Click Edit chrome]
  K --> L[CMS panel: logo · background · nav · footer fields]
```

**Admin-only buttons on Home:**
- **EDIT** (nav)
- **Edit chrome** (header, when Admin Mode on)
- **Edit home** (web part toolbar)
- Inline **pencil** on Hero, Quick Links, Events, Top Experts (Admin Mode + canEdit)

**Admin + Contributor buttons:**
- **Add Event** (creates row in `KhEvents`)

**Reader:** none of the above write actions; can view carousel, click Add to Calendar, open video modal.

### 5.3 Contributor flow — Home

```mermaid
flowchart LR
  A[Open Home] --> B[Browse hero · links · events · experts]
  B --> C{Want to add event?}
  C -->|Yes| D[Click Add Event]
  D --> E[Fill form · upload thumbnail · Save]
  E --> F[Event appears in carousel after refresh]
  C -->|No| G[Rate/comment on docs via Library only]
```

**Contributor does NOT see:** EDIT, Edit chrome, Edit home, CMS panel, inline pencils.

### 5.4 Reader flow — Home

```mermaid
flowchart LR
  A[Open Home] --> B[Read welcome content]
  B --> C[Click quick link tile → target page]
  B --> D[Browse events · Add to Calendar]
  B --> E[Watch video modal]
  B --> F[Browse Top Experts · Email/Teams]
  B --> G[Click SME Finder CTA → SME page]
```

**Reader cannot:** add events, edit any CMS content, upload documents from Home.

---

## 6. Library page flows

> **Status:** Library UI is **planned (Sprint 3–4)**. Flows below match Figma + PROJECT.md; use for UAT when shipped.

### 6.1 Page layout (all roles)

| Area | Content |
|---|---|
| Header | Same global nav (stock SP chrome on Library until khChrome extended) |
| Latest Release | Carousel of recent folders/documents |
| All Documents | Search + filters + sort + grid/list |
| Right rail | Pinned · Last Viewed |
| Detail panel | Opens on card click — properties, rating, comments, versions |

### 6.2 Admin flow — Library

```mermaid
flowchart TD
  A[Open Library page] --> B[Admin Mode ON via EDIT]
  B --> C[Edit library CMS — filters · sort defaults · upload rules]
  C --> D[CREATE OR UPLOAD ▼]
  D --> E1[Create folder]
  D --> E2[Files upload]
  D --> E3[Folder upload]
  A --> F[Select document]
  F --> G[Action bar: all actions + Details panel]
  G --> H[Edit Properties · new version · Delete any doc]
```

### 6.3 Contributor flow — Library

```mermaid
flowchart TD
  A[Open Library] --> B[Search / filter / sort]
  B --> C[CREATE OR UPLOAD → Files upload only]
  C --> D[Upload modal: Category · Content type · Capability · Market required]
  D --> E[Document published · appears in grid]
  E --> F[Edit own metadata · upload new version]
  F --> G[Rate · comment · download]
```

**Contributor does NOT see:** Create folder, Folder upload, Edit library CMS, site settings.

### 6.4 Reader flow — Library

```mermaid
flowchart LR
  A[Open Library] --> B[Search · filter · sort · toggle grid/list]
  B --> C[Open document card]
  C --> D[Detail panel: view · download · rate · comment]
  D --> E[No upload · no edit · no delete]
```

**Reader does NOT see:** CREATE OR UPLOAD, Delete, Edit Properties (write), Move/Copy, any CMS edit buttons.

---

## 7. SME Finder page flows

> **Status:** SME Finder UI **planned (Sprint 5)**. Expert cards exist on Home (Top Experts); full page follows same patterns.

### 7.1 Admin flow — SME Finder

```mermaid
flowchart TD
  A[Open SME Finder] --> B[Admin Mode ON]
  B --> C[Edit SME CMS — filters · Add Profile visibility · rails]
  C --> D[+ ADD PROFILE]
  D --> E[Create profile form → KhSmeDirectory]
  A --> F[Select 1 card]
  F --> G[Copy Profile Link · Email · Edit · Delete · Details]
  A --> H[Select 2+ cards]
  H --> I[Email bulk · Delete bulk · Details]
```

### 7.2 Contributor flow — SME Finder

| Sees | Does not see |
|---|---|
| Search + filters (ROLE, EXPERTISE, MARKET, DRBU, CATEGORIES) | EDIT nav · CMS panels |
| Profile grid + Email/Teams | Delete (unless own + permitted) |
| Recently Viewed rail | + ADD PROFILE (if page config hides it — default admin-facing per Figma) |
| Can edit own profile if permitted | Edit SME CMS |

### 7.3 Reader flow — SME Finder

| Sees | Does not see |
|---|---|
| Search · filters · profile cards | ADD PROFILE · Edit · Delete · CMS |
| Email · Teams · Copy Profile Link (on selection) | Any write actions |
| Recently Viewed | Bulk delete |

---

## 8. Insights page flows

> **Status:** Insights **planned (Sprint 6)**.

### 8.1 All roles — view

| Sees | Admin | Contributor | Reader |
|---|---|---|---|
| KPI tiles (users, views, docs, downloads) | ✅ | ✅ | ✅ |
| Date filter (Last 7 days, custom range, etc.) | ✅ | ✅ | ✅ |
| Category pie chart · Market bar chart | ✅ | ✅ | ✅ |
| Carousels (Top Download · Highest Rating · Top Contributors) | ✅ | ✅ | ✅ |
| See all links | ✅ | ✅ | ✅ |

### 8.2 Admin-only

| Sees | Notes |
|---|---|
| Edit insights CMS | KPI visibility, chart labels, carousel config |
| Raw telemetry / export | Backend analytics lists |

**Contributor & Reader:** view only; no CMS, no export.

---

## 9. End-to-end journey maps

### 9.1 Reader — “Find a launch plan document”

```
Home → click LIBRARY in nav → search "launch plan" → apply CATEGORY filter
→ open document card → Detail panel → download · rate · comment
```

### 9.2 Contributor — “Publish a new strategy guide”

```
Library → CREATE OR UPLOAD → Files upload → fill metadata (required fields)
→ document live in grid → optional: pin or feature (if permitted)
```

### 9.3 Admin — “Update home hero and nav without redeploy”

```
Home → EDIT (Admin Mode ON) → Edit home → Hero section → change headline/image
→ Save & Publish → Edit chrome → adjust nav URL → Save
```

### 9.4 Any user — “Contact an expert”

```
Home → Top Experts → capability tab → Email or Teams on card
OR Home → SME Finder CTA → SME Finder → search/filter → Email/Teams
```

---

## 10. UAT smoke-test scripts (per role)

### 10.1 Reader (15 min)
1. Sign in as KH-Readers member → open Home → confirm **no EDIT** in nav.
2. Confirm hero, quick links, events, top experts render.
3. Open Library → search/filter works → open doc → download works.
4. Confirm **no** CREATE OR UPLOAD, **no** Delete on selection bar.
5. Rate a document and add a comment.
6. SME Finder → search → Email/Teams opens (no Add Profile).

### 10.2 Contributor (20 min)
1. All Reader checks pass.
2. Library → CREATE OR UPLOAD shows **Files upload only** (not folder options).
3. Upload a test file with required metadata → appears in grid.
4. Edit own document properties → save succeeds.
5. Home → **Add Event** → event appears in carousel.
6. Confirm **no** EDIT nav, **no** Edit home / Edit chrome.

### 10.3 Admin (30 min)
1. All Contributor checks pass.
2. Nav shows **EDIT** → toggle Admin Mode → **Edit chrome** + **Edit home** appear.
3. Change hero headline in CMS → Save → page updates without redeploy.
4. Library → CREATE OR UPLOAD shows **Create folder · Files · Folder upload**.
5. Delete another user's document (with confirm dialog).
6. Toggle Admin Mode off → edit buttons disappear.
7. Insights CMS + export (when shipped).

---

## Appendix — Implementation status (current build)

| Page / feature | Live on tenant? | Notes |
|---|---|---|
| Home + khChrome | ✅ | Custom chrome Home-only |
| Home CMS (partial) | ✅ | Hero, Quick Links, Events, Top Experts, SME CTA |
| Library page | 📋 Sprint 3–4 | Web part scaffold only |
| SME Finder page | 📋 Sprint 5 | Top Experts on Home live |
| Insights page | 📋 Sprint 6 | Web part scaffold only |
| Admin Mode bridge | ✅ | Chrome ↔ Home via sessionStorage |

---

*For permissions backing these flows, see `BAT-Knowledge-Hub-Site-Requirements.md`. For CMS field details, see `BAT-Knowledge-Hub-CMS-Guide.md`.*
