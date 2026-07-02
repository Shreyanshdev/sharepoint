# Runbook — Manual / Out-of-Environment Steps to Finish Sprint 0 & 1

Everything **buildable** is done and verified locally (`heft build` green, `.sppkg` emits, all gates pass). The steps below are the parts that **require a SharePoint tenant, a GitHub remote, or a browser** — they cannot be done from a sandbox. Follow in order. Check items off in `progress.md` as you go.

> **Roles you'll need:** SharePoint/Global Admin (CDN), App Catalog owner (deploy), Site Collection Admin (provisioning), GitHub repo admin (CI). Grant only for the window; keep ≥2 standing site owners.

---

## Prerequisites (once)

1. **Use Node 22** (SPFx 1.23.2 needs ≥22.14 <23 — not Node 24):
   ```bash
   nvm install 22 && nvm use 22
   node -v      # v22.x
   ```
2. **Install deps** (lockfile already committed):
   ```bash
   cd spfx
   npm ci
   ```

---

## PART 1 — See it running locally (Sprint 1 runtime proof, quick)

**Fast dev (recommended):** hot reload from localhost — no `.sppkg` deploy.

```bash
cd spfx
npx heft trust-dev-cert    # first time only
npm run dev                # or ../dev.sh from repo root
```

Edit TSX → save → browser refreshes. When done, deploy with `npm run deploy:package` + `../deploy.sh`.

**Workbench-only proof** (Tailwind pipeline in SharePoint context):

1. Point the workbench at a site you can access — edit `spfx/config/serve.json` if needed.
2. Start dev: `npm run dev` (or `npm start` without Tailwind watch).
3. In the workbench canvas, click **+** → add **KH Home**.
4. **Verify:** the probe card renders with **navy background, rounded corners, white pill** → `kh-` utilities work under `.kh-root`.

**Full site preview** (chrome extension + real page): `npm run dev:site`

> The fuller isolation proof (SharePoint global styles vs `kh-` specificity, first-paint budget) is best confirmed on a **real deployed page** — Part 5.

---

## PART 2 — Provision the SharePoint backend (Sprint 0, Ops)

Creates the site data + permissions (Owner/Member/Visitor per `planning/07-permission-model.md`). Uses **PnP.PowerShell**, which only runs inside **PowerShell (`pwsh`)** — not zsh/bash.

1. Install PowerShell (once) and launch it:
   ```bash
   brew install --cask powershell
   pwsh
   ```
   Your prompt becomes `PS >` — run everything below **inside `pwsh`**, not zsh.

2. Install PnP.PowerShell and register your Entra app (**one-time**; modern PnP.PowerShell requires your own app for interactive login — the shared Microsoft app was retired):
   ```powershell
   Install-Module PnP.PowerShell -Scope CurrentUser -Force
   Register-PnPEntraIDAppForInteractiveLogin -ApplicationName "PnP-BAT" -Tenant creonstudio.onmicrosoft.com -Interactive
   # prints an AzureAppId/ClientId — save it, e.g. c991df33-c238-40af-87b7-f3138a338270
   ```

3. Run all 8 provisioning scripts in order (already authored in `provisioning/`):
   ```powershell
   cd /Users/vasu/Desktop/sharepoint/provisioning
   ./run-all.ps1 -SiteUrl "https://creonstudio.sharepoint.com/sites/BAT" `
                 -ClientId "c991df33-c238-40af-87b7-f3138a338270" `
                 -OwnerUpns "owner1@creonstudio.com" `
                 -MemberUpns "member1@creonstudio.com" `
                 -VisitorUpns "visitor1@creonstudio.com"
   ```
   This connects once (interactive sign-in prompt appears — approve it) and runs, in order:
   `01-site-setup` → `02-knowledge-library` → `03-lists` → `04-permissions` (standard Site Owners/Members/Visitors) → `05-cms-config-lists` → `06-cms-config-permissions` (break inheritance: Owners=Full Control, Members/Visitors=Read) → `07-insight-permissions` (`KhActivityLog` → Owners ONLY, Δ3) → `08-cms-config-seed`.

   Every script is idempotent — safe to re-run `run-all.ps1` if it's interrupted, or run any `0X-*.ps1` individually. If you don't have real user UPNs yet, omit the `-OwnerUpns`/`-MemberUpns`/`-VisitorUpns` params and run `04-permissions.ps1` again later.

4. **Verify permissions** (as a test Member/Visitor, or check effective perms):
   - Members & Visitors = **Read** on the 5 `Kh*Config` lists.
   - Members & Visitors have **no access** to `KhActivityLog` (Insight telemetry).
   - Promote managed properties (`KhCategory`, `KhCapability`, `KhMarket`) in the Search schema (SharePoint Admin → Search).

---

## PART 3 — Enable the Office 365 Public CDN (Sprint 0, release gate)

Mandatory or SPFx assets 404 as `text/html`. Run as **SharePoint/Global Admin** in **Windows PowerShell 5.1**:

```powershell
Install-Module -Name Microsoft.Online.SharePoint.PowerShell -Scope CurrentUser -Force -AllowClobber
Import-Module Microsoft.Online.SharePoint.PowerShell
Connect-SPOService -Url "https://<tenant>-admin.sharepoint.com"

Set-SPOTenantCdnEnabled -CdnType Public -Enable $true
Add-SPOTenantCdnOrigin  -CdnType Public -OriginUrl "*/ClientSideAssets"

Get-SPOTenantCdnEnabled  -CdnType Public   # expect: True
Get-SPOTenantCdnOrigins  -CdnType Public   # expect: */ClientSideAssets
```
> Parameter is `-Enable` (not `-EnableCdn`). Allow **15–30 min** propagation before deploying.

---

## PART 4 — Deploy the package & install (Sprint 0)

**One command (recommended):** builds the `.sppkg`, uploads to App Catalog, reinstalls on the BAT site, and activates chrome:

```bash
cd /Users/vasu/Desktop/sharepoint
./deploy.sh
```

Sign in when PowerShell prompts (Entra interactive login). The script prints the expected build version at the end — confirm it in F12 Console on the live site.

Manual steps (if you prefer):

1. Build the production package locally (always run **build then package** — `npm run package` alone can ship stale bundles if `lib/` wasn't recompiled):
   ```bash
   cd spfx && npm run build && npm run package
   # → spfx/sharepoint/solution/bat-knowledge-hub-solution.sppkg   (this exact filename — config/package-solution.json's zippedPackage)
   # Bump solution + feature version in config/package-solution.json before each tenant upload (cache bust).
   ```
2. Open the **tenant App Catalog**: `https://<tenant>.sharepoint.com/sites/appcatalog` → **Apps for SharePoint**.
3. **Upload** `bat-knowledge-hub-solution.sppkg`. When prompted **"A solution with the same product ID already exists"**, choose **Replace** (not skip). In the trust dialog, tick **"Make this solution available to all sites"** if you want the khChrome extension to auto-activate everywhere; otherwise deploy explicitly and see step 7 below.
4. Confirm assets: open `…/appcatalog/ClientSideAssets/Forms/AllItems.aspx` — you should see `kh-home-web-part.js`, `kh-chrome-application-customizer.js`, and `header-background_*.jpg`. Open `kh-home-web-part.js` in the browser and search for `KH_HOME_BUILD = '2.0.2.0'` — if you see `Tailwind pipeline probe`, the **wrong file** was uploaded.
5. On the **target site**, force the site to pick up the new catalog version (upload alone often leaves stale JS):
   ```powershell
   cd /Users/vasu/Desktop/sharepoint/provisioning
   ./10-redeploy-site-app.ps1
   ```
   Or manually: **Site contents** → remove **bat-knowledge-hub** app → **New → App** → add it again.
6. Edit **Home.aspx** → confirm the **KH Home** web part is on the canvas → **Publish** (only needed once; republish after redeploy if the page still looks wrong).
7. **If you did NOT tick "available to all sites automatically" in step 3** — adding the app via Site Contents only installs the **web part**; it does **not** activate the **khChrome Application Customizer** (header/nav/footer). `config/package-solution.json` sets `"skipFeatureDeployment": true`, so the extension needs an explicit site-scoped Custom Action:
   ```powershell
   cd /Users/vasu/Desktop/sharepoint/provisioning
   ./09-activate-chrome-extension.ps1 -SiteUrl "https://creonstudio.sharepoint.com/sites/BAT" -ClientId "c991df33-c238-40af-87b7-f3138a338270"
   ```
   Idempotent — safe to re-run. Do this **once per site** the chrome should appear on.
8. **Hard refresh** (Ctrl/Cmd+Shift+R) or InPrivate — you should now see the navy header banner (BAT logo, HOME/LIBRARY/SME FINDER/INSIGHT nav, background image) and the in-flow footer, not just the native SharePoint chrome. In F12 console, confirm `khChrome initialized (build 2.0.2.0)` and `[khHome] build 2.0.2.0` (no `SPFI not initialized` errors). Network tab should load `header-background_*.jpg` from ClientSideAssets (200).

### Still showing old UI? (Sprint 2 probe card / CONFIDENTIAL bar)

Your screenshot means SharePoint is **still loading old JavaScript**, not that the code fix failed. The local package **2.0.2.0** no longer contains the probe text or `SecondaryBar`.

Before upload, on your Mac run:
```bash
cd spfx && npm run deploy:package
# Must print: Home build 2.0.2.0, Chrome build 2.0.2.0, all sanity checks OK
# Upload THIS file only:
# spfx/sharepoint/solution/bat-knowledge-hub-solution.sppkg
```

On the live page (F12 → Console): if you **do not** see `[khHome] build 2.0.2.0`, the tenant has not picked up the new package — repeat steps 3–5 above (Replace in catalog + `./10-redeploy-site-app.ps1`).

---

## PART 5 — Confirm Sprint 1 isolation on the live page (browser)

On the deployed Home page (F12 DevTools):
- [ ] `kh-` utilities render under `.kh-root` (inspect the web part DOM).
- [ ] SharePoint suite bar / command bars / panels look **normal** (Preflight-off ⇒ no reset leaked).
- [ ] Pick a `kh-` element → confirm its styles win (rule shows `.kh-root .kh-…`, not overridden by SP globals).
- [ ] Network tab: bundles return **200** from the CDN (`*.sharepointonline.com/…/ClientSideAssets/…`), no `MIME type ('text/html')` errors, no console errors.
- [ ] (Optional) Performance: first paint of custom UI < ~500 ms on warm load.

Tick **Sprint 1 doc 03 §8 runtime** in `progress.md` when all pass.

### Sprint 2 permission probe (same deployed page)
The KH Home web part also renders a live role-resolution probe. Confirm it against real SharePoint permissions (not just the unit-test mocks):
- [ ] Signed in as an **Owner** (Site Owners group) → page shows "Resolved role: owner" **and** the "Owner-only content visible (Insight gate probe passed)" pill.
- [ ] Signed in as a **Member** (Site Members) → shows "Resolved role: member", Owner-only pill **hidden**.
- [ ] Signed in as a **Visitor** (Site Visitors) → shows "Resolved role: visitor", Owner-only pill **hidden**.

Tick **Sprint 2 permission foundation — live verification** in `progress.md` when all three pass.

---

## PART 6 — GitHub remote + CI (Sprint 0)

1. Create the remote and push (repo already `git init`'d on `main`):
   ```bash
   cd /Users/vasu/Desktop/sharepoint
   git add -A
   git commit -m "chore: Sprint 0/1 foundation (SPFx 1.23.2 + Tailwind pipeline)"
   gh repo create bat-knowledge-hub --private --source=. --push
   # or: git remote add origin <url> && git push -u origin main
   ```
2. Create `develop` and protect branches (Settings → Branches): no direct push to `main`.
3. Open a test PR into `develop` → confirm **`.github/workflows/build.yml` goes green** (install → lint → depcruise → scss-guard → test → build → package). CI uses Node 22.

---

## PART 7 — Small config fixes (do before production)

- [ ] `config/serve.json` `initialPage` → your real site (Part 1).
- [ ] Replace synthetic **GUIDs** with real ones for production: solution id in `config/package-solution.json`, feature id, and component ids in the two `*.manifest.json`. (They build fine as-is, but should be unique/owned for a real tenant.)
- [ ] Set ≥2 **Site Collection Admins** (business continuity).

---

## Done-when checklist (maps to progress.md)

| Item | Where | Done |
|---|---|---|
| Node 22 + `npm ci` | local | ☐ |
| Workbench render check | Part 1 | ☐ |
| Provision lists + Owner/Member/Visitor + inheritance breaks | Part 2 | ☐ |
| Public CDN enabled | Part 3 | ☐ |
| `.sppkg` deployed + web part added | Part 4 | ☐ |
| Live isolation + 200-from-CDN verified | Part 5 | ☐ |
| GitHub push + CI green | Part 6 | ☐ |
| serve.json / GUIDs / admins | Part 7 | ☐ |

When all are ticked, Sprint 0 & 1 are 100% closed (build + tenant + CI) and Sprint 3 provisioning gate is satisfied.
