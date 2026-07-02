<#
.SYNOPSIS
    NUCLEAR RESET — removes everything, cleans every cache layer, fresh install.
.USAGE
    pwsh
    cd /Users/vasu/Desktop/sharepoint/provisioning
    ./10-full-reset-and-install.ps1
#>

param(
    [string]$SiteUrl     = "https://creonstudio.sharepoint.com/sites/BAT",
    [string]$CatalogUrl  = "https://creonstudio.sharepoint.com/sites/appcatalog",
    [string]$ClientId    = "c991df33-c238-40af-87b7-f3138a338270",
    [string]$PackagePath = "/Users/vasu/Desktop/sharepoint/spfx/sharepoint/solution/bat-knowledge-hub-solution.sppkg"
)

$ErrorActionPreference = "Continue"

Write-Host "`n=== PHASE 1: NUKE EVERYTHING FROM BAT SITE ===" -ForegroundColor Red

# Connect to BAT site
Write-Host "Connecting to BAT site..." -ForegroundColor Yellow
Connect-PnPOnline -Url $SiteUrl -ClientId $ClientId -Interactive

# Remove ALL custom actions (kills duplicate headers)
Write-Host "Removing ALL custom actions (Site scope)..." -ForegroundColor Yellow
$siteActions = Get-PnPCustomAction -Scope Site
foreach ($a in $siteActions) {
    Write-Host "  Removing: $($a.Title) [$($a.Id)]"
    Remove-PnPCustomAction -Identity $a.Id -Scope Site -Force
}
$webActions = Get-PnPCustomAction -Scope Web
foreach ($a in $webActions) {
    Write-Host "  Removing (Web): $($a.Title) [$($a.Id)]"
    Remove-PnPCustomAction -Identity $a.Id -Scope Web -Force
}
Write-Host "Custom actions cleared." -ForegroundColor Green

# Uninstall app from site
Write-Host "Uninstalling app from site..." -ForegroundColor Yellow
# Uninstall any existing instance, then install from tenant catalog (default scope — not Site).
$apps = Get-PnPApp -ErrorAction SilentlyContinue
if ($apps) {
    foreach ($app in $apps) {
        if (($app.Title -like "*bat*" -or $app.Title -like "*knowledge*" -or $app.Title -like "*BAT*") -and $app.InstalledVersion) {
            Write-Host "  Uninstalling: $($app.Title) v$($app.InstalledVersion)"
            Uninstall-PnPApp -Identity $app.Id -ErrorAction SilentlyContinue
        }
    }
}
Write-Host "Waiting 10 seconds..." -ForegroundColor Gray
Start-Sleep -Seconds 10

# Empty both recycle bins
Write-Host "Emptying BAT site recycle bins..." -ForegroundColor Yellow
Clear-PnPRecycleBinItem -Force -All -ErrorAction SilentlyContinue
Clear-PnPRecycleBinItem -Force -All -SecondStage -ErrorAction SilentlyContinue
Write-Host "Recycle bins emptied." -ForegroundColor Green

Write-Host "`n=== PHASE 2: NUKE EVERYTHING FROM APP CATALOG ===" -ForegroundColor Red

# Connect to App Catalog
Write-Host "Connecting to App Catalog..." -ForegroundColor Yellow
Connect-PnPOnline -Url $CatalogUrl -ClientId $ClientId -Interactive

# Remove ALL versions of the app from tenant catalog
Write-Host "Removing app from tenant catalog..." -ForegroundColor Yellow
$tenantApps = Get-PnPApp -Scope Tenant -ErrorAction SilentlyContinue
if ($tenantApps) {
    foreach ($app in $tenantApps) {
        if ($app.Title -like "*bat*" -or $app.Title -like "*knowledge*" -or $app.Title -like "*BAT*") {
            Write-Host "  Removing: $($app.Title) (v$($app.InstalledVersion))"
            Remove-PnPApp -Identity $app.Id -Scope Tenant -ErrorAction SilentlyContinue
        }
    }
}
Write-Host "Waiting 5 seconds..." -ForegroundColor Gray
Start-Sleep -Seconds 5

# Empty App Catalog recycle bins
Write-Host "Emptying App Catalog recycle bins..." -ForegroundColor Yellow
Clear-PnPRecycleBinItem -Force -All -ErrorAction SilentlyContinue
Clear-PnPRecycleBinItem -Force -All -SecondStage -ErrorAction SilentlyContinue
Write-Host "Recycle bins emptied." -ForegroundColor Green

Write-Host "`nWaiting 15 seconds for SharePoint to process deletions..." -ForegroundColor Gray
Start-Sleep -Seconds 15

Write-Host "`n=== PHASE 3: FRESH UPLOAD ===" -ForegroundColor Cyan

# Upload fresh package
Write-Host "Uploading $PackagePath ..." -ForegroundColor Yellow
$newApp = Add-PnPApp -Path $PackagePath -Scope Tenant -Publish -Overwrite
Write-Host "Uploaded! AppId: $($newApp.Id)" -ForegroundColor Green

Write-Host "Waiting 10 seconds for CDN propagation..." -ForegroundColor Gray
Start-Sleep -Seconds 10

Write-Host "`n=== PHASE 4: INSTALL ON BAT SITE ===" -ForegroundColor Cyan

# Connect back to BAT site
Connect-PnPOnline -Url $SiteUrl -ClientId $ClientId -Interactive

# Install app
Write-Host "Installing app on BAT site..." -ForegroundColor Yellow
# Install from tenant app catalog onto this site (omit -Scope Site — no site-collection catalog here).
Install-PnPApp -Identity $newApp.Id
Start-Sleep -Seconds 10
Write-Host "App installed." -ForegroundColor Green

Write-Host "Waiting 15 seconds for activation..." -ForegroundColor Gray
Start-Sleep -Seconds 15

# Activate Chrome — skipFeatureDeployment:true requires a Custom Action (Web scope only).
$chromeId = "40006c61-ebe8-45c3-bd8f-67486428b79f"
Write-Host "Ensuring single khChrome custom action (Web scope)..." -ForegroundColor Yellow
foreach ($scope in @('Web', 'Site')) {
    Get-PnPCustomAction -Scope $scope -ErrorAction SilentlyContinue |
        Where-Object { $_.ClientSideComponentId -eq $chromeId } |
        ForEach-Object {
            Remove-PnPCustomAction -Identity $_.Id -Scope $scope -Force
        }
}
Add-PnPCustomAction `
    -Name "KhChromeApplicationCustomizer" `
    -Title "KhChromeApplicationCustomizer" `
    -Location "ClientSideExtension.ApplicationCustomizer" `
    -ClientSideComponentId $chromeId `
    -ClientSideComponentProperties "{}" `
    -Scope Web
Write-Host "Chrome activated (single Web-scoped instance)." -ForegroundColor Green

Write-Host "`n========================================" -ForegroundColor Green
Write-Host "  DONE! Everything is fresh." -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host "`nNow:" -ForegroundColor White
Write-Host "  1. Open InPrivate window (Cmd+Shift+N)" -ForegroundColor White
Write-Host "  2. Go to: $SiteUrl" -ForegroundColor White
Write-Host "  3. Edit the page → remove old web part → add KH Home → Republish" -ForegroundColor White
Write-Host ""
