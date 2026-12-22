#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"

mkdir -p out
VIDEO=07_free_delivery npx tsx --tsconfig src/videos/07_free_delivery/tsconfig.json src/engine/check/gates.ts

VIDEO=07_free_delivery REMOTION_LOOK=full npx remotion render src/index.ts Video out/07_free_delivery_v1.mp4 \
  --codec=h264 \
  --pixel-format=yuv420p \
  --crf=18 \
  --timeout=300000

echo "Rendered out/07_free_delivery_v1.mp4"
