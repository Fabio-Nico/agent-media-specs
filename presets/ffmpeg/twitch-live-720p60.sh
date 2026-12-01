#!/bin/sh
# Generated from specs/video/twitch.json (format "live-720p60") by scripts/build.ts. Do not edit.
# Live 720p60: 1280x720, 60 fps, flv
#
# Usage: <script> <input> <rtmp-url> [fill|fit]
# Streams a file in real time (-re) to an RTMP ingest, for example
# rtmp://<ingest-server>/app/<stream-key>. Keep the stream key secret.
#   fill (default): scale and center-crop to the canvas.
#   fit:            scale to fit and pad with black bars.
# Loudness uses single-pass loudnorm. For exact targets, run a two-pass loudnorm.
set -eu

if [ "$#" -lt 2 ]; then
  echo "Usage: $0 <input> <rtmp-url> [fill|fit]" >&2
  exit 1
fi

IN="$1"
OUT="$2"
MODE="${3:-fill}"

case "$MODE" in
  fill) VF="scale=1280:720:force_original_aspect_ratio=increase,crop=1280:720,setsar=1,fps=60,format=yuv420p" ;;
  fit) VF="scale=1280:720:force_original_aspect_ratio=decrease,pad=1280:720:(ow-iw)/2:(oh-ih)/2:color=black,setsar=1,fps=60,format=yuv420p" ;;
  *) echo "Unknown mode: $MODE (use fill or fit)" >&2; exit 1 ;;
esac

ffmpeg -hide_banner -re -i "$IN" \
  -vf "$VF" \
  -af "loudnorm=I=-14:TP=-1:LRA=11" \
  -c:v libx264 \
  -preset veryfast \
  -profile:v high \
  -level:v 4.2 \
  -b:v 4500k \
  -minrate 4500k \
  -maxrate 4500k \
  -bufsize 9000k \
  -g 120 \
  -keyint_min 120 \
  -sc_threshold 0 \
  -color_primaries bt709 \
  -color_trc bt709 \
  -colorspace bt709 \
  -c:a aac \
  -b:a 160k \
  -ar 48000 \
  -ac 2 \
  -f flv \
  "$OUT"
