<!-- Generated from specs/social-images/threads.json by scripts/build.ts. Do not edit. -->
# Threads - images

Last verified: 2026-11-30. Source of truth: `specs/social-images/threads.json`.

## Post image (portrait 4:5) (`post-portrait`)

| Field | Value |
|---|---|
| Kind | feed-post |
| Size | 1080x1350 (4:5) |
| Max file size | 8 MB |
| Accepted formats | jpg, png |
| Export | jpg, q85, srgb, strip metadata |
| Sources | [1] |

ImageMagick (fill + crop). Script with fit mode: `presets/images/threads-post-portrait.sh`

```sh
magick input.jpg -auto-orient -resize '1080x1350^' -background white -gravity center -extent 1080x1350 -colorspace sRGB -strip -quality 85 -sampling-factor 4:2:0 -interlace JPEG output.jpg
```

Sharp: `applyPreset(sharp(input), 'threads/post-portrait')` from `presets/sharp/presets.mjs`, or:

```js
await sharp('input.jpg').rotate().resize(1080, 1350, { fit: 'cover' }).toColourspace('srgb').jpeg({"quality":85,"mozjpeg":true}).toFile('output.jpg')
```

- Official limits: JPEG or PNG, up to 8 MB, aspect ratio up to 10:1, minimum width 320 px (smaller images are upscaled).
- Images larger than 4096x4096 are scaled down. Non-sRGB images are converted to sRGB.

## Post image (square) (`post-square`)

| Field | Value |
|---|---|
| Kind | feed-post |
| Size | 1080x1080 (1:1) |
| Max file size | 8 MB |
| Accepted formats | jpg, png |
| Export | jpg, q85, srgb, strip metadata |
| Sources | [1] |

ImageMagick (fill + crop). Script with fit mode: `presets/images/threads-post-square.sh`

```sh
magick input.jpg -auto-orient -resize '1080x1080^' -background white -gravity center -extent 1080x1080 -colorspace sRGB -strip -quality 85 -sampling-factor 4:2:0 -interlace JPEG output.jpg
```

Sharp: `applyPreset(sharp(input), 'threads/post-square')` from `presets/sharp/presets.mjs`, or:

```js
await sharp('input.jpg').rotate().resize(1080, 1080, { fit: 'cover' }).toColourspace('srgb').jpeg({"quality":85,"mozjpeg":true}).toFile('output.jpg')
```

## Carousel item (`carousel-item`)

| Field | Value |
|---|---|
| Kind | carousel-item |
| Size | 1080x1350 (4:5) |
| Max file size | 8 MB |
| Accepted formats | jpg, png |
| Export | jpg, q85, srgb, strip metadata |
| Sources | [1] |

ImageMagick (fill + crop). Script with fit mode: `presets/images/threads-carousel-item.sh`

```sh
magick input.jpg -auto-orient -resize '1080x1350^' -background white -gravity center -extent 1080x1350 -colorspace sRGB -strip -quality 85 -sampling-factor 4:2:0 -interlace JPEG output.jpg
```

Sharp: `applyPreset(sharp(input), 'threads/carousel-item')` from `presets/sharp/presets.mjs`, or:

```js
await sharp('input.jpg').rotate().resize(1080, 1350, { fit: 'cover' }).toColourspace('srgb').jpeg({"quality":85,"mozjpeg":true}).toFile('output.jpg')
```

- A carousel counts as a single post for API rate limits.

## Sources

1. [Threads API overview - Media specifications](https://developers.facebook.com/documentation/threads/overview) - official, accessed 2026-11-30
