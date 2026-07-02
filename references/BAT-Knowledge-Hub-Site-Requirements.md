# BAT Knowledge Hub — Site Requirements, Permissions & Access Control

| | |
|---|---|
| **Project** | BAT Knowledge Hub — Custom SharePoint Online Portal |
| **Document type** | Site Requirements & Access Control Specification |
| **Platform** | SharePoint Online (Microsoft 365), SPFx 1.23.1 |
| **Classification** | Confidential — Internal Use Only |
| **Status** | Baseline v1.0 |
| **Owner** | Solution Architecture / Site Owner |
| **Last updated** | 30 Jun 2026 |

> **Purpose.** This document defines everything required to **stand up, secure, and operate** the BAT Knowledge Hub site: tenant prerequisites, licensing, build/deploy access, the full RBAC permission model (groups, permission levels, item-level refinements, config-list grants), per-feature access rules, security/compliance controls, and the access-related operational steps (App Catalog + CDN). It is the authoritative reference for "who can do what, where, and how access is granted."

---

## Table of Contents
1. [Site Definition & Prerequisites](#1-site-definition--prerequisites)
2. [Licensing Requirements](#2-licensing-requirements)
3. [Administrative Access Required to Build & Deploy](#3-administrative-access-required-to-build--deploy)
4. [RBAC — Roles, Groups & Permission Levels](#4-rbac--roles-groups--permission-levels)
5. [Detailed Permission Matrix (per capability)](#5-detailed-permission-matrix-per-capability)
6. [Item-Level Permission Refinements](#6-item-level-permission-refinements)
7. [CMS Configuration List Permissions](#7-cms-configuration-list-permissions)
8. [Per-Page & Per-Feature Access Rules](#8-per-page--per-feature-access-rules)
9. [List & Library Permission Scopes](#9-list--library-permission-scopes)
10. [Tenant Access: App Catalog & CDN](#10-tenant-access-app-catalog--cdn)
11. [Security, Compliance & Data Governance](#11-security-compliance--data-governance)
12. [Provisioning of Groups & Permissions](#12-provisioning-of-groups--permissions)
13. [Access Request & Onboarding Process](#13-access-request--onboarding-process)
14. [Acceptance Criteria (Access & Permissions)](#14-acceptance-criteria-access--permissions)
15. [Appendix — Quick Reference Cards](#appendix--quick-reference-cards)

---

## 1. Site Definition & Prerequisites

| Attribute | Requirement |
|---|---|
| Site template | Modern **Communication Site** (Topic layout, customized) |
| Site classification | **Confidential** (shown next to site title) |
| Theme | BAT navy primary + gold/amber accent; gradient hero |
| Site collection admins | **Minimum 2** designated IT/Site Owner accounts (business continuity) |
| Hub association | Recommended: associate with BAT primary Intranet Hub Site for unified search/nav/theming |
| Storage | M365 pooled storage; monitor Knowledge Library against pooled ceiling |
| Custom script | Not required for app deployment; components ship `requiresCustomScript: false` |

**Prerequisites checklist (before build):**
- [ ] Communication Site provisioned in the BAT tenant
- [ ] Tenant **App Catalog** exists and is reachable
- [ ] Office 365 **Public CDN** enabled (origin `*/ClientSideAssets`) — see §10
- [ ] PnP PowerShell available for provisioning
- [ ] Microsoft Graph permissions available (people search, profile photos, presence, Teams deep links)

---

## 2. Licensing Requirements

| Tier | License | Notes |
|---|---|---|
| Minimum | Microsoft 365 Business Basic | Minimum viable for SharePoint Online access |
| **Recommended** | Microsoft 365 Business Premium | Required for full Power Automate (Phase 2 notifications), Intune-managed device compliance, advanced security |
| Per-user | All Hub users need a SharePoint Online license sufficient to access the site | — |

---

## 3. Administrative Access Required to Build & Deploy

These elevated roles are needed **only by the build/deploy team**, not by end users.

| Task | Required role/access |
|---|---|
| Enable Public CDN, tenant CDN origin | **SharePoint Administrator** or **Global Administrator** |
| Upload/deploy `.sppkg` to App Catalog | **App Catalog site owner** (or SharePoint Admin) |
| Provision site/lists/libraries/groups | **Site Collection Administrator** of the Hub site |
| Run provisioning scripts (PnP PowerShell) | Site Collection Admin + consent to PnP Azure AD app |
| Promote managed properties in Search schema | **SharePoint Administrator** (tenant search schema) |
| Configure Microsoft Graph permissions | **Global Administrator** (admin consent) |

**Principle of least privilege:** grant these roles only for the deployment window; standing access should be limited to ≥ 2 Site Owners.

---

## 4. RBAC — Roles, Groups & Permission Levels

The Hub uses a **three-tier role model** implemented as SharePoint Groups on the site collection, mapped to native permission levels, with item-level refinements layered on top.

```
            ┌───────────────────────────┐
            │      Admin (Full Control)  │
            │  Full site, list, library, │
            │  and permission management │
            └─────────────┬──────────────┘
                          │ inherits Contributor rights + more
            ┌─────────────▼──────────────┐
            │   Contributor (Edit)        │
            │  Upload, edit own content,  │
            │  comment, rate              │
            └─────────────┬──────────────┘
                          │ inherits Reader rights + more
            ┌─────────────▼──────────────┐
            │      Reader (Read)          │
            │  View, search, download,    │
            │  rate, comment              │
            └─────────────────────────────┘
```

| SharePoint Group | Permission Level | Role | Summary |
|---|---|---|---|
| **BAT Knowledge Hub – Admins** | Full Control | Admin | Full CRUD on all content; manage page config (CMS), permissions, navigation, theming, telemetry. |
| **BAT Knowledge Hub – Contributors** | Edit (custom-refined) | Contributor | Upload docs, add/edit events & SME profiles, comment, rate. No page config, no site settings. |
| **BAT Knowledge Hub – Readers** | Read | Reader | View, search, download, rate, comment. No create/edit/delete. |
| BAT Knowledge Hub – Visitors *(optional, future)* | Read (restricted) | Future limited tier | Public/non-confidential content only — Phase 2 candidate. |

### 4.1 Admin (Full Control)
| Permission | Scope |
|---|---|
| Full Control | Entire site collection |
| Upload / Delete / Edit documents | Knowledge Library (any document, any author) |
| Manage Events | `KhEvents` — full CRUD |
| Manage SME Profiles | `KhSmeDirectory` — full CRUD |
| Manage Home/Page Content | All `Kh*Config` lists — full CRUD (CMS) |
| Manage Site Configuration | Settings, navigation, theming, web part config |
| Manage Permissions | Group membership, item-level overrides |
| Manage Insights | Raw `KhDocumentEvents` telemetry + export/reporting |

### 4.2 Contributor (Edit — refined)
| Permission | Scope |
|---|---|
| Upload documents | Knowledge Library |
| Upload new versions | Own documents, or any with explicit item-level Edit |
| Edit own documents/metadata | `Author = [Me]` |
| Comment | Any visible document |
| Rate | Any visible document |
| Add/Edit Events | `KhEvents` |
| Add/Edit SME profiles | `KhSmeDirectory` |

**Restrictions:** cannot manage site settings (nav/theming/web part config), cannot manage permissions, **cannot edit any page configuration (CMS)** in v1.

### 4.3 Reader (Read)
| Permission | Scope |
|---|---|
| View / Search / Filter / Download | Knowledge Library (all visible docs, all filter dimensions) |
| Rate | One rating per user per document, editable |
| Comment | Full commenting + replies |
| Share internal links | Tenant-internal only |

**Restrictions:** cannot upload, edit, or delete.

---

## 5. Detailed Permission Matrix (per capability)

| Capability | Admin | Contributor | Reader |
|---|---|---|---|
| See **EDIT** in nav / enter Admin Mode | ✅ | ❌ | ❌ |
| Open & save **page CMS** panels (all pages) | ✅ | ❌ | ❌ |
| Upload documents | ✅ | ✅ | ❌ |
| Create folders (Library) | ✅ | ❌ | ❌ |
| Folder upload (Library) | ✅ | ❌ | ❌ |
| Files upload (Library) | ✅ | ✅ | ❌ |
| Edit document metadata | ✅ (any) | ✅ (own) | ❌ |
| Upload new version | ✅ (any) | ✅ (own/granted) | ❌ |
| Delete document | ✅ (any) | ✅ (own) | ❌ |
| Rate documents | ✅ | ✅ | ✅ |
| Comment / reply | ✅ | ✅ | ✅ |
| Download documents | ✅ | ✅ | ✅ |
| Add Event (Home) | ✅ | ✅* | ❌ |
| Add SME Profile | ✅ | ✅* | ❌ |
| Edit / Delete SME Profile | ✅ | ✅ (own/granted) | ❌ |
| Email / Teams deep links (SME) | ✅ | ✅ | ✅ |
| View Insights dashboard | ✅ | ✅ | ✅ |
| Access raw telemetry / export | ✅ | ❌ | ❌ |
| Manage site settings / nav / theme | ✅ | ❌ | ❌ |
| Manage permissions / group membership | ✅ | ❌ | ❌ |

\* Per Figma dev notes, "Add Event" and "Add Profile" affordances are **admin-facing** in the default page configuration; the underlying write permission allows Contributor+ where exposed. See §6 and §8.

---

## 6. Item-Level Permission Refinements

Two enforcement styles are used deliberately:

1. **Hidden affordance** — fully hidden when there's no realistic path to success (avoids misleading UX).
2. **Visible affordance + write-time check** — shown universally; permission-denied surfaced only on submit.

| Affordance | Visibility | Write permission check |
|---|---|---|
| **Add Profile** (SME Finder) | Admin (per page config dev note); framework supports Contributor+ write | Contributor+ to save |
| **Edit Properties** (Library) | All roles (own/any per role) | Contributor (own) / Admin (any) |
| **Delete** (any list/library) | Contributor+ only (hidden from Readers) | Enforced at SharePoint permission layer too — defense in depth |
| **Manage Site Configuration / Page CMS** | Admin only (hidden from others) | Admin only |
| **Create or Upload** dropdown options | Role-based (Admin: folder/file/folder-upload; Contributor: files; Reader: none) | Enforced by SharePoint write perms |

**Design rule:** destructive (Delete) and configuration (CMS / site settings) affordances are always hidden from roles that cannot complete them. All other write affordances may be shown with a clear permission-denied message on attempt.

---

## 7. CMS Configuration List Permissions

All five page-configuration lists **break permission inheritance** and apply the Admin-only editing model:

| Config list | Service | Admins | Contributors | Readers |
|---|---|---|---|---|
| `KhChromeConfig` | `HeaderConfigService` | Full Control | Read | Read |
| `KhHomeConfig` | `HomeConfigService` | Full Control | Read | Read |
| `KhLibraryConfig` | `LibraryConfigService` | Full Control | Read | Read |
| `KhSmeConfig` | `SmeConfigService` | Full Control | Read | Read |
| `KhInsightsConfig` | `InsightsConfigService` | Full Control | Read | Read |

**Access enforcement:**
- The CMS framework's `permissionCheck` calls `list.effectiveBasePermissions` on the relevant config list to **gate Edit-button visibility**.
- The **same SharePoint permission** enforces server-side save authorization (no client-only trust).
- Edit affordances are gated on **list edit permission**, not hard-coded role names — so a user with Full Control on a config list gets edit access even without site `manageWeb`.

---

## 8. Per-Page & Per-Feature Access Rules

### 8.1 Global Chrome
| Feature | Access |
|---|---|
| Header/nav/footer (view) | All authenticated users |
| "EDIT" nav entry / Admin Mode | Admin only (gated on `KhChromeConfig` edit) |
| Chrome CMS (logo, nav, footer) | Admin only |

### 8.2 Home
| Feature | Access |
|---|---|
| View hero/quick links/events/experts | All |
| Home CMS (edit content) | Admin only |
| **Add Event** | Admin-facing affordance; Contributor+ write where exposed |
| Watch video / Add to Calendar | All |

### 8.3 Library
| Feature | Access |
|---|---|
| Browse/search/filter/download | All |
| **Create or Upload** | Admin (folder + files + folder upload) · Contributor (files) · Reader (no button) |
| Edit Properties | Contributor (own) / Admin (any) |
| Delete / Move / Copy | Contributor+ (own/granted), Admin (any); Readers never see Delete |
| Rate / Comment | All |
| Library CMS (filters, layout, upload settings) | Admin only |

### 8.4 SME Finder
| Feature | Access |
|---|---|
| Browse/search/filter | All |
| Email / Teams | All |
| **Add Profile** | Admin (default config); Contributor+ write where exposed |
| Edit / Delete profile | Contributor+ (own/granted) / Admin (any); delete via confirm dialog |
| SME CMS (filters, rails, buttons) | Admin only |

### 8.5 Insights
| Feature | Access |
|---|---|
| View KPIs/charts/carousels | All |
| Date-range filtering | All |
| Raw telemetry / export | Admin only |
| Insights CMS (tiles/charts/carousels config) | Admin only |

---

## 9. List & Library Permission Scopes

| Object | Admin | Contributor | Reader | Inheritance |
|---|---|---|---|---|
| `KnowledgeLibrary` | Full | Edit (own) | Read | Inherits site |
| `KhEvents` | Full | Add/Edit | Read | Inherits site |
| `KhSmeDirectory` | Full | Add/Edit; Delete (own/granted) | Read | Inherits site |
| `KhDocumentComments` | Full | Add own | Add own | Inherits site |
| `KhDocumentRatings` | Full | Add/Edit own | Add/Edit own | Inherits site |
| `KhUserActivity` | Full | System-write | System-write | Inherits site |
| `KhDocumentEvents` (telemetry) | Full (read raw) | System-write | System-write | Inherits site |
| `Kh*Config` (×5) | Full Control | Read | Read | **Inheritance broken** |

---

## 10. Tenant Access: App Catalog & CDN

> Access-critical operational steps. Without these, the site renders but custom components fail to load.

### 10.1 Office 365 Public CDN (mandatory)
SPFx assets are served from the Public CDN (`includeClientSideAssets: true`). If not enabled, pages fail with `MIME type ('text/html') is not executable` / `Script error for ...Strings`.

Run as SharePoint/Global Admin (Windows PowerShell 5.1):
```powershell
Install-Module -Name Microsoft.Online.SharePoint.PowerShell -Scope CurrentUser -Force -AllowClobber
Import-Module Microsoft.Online.SharePoint.PowerShell
Connect-SPOService -Url "https://<tenant>-admin.sharepoint.com"

Set-SPOTenantCdnEnabled -CdnType Public -Enable $true
Add-SPOTenantCdnOrigin  -CdnType Public -OriginUrl "*/ClientSideAssets"
Get-SPOTenantCdnEnabled -CdnType Public     # expect: True
Get-SPOTenantCdnOrigins -CdnType Public     # expect: */ClientSideAssets
```
> Use `-Enable` (not `-EnableCdn`). `Set-SPOTenant -EnablePublicCDN` is deprecated. Allow 15–30 min propagation.

### 10.2 App Catalog deployment access
1. Upload the inner **`.sppkg`** (not the CI ZIP) to **App Catalog → Apps for SharePoint**; choose **Replace** + **Deploy/Trust**.
2. Verify `ClientSideAssets` (direct URL `…/<appcatalog>/ClientSideAssets/Forms/AllItems.aspx`) contains `kh-*` JS + `*Strings_*` files. (The library is hidden from Site contents — use the URL.)
3. On the Hub site: **Site contents → New → App** → add **bat-knowledge-hub**; add **khHome** web part to Home; hard refresh.

---

## 11. Security, Compliance & Data Governance

| Control | Requirement |
|---|---|
| Compliance boundary | All data inside M365 (residency, retention, DLP, eDiscovery) — no external DB/hosting |
| Authorization | Native SharePoint permissions; client gating is UX only (defense in depth) |
| Authentication | Inherited from SharePoint/M365 (no custom auth layer) |
| External sharing | Internal-only in Phase 1 (no guest/B2B) |
| Secrets | None in source; `.sppkg`/build artifacts git-ignored |
| Custom script | `requiresCustomScript: false` on all components |
| Destructive actions | Always routed through `ConfirmDialog`; no silent delete |
| Audit trail | Config lists have version history (rollback); document library major/minor versioning |
| Telemetry access | Raw `KhDocumentEvents` restricted to Admins |
| Site classification | Confidential label enforced and displayed |

---

## 12. Provisioning of Groups & Permissions

Scripted, idempotent, ordered (PnP PowerShell):

| Script | Access outcome |
|---|---|
| `04-permissions` | Creates **KH-Admins / KH-Contributors / KH-Readers** groups + assigns Full Control / Edit / Read |
| `05-cms-config-lists` | Creates the five `Kh*Config` lists |
| `06-cms-config-permissions` | **Breaks inheritance** on all five config lists: Admins = Full Control, Contributors/Readers = Read |
| `07-cms-config-seed` | Seeds one `IsActive=true` default config per list |
| `08-sme-directory-seed` | Seeds SME records |

**Requirements:**
- **OPS-PERM-1:** Group→permission-level mapping must match §4.
- **OPS-PERM-2:** Config-list inheritance break must be verified post-run (Contributor/Reader = Read only).
- **OPS-PERM-3:** Scripts re-runnable without duplicating groups/columns/items.

---

## 13. Access Request & Onboarding Process

| Step | Action | Owner |
|---|---|---|
| 1 | User requests access (role: Reader default / Contributor / Admin) | Requester |
| 2 | Approval per least-privilege; Admin requires Site Owner sign-off | Site Owner |
| 3 | Add user to the corresponding SharePoint group (not direct item grants) | Admin |
| 4 | Verify effective access (role smoke test) | Admin |
| 5 | Periodic access review (recommended quarterly) | Site Owner |

**Rules:**
- Grant access via **groups**, never per-item where avoidable.
- Admin tier limited to a small set (≥ 2 Site Owners for continuity).
- Removal/offboarding mirrors onboarding (remove from group).

---

## 14. Acceptance Criteria (Access & Permissions)

- [ ] Three SharePoint groups exist with correct permission levels (Full Control / Edit / Read).
- [ ] Reader cannot upload/edit/delete; can view/search/download/rate/comment.
- [ ] Contributor can upload + edit own + add events/SMEs; cannot open any page CMS or site settings.
- [ ] Admin can enter Admin Mode and edit every page's CMS; changes persist.
- [ ] All five `Kh*Config` lists have inheritance broken (Admins Full Control; others Read).
- [ ] Edit affordances gate on `effectiveBasePermissions`, not hard-coded roles.
- [ ] "Create or Upload" and "Add Profile" honor role rules (per Figma dev notes).
- [ ] Delete affordances hidden from Readers; all deletes confirm-guarded.
- [ ] Public CDN enabled (`True`, origin `*/ClientSideAssets`); assets load HTTP 200 (no `text/html` MIME errors).
- [ ] App deployed from App Catalog and installed on the Hub site; chrome + web parts render with no console errors.

---

## Appendix — Quick Reference Cards

### A. Roles at a glance
| Role | Group | Level | Can edit page config? | Can edit data? |
|---|---|---|---|---|
| Admin | KH-Admins | Full Control | ✅ | ✅ |
| Contributor | KH-Contributors | Edit | ❌ | ✅ |
| Reader | KH-Readers | Read | ❌ | ❌ (rate/comment only) |

### B. "Create or Upload" by role
- **Admin:** Create folder · Files upload · Folder upload
- **Contributor:** Files upload
- **Reader:** No button

### C. Admin-only affordances
EDIT nav / Admin Mode · all page CMS panels · site settings/nav/theme · permission management · raw telemetry export · (default) Add Event / Add Profile.

### D. Everyone (all roles)
View · search · filter · download · rate · comment · Email/Teams deep links · view Insights.

---

*Change control: any change to access rules or permission mappings requires a versioned update to this document and Site Owner/Architect sign-off.*
