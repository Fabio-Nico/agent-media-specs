<!-- Generated from specs/social-images/instagram.json by scripts/build.ts. Do not edit. -->
# Instagram - images

Last verified: 2026-11-30. Source of truth: `specs/social-images/instagram.json`.

- The Graph API accepts JPEG feed images up to 8 MB, 4:5 to 1.91:1, 320-1440 px wide (wider images are scaled down). The app also accepts 3:4, PNG and HEIC.
- The profile grid shows 3:4 tiles. A 3:4 upload fills the tile; 4:5 and 1:1 are cropped.

## Feed post (portrait 4:5) (`feed-portrait`)

| Field | Value |
|---|---|
| Kind | feed-post |
| Size | 1080x1350 (4:5) |
| Accepted ratios | 1.91:1, 1:1, 4:5, 3:4 |
| Max file size | 8 MB |
| Accepted formats | jpg, png, heic |
| Export | jpg, q85, srgb, strip metadata |
| Display crops | Profile grid: 3:4 (1012x1350) |
| Sources | [1] [2] [4] |

ImageMagick (fill + crop). Script with fit mode: `presets/images/instagram-feed-portrait.sh`

```sh
magick input.jpg -auto-orient -resize '1080x1350^' -background white -gravity center -extent 1080x1350 -colorspace sRGB -strip -quality 85 -sampling-factor 4:2:0 -interlace JPEG output.jpg
```

Sharp: `applyPreset(sharp(input), 'instagram/feed-portrait')` from `presets/sharp/presets.mjs`, or:

```js
await sharp('input.jpg').rotate().resize(1080, 1350, { fit: 'cover' }).toColourspace('srgb').jpeg({"quality":85,"mozjpeg":true}).toFile('output.jpg')
```

## Feed post (tall 3:4) (`feed-tall`)

| Field | Value |
|---|---|
| Kind | feed-post |
| Size | 1080x1440 (3:4) |
| Accepted ratios | 1.91:1, 1:1, 4:5, 3:4 |
| Max file size | 8 MB |
| Accepted formats | jpg, png, heic |
| Export | jpg, q85, srgb, strip metadata |
| Display crops | Profile grid: 3:4 |
| Sources | [1] [4] |

ImageMagick (fill + crop). Script with fit mode: `presets/images/instagram-feed-tall.sh`

```sh
magick input.jpg -auto-orient -resize '1080x1440^' -background white -gravity center -extent 1080x1440 -colorspace sRGB -strip -quality 85 -sampling-factor 4:2:0 -interlace JPEG output.jpg
```

Sharp: `applyPreset(sharp(input), 'instagram/feed-tall')` from `presets/sharp/presets.mjs`, or:

```js
await sharp('input.jpg').rotate().resize(1080, 1440, { fit: 'cover' }).toColourspace('srgb').jpeg({"quality":85,"mozjpeg":true}).toFile('output.jpg')
```

- Supported in the app since 2025. The Graph API does not accept 3:4 (range is 4:5 to 1.91:1).

## Feed post (square) (`feed-square`)

| Field | Value |
|---|---|
| Kind | feed-post |
| Size | 1080x1080 (1:1) |
| Accepted ratios | 1.91:1, 1:1, 4:5, 3:4 |
| Max file size | 8 MB |
| Accepted formats | jpg, png, heic |
| Export | jpg, q85, srgb, strip metadata |
| Display crops | Profile grid: 3:4 (810x1080) |
| Sources | [1] [2] [4] |

ImageMagick (fill + crop). Script with fit mode: `presets/images/instagram-feed-square.sh`

```sh
magick input.jpg -auto-orient -resize '1080x1080^' -background white -gravity center -extent 1080x1080 -colorspace sRGB -strip -quality 85 -sampling-factor 4:2:0 -interlace JPEG output.jpg
```

Sharp: `applyPreset(sharp(input), 'instagram/feed-square')` from `presets/sharp/presets.mjs`, or:

```js
await sharp('input.jpg').rotate().resize(1080, 1080, { fit: 'cover' }).toColourspace('srgb').jpeg({"quality":85,"mozjpeg":true}).toFile('output.jpg')
```

## Carousel item (portrait 4:5) (`carousel-portrait`)

| Field | Value |
|---|---|
| Kind | carousel-item |
| Size | 1080x1350 (4:5) |
| Accepted ratios | 1.91:1, 1:1, 4:5, 3:4 |
| Max file size | 8 MB |
| Accepted formats | jpg, png, heic |
| Export | jpg, q85, srgb, strip metadata |
| Display crops | Profile grid (first item): 3:4 |
| Carousel | 2 - 20, all items use the first item ratio items |
| Sources | [1] [2] [4] |

ImageMagick (fill + crop). Script with fit mode: `presets/images/instagram-carousel-portrait.sh`

```sh
magick input.jpg -auto-orient -resize '1080x1350^' -background white -gravity center -extent 1080x1350 -colorspace sRGB -strip -quality 85 -sampling-factor 4:2:0 -interlace JPEG output.jpg
```

Sharp: `applyPreset(sharp(input), 'instagram/carousel-portrait')` from `presets/sharp/presets.mjs`, or:

```js
await sharp('input.jpg').rotate().resize(1080, 1350, { fit: 'cover' }).toColourspace('srgb').jpeg({"quality":85,"mozjpeg":true}).toFile('output.jpg')
```

- Every item is cropped to the aspect ratio of the first item. Export all items at the same size.

## Story image (`story`)

| Field | Value |
|---|---|
| Kind | story |
| Size | 1080x1920 (9:16) |
| Max file size | 8 MB |
| Accepted formats | jpg, png, heic |
| Export | jpg, q85, srgb, strip metadata |
| Safe zone insets (ref 1080x1920, convention) | top 250 px (13%), bottom 340 px (17.7%), left 65 px (6%), right 65 px (6%) |
| Safe area rect | x=65 y=250 w=950 h=1330 |
| Sources | [1] [3] [4] |

ImageMagick (fill + crop). Script with fit mode: `presets/images/instagram-story.sh`

```sh
magick input.jpg -auto-orient -resize '1080x1920^' -background white -gravity center -extent 1080x1920 -colorspace sRGB -strip -quality 85 -sampling-factor 4:2:0 -interlace JPEG output.jpg
```

Sharp: `applyPreset(sharp(input), 'instagram/story')` from `presets/sharp/presets.mjs`, or:

```js
await sharp('input.jpg').rotate().resize(1080, 1920, { fit: 'cover' }).toColourspace('srgb').jpeg({"quality":85,"mozjpeg":true}).toFile('output.jpg')
```

## Sources

1. [Instagram Post Size Guide 2026: The Complete Cheat Sheet - Stan](https://stan.store/blog/instagram-post-size-guide-2026/) - community, accessed 2026-11-30
2. [Best Instagram Post Sizes Guide 2026 - Metricool](https://metricool.com/instagram-image-size/) - community, accessed 2026-11-30
3. [Facebook Stories specs: Sizes, formats, and other tips to know - Vimeo](https://vimeo.com/blog/post/the-complete-guide-to-facebook-video-specs/) - community, accessed 2026-11-30
4. [IG User Media - Instagram Platform (Meta for Developers)](https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-user/media) - official, accessed 2026-11-30
