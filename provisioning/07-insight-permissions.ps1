<#
    07-insight-permissions.ps1
    Breaks inheritance on Insight/telemetry lists -> Owners ONLY.
    Members & Visitors get NO ACCESS (not even Read) — enforces doc 07 Δ3:
    "Insight is Owner-only" server-side, not just a client-side UI gate.
    Idempotent: safe to re-run.
#>

$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
Push-Location $ScriptDir
try {
    . ./00-connect.ps1

    $web = Get-PnPWeb -Includes AssociatedOwnerGroup, AssociatedMemberGroup, AssociatedVisitorGroup
    $ownerGroup   = $web.AssociatedOwnerGroup
    $memberGroup  = $web.AssociatedMemberGroup
    $visitorGroup = $web.AssociatedVisitorGroup

    # KhInsightConfig is covered by 06 (Owner=Full Control, Member/Visitor=Read — it's CMS config,
    # not raw telemetry). The list below is the actual telemetry SOURCE data that must be fully
    # locked to Owners per Δ3 ("Members/Visitors: No access").
    $insightLists = @(
        "KhActivityLog"
    )

    foreach ($listName in $insightLists) {
        $list = Get-PnPList -Identity $listName -ErrorAction SilentlyContinue
        if (-not $list) {
            Write-Warning "$listName not found — run 03-lists.ps1 first. Skipping."
            continue
        }

        if (-not $list.HasUniqueRoleAssignments) {
            Set-PnPList -Identity $listName -BreakRoleInheritance -CopyRoleAssignments:$false -ClearSubscopes
            Write-Host "Broke inheritance on $listName" -ForegroundColor Green
        } else {
            Write-Host "$listName already has unique permissions" -ForegroundColor Yellow
        }

        # Owner-only: grant Owners Full Control; explicitly remove Member/Visitor access.
        Set-PnPListPermission -Identity $listName -Group $ownerGroup.Title -AddRole "Full Control" -ErrorAction SilentlyContinue

        foreach ($grp in @($memberGroup, $visitorGroup)) {
            try {
                Set-PnPListPermission -Identity $listName -Group $grp.Title -RemoveRole "Read","Contribute","Edit","Design","Full Control" -ErrorAction SilentlyContinue
            } catch { }
        }

        Write-Host "  $listName -> Owners: Full Control | Members/Visitors: NO ACCESS" -ForegroundColor Green
    }

    Write-Host "`n07-insight-permissions.ps1 complete." -ForegroundColor Cyan
    Write-Host "Verify: as a Member/Visitor test account, confirm KhActivityLog is inaccessible (403 / not visible) and the khInsights web part renders its no-access state." -ForegroundColor Cyan
}
finally {
    Pop-Location
}
