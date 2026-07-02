# BAT Knowledge Hub — Technology Stack & Versions

| | |
|---|---|
| **Project** | BAT Knowledge Hub — SharePoint Online Portal |
| **Document type** | Tech stack reference |
| **Source of truth** | `spfx/package.json`, `PROJECT.md`, repo config |
| **Last updated** | 1 Jul 2026 |

> **Note:** Runtime versions pinned in `package.json` may differ slightly from CI/Docker (e.g. Node 20 in GitHub Actions vs Node ≥ 22.14 in `engines`). Use `spfx/package-lock.json` for exact resolved dependency versions after `npm ci`.

---

## Table of Contents

1. [Platform & hosting](#1-platform--hosting)
2. [Frontend (SPFx)](#2-frontend-spfx)
3. [UI & styling](#3-ui--styling)
4. [Data access](#4-data-access)
5. [Build toolchain](#5-build-toolchain)
6. [Testing & quality](#6-testing--quality)
7. [SharePoint solution package](#7-sharepoint-solution-package)
8. [Provisioning & operations](#8-provisioning--operations)
9. [Dev environment (Docker)](#9-dev-environment-docker)
10. [CI/CD](#10-cicd)
11. [Source control](#11-source-control)
12. [SPFx components in this solution](#12-spfx-components-in-this-solution)
13. [SharePoint data stores](#13-sharepoint-data-stores)
14. [Not used in Phase 1](#14-not-used-in-phase-1)
15. [Version quick-reference table](#15-version-quick-reference-table)

---

## 1. Platform & hosting

| Technology | Version / detail |
|---|---|
| **Microsoft 365** | SharePoint Online (modern experience) |
| **Hosting** | SharePoint site (e.g. BATStaging tenant site) |
| **Identity** | Microsoft Entra ID (Azure AD) — M365 SSO |
| **Primary data store** | SharePoint Lists + Document Libraries |
| **Search** | Microsoft Search / SharePoint search index (Library/SME — planned) |
| **Asset delivery** | Office 365 **Public CDN** + App Catalog `ClientSideAssets` |
| **Deployment** | SharePoint **App Catalog** (`.sppkg`) |
| **Minimum license (spec)** | Microsoft 365 Business Basic |
| **Recommended license (spec)** | Microsoft 365 Business Premium |

---

## 2. Frontend (SPFx)

| Technology | Version |
|---|---|
| **SharePoint Framework (SPFx)** | **1.23.1** |
| **React** | **17.0.1** |
| **React DOM** | **17.0.1** |
| **TypeScript** | **~5.8.0** |
| **tslib** | **2.3.1** |

### Microsoft SPFx packages (all **1.23.1**)

| Package | Purpose |
|---|---|
| `@microsoft/sp-core-library` | Core SPFx runtime |
| `@microsoft/sp-webpart-base` | Web parts |
| `@microsoft/sp-application-base` | Application Customizer (khChrome) |
| `@microsoft/sp-component-base` | Component base |
| `@microsoft/sp-property-pane` | Property pane |
| `@microsoft/sp-http` | HTTP / Graph client |
| `@microsoft/sp-dialog` | Dialogs |
| `@microsoft/sp-lodash-subset` | Lodash subset |
| `@microsoft/sp-office-ui-fabric-core` | Fabric core styles |
| `@microsoft/decorators` | SPFx decorators |

### Type definitions

| Package | Version |
|---|---|
| `@types/react` | **17.0.45** |
| `@types/react-dom` | **17.0.17** |
| `@types/node` | **^20.0.0** |
| `@types/webpack-env` | **~1.15.2** |
| `@types/jest` | **30.0.0** |

---

## 3. UI & styling

| Technology | Version / approach |
|---|---|
| **Fluent UI (React)** | **^8.106.4** (`@fluentui/react`) |
| **Styling** | **SCSS modules** (`.module.scss`) — **not Tailwind** |
| **Design tokens** | `spfx/src/shared/theme/tokens.ts` |
| **Fluent theme helper** | `spfx/src/shared/theme/batTheme.ts` |
| **Primary font** | **Inter** (Google Fonts — weights 400, 500, 600, 700) |
| **Inline styles** | React `style={{}}` in chrome/CMS (uses tokens) |

---

## 4. Data access

| Technology | Version |
|---|---|
| **PnPjs — SharePoint** | **^3.21.0** (`@pnp/sp`) |
| **PnPjs — Microsoft Graph** | **^3.21.0** (`@pnp/graph`) |
| **PnPjs — Core** | **^3.21.0** (`@pnp/core`) |
| **PnPjs — Queryable** | **^3.21.0** (`@pnp/queryable`) |
| **PnPjs — Logging** | **^3.21.0** (`@pnp/logging`) |

**Pattern:** All list/library CRUD goes through service classes (`DocumentService`, `EventsService`, `HomeConfigService`, etc.) using PnPjs on top of SharePoint REST.

---

## 5. Build toolchain

| Technology | Version |
|---|---|
| **Node.js** (local `engines`) | **≥ 22.14.0 &lt; 23.0.0** |
| **npm** | Uses `package-lock.json` (`npm ci` in CI) |
| **Rushstack Heft** | **1.2.17** (`@rushstack/heft`) |
| **SPFx Heft plugins** | **1.23.1** (`@microsoft/spfx-heft-plugins`) |
| **SPFx web build rig** | **1.23.1** (`@microsoft/spfx-web-build-rig`) |
| **Webpack** | **5.x** (via SPFx build pipeline) |
| **css-loader** | **~7.1.2** |
| **SASS/SCSS compiler** | Built into SPFx Heft pipeline |

### npm scripts (`spfx/`)

| Script | Command |
|---|---|
| `npm start` | `heft start --clean` (local workbench) |
| `npm run build` | `heft build --clean` |
| `npm run package` | Production build + `.sppkg` |
| `npm run lint` | ESLint on `src` |
| `npm test` | Jest via Heft |

---

## 6. Testing & quality

| Technology | Version |
|---|---|
| **ESLint** | **9.37.0** |
| **@microsoft/eslint-config-spfx** | **1.23.1** |
| **@microsoft/eslint-plugin-spfx** | **1.23.1** |
| **eslint-plugin-react-hooks** | **5.2.0** |
| **Jest** | Via Heft (`heft test`) |
| **React Testing Library** | **^12.1.5** |
| **@testing-library/jest-dom** | **^5.17.0** |
| **@testing-library/user-event** | **^14.4.3** |

---

## 7. SharePoint solution package

| Item | Value |
|---|---|
| **Solution name** | `bat-knowledge-hub-client-side-solution` |
| **Package file** | `spfx/sharepoint/solution/bat-knowledge-hub-updated.sppkg` |
| **Solution version** | **1.0.0.0** |
| **Solution GUID** | `720e0e94-e69a-4981-9b8f-cc6c01b40da6` |
| **includeClientSideAssets** | `true` |
| **npm package version** | **0.0.1** |

---

## 8. Provisioning & operations

| Technology | Version / detail |
|---|---|
| **PnP PowerShell** | `Microsoft.Online.SharePoint.PowerShell` (tenant admin) |
| **Provisioning scripts** | `provisioning/*.ps1` (PnP) |
| **Entra app registration** | Client ID used for `-ClientId` in scripts |
| **Tenant CDN setup** | `Set-SPOTenantCdnEnabled -CdnType Public -Enable $true` |

### Provisioning script order

| Step | Script |
|---|---|
| 1 | `01-site-setup.ps1` |
| 2 | `02-knowledge-library.ps1` |
| 3 | `03-lists.ps1` |
| 4 | `04-permissions.ps1` |
| 5 | `05-cms-config-lists.ps1` |
| 6 | `06-cms-config-permissions.ps1` |
| 7 | `07-cms-config-seed.ps1` |
| 8 | `08-pages.ps1` (if present) |

---

## 9. Dev environment (Docker)

| Service | Image / version |
|---|---|
| **SPFx container** | `node:20-bookworm` |
| **Yeoman / Gulp** | Global in Dockerfile (`yo`, `gulp-cli`) |
| **SPFx generator** | `@microsoft/generator-sharepoint@latest` |
| **API container** | Placeholder (`docker/Dockerfile.api`) |
| **Azurite** | `mcr.microsoft.com/azure-storage/azurite` (local Azure storage emulator) |

### Docker Compose ports

| Service | Port |
|---|---|
| SPFx workbench | **4321** |
| API (future) | **7071** |
| Azurite blob/queue/table | **10000–10002** |

---

## 10. CI/CD

| Technology | Version / detail |
|---|---|
| **Platform** | **GitHub Actions** |
| **Workflow** | `.github/workflows/build.yml` |
| **Runner** | `ubuntu-latest` |
| **Node in CI** | **20** (`actions/setup-node@v4`) |
| **Checkout** | `actions/checkout@v4` |
| **Artifact upload** | `actions/upload-artifact@v4` |
| **CI steps** | lint → test → build → package (main/develop) |

---

## 11. Source control

| Technology | Detail |
|---|---|
| **Git** | Repository: `bat-knowledge-hub` |
| **Remote** | GitHub |
| **Branch strategy** | `main` (production), `develop` (integration), `feature/*` |
| **PR tooling** | `gh` CLI (per team workflow) |

---

## 12. SPFx components in this solution

| Component | Type | Status |
|---|---|---|
| **khChrome** | Application Customizer | Live — header, nav, footer, CMS |
| **khHome** | Web Part | Live — Home page sections |
| **khLibrary** | Web Part | Scaffold |
| **khSme** | Web Part | Scaffold |
| **khInsights** | Web Part | Scaffold |

---

## 13. SharePoint data stores

| List / library | Display title | Used for |
|---|---|---|
| Document library | **Knowledge Library** | Documents (internal URL: `KnowledgeLibrary`) |
| `KhEvents` | KhEvents | Events carousel |
| `KhSmeDirectory` | KhSmeDirectory | SME profiles |
| `KhHomeConfig` | KhHomeConfig | Home CMS |
| `KhChromeConfig` | KhChromeConfig | Header/footer CMS |
| `KhLibraryConfig` | KhLibraryConfig | Library page CMS |
| `KhSmeConfig` | KhSmeConfig | SME page CMS |
| `KhInsightsConfig` | KhInsightsConfig | Insights CMS |
| `KhDocumentComments` | Comments | Document comments |
| `KhDocumentRatings` | Ratings | Star ratings |
| `KhUserActivity` | User activity | Last viewed / recently viewed |
| `KhDocumentEvents` | Analytics events | Views/downloads telemetry |

---

## 14. Not used in Phase 1

| Technology | Status |
|---|---|
| **Tailwind CSS** | Not used (SCSS modules instead) |
| **Custom React SPA host** | Not used |
| **SQL / Cosmos DB** | Not used |
| **Azure Functions API** | Scaffold only (`api/`, Docker) |
| **Power BI embedded** | Phase 2+ |
| **Microsoft Copilot** | Phase 2+ |
| **Power Automate workflows** | Phase 2+ |

---

## 15. Version quick-reference table

| Layer | Technology | Version |
|---|---|---|
| Platform | SharePoint Online | M365 (tenant) |
| Framework | SPFx | **1.23.1** |
| UI library | React | **17.0.1** |
| Language | TypeScript | **~5.8.0** |
| Components | Fluent UI | **^8.106.4** |
| Styling | SCSS modules | SPFx built-in SASS |
| SharePoint API | PnPjs | **^3.21.0** |
| Build | Heft | **1.2.17** |
| Bundler | Webpack | **5.x** |
| Lint | ESLint | **9.37.0** |
| Test | Jest + RTL | **^12.1.5** |
| Node (local) | Node.js | **≥ 22.14 &lt; 23** |
| Node (CI/Docker) | Node.js | **20** |
| Package output | `.sppkg` | **1.0.0.0** |
| Font | Inter | Google Fonts |

---

## Related documents

| Document | Location |
|---|---|
| Master spec | `bat-knowledge-hub/PROJECT.md` |
| Sprint plan | `bat-knowledge-hub/docs/sprint-plan.md` |
| Git strategy | `bat-knowledge-hub/docs/git-strategy.md` |
| Provisioning guide | `bat-knowledge-hub/provisioning/README.md` |
| Requirements (Desktop) | `BAT-Knowledge-Hub-Requirements.md` |
| Site permissions (Desktop) | `BAT-Knowledge-Hub-Site-Requirements.md` |

---

*To refresh dependency versions after upgrades, run `npm list` in `spfx/` or inspect `spfx/package-lock.json`.*
