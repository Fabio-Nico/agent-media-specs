<!-- Generated from specs/web-icons/pwa-manifest.json by scripts/build.ts. Do not edit. -->
# Web app manifest icons - web icons

Last verified: 2026-11-30. Source of truth: `specs/web-icons/pwa-manifest.json`.

- Link the manifest with `<link rel="manifest" href="/manifest.webmanifest">`.
- Chromium requires 192x192 and 512x512 icons for installability and the splash screen.

| File | Sizes | Requirement | Background | Usage | Sources |
|---|---|---|---|---|---|
| `icon-192.png` | 192x192 | required | transparent | manifest icon, purpose `any` | [1] [3] |
| `icon-512.png` | 512x512 | required | transparent | manifest icon, purpose `any` | [1] [3] |
| `icon-mask.png` | 512x512 | recommended | opaque, safe area 80% circle | manifest icon, purpose `maskable` | [2] |

- `icon-mask.png`: Android crops maskable icons to circles, squircles or rounded squares. Keep important content inside a centered circle with a diameter of 80% of the icon width.

Render from a square SVG source (`SRC`, `OUT`, `BG` are shell variables). Full script: `presets/web-icons/generate-icons.sh`

```sh
magick -background none -density 384 "$SRC" -resize 192x192 "$OUT/icon-192.png"
magick -background none -density 384 "$SRC" -resize 512x512 "$OUT/icon-512.png"
magick -background none -density 384 "$SRC" -resize 410x410 -background "$BG" -gravity center -extent 512x512 -flatten "$OUT/icon-mask.png"
```

## Sources

1. [Web Application Manifest - W3C](https://www.w3.org/TR/appmanifest/) - official, accessed 2026-11-30
2. [Adaptive icon support in PWAs with maskable icons - web.dev](https://web.dev/articles/maskable-icon) - official, accessed 2026-11-30
3. [How to Favicon: Six files that fit most needs - Evil Martians](https://evilmartians.com/chronicles/how-to-favicon-in-2021-six-files-that-fit-most-needs) - community, accessed 2026-11-30
