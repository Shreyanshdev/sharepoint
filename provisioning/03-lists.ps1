<#
    03-lists.ps1
    Provisions: KhEvents, KhDocumentComments, KhDocumentRatings, KhActivityLog
    (+ optional secondary KhSmeDirectory — Δ5 prefers M365/Graph as primary source).
    Idempotent: safe to re-run.
#>

$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
Push-Location $ScriptDir
try {
    . ./00-connect.ps1

    function Ensure-List {
        param(
            [string]$Title,
            [string]$Template = "GenericList"
        )
        if (-not (Get-PnPList -Identity $Title -ErrorAction SilentlyContinue)) {
            New-PnPList -Title $Title -Template $Template -ErrorAction Stop | Out-Null
            Write-Host "Created list: $Title" -ForegroundColor Green
        } else {
            Write-Host "List already exists: $Title" -ForegroundColor Yellow
        }
    }

    function Ensure-Field {
        param(
            [string]$List,
            [string]$InternalName,
            [string]$Xml
        )
        if (-not (Get-PnPField -List $List -Identity $InternalName -ErrorAction SilentlyContinue)) {
            Add-PnPFieldFromXml -List $List -FieldXml $Xml
            Write-Host "  + column $InternalName on $List" -ForegroundColor Green
        }
    }

    # NOTE: Group + a fixed ID GUID on every field — see comment in 01-site-setup.ps1 for why.
    # List-local fields below use distinct internal names from the 01-site-setup.ps1 site
    # columns (e.g. KhSmeCapability, not KhCapability) to avoid a field-name collision when
    # adding a list-scoped field with the same StaticName as an existing site column.

    # --- KhEvents (Home Upcoming Events, FR-HOM; Owner+Member add/edit/remove, Δ7) ---
    Ensure-List -Title "KhEvents"
    Ensure-Field -List "KhEvents" -InternalName "KhEventDate" -Xml '<Field Type="DateTime" Name="KhEventDate" StaticName="KhEventDate" DisplayName="Event Date" Format="DateTime" Group="BAT Knowledge Hub" ID="{94bb43b6-4eab-4ce5-b7c0-31cccb7a6a30}" />'
    Ensure-Field -List "KhEvents" -InternalName "KhEventLocation" -Xml '<Field Type="Text" Name="KhEventLocation" StaticName="KhEventLocation" DisplayName="Location" Group="BAT Knowledge Hub" ID="{f476dcfa-a7b4-4acf-82f0-fc955c0b3d70}" />'
    Ensure-Field -List "KhEvents" -InternalName "KhEventDescription" -Xml '<Field Type="Note" Name="KhEventDescription" StaticName="KhEventDescription" DisplayName="Description" Group="BAT Knowledge Hub" ID="{a8bc5af7-d545-46c3-9030-19b7b94e12c4}" />'
    Ensure-Field -List "KhEvents" -InternalName "KhEventUrl" -Xml '<Field Type="URL" Name="KhEventUrl" StaticName="KhEventUrl" DisplayName="Event URL" Format="Hyperlink" Group="BAT Knowledge Hub" ID="{366d923c-32b1-48e0-9ac8-2af6c90ffa35}" />'

    # --- KhDocumentComments (Library detail panel comment thread, FR-DOC) ---
    Ensure-List -Title "KhDocumentComments"
    Ensure-Field -List "KhDocumentComments" -InternalName "KhDocumentId" -Xml '<Field Type="Number" Name="KhDocumentId" StaticName="KhDocumentId" DisplayName="Document Id" Group="BAT Knowledge Hub" ID="{d8eb7018-3fc4-46b2-9f49-5decc02da9f4}" />'
    Ensure-Field -List "KhDocumentComments" -InternalName "KhCommentText" -Xml '<Field Type="Note" Name="KhCommentText" StaticName="KhCommentText" DisplayName="Comment" RichText="FALSE" Group="BAT Knowledge Hub" ID="{11e7b48c-5051-45f1-afbd-d908f3c19fa6}" />'

    # --- KhDocumentRatings (StarRating component, FR-DOC) ---
    Ensure-List -Title "KhDocumentRatings"
    Ensure-Field -List "KhDocumentRatings" -InternalName "KhDocumentId" -Xml '<Field Type="Number" Name="KhDocumentId" StaticName="KhDocumentId" DisplayName="Document Id" Group="BAT Knowledge Hub" ID="{69a9fded-cf47-45e3-9b8c-02a52da07991}" />'
    Ensure-Field -List "KhDocumentRatings" -InternalName "KhRatingValue" -Xml '<Field Type="Number" Name="KhRatingValue" StaticName="KhRatingValue" DisplayName="Rating" Min="1" Max="5" Group="BAT Knowledge Hub" ID="{f039a5ea-79fe-4451-9246-afec3cd68cd4}" />'

    # --- KhActivityLog (doc-events / Insights telemetry source — Owner-only via 07-insight-permissions.ps1) ---
    Ensure-List -Title "KhActivityLog"
    Ensure-Field -List "KhActivityLog" -InternalName "KhDocumentId" -Xml '<Field Type="Number" Name="KhDocumentId" StaticName="KhDocumentId" DisplayName="Document Id" Group="BAT Knowledge Hub" ID="{88328851-7ef2-4c77-939f-b00e307c1c6d}" />'
    Ensure-Field -List "KhActivityLog" -InternalName "KhActionType" -Xml '<Field Type="Choice" Name="KhActionType" StaticName="KhActionType" DisplayName="Action" Format="Dropdown" Group="BAT Knowledge Hub" ID="{7d4530e5-12e8-46a4-8c4f-8a2e31ce6a85}">
        <CHOICES><CHOICE>View</CHOICE><CHOICE>Download</CHOICE><CHOICE>Upload</CHOICE><CHOICE>Edit</CHOICE><CHOICE>Delete</CHOICE></CHOICES>
    </Field>'
    Ensure-Field -List "KhActivityLog" -InternalName "KhActorUpn" -Xml '<Field Type="Text" Name="KhActorUpn" StaticName="KhActorUpn" DisplayName="Actor UPN" Group="BAT Knowledge Hub" ID="{69d21e49-f474-4605-a609-051b8f07d9fe}" />'

    # --- KhSmeDirectory (secondary/curation only — Δ5, M365 profile sync is primary source) ---
    Ensure-List -Title "KhSmeDirectory"
    Ensure-Field -List "KhSmeDirectory" -InternalName "KhSmeCapability" -Xml '<Field Type="Text" Name="KhSmeCapability" StaticName="KhSmeCapability" DisplayName="Capability" Group="BAT Knowledge Hub" ID="{563a21a7-ae8e-4efb-a767-f101bf5dfad5}" />'
    Ensure-Field -List "KhSmeDirectory" -InternalName "KhSmeMarket" -Xml '<Field Type="Text" Name="KhSmeMarket" StaticName="KhSmeMarket" DisplayName="Market" Group="BAT Knowledge Hub" ID="{2f096fad-d0d6-44bd-9aeb-891baa3a1510}" />'
    Ensure-Field -List "KhSmeDirectory" -InternalName "KhSmeDRBU" -Xml '<Field Type="Text" Name="KhSmeDRBU" StaticName="KhSmeDRBU" DisplayName="DRBU" Group="BAT Knowledge Hub" ID="{d25e067a-929b-4cb5-a518-ad58168ec9a6}" />'
    Ensure-Field -List "KhSmeDirectory" -InternalName "KhUserUpn" -Xml '<Field Type="Text" Name="KhUserUpn" StaticName="KhUserUpn" DisplayName="User UPN" Group="BAT Knowledge Hub" ID="{4f750dd6-234a-467d-ae59-b6f5651a60e8}" />'

    Write-Host "`n03-lists.ps1 complete." -ForegroundColor Cyan
}
finally {
    Pop-Location
}
