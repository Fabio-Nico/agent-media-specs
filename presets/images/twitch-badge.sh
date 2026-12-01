#!/bin/sh
# Generated from specs/social-images/twitch.json (format "badge") by scripts/build.ts. Do not edit.
# Subscriber badge: 72x72 png
#
# Usage: <script> <input> <output.png> [fill|fit]
#   fill (default): resize and center-crop to the exact size.
#   fit:            resize to fit and pad with transparent pixels.
# Also writes <output>-36x36.png, <output>-18x18.png.
# Requires ImageMagick 7 (magick).
set -eu

if [ "$#" -lt 2 ]; then
  echo "Usage: $0 <input> <output.png> [fill|fit]" >&2
  exit 1
fi

STEM="${2%.*}"

case "${3:-fill}" in
  fill)
    magick "$1" -auto-orient -resize '72x72^' -background none -gravity center -extent 72x72 -colorspace sRGB -strip -define png:compression-level=9 "$2"
    magick "$1" -auto-orient -resize '36x36^' -background none -gravity center -extent 36x36 -colorspace sRGB -strip -define png:compression-level=9 "$STEM-36x36.png"
    magick "$1" -auto-orient -resize '18x18^' -background none -gravity center -extent 18x18 -colorspace sRGB -strip -define png:compression-level=9 "$STEM-18x18.png"
    ;;
  fit)
    magick "$1" -auto-orient -resize 72x72 -background none -gravity center -extent 72x72 -colorspace sRGB -strip -define png:compression-level=9 "$2"
    magick "$1" -auto-orient -resize 36x36 -background none -gravity center -extent 36x36 -colorspace sRGB -strip -define png:compression-level=9 "$STEM-36x36.png"
    magick "$1" -auto-orient -resize 18x18 -background none -gravity center -extent 18x18 -colorspace sRGB -strip -define png:compression-level=9 "$STEM-18x18.png"
    ;;
  *) echo "Unknown mode: $3 (use fill or fit)" >&2; exit 1 ;;
esac
