#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"

mkdir -p out
VIDEO=06_ten_for_ten npx tsx --tsconfig src/videos/06_ten_for_ten/tsconfig.json src/engine/check/gates.ts

VIDEO=06_ten_for_ten REMOTION_LOOK=full npx remotion render src/index.ts Video out/06_ten_for_ten_v1.mp4 \
  --codec=h264 \
  --pixel-format=yuv420p \
  --crf=18 \
  --timeout=300000

echo "Rendered out/06_ten_for_ten_v1.mp4"
