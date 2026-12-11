#!/usr/bin/env bash
# Tiles one frame every N seconds of a video into a single image for a quick visual check.
# Usage: contact-sheet.sh VIDEO SECONDS_BETWEEN_FRAMES OUT.png [COLUMNSxROWS]
set -euo pipefail

video="$1"
every="$2"
out="$3"
grid="${4:-8x4}"

ffmpeg -v error -y -i "$video" -vf "fps=1/${every},scale=180:-2,tile=${grid}" -frames:v 1 "$out"
