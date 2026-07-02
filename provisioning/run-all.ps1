<#
    run-all.ps1
    Runs 01-08 in order against one site. Connects once, reuses the session.

    Usage (inside pwsh):
        cd provisioning
        ./run-all.ps1 -SiteUrl "https://creonstudio.sharepoint.com/sites/BAT" `
                       -ClientId "c991df33-c238-40af-87b7-f3138a338270" `
                       -OwnerUpns "alice@creonstudio.com" `
                       -MemberUpns "bob@creonstudio.com" `
                       -VisitorUpns "carol@creonstudio.com"

    -OwnerUpns/-MemberUpns/-VisitorUpns are optional — omit to just provision
    structure/permissions scaffolding and assign members later via
    04-permissions.ps1 directly.
#>
param(
    [string]$SiteUrl,
    [string]$ClientId,
    [string[]]$OwnerUpns   = @(),
    [string[]]$MemberUpns  = @(),
    [string[]]$VisitorUpns = @()
)

$ErrorActionPreference = "Stop"
$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
Push-Location $ScriptDir
try {
    . ./00-connect.ps1   # uses $SiteUrl/$ClientId params above if supplied

    Write-Host "`n=== 01-site-setup ===" -ForegroundColor Magenta
    ./01-site-setup.ps1

    Write-Host "`n=== 02-knowledge-library ===" -ForegroundColor Magenta
    ./02-knowledge-library.ps1

    Write-Host "`n=== 03-lists ===" -ForegroundColor Magenta
    ./03-lists.ps1

    Write-Host "`n=== 04-permissions ===" -ForegroundColor Magenta
    ./04-permissions.ps1 -OwnerUpns $OwnerUpns -MemberUpns $MemberUpns -VisitorUpns $VisitorUpns

    Write-Host "`n=== 05-cms-config-lists ===" -ForegroundColor Magenta
    ./05-cms-config-lists.ps1

    Write-Host "`n=== 06-cms-config-permissions ===" -ForegroundColor Magenta
    ./06-cms-config-permissions.ps1

    Write-Host "`n=== 07-insight-permissions ===" -ForegroundColor Magenta
    ./07-insight-permissions.ps1

    Write-Host "`n=== 08-cms-config-seed ===" -ForegroundColor Magenta
    ./08-cms-config-seed.ps1

    Write-Host "`nAll provisioning scripts completed (01-08)." -ForegroundColor Cyan
    Write-Host "Next: enable the Public CDN (Part 3 of RUNBOOK) and verify permissions (Part 2 §3)." -ForegroundColor Cyan
}
finally {
    Pop-Location
}
