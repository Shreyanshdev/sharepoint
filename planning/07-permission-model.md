# 07 — Permission Model (v2) — **supersedes the old RBAC**

> **Source of truth:** `references/Knowledge_Platform_Requirements.md` §3 + §3.5 + §5. This **replaces** the permission model previously taken from `BAT-Knowledge-Hub-Site-Requirements.md` (custom `Admin/Contributor/Reader` / `KH-*` groups). Where the two conflict, **this document wins.**

---

## 1. Roles → SharePoint groups → permission levels
Use **standard, out-of-the-box SharePoint groups** — no custom-named groups.

| Role | Standard SharePoint group | Permission level | Focus |
|---|---|---|---|
| **Owner** | Site Owners | **Full Control** | Governance, structure, security, CMS |
| **Member** | Site Members | **Contribute** | Productivity & collaboration (content) |
| **Visitor** | Site Visitors | **Read** | Information consumption |

Predefined levels available if finer grain is ever needed: View Only, Read, Contribute, Edit, Design, Full Control.

## 2. Capability matrix (Knowledge_Platform §3.3)
| Capability | Owner | Member | Visitor |
|---|:--:|:--:|:--:|
| Manage site permissions | ✅ | ❌ | ❌ |
| Apply site templates | ✅ | ❌ | ❌ |
| Change branding & themes | ✅ | ❌ | ❌ |
| Create/Delete lists & libraries | ✅ | ⚠️ limited | ❌ |
| Add, Edit & Delete documents | ✅ | ✅ | ❌ |
| Delete versions of items | ✅ | ✅ | ❌ |
| View pages & list items | ✅ | ✅ | ✅ |
| Download documents | ✅ | ✅ | ✅ |

## 3. Page/feature visibility & capability (Knowledge_Platform §3.5) — authoritative
| Area | Owner | Member | Visitor |
|---|---|---|---|
| **Home** | Events (approve/add/edit/remove); Quick Links, Trending Doc, Popular Tags, Top Expert, SME Finder sections (**edit/remove**); Document Listing (sort) | Events (**add/edit/remove**); all other sections **view-only**; Document Listing (sort) | All **view-only**; Document Listing (sort) |
| **Document (Listing)** | Create folder, upload file/folder, edit/remove, filter/sort, search, pin, share, download, feedback, rate | Upload **file**, edit/remove, filter/sort, search, pin, share, download, feedback, rate | Filter/sort, search, pin, share, download, feedback, rate |
| **SME Finder** | Approve, **add/edit/remove**, filter, search, email, chat | **Add**, filter, search, email, chat | Filter, search, email, chat |
| **Insight** | Full access (Live Activity, Platform Engagement, Top Download, Top Contributors, Dashboard) | **No access** | **No access** |

## 4. Deltas from the old model (what changed)
| # | Old (superseded) | New (this doc) |
|---|---|---|
| Δ1 | Roles `Admin / Contributor / Reader`, custom `KH-Admins/Contributors/Readers` groups | **`Owner / Member / Visitor`**, standard **Site Owners/Members/Visitors** groups |
| Δ2 | Permission levels: Full Control / **custom-refined Edit** / Read | **Full Control / Contribute / Read** (standard) |
| Δ3 | **Insights viewable by ALL** (telemetry export admin-only) | **Insight is Owner-only** — Members & Visitors get **no access** |
| Δ4 | SME "Add Profile" **Admin-only** (per Figma dev note) | **Owner + Member** can add (Member: add; Owner: add/edit/remove/approve) |
| Δ5 | SME directory = custom `KhSmeDirectory` list | **M365 profile integration** (auto-sync, "governance without overhead") — SME list optional/secondary |
| Δ6 | "Create or Upload" — Admin(folder+files+folder), Contributor(files), Reader(none) | Same shape, renamed: **Owner**(folder+file/folder), **Member**(file), **Visitor**(none) |
| Δ7 | Home "Add Event" Admin **+ Contributor** | **Owner + Member** (Member add/edit/remove events) |

Unchanged in spirit: page **CMS/section editing is Owner-only**; destructive actions confirm-guarded; native SharePoint enforces authorization (client gating = UX only).

## 5. Enforcement model
- **Authorization = native SharePoint permissions** (group membership + permission level). Client-side gating is **UX only**; the server always enforces (defense in depth). (Knowledge_Platform §5.3)
- **Role detection in SPFx:** resolve the current user's effective role via permission check — `web`/`list.effectiveBasePermissions` (e.g. `ManageWeb`/`ManagePermissions` ⇒ Owner; `AddListItems`/`EditListItems` ⇒ Member; else Visitor) and/or Site Owners/Members/Visitors group membership. Cache per session.
- **`<PermissionGate role="owner|member|visitor" />`** and `useRole()` / `useCan(capability)` gate every affordance in §3.
- **CMS = Owner-only:** because Members have site-wide **Contribute**, the five `Kh*Config` lists **break inheritance** (Owners = Full Control, Members & Visitors = Read) so Members cannot edit page config even though they can edit content lists. This mechanism is retained; only the group names change.
- **Insight page = Owner-only:** the `khInsights` web part renders its content **only for Owners**; Members/Visitors see a "no access" state (or the web part is not surfaced to them). Telemetry lists readable by Owners only.

## 6. Provisioning implications (updates S0 Ops track)
- **Do not create custom groups.** Use the site's default **Site Owners / Site Members / Site Visitors** (Full Control / Contribute / Read). The old `04-permissions` step that created `KH-Admins/Contributors/Readers` is **replaced** by assigning members to the standard groups.
- `06-cms-config-permissions` still breaks inheritance on the five `Kh*Config` lists → **Owners = Full Control; Members & Visitors = Read** (keeps CMS Owner-only under standard groups).
- Restrict telemetry/Insight source lists to **Owners** (break inheritance → Members/Visitors = no access) so §3.5 Insight = Owner-only holds server-side.
- SME Finder: prefer **M365 profile data** (Graph) over a maintained list (Δ5); any SME list is secondary/curation only.

## 7. Open items (Knowledge_Platform §6)
- **Search** is "nice to have" — scope/priority/timeline TBC (native SharePoint search result page).
- Define the **Member "limited" Create/Delete lists & libraries** boundary (⚠️ in §3.3) precisely.
- **Power BI** integration scope for Insight (native vs embedded vs linked).

## 8. Impact on the rest of the plan
- Docs 01/02/05/06 + provisioning + progress updated to use **Owner/Member/Visitor** and **Insight = Owner-only**.
- Terminology note: this doc also renames pages (**Document**, **Insight** singular). Page-rename is **out of scope for this permission change** (Figma/other docs still say Library/Insights); tracked separately if you want the rename applied.
