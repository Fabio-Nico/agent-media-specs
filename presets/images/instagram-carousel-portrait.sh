#!/bin/sh
# Generated from specs/social-images/instagram.json (format "carousel-portrait") by scripts/build.ts. Do not edit.
# Carousel item (portrait 4:5): 1080x1350 jpg
#
# Usage: <script> <input> <output.jpg> [fill|fit]
#   fill (default): resize and center-crop to the exact size.
#   fit:            resize to fit and pad with white.
# Requires ImageMagick 7 (magick).
set -eu

if [ "$#" -lt 2 ]; then
  echo "Usage: $0 <input> <output.jpg> [fill|fit]" >&2
  exit 1
fi

case "${3:-fill}" in
  fill)
    magick "$1" -auto-orient -resize '1080x1350^' -background white -gravity center -extent 1080x1350 -colorspace sRGB -strip -quality 85 -sampling-factor 4:2:0 -interlace JPEG "$2"
    ;;
  fit)
    magick "$1" -auto-orient -resize 1080x1350 -background white -gravity center -extent 1080x1350 -colorspace sRGB -strip -quality 85 -sampling-factor 4:2:0 -interlace JPEG "$2"
    ;;
  *) echo "Unknown mode: $3 (use fill or fit)" >&2; exit 1 ;;
esac
