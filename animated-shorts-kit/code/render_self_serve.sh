#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"

mkdir -p out
VIDEO=02_self_serve_grocery npx tsx --tsconfig src/videos/02_self_serve_grocery/tsconfig.json src/engine/check/gates.ts

VIDEO=02_self_serve_grocery REMOTION_LOOK=full npx remotion render src/index.ts Video out/02_self_serve_grocery_v1.mp4 \
  --codec=h264 \
  --pixel-format=yuv420p \
  --crf=18 \
  --timeout=300000

echo "Rendered out/02_self_serve_grocery_v1.mp4"
