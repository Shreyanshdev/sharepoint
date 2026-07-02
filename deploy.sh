#!/usr/bin/env bash
# One-command deploy: build .sppkg + upload App Catalog + reinstall BAT site app.
# Requires: Node 22, npm, PowerShell (pwsh), PnP.PowerShell (installed automatically).
set -euo pipefail

ROOT="$(cd "$(dirname "$0")" && pwd)"

if ! command -v pwsh >/dev/null 2>&1; then
  echo "PowerShell (pwsh) is required. Install with: brew install --cask powershell"
  exit 1
fi

exec pwsh -NoProfile -File "$ROOT/provisioning/11-deploy-sppkg.ps1" "$@"
