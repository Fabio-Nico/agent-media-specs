#!/bin/sh
# Generated from specs/social-images/twitch.json (format "emote") by scripts/build.ts. Do not edit.
# Emote: 112x112 png
#
# Usage: <script> <input> <output.png> [fill|fit]
#   fill (default): resize and center-crop to the exact size.
#   fit:            resize to fit and pad with transparent pixels.
# Also writes <output>-56x56.png, <output>-28x28.png.
# Requires ImageMagick 7 (magick).
set -eu

if [ "$#" -lt 2 ]; then
  echo "Usage: $0 <input> <output.png> [fill|fit]" >&2
  exit 1
fi

STEM="${2%.*}"

case "${3:-fill}" in
  fill)
    magick "$1" -auto-orient -resize '112x112^' -background none -gravity center -extent 112x112 -colorspace sRGB -strip -define png:compression-level=9 "$2"
    magick "$1" -auto-orient -resize '56x56^' -background none -gravity center -extent 56x56 -colorspace sRGB -strip -define png:compression-level=9 "$STEM-56x56.png"
    magick "$1" -auto-orient -resize '28x28^' -background none -gravity center -extent 28x28 -colorspace sRGB -strip -define png:compression-level=9 "$STEM-28x28.png"
    ;;
  fit)
    magick "$1" -auto-orient -resize 112x112 -background none -gravity center -extent 112x112 -colorspace sRGB -strip -define png:compression-level=9 "$2"
    magick "$1" -auto-orient -resize 56x56 -background none -gravity center -extent 56x56 -colorspace sRGB -strip -define png:compression-level=9 "$STEM-56x56.png"
    magick "$1" -auto-orient -resize 28x28 -background none -gravity center -extent 28x28 -colorspace sRGB -strip -define png:compression-level=9 "$STEM-28x28.png"
    ;;
  *) echo "Unknown mode: $3 (use fill or fit)" >&2; exit 1 ;;
esac
