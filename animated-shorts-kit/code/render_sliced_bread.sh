#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"

mkdir -p out
VIDEO=03_sliced_bread npx tsx --tsconfig src/videos/03_sliced_bread/tsconfig.json src/engine/check/gates.ts

VIDEO=03_sliced_bread REMOTION_LOOK=full npx remotion render src/index.ts Video out/03_sliced_bread_v1.mp4 \
  --codec=h264 \
  --pixel-format=yuv420p \
  --crf=18 \
  --timeout=300000

echo "Rendered out/03_sliced_bread_v1.mp4"
