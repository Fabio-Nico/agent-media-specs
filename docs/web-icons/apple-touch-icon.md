<!-- Generated from specs/web-icons/apple-touch-icon.json by scripts/build.ts. Do not edit. -->
# Apple touch icon - web icons

Last verified: 2026-11-30. Source of truth: `specs/web-icons/apple-touch-icon.json`.

| File | Sizes | Requirement | Background | Usage | Sources |
|---|---|---|---|---|---|
| `apple-touch-icon.png` | 180x180 | required | opaque | `<link rel="apple-touch-icon" href="/apple-touch-icon.png">` | [1] [2] |

- `apple-touch-icon.png`: Used for iOS and iPadOS home screen bookmarks. 180x180 covers every current device; iOS downscales it. Transparent pixels render black on iOS. Use a solid background and about 20 px of padding; iOS rounds the corners. iOS also requests /apple-touch-icon.png from the site root when no link tag is present.

Render from a square SVG source (`SRC`, `OUT`, `BG` are shell variables). Full script: `presets/web-icons/generate-icons.sh`

```sh
magick -background none -density 384 "$SRC" -resize 180x180 -background "$BG" -flatten "$OUT/apple-touch-icon.png"
```

## Sources

1. [Configuring Web Applications - Safari Web Content Guide](https://developer.apple.com/library/archive/documentation/AppleApplications/Reference/SafariWebContent/ConfiguringWebApplications/ConfiguringWebApplications.html) - official, accessed 2026-11-30
2. [How to Favicon: Six files that fit most needs - Evil Martians](https://evilmartians.com/chronicles/how-to-favicon-in-2021-six-files-that-fit-most-needs) - community, accessed 2026-11-30
