<#
    02-knowledge-library.ps1
    Provisions: KnowledgeLibrary document library — metadata columns, major/minor
    versioning, views/indexes (doc 05 Library core; FR-LIB/FR-DOC/FR-SCH).
    Idempotent: safe to re-run.
#>

$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
Push-Location $ScriptDir
try {
    . ./00-connect.ps1

    $listName = "KnowledgeLibrary"

    if (-not (Get-PnPList -Identity $listName -ErrorAction SilentlyContinue)) {
        New-PnPList -Title $listName -Template DocumentLibrary -EnableVersioning -ErrorAction Stop | Out-Null
        Write-Host "Created library: $listName" -ForegroundColor Green
    } else {
        Write-Host "Library already exists: $listName" -ForegroundColor Yellow
    }

    # Major/minor versioning (FR-LIB versions) — cap history to keep storage sane.
    # -EnableMinorVersions isn't a New-PnPList param in this PnP version; set it here instead.
    Set-PnPList -Identity $listName -EnableVersioning $true -EnableMinorVersions $true `
        -MajorVersions 50 -MinorVersions 10 -ErrorAction SilentlyContinue

    # --- Add existing site columns to the library (created in 01-site-setup.ps1) ---
    foreach ($fieldName in @("KhCategory", "KhMarket")) {
        $existing = Get-PnPField -List $listName -Identity $fieldName -ErrorAction SilentlyContinue
        if (-not $existing) {
            Add-PnPFieldToContentType -Field $fieldName -ContentType "Document" -ErrorAction SilentlyContinue
            Add-PnPField -List $listName -Field $fieldName -ErrorAction SilentlyContinue
            Write-Host "Attached site column '$fieldName' to $listName" -ForegroundColor Green
        }
    }

    # --- Library-specific columns ---
    if (-not (Get-PnPField -List $listName -Identity "KhDocType" -ErrorAction SilentlyContinue)) {
        Add-PnPFieldFromXml -List $listName -FieldXml '<Field Type="Choice" Name="KhDocType" StaticName="KhDocType" DisplayName="Document Type" Format="Dropdown" Group="BAT Knowledge Hub" ID="{022cb42d-e719-4336-945f-cffaf532cfe4}">
            <Default>Other</Default>
            <CHOICES>
                <CHOICE>Word</CHOICE>
                <CHOICE>Excel</CHOICE>
                <CHOICE>PowerPoint</CHOICE>
                <CHOICE>PDF</CHOICE>
                <CHOICE>OneNote</CHOICE>
                <CHOICE>Visio</CHOICE>
                <CHOICE>Image</CHOICE>
                <CHOICE>Video</CHOICE>
                <CHOICE>Other</CHOICE>
            </CHOICES>
        </Field>'
        Write-Host "Created column: KhDocType" -ForegroundColor Green
    }

    if (-not (Get-PnPField -List $listName -Identity "KhViewCount" -ErrorAction SilentlyContinue)) {
        Add-PnPFieldFromXml -List $listName -FieldXml '<Field Type="Number" Name="KhViewCount" StaticName="KhViewCount" DisplayName="View Count" Min="0" Group="BAT Knowledge Hub" ID="{a891ce1d-a8d0-4f3d-a1bf-51a0540bae3a}" />'
        Write-Host "Created column: KhViewCount" -ForegroundColor Green
    }

    if (-not (Get-PnPField -List $listName -Identity "KhDownloadCount" -ErrorAction SilentlyContinue)) {
        Add-PnPFieldFromXml -List $listName -FieldXml '<Field Type="Number" Name="KhDownloadCount" StaticName="KhDownloadCount" DisplayName="Download Count" Min="0" Group="BAT Knowledge Hub" ID="{05645439-eff0-42cc-97f4-dbd9b5d19ffb}" />'
        Write-Host "Created column: KhDownloadCount" -ForegroundColor Green
    }

    if (-not (Get-PnPField -List $listName -Identity "KhAverageRating" -ErrorAction SilentlyContinue)) {
        Add-PnPFieldFromXml -List $listName -FieldXml '<Field Type="Number" Name="KhAverageRating" StaticName="KhAverageRating" DisplayName="Average Rating" Min="0" Max="5" Group="BAT Knowledge Hub" ID="{2e9552a2-7c24-4bb1-a2af-109ec1cb6d30}" />'
        Write-Host "Created column: KhAverageRating" -ForegroundColor Green
    }

    if (-not (Get-PnPField -List $listName -Identity "KhIsPinned" -ErrorAction SilentlyContinue)) {
        Add-PnPFieldFromXml -List $listName -FieldXml '<Field Type="Boolean" Name="KhIsPinned" StaticName="KhIsPinned" DisplayName="Pinned" Group="BAT Knowledge Hub" ID="{0c847d2e-5402-40d8-8e71-8ed647f5bfea}"><Default>0</Default></Field>'
        Write-Host "Created column: KhIsPinned" -ForegroundColor Green
    }

    if (-not (Get-PnPField -List $listName -Identity "KhTags" -ErrorAction SilentlyContinue)) {
        Add-PnPFieldFromXml -List $listName -FieldXml '<Field Type="Text" Name="KhTags" StaticName="KhTags" DisplayName="Tags" Group="BAT Knowledge Hub" ID="{ccefaa64-f572-4f1c-87af-829f3fa534a2}" />'
        Write-Host "Created column: KhTags" -ForegroundColor Green
    }

    # --- Indexes (perf for filter/sort at scale, FR-SCH) ---
    foreach ($idx in @("KhCategory", "KhDocType", "KhIsPinned", "Modified")) {
        try {
            Set-PnPField -List $listName -Identity $idx -Values @{Indexed = $true } -ErrorAction SilentlyContinue
        } catch { }
    }
    Write-Host "Indexes requested on KhCategory / KhDocType / KhIsPinned / Modified." -ForegroundColor Green

    # --- Views ---
    $viewsToEnsure = @(
        @{ Name = "Pinned";        Fields = @("DocIcon","LinkFilename","KhCategory","KhDocType","Modified","Editor"); Query = "<Where><Eq><FieldRef Name='KhIsPinned'/><Value Type='Boolean'>1</Value></Eq></Where>" },
        @{ Name = "Latest Release"; Fields = @("DocIcon","LinkFilename","KhCategory","KhDocType","Modified","Editor"); Query = "<OrderBy><FieldRef Name='Modified' Ascending='FALSE'/></OrderBy>" }
    )
    foreach ($v in $viewsToEnsure) {
        $view = Get-PnPView -List $listName -Identity $v.Name -ErrorAction SilentlyContinue
        if (-not $view) {
            Add-PnPView -List $listName -Title $v.Name -Fields $v.Fields -Query $v.Query -SetAsDefault:$false | Out-Null
            Write-Host "Created view: $($v.Name)" -ForegroundColor Green
        }
    }

    Write-Host "`n02-knowledge-library.ps1 complete." -ForegroundColor Cyan
}
finally {
    Pop-Location
}
