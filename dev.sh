#!/usr/bin/env bash
# Fast local SPFx dev — hot reload from localhost:4321 (no .sppkg deploy).
set -euo pipefail

ROOT="$(cd "$(dirname "$0")" && pwd)"
cd "$ROOT/spfx"

if ! command -v node >/dev/null 2>&1; then
  echo "Node.js is required (SPFx 1.23 needs Node 22.x)."
  exit 1
fi

NODE_MAJOR="$(node -p "process.versions.node.split('.')[0]")"
if [[ "$NODE_MAJOR" != "22" ]]; then
  echo "Warning: SPFx 1.23 expects Node 22.x (current: $(node -v)). Try: nvm use 22"
fi

if [[ ! -d node_modules ]]; then
  echo "Installing dependencies..."
  npm ci
fi

echo ""
echo "First time only — trust the local dev certificate:"
echo "  cd spfx && npx heft trust-dev-cert"
echo ""

exec npm run dev
