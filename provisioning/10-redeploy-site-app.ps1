<#
    10-redeploy-site-app.ps1
    Thin wrapper — runs the full automated deploy (build + catalog + site reinstall).
    Prefer ./deploy.sh from repo root, or ./11-deploy-sppkg.ps1 directly.
#>

$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
& "$ScriptDir/11-deploy-sppkg.ps1" @args
