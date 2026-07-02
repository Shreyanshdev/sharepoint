<#
    01-site-setup.ps1
    Provisions: site-level baseline — classification, theme placeholder, site columns
    used across multiple lists (Category, Capability, Market, DRBU).
    Idempotent: safe to re-run (checks before create).
#>

$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
Push-Location $ScriptDir
try {
    . ./00-connect.ps1

    # --- Site classification / info banner (NFR-SEC / Confidential badge source) ---
    $web = Get-PnPWeb -Includes Description
    Set-PnPSite -Classification "Confidential" -ErrorAction SilentlyContinue

    Write-Host "Site classification set to Confidential (or already set)." -ForegroundColor Green

    # --- Shared site columns (reused by KnowledgeLibrary + KhSmeDirectory + KhEvents) ---
    # NOTE: Group + a fixed ID GUID are required — PnP.PowerShell 3.x's Add-PnPFieldFromXml
    # throws a bare "Object reference not set to an instance of an object" when a site-column
    # XML omits Group/ID (its internal AddFieldAsXml call needs both to resolve the field
    # group; a fixed ID also keeps re-runs idempotent instead of minting a new GUID each time).

    # Category — used by Library filters + Insights category pie (doc 07 / component inventory)
    if (-not (Get-PnPField -Identity "KhCategory" -ErrorAction SilentlyContinue)) {
        Add-PnPFieldFromXml -FieldXml '<Field Type="Choice" Name="KhCategory" StaticName="KhCategory" DisplayName="Category" Format="Dropdown" Group="BAT Knowledge Hub" ID="{daab9f12-267d-4dd1-9d66-71e3eccdd023}">
            <Default>General</Default>
            <CHOICES>
                <CHOICE>General</CHOICE>
                <CHOICE>Policy</CHOICE>
                <CHOICE>Process</CHOICE>
                <CHOICE>Training</CHOICE>
                <CHOICE>Report</CHOICE>
            </CHOICES>
        </Field>'
        Write-Host "Created site column: KhCategory" -ForegroundColor Green
    }

    # Capability — used by SME Finder filters
    if (-not (Get-PnPField -Identity "KhCapability" -ErrorAction SilentlyContinue)) {
        Add-PnPFieldFromXml -FieldXml '<Field Type="Text" Name="KhCapability" StaticName="KhCapability" DisplayName="Capability" Group="BAT Knowledge Hub" ID="{ab32ce61-1f32-4563-808a-a559649bdc47}" />'
        Write-Host "Created site column: KhCapability" -ForegroundColor Green
    }

    # Market — used by Library + SME + Insights market bar
    if (-not (Get-PnPField -Identity "KhMarket" -ErrorAction SilentlyContinue)) {
        Add-PnPFieldFromXml -FieldXml '<Field Type="Text" Name="KhMarket" StaticName="KhMarket" DisplayName="Market" Group="BAT Knowledge Hub" ID="{9e4ce4de-38e5-4583-899f-bd0dd7ef2c41}" />'
        Write-Host "Created site column: KhMarket" -ForegroundColor Green
    }

    # DRBU — used by SME Finder filters
    if (-not (Get-PnPField -Identity "KhDRBU" -ErrorAction SilentlyContinue)) {
        Add-PnPFieldFromXml -FieldXml '<Field Type="Text" Name="KhDRBU" StaticName="KhDRBU" DisplayName="DRBU" Group="BAT Knowledge Hub" ID="{f9ec7108-5ec3-42b8-85f9-feabc8653fb6}" />'
        Write-Host "Created site column: KhDRBU" -ForegroundColor Green
    }

    Write-Host "`n01-site-setup.ps1 complete." -ForegroundColor Cyan
}
finally {
    Pop-Location
}
