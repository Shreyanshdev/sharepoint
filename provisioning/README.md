# Provisioning (SharePoint backend — Sprint 0 Ops track)

Greenfield: the site, lists/libraries, and permissions **do not exist yet** and are created here with PnP PowerShell (idempotent, ordered). This is **Layer 1 of permissions** and must complete **before Sprint 3** and Sprint 4+ (data-bound pages).

**Permission model = `planning/07-permission-model.md` (v2)** — source `references/Knowledge_Platform_Requirements.md`. Uses **standard SharePoint groups** (no custom KH-* groups):
| Role | Standard group | Level |
|---|---|---|
| Owner | Site Owners | Full Control |
| Member | Site Members | Contribute |
| Visitor | Site Visitors | Read |

## Script order — ✅ authored, ready to run
| # | Script | Provisions |
|---|---|---|
| 00 | `00-connect.ps1` | Shared connect helper (dot-sourced by every script below — not run directly) |
| 01 | `01-site-setup.ps1` | Confidential classification + shared site columns (Category/Capability/Market/DRBU) |
| 02 | `02-knowledge-library.ps1` | `KnowledgeLibrary` + metadata cols + major/minor versioning + views/indexes |
| 03 | `03-lists.ps1` | `KhEvents`, `KhDocumentComments`, `KhDocumentRatings`, `KhActivityLog` (+ secondary `KhSmeDirectory` — prefer M365, Δ5) |
| 04 | `04-permissions.ps1` | Assign members to **standard Site Owners / Members / Visitors** (Full Control / Contribute / Read). **Do NOT create custom groups.** |
| 05 | `05-cms-config-lists.ps1` | 5 `Kh*Config` lists (Title, IsActive, ConfigJson, versioning) |
| 06 | `06-cms-config-permissions.ps1` | **Break inheritance**: Owners = Full Control; **Members & Visitors = Read** (keeps CMS Owner-only) |
| 07 | `07-insight-permissions.ps1` | **Break inheritance on `KhActivityLog` → Owners only** (Members/Visitors no access — enforces Insight = Owner-only, Δ3) |
| 08 | `08-cms-config-seed.ps1` | Seed one `IsActive = true` default per config list |
| 09 | `09-activate-chrome-extension.ps1` | **Sprint 3, App Catalog deploy step** — registers a site-scoped Custom Action for the `khChrome` Application Customizer (`ClientSideExtension.ApplicationCustomizer`). Only needed if the `.sppkg` was **not** deployed tenant-wide ("available to all sites automatically") — `skipFeatureDeployment: true` means installing the app via Site Contents alone activates the web part but not the extension. Run once per site after Part 4 of the RUNBOOK. |
| — | `run-all.ps1` | Runs 01–08 in order in a single connected session (00-provisioning only — `09` is a separate, deploy-time step, run manually after the App Catalog upload) |

## How to run (macOS)
PnP.PowerShell cmdlets only exist inside **PowerShell (`pwsh`)**, not `zsh`/`bash`.

```bash
brew install --cask powershell   # once, if not installed
pwsh
```

Then, inside `pwsh`:
```powershell
cd provisioning
./run-all.ps1 -SiteUrl "https://<tenant>.sharepoint.com/sites/<site>" `
              -ClientId "<your-Entra-app-clientid>" `
              -OwnerUpns "owner1@tenant.com" `
              -MemberUpns "member1@tenant.com" `
              -VisitorUpns "visitor1@tenant.com"
```
`-OwnerUpns`/`-MemberUpns`/`-VisitorUpns` are optional at first pass — omit and re-run `04-permissions.ps1` later once you know real accounts. Every script is idempotent (checks-before-create), so re-running `run-all.ps1` is safe.

> **Entra app requirement:** modern PnP.PowerShell needs your own Entra ID app for `Connect-PnPOnline -Interactive`. One-time setup: `Register-PnPEntraIDAppForInteractiveLogin -ApplicationName "PnP-BAT" -Tenant <tenant>.onmicrosoft.com -Interactive`, then pass the printed ClientId above.

## One-time tenant setup (release gate — CON-1)
Enable the Office 365 **Public CDN** (`*/ClientSideAssets`) per `references/BAT-Knowledge-Hub-Requirements.md` §16.1, or SPFx assets 404 as `text/html`. See RUNBOOK Part 3.

## Requirements
- Site Collection Admin + consent to the PnP Entra ID app.
- Scripts MUST be re-runnable without duplicating columns/items (OPS-PROV-2) — verified idempotent.
- After run: verify config-list inheritance (**Member/Visitor = Read**) and **`KhActivityLog` = Owner-only**.
