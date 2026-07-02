<#
.SYNOPSIS
    One-command tenant deploy: build .sppkg → upload App Catalog → reinstall site app → activate chrome.

.DESCRIPTION
    Replaces the manual RUNBOOK Part 4 steps. Safe to re-run (uses -Overwrite on catalog upload).

.USAGE
    # From repo root (recommended):
    ./deploy.sh

    # Or inside pwsh:
    cd provisioning
    ./11-deploy-sppkg.ps1

    # Skip rebuild if you already ran npm run deploy:package:
    ./11-deploy-sppkg.ps1 -SkipBuild

    # Catalog already uploaded — only install on BAT site + activate chrome:
    ./11-deploy-sppkg.ps1 -SiteOnly

.PARAMETER SkipBuild
    Skip npm run deploy:package (use existing .sppkg on disk).

.PARAMETER SiteOnly
    Skip build + catalog upload. Looks up the app in tenant catalog, installs on BAT site, activates chrome.

.PARAMETER CatalogAppId
    Optional. Tenant catalog app instance Id (from a prior upload log). If omitted, resolved automatically.
#>

param(
    [string]$SiteUrl = "https://creonstudio.sharepoint.com/sites/BAT",
    [string]$CatalogUrl = "https://creonstudio.sharepoint.com/sites/appcatalog",
    [string]$ClientId = "c991df33-c238-40af-87b7-f3138a338270",
    [string]$RepoRoot = "",
    [string]$CatalogAppId = "",
    [switch]$SkipBuild,
    [switch]$SiteOnly
)

$ErrorActionPreference = "Stop"

$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
if ([string]::IsNullOrWhiteSpace($RepoRoot)) {
    $RepoRoot = (Resolve-Path (Join-Path $ScriptDir "..")).Path
}

$SOLUTION_ID = "210a2c19-0bb9-4f8a-9571-a8bfee36814a"
$APP_TITLE = "bat-knowledge-hub-client-side-solution"
$CHROME_COMPONENT_ID = "40006c61-ebe8-45c3-bd8f-67486428b79f"
$SpfxDir = Join-Path $RepoRoot "spfx"
$PackagePath = Join-Path $SpfxDir "sharepoint/solution/bat-knowledge-hub-solution.sppkg"
$PackageConfigPath = Join-Path $SpfxDir "config/package-solution.json"

function Write-Phase([string]$Message) {
    Write-Host "`n=== $Message ===" -ForegroundColor Cyan
}

function Ensure-PnPModule {
    if (-not (Get-Module -ListAvailable -Name PnP.PowerShell)) {
        Write-Host "Installing PnP.PowerShell for current user..." -ForegroundColor Yellow
        Install-Module PnP.PowerShell -Scope CurrentUser -Force
    }
    Import-Module PnP.PowerShell -ErrorAction Stop
}

function Connect-TenantSite {
    param([string]$Url)
    Write-Host "Connecting to $Url ..." -ForegroundColor Yellow
    Connect-PnPOnline -Url $Url -Interactive -ClientId $ClientId
}

function Get-ExpectedBuildVersion {
    if (-not (Test-Path $PackageConfigPath)) {
        throw "Missing $PackageConfigPath"
    }
    $cfg = Get-Content $PackageConfigPath -Raw | ConvertFrom-Json
    return [string]$cfg.solution.version
}

function Ensure-SiteAppFromTenantCatalog {
    param(
        [Parameter(Mandatory = $true)]
        [string]$CatalogAppId
    )

    # Connected to target site. Default Get-PnPApp = tenant catalog + install state on THIS site.
    # Do NOT use -Scope Site here — that requires a site-collection app catalog (missing on this tenant).
    $appMeta = Get-PnPApp -Identity $CatalogAppId -ErrorAction SilentlyContinue
    if (-not $appMeta) {
        throw "App $CatalogAppId not found in tenant catalog."
    }

    if ($appMeta.InstalledVersion) {
        Write-Host "Uninstalling v$($appMeta.InstalledVersion) from site (refresh ClientSideAssets)..." -ForegroundColor Yellow
        Uninstall-PnPApp -Identity $appMeta.Id
        Start-Sleep -Seconds 10
    }

    Write-Host "Installing from tenant catalog (AppId: $CatalogAppId)..." -ForegroundColor Yellow
    Install-PnPApp -Identity $CatalogAppId
    Start-Sleep -Seconds 10
    Write-Host "App installed on site." -ForegroundColor Green
}

function Resolve-CatalogAppId {
    if ($CatalogAppId) {
        return $CatalogAppId
    }

    Write-Host "Looking up app in tenant catalog (product id $SOLUTION_ID)..." -ForegroundColor Yellow
    Connect-TenantSite -Url $CatalogUrl
    $app = Get-PnPApp -Scope Tenant -ErrorAction Stop |
        Where-Object { $_.AppId -eq $SOLUTION_ID -or $_.Title -eq $APP_TITLE } |
        Select-Object -First 1

    if (-not $app) {
        throw "App '$APP_TITLE' not in tenant catalog. Run full deploy first (./deploy.sh)."
    }

    Write-Host "Found catalog app: $($app.Title) (Id: $($app.Id))" -ForegroundColor Green
    return [string]$app.Id
}

function Ensure-KhChromeCustomAction {
    # skipFeatureDeployment:true → Install-PnPApp activates web parts but NOT Application Customizers.
    # khChrome must be registered via Custom Action. Prior deploys added Web + Site scopes → double load.
    foreach ($scope in @('Web', 'Site')) {
        Get-PnPCustomAction -Scope $scope -ErrorAction SilentlyContinue |
            Where-Object { $_.ClientSideComponentId -eq $CHROME_COMPONENT_ID } |
            ForEach-Object {
                Write-Host "Removing khChrome custom action ($scope): $($_.Title) [$($_.Id)]" -ForegroundColor Yellow
                Remove-PnPCustomAction -Identity $_.Id -Scope $scope -Force
            }
    }

    Add-PnPCustomAction `
        -Name "KhChromeApplicationCustomizer" `
        -Title "KhChromeApplicationCustomizer" `
        -Location "ClientSideExtension.ApplicationCustomizer" `
        -ClientSideComponentId $CHROME_COMPONENT_ID `
        -ClientSideComponentProperties "{}" `
        -Scope Web

    Write-Host "khChrome custom action registered (Web scope only — single instance)." -ForegroundColor Green
}

function Publish-FreshTenantCatalog {
    param(
        [Parameter(Mandatory = $true)]
        [string]$PackagePath,
        [Parameter(Mandatory = $true)]
        [string]$ExpectedVersion
    )

    Connect-TenantSite -Url $CatalogUrl

    Clear-KhClientSideAssets

    $existing = Get-PnPApp -Scope Tenant -ErrorAction SilentlyContinue |
        Where-Object { $_.AppId -eq $SOLUTION_ID -or $_.Title -eq $APP_TITLE }

    if ($existing) {
        Write-Host "Removing catalog app v$($existing.InstalledVersion) (forces fresh ClientSideAssets)..." -ForegroundColor Yellow
        Remove-PnPApp -Identity $existing.Id -Scope Tenant -Force -ErrorAction SilentlyContinue
        Start-Sleep -Seconds 15
    }

    $uploaded = Add-PnPApp -Path $PackagePath -Scope Tenant -Publish -Overwrite
    Write-Host "Uploaded to catalog (AppId: $($uploaded.Id), solution v$ExpectedVersion)." -ForegroundColor Green
    Start-Sleep -Seconds 15

    if (-not (Test-CatalogBundles -ExpectedVersion $ExpectedVersion -Required)) {
        throw "ClientSideAssets missing or wrong build in App Catalog — aborting before site install."
    }

    return [string]$uploaded.Id
}

function Write-DeployComplete {
    param([string]$Version)
    Write-Host "`n========================================" -ForegroundColor Green
    Write-Host "  DEPLOY COMPLETE — v$Version" -ForegroundColor Green
    Write-Host "========================================" -ForegroundColor Green
    Write-Host ""
    Write-Host "1. Open InPrivate: $SiteUrl" -ForegroundColor White
    Write-Host "2. F12 Console MUST show:" -ForegroundColor White
    Write-Host "     [khChrome] build $Version" -ForegroundColor Cyan
    Write-Host "     [khHome] build $Version" -ForegroundColor Cyan
    Write-Host "3. No 'SPFI not initialized' errors." -ForegroundColor White
    Write-Host "4. Home shows Hero/QuickLinks (not probe card)." -ForegroundColor White
    Write-Host "5. If Home still shows probe: Edit page → remove duplicate KH Home web parts → add one → Publish." -ForegroundColor White
    Write-Host ""
}

function Clear-KhClientSideAssets {
    Write-Host "Purging old kh-* assets from App Catalog ClientSideAssets..." -ForegroundColor Yellow
    $patterns = @('kh-home-web-part*.js', 'kh-chrome-application-customizer*.js', 'header-background*.jpg')
    $removed = 0

    foreach ($listName in @('ClientSideAssets', 'Client Side Assets')) {
        $items = Get-PnPListItem -List $listName -PageSize 2000 -ErrorAction SilentlyContinue
        if (-not $items) { continue }

        foreach ($pattern in $patterns) {
            $items |
                Where-Object { $_.FieldValues.FileLeafRef -like $pattern } |
                ForEach-Object {
                    Write-Host "  Deleting $($_.FieldValues.FileLeafRef)" -ForegroundColor Gray
                    Remove-PnPListItem -List $listName -Identity $_.Id -Force
                    $removed++
                }
        }
    }

    if ($removed -eq 0) {
        Write-Host "No stale kh-* assets found (OK)." -ForegroundColor Green
    } else {
        Write-Host "Removed $removed stale asset(s)." -ForegroundColor Green
        Start-Sleep -Seconds 5
    }
}

function Get-CatalogAssetItem {
    param([string]$NamePattern)

    foreach ($listName in @('ClientSideAssets', 'Client Side Assets')) {
        $items = Get-PnPListItem -List $listName -PageSize 500 -ErrorAction SilentlyContinue
        if ($items) {
            $item = $items |
                Where-Object { $_.FieldValues.FileLeafRef -like $NamePattern } |
                Sort-Object { $_.FieldValues.Modified } -Descending |
                Select-Object -First 1
            if ($item) { return $item }
        }
    }

    $folderFiles = Get-PnPFolderItem -FolderSiteRelativeUrl "ClientSideAssets" -ItemType File -ErrorAction SilentlyContinue
    $match = $folderFiles | Where-Object { $_.Name -like $NamePattern } | Select-Object -First 1
    if ($match) {
        return [PSCustomObject]@{
            FieldValues = @{
                FileRef     = $match.ServerRelativeUrl
                FileLeafRef = $match.Name
            }
        }
    }
    return $null
}

function Test-CatalogAssetBuild {
    param(
        [Parameter(Mandatory = $true)]
        [string]$NamePattern,
        [Parameter(Mandatory = $true)]
        [string]$BuildMarker,
        [Parameter(Mandatory = $true)]
        [string]$ExpectedVersion,
        [switch]$Required
    )

    $item = Get-CatalogAssetItem -NamePattern $NamePattern
    if (-not $item) {
        $msg = "$NamePattern not in App Catalog ClientSideAssets."
        if ($Required) { throw $msg }
        Write-Warning "$msg Upload may still be processing — wait 2 min and re-run."
        return $false
    }

    $fileRef = $item.FieldValues.FileRef
    $fileName = $item.FieldValues.FileLeafRef
    $tempDir = Join-Path ([System.IO.Path]::GetTempPath()) ("kh-deploy-" + [guid]::NewGuid().ToString("n"))
    New-Item -ItemType Directory -Path $tempDir -Force | Out-Null
    try {
        Get-PnPFile -Url $fileRef -Path $tempDir -FileName $fileName -AsFile -Force | Out-Null
        $content = Get-Content (Join-Path $tempDir $fileName) -Raw
        if ($content -match "$BuildMarker = '$([regex]::Escape($ExpectedVersion))'") {
            Write-Host "Catalog verified: $fileName contains $BuildMarker = '$ExpectedVersion'" -ForegroundColor Green
            return $true
        }
        $msg = "Catalog file $fileName does NOT contain $BuildMarker = $ExpectedVersion (stale JS)."
        if ($Required) { throw $msg }
        Write-Warning $msg
        return $false
    }
    finally {
        Remove-Item -Recurse -Force $tempDir -ErrorAction SilentlyContinue
    }
}

function Test-CatalogBundles {
    param(
        [string]$ExpectedVersion,
        [switch]$Required
    )

    $homeOk = Test-CatalogAssetBuild -NamePattern 'kh-home-web-part*.js' -BuildMarker 'KH_HOME_BUILD' -ExpectedVersion $ExpectedVersion -Required:$Required
    $chromeOk = Test-CatalogAssetBuild -NamePattern 'kh-chrome-application-customizer*.js' -BuildMarker 'KH_CHROME_BUILD' -ExpectedVersion $ExpectedVersion -Required:$Required
    return ($homeOk -and $chromeOk)
}

Push-Location $ScriptDir
try {
    $expectedVersion = Get-ExpectedBuildVersion
    Ensure-PnPModule

    if ($SiteOnly) {
        Write-Phase "SITE ONLY — install on BAT + activate khChrome (v$expectedVersion)"
        $resolvedCatalogAppId = Resolve-CatalogAppId
        Connect-TenantSite -Url $SiteUrl
        Ensure-SiteAppFromTenantCatalog -CatalogAppId $resolvedCatalogAppId
        Write-Phase "ACTIVATE khChrome (single Web-scoped custom action)"
        Ensure-KhChromeCustomAction
        Write-DeployComplete -Version $expectedVersion
        return
    }

    if (-not $SkipBuild) {
        Write-Phase "PHASE 1 — BUILD .sppkg (v$expectedVersion)"
        if (-not (Test-Path $SpfxDir)) {
            throw "SPFx folder not found: $SpfxDir"
        }
        Push-Location $SpfxDir
        try {
            npm run deploy:package
            if ($LASTEXITCODE -ne 0) {
                throw "npm run deploy:package failed (exit $LASTEXITCODE)"
            }
        }
        finally {
            Pop-Location
        }
    }
    else {
        Write-Phase "PHASE 1 — SKIPPED (using existing .sppkg)"
    }

    if (-not (Test-Path $PackagePath)) {
        throw "Package not found: $PackagePath — run without -SkipBuild first."
    }

    $expectedVersion = Get-ExpectedBuildVersion
    Write-Host "Deploying package version $expectedVersion" -ForegroundColor White
    Write-Host "  $PackagePath" -ForegroundColor Gray

    Write-Phase "PHASE 2 — FRESH UPLOAD TO APP CATALOG"
    $resolvedCatalogAppId = Publish-FreshTenantCatalog -PackagePath $PackagePath -ExpectedVersion $expectedVersion

    Write-Phase "PHASE 3 — REINSTALL ON BAT SITE"
    Connect-TenantSite -Url $SiteUrl
    Ensure-SiteAppFromTenantCatalog -CatalogAppId $resolvedCatalogAppId
    Start-Sleep -Seconds 5

    Write-Phase "PHASE 4 — ACTIVATE khChrome (single Web-scoped custom action)"
    Ensure-KhChromeCustomAction
    Write-DeployComplete -Version $expectedVersion
}
finally {
    Pop-Location
}
