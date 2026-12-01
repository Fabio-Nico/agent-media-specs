<!-- Generated from specs/social-images/linkedin.json by scripts/build.ts. Do not edit. -->
# LinkedIn - images

Last verified: 2026-11-30. Source of truth: `specs/social-images/linkedin.json`.

- Link previews use the page Open Graph tags; see open-graph.md for og:image.

## Feed image (landscape) (`post-landscape`)

| Field | Value |
|---|---|
| Kind | feed-post |
| Size | 1200x627 (1.91:1) |
| Accepted ratios | 3:1, 1.91:1, 1:1, 4:5 |
| Size range | min 552x276 |
| Max file size | 5 MB |
| Accepted formats | jpg, png, gif |
| Export | jpg, q85, srgb, strip metadata |
| Carousel | max 20 items |
| Sources | [4] [3] |

ImageMagick (fill + crop). Script with fit mode: `presets/images/linkedin-post-landscape.sh`

```sh
magick input.jpg -auto-orient -resize '1200x627^' -background white -gravity center -extent 1200x627 -colorspace sRGB -strip -quality 85 -sampling-factor 4:2:0 -interlace JPEG output.jpg
```

Sharp: `applyPreset(sharp(input), 'linkedin/post-landscape')` from `presets/sharp/presets.mjs`, or:

```js
await sharp('input.jpg').rotate().resize(1200, 627, { fit: 'cover' }).toColourspace('srgb').jpeg({"quality":85,"mozjpeg":true}).toFile('output.jpg')
```

- Official: up to 5 MB, at least 552x276, 1080 px wide recommended, aspect ratio from 3:1 to 4:5; wider images are center-cropped.
- Up to 20 photos per multi-photo post; the layout follows the first image.

## Feed image (portrait 4:5) (`post-portrait`)

| Field | Value |
|---|---|
| Kind | feed-post |
| Size | 1080x1350 (4:5) |
| Accepted ratios | 3:1, 1.91:1, 1:1, 4:5 |
| Size range | min 552x276 |
| Max file size | 5 MB |
| Accepted formats | jpg, png, gif |
| Export | jpg, q85, srgb, strip metadata |
| Carousel | max 20 items |
| Sources | [4] [3] |

ImageMagick (fill + crop). Script with fit mode: `presets/images/linkedin-post-portrait.sh`

```sh
magick input.jpg -auto-orient -resize '1080x1350^' -background white -gravity center -extent 1080x1350 -colorspace sRGB -strip -quality 85 -sampling-factor 4:2:0 -interlace JPEG output.jpg
```

Sharp: `applyPreset(sharp(input), 'linkedin/post-portrait')` from `presets/sharp/presets.mjs`, or:

```js
await sharp('input.jpg').rotate().resize(1080, 1350, { fit: 'cover' }).toColourspace('srgb').jpeg({"quality":85,"mozjpeg":true}).toFile('output.jpg')
```

- 4:5 is the tallest ratio LinkedIn accepts for photo posts.

## Profile background (personal) (`profile-background`)

| Field | Value |
|---|---|
| Kind | banner |
| Size | 1584x396 (4:1) |
| Max file size | 8 MB |
| Accepted formats | jpg, png |
| Export | jpg, q90, srgb, strip metadata |
| Sources | [2] [3] |

ImageMagick (fill + crop). Script with fit mode: `presets/images/linkedin-profile-background.sh`

```sh
magick input.jpg -auto-orient -resize '1584x396^' -background white -gravity center -extent 1584x396 -colorspace sRGB -strip -quality 90 -sampling-factor 4:2:0 -interlace JPEG output.jpg
```

Sharp: `applyPreset(sharp(input), 'linkedin/profile-background')` from `presets/sharp/presets.mjs`, or:

```js
await sharp('input.jpg').rotate().resize(1584, 396, { fit: 'cover' }).toColourspace('srgb').jpeg({"quality":90,"mozjpeg":true}).toFile('output.jpg')
```

- The profile photo overlaps the lower-left area on desktop and the center on mobile.

## Company Page cover (`company-cover`)

| Field | Value |
|---|---|
| Kind | cover |
| Size | 1512x256 (5.9:1) |
| Size range | min 1512x256 |
| Max file size | 3 MB |
| Accepted formats | jpg, png |
| Export | jpg, q90, srgb, strip metadata |
| Sources | [1] |

ImageMagick (fill + crop). Script with fit mode: `presets/images/linkedin-company-cover.sh`

```sh
magick input.jpg -auto-orient -resize '1512x256^' -background white -gravity center -extent 1512x256 -colorspace sRGB -strip -quality 90 -sampling-factor 4:2:0 -interlace JPEG output.jpg
```

Sharp: `applyPreset(sharp(input), 'linkedin/company-cover')` from `presets/sharp/presets.mjs`, or:

```js
await sharp('input.jpg').rotate().resize(1512, 256, { fit: 'cover' }).toColourspace('srgb').jpeg({"quality":90,"mozjpeg":true}).toFile('output.jpg')
```

- Official minimum and recommended size are both 1512x256. Older guides list 1128x191 (legacy) and 4200x700.
- LinkedIn may crop the cover horizontally or vertically on different devices; keep key content centered.

## Company Page logo (`company-logo`)

| Field | Value |
|---|---|
| Kind | profile-photo |
| Size | 400x400 (1:1) |
| Size range | min 268x268 |
| Max file size | 3 MB |
| Accepted formats | jpg, png |
| Export | png, srgb, strip metadata |
| Sources | [1] |

ImageMagick (fill + crop). Script with fit mode: `presets/images/linkedin-company-logo.sh`

```sh
magick input.jpg -auto-orient -resize '400x400^' -background none -gravity center -extent 400x400 -colorspace sRGB -strip -define png:compression-level=9 output.png
```

Sharp: `applyPreset(sharp(input), 'linkedin/company-logo')` from `presets/sharp/presets.mjs`, or:

```js
await sharp('input.jpg').rotate().resize(400, 400, { fit: 'cover' }).toColourspace('srgb').png({"compressionLevel":9}).toFile('output.png')
```

## Sources

1. [Image specifications for your LinkedIn Pages and Career Pages - LinkedIn Help](https://www.linkedin.com/help/linkedin/answer/a563309) - help-center, accessed 2026-11-30
2. [LinkedIn Banner Size (Exact Dimensions + Safe Zones) - RightBlogger](https://rightblogger.com/blog/linkedin-banner-size) - community, accessed 2026-11-30
3. [LinkedIn size guide 2026 - Linearity](https://www.linearity.io/blog/linkedin-size-guide) - community, accessed 2026-11-30
4. [Share photos or images in a post - LinkedIn Help](https://www.linkedin.com/help/linkedin/answer/a527229) - help-center, accessed 2026-11-30
