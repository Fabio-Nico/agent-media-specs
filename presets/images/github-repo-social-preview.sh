#!/bin/sh
# Generated from specs/social-images/github.json (format "repo-social-preview") by scripts/build.ts. Do not edit.
# Repository social preview: 1280x640 png
#
# Usage: <script> <input> <output.png> [fill|fit]
#   fill (default): resize and center-crop to the exact size.
#   fit:            resize to fit and pad with transparent pixels.
# Requires ImageMagick 7 (magick).
set -eu

if [ "$#" -lt 2 ]; then
  echo "Usage: $0 <input> <output.png> [fill|fit]" >&2
  exit 1
fi

case "${3:-fill}" in
  fill)
    magick "$1" -auto-orient -resize '1280x640^' -background none -gravity center -extent 1280x640 -colorspace sRGB -strip -define png:compression-level=9 "$2"
    ;;
  fit)
    magick "$1" -auto-orient -resize 1280x640 -background none -gravity center -extent 1280x640 -colorspace sRGB -strip -define png:compression-level=9 "$2"
    ;;
  *) echo "Unknown mode: $3 (use fill or fit)" >&2; exit 1 ;;
esac
