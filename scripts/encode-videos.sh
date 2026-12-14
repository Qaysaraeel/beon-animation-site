#!/usr/bin/env bash
# Encode the 7 style finals (read-only source) into web assets in public/videos/.
#   <id>-loop.mp4   6 s, no audio, 360 px wide (floating cards)
#   <id>-full.mp4   720 px wide, with audio (detail panel, preload=none)
#   <id>-poster.jpg first frame of the loop window
# Usage: bash scripts/encode-videos.sh [style-id ...]   (default: all)
set -euo pipefail

SRC="/Users/qaesyaar/Documents/Beon Animation/contoh-style"
OUT="$(cd "$(dirname "$0")/.." && pwd)/public/videos"
mkdir -p "$OUT"

# id | source (relative to SRC) | loop start (s) | full crf
STYLES=(
  "3d-ricks-clip|01-3d-ricks-clip/output/final/jh-enterprise-final.mp4|8|27"
  "flat-hud-explainer|02-flat-hud-explainer/output/final/jh-enterprise-flat-final.mp4|8|26"
  "cut-paper-collage|03-cut-paper-collage/output/final/jh-enterprise-paper-final.mp4|8|26"
  "pop-comic-page|04-pop-comic-page/output/final/jh-enterprise-comic-final.mp4|8|27"
  "blueprint-simulator|05-blueprint-simulator/output/final/jh-enterprise-blueprint-final.mp4|8|26"
  "pixel-rpg-quest|06-pixel-rpg-quest/output/final/jh-enterprise-pixel-final.mp4|8|30"
  "ricks-stickman|07-ricks-stickman/output/final/Practiclass-Final-9x16.mp4|8|26"
)

want=("$@")
for row in "${STYLES[@]}"; do
  IFS='|' read -r id rel start crf <<<"$row"
  if [ ${#want[@]} -gt 0 ] && [[ ! " ${want[*]} " == *" $id "* ]]; then continue; fi
  in="$SRC/$rel"
  [ -f "$in" ] || { echo "missing source: $in" >&2; exit 1; }
  echo "== $id"
  ffmpeg -v error -y -ss "$start" -t 6 -i "$in" -an -vf "scale=360:-2" \
    -c:v libx264 -crf 30 -preset slow -pix_fmt yuv420p -movflags +faststart "$OUT/$id-loop.mp4"
  ffmpeg -v error -y -i "$in" -vf "scale=720:-2" \
    -c:v libx264 -crf "$crf" -preset slow -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart "$OUT/$id-full.mp4"
  ffmpeg -v error -y -ss "$start" -i "$in" -frames:v 1 -vf "scale=360:-2" -q:v 4 "$OUT/$id-poster.jpg"
done
