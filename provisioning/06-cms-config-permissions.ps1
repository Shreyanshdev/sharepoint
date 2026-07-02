<#
    06-cms-config-permissions.ps1
    Breaks inheritance on the 5 Kh*Config lists: Owners = Full Control,
    Members & Visitors = Read. Keeps CMS editing Owner-only even though
    Members have site-wide Contribute (doc 07 §5/§6).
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

    $configLists = @(
        "KhChromeConfig",
        "KhHomeConfig",
        "KhLibraryConfig",
        "KhSmeConfig",
        "KhInsightConfig"
    )

    foreach ($listName in $configLists) {
        $list = Get-PnPList -Identity $listName -ErrorAction SilentlyContinue
        if (-not $list) {
            Write-Warning "$listName not found — run 05-cms-config-lists.ps1 first. Skipping."
            continue
        }

        if (-not $list.HasUniqueRoleAssignments) {
            Set-PnPList -Identity $listName -BreakRoleInheritance -CopyRoleAssignments:$false -ClearSubscopes
            Write-Host "Broke inheritance on $listName" -ForegroundColor Green
        } else {
            Write-Host "$listName already has unique permissions" -ForegroundColor Yellow
        }

        # Reset to a clean, known state each run (idempotent re-grant)
        Set-PnPListPermission -Identity $listName -Group $ownerGroup.Title   -AddRole "Full Control" -ErrorAction SilentlyContinue
        Set-PnPListPermission -Identity $listName -Group $memberGroup.Title  -AddRole "Read"          -ErrorAction SilentlyContinue
        Set-PnPListPermission -Identity $listName -Group $memberGroup.Title  -RemoveRole "Contribute" -ErrorAction SilentlyContinue
        Set-PnPListPermission -Identity $listName -Group $visitorGroup.Title -AddRole "Read"           -ErrorAction SilentlyContinue

        Write-Host "  $listName -> Owners: Full Control | Members: Read | Visitors: Read" -ForegroundColor Green
    }

    Write-Host "`n06-cms-config-permissions.ps1 complete." -ForegroundColor Cyan
    Write-Host "Verify: as a Member/Visitor test account, confirm the 5 Kh*Config lists are read-only." -ForegroundColor Cyan
}
finally {
    Pop-Location
}
