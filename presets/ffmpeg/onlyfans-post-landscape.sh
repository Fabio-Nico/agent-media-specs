#!/bin/sh
# Generated from specs/video/onlyfans.json (format "post-landscape") by scripts/build.ts. Do not edit.
# Post video (landscape): 1920x1080, 30 fps, mp4
#
# Usage: <script> <input> <output.mp4> [fill|fit]
#   fill (default): scale and center-crop to the canvas.
#   fit:            scale to fit and pad with black bars.
# Loudness uses single-pass loudnorm. For exact targets, run a two-pass loudnorm.
set -eu

if [ "$#" -lt 2 ]; then
  echo "Usage: $0 <input> <output.mp4> [fill|fit]" >&2
  exit 1
fi

IN="$1"
OUT="$2"
MODE="${3:-fill}"

case "$MODE" in
  fill) VF="scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,setsar=1,fps=30,format=yuv420p" ;;
  fit) VF="scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2:color=black,setsar=1,fps=30,format=yuv420p" ;;
  *) echo "Unknown mode: $MODE (use fill or fit)" >&2; exit 1 ;;
esac

ffmpeg -hide_banner -y -i "$IN" \
  -vf "$VF" \
  -af "loudnorm=I=-14:TP=-1:LRA=11" \
  -c:v libx264 \
  -preset slow \
  -profile:v high \
  -level:v 4.2 \
  -crf 20 \
  -maxrate 10000k \
  -bufsize 20000k \
  -g 60 \
  -color_primaries bt709 \
  -color_trc bt709 \
  -colorspace bt709 \
  -c:a aac \
  -b:a 128k \
  -ar 48000 \
  -ac 2 \
  -movflags +faststart \
  "$OUT"
