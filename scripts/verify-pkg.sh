#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."

# Verify the design-system package before publishing.
echo "== running tests =="
npm test
echo "== building =="
npm run build
echo "== checking exports resolve =="
node --input-type=module -e "import.meta.resolve('@leobo96/design-system/theme.css')"
node --input-type=module -e "import.meta.resolve('@leobo96/design-system/src/index')"
echo "== pkg is private =="
node -e "process.exit(require('./package.json').private ? 0 : 1)"
echo "ALL CHECKS PASSED"
