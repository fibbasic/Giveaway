#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"

mkdir -p out
VIDEO=05_streetcar_scandal npx tsx --tsconfig src/videos/05_streetcar_scandal/tsconfig.json src/engine/check/gates.ts

VIDEO=05_streetcar_scandal REMOTION_LOOK=full npx remotion render src/index.ts Video out/05_streetcar_scandal_v1.mp4 \
  --codec=h264 \
  --pixel-format=yuv420p \
  --crf=18 \
  --timeout=300000

echo "Rendered out/05_streetcar_scandal_v1.mp4"
