<#
    04-permissions.ps1
    Provisions: assigns members to the STANDARD SharePoint groups
    (Site Owners / Site Members / Site Visitors) per planning/07-permission-model.md v2.
    Does NOT create custom KH-* groups (superseded — see doc 07 Δ1).
    Idempotent: safe to re-run (checks membership before adding).

    Edit the three arrays below with real UPNs/emails before running, or pass
    -OwnerUpns / -MemberUpns / -VisitorUpns from the command line.
#>
param(
    [string[]]$OwnerUpns   = @(),
    [string[]]$MemberUpns  = @(),
    [string[]]$VisitorUpns = @()
)

$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
Push-Location $ScriptDir
try {
    . ./00-connect.ps1

    $web = Get-PnPWeb -Includes AssociatedOwnerGroup, AssociatedMemberGroup, AssociatedVisitorGroup
    $ownerGroup   = $web.AssociatedOwnerGroup
    $memberGroup  = $web.AssociatedMemberGroup
    $visitorGroup = $web.AssociatedVisitorGroup

    if (-not $ownerGroup -or -not $memberGroup -or -not $visitorGroup) {
        throw "Site is missing one of its standard associated groups (Owners/Members/Visitors). Verify this is a Communication/Team site with default groups intact."
    }

    Write-Host "Standard groups resolved:" -ForegroundColor Cyan
    Write-Host "  Owners:   $($ownerGroup.Title) (Full Control)"
    Write-Host "  Members:  $($memberGroup.Title) (Contribute)"
    Write-Host "  Visitors: $($visitorGroup.Title) (Read)"

    function Add-ToGroupIfMissing {
        param([string]$Upn, [Microsoft.SharePoint.Client.Group]$Group)
        if ([string]::IsNullOrWhiteSpace($Upn)) { return }
        $members = Get-PnPGroupMember -Group $Group
        $already = $members | Where-Object { $_.LoginName -like "*$Upn*" -or $_.Email -eq $Upn }
        if ($already) {
            Write-Host "  already in $($Group.Title): $Upn" -ForegroundColor Yellow
        } else {
            Add-PnPGroupMember -Group $Group -LoginName $Upn -ErrorAction Stop
            Write-Host "  added to $($Group.Title): $Upn" -ForegroundColor Green
        }
    }

    Write-Host "`nAssigning Owners (Full Control)..." -ForegroundColor Cyan
    foreach ($u in $OwnerUpns)   { Add-ToGroupIfMissing -Upn $u -Group $ownerGroup }

    Write-Host "`nAssigning Members (Contribute)..." -ForegroundColor Cyan
    foreach ($u in $MemberUpns)  { Add-ToGroupIfMissing -Upn $u -Group $memberGroup }

    Write-Host "`nAssigning Visitors (Read)..." -ForegroundColor Cyan
    foreach ($u in $VisitorUpns) { Add-ToGroupIfMissing -Upn $u -Group $visitorGroup }

    if (-not $OwnerUpns -and -not $MemberUpns -and -not $VisitorUpns) {
        Write-Host "`nNo -OwnerUpns/-MemberUpns/-VisitorUpns supplied — groups verified, nobody added." -ForegroundColor Yellow
        Write-Host "Example:" -ForegroundColor Yellow
        Write-Host '  ./04-permissions.ps1 -OwnerUpns "alice@creonstudio.com" -MemberUpns "bob@creonstudio.com","carol@creonstudio.com" -VisitorUpns "dave@creonstudio.com"'
    }

    Write-Host "`n04-permissions.ps1 complete." -ForegroundColor Cyan
}
finally {
    Pop-Location
}
