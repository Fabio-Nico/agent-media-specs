#!/bin/sh
# Generated from specs/social-images/linkedin.json (format "profile-background") by scripts/build.ts. Do not edit.
# Profile background (personal): 1584x396 jpg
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
    magick "$1" -auto-orient -resize '1584x396^' -background white -gravity center -extent 1584x396 -colorspace sRGB -strip -quality 90 -sampling-factor 4:2:0 -interlace JPEG "$2"
    ;;
  fit)
    magick "$1" -auto-orient -resize 1584x396 -background white -gravity center -extent 1584x396 -colorspace sRGB -strip -quality 90 -sampling-factor 4:2:0 -interlace JPEG "$2"
    ;;
  *) echo "Unknown mode: $3 (use fill or fit)" >&2; exit 1 ;;
esac
