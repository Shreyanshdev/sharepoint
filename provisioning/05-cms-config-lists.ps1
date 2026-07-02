<#
    05-cms-config-lists.ps1
    Provisions: the 5 Kh*Config lists backing the Shared CMS framework
    (Title, IsActive, ConfigJson, versioning). One per editable surface:
    Chrome, Home, Library, SME, Insight. Owner-only editing is enforced
    later in 06-cms-config-permissions.ps1.
    Idempotent: safe to re-run.
#>

$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
Push-Location $ScriptDir
try {
    . ./00-connect.ps1

    # NOTE: Group + a fixed ID GUID on every field — see comment in 01-site-setup.ps1 for why.
    # Each list gets its OWN GUIDs for IsActive/ConfigJson (a site-column ID must be unique
    # tenant-wide even when added list-scoped) — hence a per-list map instead of one shared XML.
    $configLists = @(
        @{ Name = "KhChromeConfig";  IsActiveId = "71da0cd6-f5d9-4fc9-a962-d6413c918f02"; ConfigJsonId = "21a0a43d-87fa-4453-a52a-0fb4383d5ccd" },
        @{ Name = "KhHomeConfig";    IsActiveId = "cf4b5ec9-d870-4300-953d-0de0637f1263"; ConfigJsonId = "248adb62-fa7a-4e45-916f-0bdac87caaa2" },
        @{ Name = "KhLibraryConfig"; IsActiveId = "95f24235-6754-4b48-8a3b-13bc3950d366"; ConfigJsonId = "a522c4db-35c5-4576-a9fb-8f3c19849697" },
        @{ Name = "KhSmeConfig";     IsActiveId = "ff0cea76-756f-43aa-8018-51392b94dcb0"; ConfigJsonId = "ce9da6be-009d-4a88-aeca-f07601ccbe5c" },
        @{ Name = "KhInsightConfig"; IsActiveId = "7c94c8b2-c724-4fd5-8cb5-676fa52e0620"; ConfigJsonId = "5f85b7db-0252-4f31-94e6-a19261ba356b" }
    )

    foreach ($cfg in $configLists) {
        $listName = $cfg.Name

        if (-not (Get-PnPList -Identity $listName -ErrorAction SilentlyContinue)) {
            New-PnPList -Title $listName -Template GenericList -ErrorAction Stop | Out-Null
            Write-Host "Created list: $listName" -ForegroundColor Green
        } else {
            Write-Host "List already exists: $listName" -ForegroundColor Yellow
        }

        # Versioning (config rollback / audit)
        Set-PnPList -Identity $listName -EnableVersioning $true -MajorVersions 100 -ErrorAction SilentlyContinue

        if (-not (Get-PnPField -List $listName -Identity "IsActive" -ErrorAction SilentlyContinue)) {
            Add-PnPFieldFromXml -List $listName -FieldXml "<Field Type=`"Boolean`" Name=`"IsActive`" StaticName=`"IsActive`" DisplayName=`"Is Active`" Group=`"BAT Knowledge Hub`" ID=`"{$($cfg.IsActiveId)}`"><Default>0</Default></Field>"
            Write-Host "  + column IsActive on $listName" -ForegroundColor Green
        }

        if (-not (Get-PnPField -List $listName -Identity "ConfigJson" -ErrorAction SilentlyContinue)) {
            Add-PnPFieldFromXml -List $listName -FieldXml "<Field Type=`"Note`" Name=`"ConfigJson`" StaticName=`"ConfigJson`" DisplayName=`"Config JSON`" NumLines=`"12`" RichText=`"FALSE`" Group=`"BAT Knowledge Hub`" ID=`"{$($cfg.ConfigJsonId)}`" />"
            Write-Host "  + column ConfigJson on $listName" -ForegroundColor Green
        }
    }

    Write-Host "`n05-cms-config-lists.ps1 complete." -ForegroundColor Cyan
}
finally {
    Pop-Location
}
