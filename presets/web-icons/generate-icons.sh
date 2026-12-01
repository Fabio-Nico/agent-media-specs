#!/bin/sh
# Generated from specs/web-icons/*.json by scripts/build.ts. Do not edit.
#
# Usage: <script> <source.svg> <output-dir> [background-color]
# Renders every icon asset from one square SVG. Requires ImageMagick 7 (magick).
# Background color is used for opaque and maskable icons. Default: #ffffff.
set -eu

if [ "$#" -lt 2 ]; then
  echo "Usage: $0 <source.svg> <output-dir> [background-color]" >&2
  exit 1
fi

SRC="$1"
OUT="$2"
BG="${3:-#ffffff}"
mkdir -p "$OUT"

# Apple touch icon (specs/web-icons/apple-touch-icon.json)
magick -background none -density 384 "$SRC" -resize 180x180 -background "$BG" -flatten "$OUT/apple-touch-icon.png"

# Favicon (specs/web-icons/favicon.json)
magick -background none -density 384 "$SRC" -define icon:auto-resize=32 "$OUT/favicon.ico"
cp "$SRC" "$OUT/icon.svg"

# Web app manifest icons (specs/web-icons/pwa-manifest.json)
magick -background none -density 384 "$SRC" -resize 192x192 "$OUT/icon-192.png"
magick -background none -density 384 "$SRC" -resize 512x512 "$OUT/icon-512.png"
magick -background none -density 384 "$SRC" -resize 410x410 -background "$BG" -gravity center -extent 512x512 -flatten "$OUT/icon-mask.png"

echo "Icons written to $OUT"
