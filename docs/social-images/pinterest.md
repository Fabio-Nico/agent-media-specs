<!-- Generated from specs/social-images/pinterest.json by scripts/build.ts. Do not edit. -->
# Pinterest - images

Last verified: 2026-11-30. Source of truth: `specs/social-images/pinterest.json`.

- Pinterest reads Open Graph and Rich Pin metadata from linked pages; see open-graph.md.

## Standard Pin (`standard-pin`)

| Field | Value |
|---|---|
| Kind | feed-post |
| Size | 1000x1500 (2:3) |
| Size range | min 600x900 |
| Max file size | 20 MB |
| Accepted formats | jpg, png, webp |
| Export | jpg, q85, srgb, strip metadata |
| Sources | [1] [2] |

ImageMagick (fill + crop). Script with fit mode: `presets/images/pinterest-standard-pin.sh`

```sh
magick input.jpg -auto-orient -resize '1000x1500^' -background white -gravity center -extent 1000x1500 -colorspace sRGB -strip -quality 85 -sampling-factor 4:2:0 -interlace JPEG output.jpg
```

Sharp: `applyPreset(sharp(input), 'pinterest/standard-pin')` from `presets/sharp/presets.mjs`, or:

```js
await sharp('input.jpg').rotate().resize(1000, 1500, { fit: 'cover' }).toColourspace('srgb').jpeg({"quality":85,"mozjpeg":true}).toFile('output.jpg')
```

- 2:3 is the standard Pin ratio. Taller images may be cut off in the feed.
- Web uploads accept up to 20 MB (BMP, JPEG, PNG, TIFF, WebP).
- Pinterest adds a faint overlay to Pins with pure white or black backgrounds in the home feed.

## Full-bleed Pin (9:16) (`full-bleed-pin`)

| Field | Value |
|---|---|
| Kind | feed-post |
| Size | 1080x1920 (9:16) |
| Max file size | 20 MB |
| Accepted formats | jpg, png, webp |
| Export | jpg, q85, srgb, strip metadata |
| Safe zone insets (ref 1080x1920, official) | top 270 px (14.1%), bottom 790 px (41.1%), left 65 px (6%), right 195 px (18.1%) |
| Safe area rect | x=65 y=270 w=820 h=860 |
| Sources | [1] |

ImageMagick (fill + crop). Script with fit mode: `presets/images/pinterest-full-bleed-pin.sh`

```sh
magick input.jpg -auto-orient -resize '1080x1920^' -background white -gravity center -extent 1080x1920 -colorspace sRGB -strip -quality 85 -sampling-factor 4:2:0 -interlace JPEG output.jpg
```

Sharp: `applyPreset(sharp(input), 'pinterest/full-bleed-pin')` from `presets/sharp/presets.mjs`, or:

```js
await sharp('input.jpg').rotate().resize(1080, 1920, { fit: 'cover' }).toColourspace('srgb').jpeg({"quality":85,"mozjpeg":true}).toFile('output.jpg')
```

## Square Pin (`square-pin`)

| Field | Value |
|---|---|
| Kind | feed-post |
| Size | 1000x1000 (1:1) |
| Max file size | 20 MB |
| Accepted formats | jpg, png, webp |
| Export | jpg, q85, srgb, strip metadata |
| Sources | [1] [2] |

ImageMagick (fill + crop). Script with fit mode: `presets/images/pinterest-square-pin.sh`

```sh
magick input.jpg -auto-orient -resize '1000x1000^' -background white -gravity center -extent 1000x1000 -colorspace sRGB -strip -quality 85 -sampling-factor 4:2:0 -interlace JPEG output.jpg
```

Sharp: `applyPreset(sharp(input), 'pinterest/square-pin')` from `presets/sharp/presets.mjs`, or:

```js
await sharp('input.jpg').rotate().resize(1000, 1000, { fit: 'cover' }).toColourspace('srgb').jpeg({"quality":85,"mozjpeg":true}).toFile('output.jpg')
```

## Sources

1. [Review Pin specs - Pinterest Help](https://help.pinterest.com/en/article/review-pin-specs) - help-center, accessed 2026-11-30
2. [Pinterest media guidelines - Ayrshare](https://www.ayrshare.com/docs/media-guidelines/pinterest) - community, accessed 2026-11-30
