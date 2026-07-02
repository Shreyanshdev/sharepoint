<#
    08-cms-config-seed.ps1
    Seeds one IsActive = true default item per Kh*Config list, so the CMS
    framework (CmsContext/CmsService) always has an active config row to
    read on first load instead of hitting an empty-list edge case.
    Idempotent: skips a list if it already has an active item.
#>

$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
Push-Location $ScriptDir
try {
    . ./00-connect.ps1

    $seeds = @(
        @{ List = "KhChromeConfig";  Json = '{"headerTitle":"BAT Knowledge Hub","confidential":true,"footerLinks":[]}' },
        @{ List = "KhHomeConfig";    Json = '{"heroHighlightText":"Welcome to","heroTitle":"BAT Knowledge Hub","quickLinks":[]}' },
        @{ List = "KhLibraryConfig"; Json = '{"defaultView":"grid","defaultSort":"modifiedDesc"}' },
        @{ List = "KhSmeConfig";     Json = '{"defaultView":"grid"}' },
        @{ List = "KhInsightConfig"; Json = '{"defaultDateRange":"last30days"}' }
    )

    foreach ($seed in $seeds) {
        $listName = $seed.List
        $list = Get-PnPList -Identity $listName -ErrorAction SilentlyContinue
        if (-not $list) {
            Write-Warning "$listName not found — run 05-cms-config-lists.ps1 first. Skipping."
            continue
        }

        $items = Get-PnPListItem -List $listName -Query "<View><Query><Where><Eq><FieldRef Name='IsActive'/><Value Type='Boolean'>1</Value></Eq></Where></Query></View>"
        if ($items -and $items.Count -gt 0) {
            Write-Host "$listName already has an active default — skipping" -ForegroundColor Yellow
            continue
        }

        Add-PnPListItem -List $listName -Values @{
            Title      = "Default"
            IsActive   = $true
            ConfigJson = $seed.Json
        } | Out-Null
        Write-Host "Seeded default config item in $listName" -ForegroundColor Green
    }

    Write-Host "`n08-cms-config-seed.ps1 complete." -ForegroundColor Cyan
}
finally {
    Pop-Location
}
