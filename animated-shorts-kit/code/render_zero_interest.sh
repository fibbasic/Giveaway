#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"

mkdir -p out
VIDEO=08_zero_interest npx tsx --tsconfig src/videos/08_zero_interest/tsconfig.json src/engine/check/gates.ts

VIDEO=08_zero_interest REMOTION_LOOK=full npx remotion render src/index.ts Video out/08_zero_interest_v1.mp4 \
  --codec=h264 \
  --pixel-format=yuv420p \
  --crf=18 \
  --timeout=300000

echo "Rendered out/08_zero_interest_v1.mp4"
