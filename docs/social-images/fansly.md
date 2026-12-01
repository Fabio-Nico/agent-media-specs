<!-- Generated from specs/social-images/fansly.json by scripts/build.ts. Do not edit. -->
# Fansly - images

Last verified: 2026-11-30. Source of truth: `specs/social-images/fansly.json`.

- The Fansly Help Center publishes only the ideal header size. Upload limits, accepted formats and avatar size are not documented (all 153 articles checked on 2026-11-30).
- Display sizes were measured on 2026-11-30 in the web app (desktop and mobile emulation at 393 and 412 px wide, CSS pixels) and confirmed with a known-size grid test upload.
- Fansly reads the same Open Graph tags as other sites for link previews; see open-graph.md.
- Live streaming uses RTMP with a custom server and stream key; Fansly publishes no encoder settings.

## Profile header (`profile-header`)

| Field | Value |
|---|---|
| Kind | banner |
| Size | 3261x1126 (2.9:1) |
| Export | jpg, q85, srgb, strip metadata |
| Display crops | Profile header (desktop): 4.06:1 (780x192); Profile header (mobile, 393 px wide): 3:1 (385x128); Profile header (mobile, 412 px wide): 3.16:1 (404x128) |
| Safe zone insets (ref 3261x1126, empirical) | top 162 px (14.4%), bottom 162 px (14.4%), left 0 px (0%), right 0 px (0%) |
| Safe area rect | x=0 y=162 w=3261 h=802 |
| Avoid regions | Avatar (desktop): x=84 y=760 w=568 h=205 (17.4% x 18.2%); Avatar (mobile): x=161 y=749 w=889 h=356 (27.3% x 31.6%); Fansly watermark (fansly.com/username): x=1900 y=1000 w=1361 h=126 (41.7% x 11.2%) |
| Sources | [1] [2] |

ImageMagick (fill + crop). Script with fit mode: `presets/images/fansly-profile-header.sh`

```sh
magick input.jpg -auto-orient -resize '3261x1126^' -background white -gravity center -extent 3261x1126 -colorspace sRGB -strip -quality 85 -sampling-factor 4:2:0 -interlace JPEG output.jpg
```

Sharp: `applyPreset(sharp(input), 'fansly/profile-header')` from `presets/sharp/presets.mjs`, or:

```js
await sharp('input.jpg').rotate().resize(3261, 1126, { fit: 'cover' }).toColourspace('srgb').jpeg({"quality":85,"mozjpeg":true}).toFile('output.jpg')
```

- Official ideal size: 3261x1126 (about 2.9:1).
- Fansly re-encodes the header to 1390x480 (same ratio) and serves that file on every layout, logged in or out. Detail finer than 1390 px wide is lost.
- Fansly burns a `fansly.com/<username>` watermark into the bottom-right corner. Its width depends on the username length.
- Uploads of any aspect ratio are accepted and center-cropped.
- No file size limit is published.
- Every layout is wider than 2.9:1, so the header is scaled to the full width and cropped at the top and bottom; no side crop was observed.
- The desktop crop (about 4:1) is the tightest: about 162 px is lost at the top and bottom of a 3261x1126 export (confirmed with a grid test upload).
- The watermark falls inside the desktop crop, so it is visible only on mobile.
- No text or buttons overlap the header; the avatar covers the lower-left corner.

## Avatar (`avatar`)

| Field | Value |
|---|---|
| Kind | profile-photo |
| Size | 400x400 (1:1) |
| Export | jpg, q90, srgb, strip metadata |
| Display crops | Profile page, desktop (circle): 1:1 (136x136); Profile page, mobile (circle): 1:1 (104x104) |
| Sources | [2] |

ImageMagick (fill + crop). Script with fit mode: `presets/images/fansly-avatar.sh`

```sh
magick input.jpg -auto-orient -resize '400x400^' -background white -gravity center -extent 400x400 -colorspace sRGB -strip -quality 90 -sampling-factor 4:2:0 -interlace JPEG output.jpg
```

Sharp: `applyPreset(sharp(input), 'fansly/avatar')` from `presets/sharp/presets.mjs`, or:

```js
await sharp('input.jpg').rotate().resize(400, 400, { fit: 'cover' }).toColourspace('srgb').jpeg({"quality":90,"mozjpeg":true}).toFile('output.jpg')
```

- Displayed as a circle; keep the face inside the inscribed circle.
- 400x400 is about 3x the largest measured display size. No official avatar size is published.
- The measured avatar was served as a non-square 360x416 file and center-cropped, so square uploads avoid unexpected crops.

## Sources

1. [Getting Started on Fansly - Fansly Help Center](https://help.fansly.com/en/articles/12315241-getting-started-on-fansly) - help-center, accessed 2026-11-30
2. [Measured in the Fansly web app: public profiles and a controlled upload of a 3261x1126 grid test image (desktop and mobile layouts)](https://fansly.com/) - empirical, accessed 2026-11-30
