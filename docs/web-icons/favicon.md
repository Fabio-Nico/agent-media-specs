<!-- Generated from specs/web-icons/favicon.json by scripts/build.ts. Do not edit. -->
# Favicon - web icons

Last verified: 2026-11-30. Source of truth: `specs/web-icons/favicon.json`.

- Design from one square SVG source and render every raster size from it.

| File | Sizes | Requirement | Background | Usage | Sources |
|---|---|---|---|---|---|
| `favicon.ico` | 32x32 | required | transparent | `<link rel="icon" href="/favicon.ico" sizes="32x32">` | [1] [2] |
| `icon.svg` | 512x512 | recommended | transparent | `<link rel="icon" href="/icon.svg" type="image/svg+xml">` | [1] [2] |

- `favicon.ico`: Also serve it at /favicon.ico; many tools and feed readers request that path without reading the HTML. sizes="32x32" stops Chrome from preferring the .ico over the SVG.
- `icon.svg`: Supported by all modern browsers except Safari, which falls back to favicon.ico. Can adapt to dark mode with a prefers-color-scheme media query inside the SVG.

Render from a square SVG source (`SRC`, `OUT`, `BG` are shell variables). Full script: `presets/web-icons/generate-icons.sh`

```sh
magick -background none -density 384 "$SRC" -define icon:auto-resize=32 "$OUT/favicon.ico"
cp "$SRC" "$OUT/icon.svg"
```

## Sources

1. [How to Favicon: Six files that fit most needs - Evil Martians](https://evilmartians.com/chronicles/how-to-favicon-in-2021-six-files-that-fit-most-needs) - community, accessed 2026-11-30
2. [HTML Standard - Link type "icon"](https://html.spec.whatwg.org/multipage/links.html#rel-icon) - official, accessed 2026-11-30
