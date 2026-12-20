#!/usr/bin/env bash
set -euo pipefail

if [[ "$(uname -s)" != "Darwin" ]]; then
  echo "Error: Pocket-Planet.dmg must be built on macOS."
  exit 1
fi

if ! command -v node >/dev/null 2>&1 || ! command -v npm >/dev/null 2>&1; then
  echo "Error: Node.js and npm are required. Install them from https://nodejs.org/ or with 'brew install node'."
  exit 1
fi

echo "Installing dependencies..."
npm install

echo "Building Pocket-Planet.dmg..."
npm run build:dmg

echo ""
echo "Done! Your installer is ready at:"
ls -lh dist/Pocket-Planet.dmg
