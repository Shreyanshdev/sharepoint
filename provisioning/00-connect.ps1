<#
    00-connect.ps1
    Shared connection helper — dot-sourced by every 0X script, not run directly.
    Usage (from inside pwsh, at repo root):
        $SiteUrl  = "https://creonstudio.sharepoint.com/sites/BAT"
        $ClientId = "c991df33-c238-40af-87b7-f3138a338270"
        . ./provisioning/00-connect.ps1
        ./provisioning/01-site-setup.ps1
        ...
    Each numbered script also dot-sources this file itself, so you can run
    scripts individually as long as $SiteUrl / $ClientId are already set in
    the session (or edit the defaults below).
#>

if (-not $SiteUrl) {
    $SiteUrl = "https://creonstudio.sharepoint.com/sites/BAT"
}
if (-not $ClientId) {
    $ClientId = "c991df33-c238-40af-87b7-f3138a338270"
}

if (-not (Get-Module -ListAvailable -Name PnP.PowerShell)) {
    Write-Host "PnP.PowerShell not found — installing for current user..." -ForegroundColor Yellow
    Install-Module PnP.PowerShell -Scope CurrentUser -Force
}

Import-Module PnP.PowerShell -ErrorAction Stop

$existing = $null
try { $existing = Get-PnPConnection -ErrorAction SilentlyContinue } catch { $existing = $null }

if (-not $existing -or $existing.Url -ne $SiteUrl) {
    Write-Host "Connecting to $SiteUrl ..." -ForegroundColor Cyan
    Connect-PnPOnline -Url $SiteUrl -Interactive -ClientId $ClientId
}

$web = Get-PnPWeb
Write-Host "Connected: $($web.Title) — $($web.Url)" -ForegroundColor Green
