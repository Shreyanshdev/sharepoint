<#
    09-activate-chrome-extension.ps1
    Ensures exactly ONE Web-scoped Custom Action for the khChrome Application Customizer.

    skipFeatureDeployment:true means installing the app does NOT auto-activate extensions.
    Prior deploys sometimes registered both Web + Site scopes → double header/footer.
    This script removes all khChrome custom actions, then adds one at Web scope.

    Run ./deploy.sh (or ./11-deploy-sppkg.ps1) instead — it does this automatically.
    Use this script only for a one-off fix without a full redeploy.
    Idempotent: safe to re-run.
#>

$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
Push-Location $ScriptDir
try {
    . ./00-connect.ps1

    $clientSideComponentId = "40006c61-ebe8-45c3-bd8f-67486428b79f"
    $removed = 0

    foreach ($scope in @('Web', 'Site')) {
        Get-PnPCustomAction -Scope $scope -ErrorAction SilentlyContinue |
            Where-Object { $_.ClientSideComponentId -eq $clientSideComponentId } |
            ForEach-Object {
                Write-Host "Removing khChrome custom action ($scope): $($_.Title) [$($_.Id)]" -ForegroundColor Yellow
                Remove-PnPCustomAction -Identity $_.Id -Scope $scope -Force
                $removed++
            }
    }

    Add-PnPCustomAction `
        -Name "KhChromeApplicationCustomizer" `
        -Title "KhChromeApplicationCustomizer" `
        -Location "ClientSideExtension.ApplicationCustomizer" `
        -ClientSideComponentId $clientSideComponentId `
        -ClientSideComponentProperties "{}" `
        -Scope Web

    Write-Host "khChrome custom action registered (Web scope only)." -ForegroundColor Green
    if ($removed -gt 0) {
        Write-Host "Removed $removed prior custom action(s)." -ForegroundColor Gray
    }

    Write-Host "`nHard-refresh (Cmd+Shift+R) the Home page." -ForegroundColor Cyan
}
finally {
    Pop-Location
}
