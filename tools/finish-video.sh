#!/usr/bin/env bash
# Brings a rendered episode to phone loudness (-14 LUFS target) without touching the picture.
# Usage: finish-video.sh RAW.mp4 FINAL.mp4
set -euo pipefail

raw="$1"
final="$2"

ffmpeg -v error -y -i "$raw" -c:v copy -af loudnorm=I=-14:TP=-1.5:LRA=11 -ar 48000 -c:a aac -b:a 192k -movflags +faststart "$final"
ffmpeg -hide_banner -i "$final" -af volumedetect -vn -f null - 2>&1 | grep -E "mean_volume|max_volume"
