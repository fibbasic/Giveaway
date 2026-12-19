#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"

mkdir -p out
VIDEO=04_traffic_light npx tsx --tsconfig src/videos/04_traffic_light/tsconfig.json src/engine/check/gates.ts

VIDEO=04_traffic_light REMOTION_LOOK=full npx remotion render src/index.ts Video out/04_traffic_light_v1.mp4 \
  --codec=h264 \
  --pixel-format=yuv420p \
  --crf=18 \
  --timeout=300000

echo "Rendered out/04_traffic_light_v1.mp4"
