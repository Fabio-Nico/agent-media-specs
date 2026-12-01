<!-- Generated from specs/social-images/x.json by scripts/build.ts. Do not edit. -->
# X (Twitter) - images

Last verified: 2026-11-30. Source of truth: `specs/social-images/x.json`.

- The official Card Validator was retired. Test previews by posting from a test account or with a third-party preview tool.

## Post image (landscape) (`post-image`)

| Field | Value |
|---|---|
| Kind | feed-post |
| Size | 1600x900 (16:9) |
| Max file size | 5 MB |
| Accepted formats | jpg, png, webp, gif |
| Export | jpg, q85, srgb, strip metadata |
| Sources | [4] [3] |

ImageMagick (fill + crop). Script with fit mode: `presets/images/x-post-image.sh`

```sh
magick input.jpg -auto-orient -resize '1600x900^' -background white -gravity center -extent 1600x900 -colorspace sRGB -strip -quality 85 -sampling-factor 4:2:0 -interlace JPEG output.jpg
```

Sharp: `applyPreset(sharp(input), 'x/post-image')` from `presets/sharp/presets.mjs`, or:

```js
await sharp('input.jpg').rotate().resize(1600, 900, { fit: 'cover' }).toColourspace('srgb').jpeg({"quality":85,"mozjpeg":true}).toFile('output.jpg')
```

- Official: JPG, PNG, GIF or WEBP up to 5 MB; animated GIF up to 15 MB.
- Single images are shown uncropped on most clients; multi-image posts are cropped to a grid.

## Profile header (`header`)

| Field | Value |
|---|---|
| Kind | banner |
| Size | 1500x500 (3:1) |
| Accepted formats | jpg, png, gif |
| Export | jpg, q90, srgb, strip metadata |
| Sources | [3] |

ImageMagick (fill + crop). Script with fit mode: `presets/images/x-header.sh`

```sh
magick input.jpg -auto-orient -resize '1500x500^' -background white -gravity center -extent 1500x500 -colorspace sRGB -strip -quality 90 -sampling-factor 4:2:0 -interlace JPEG output.jpg
```

Sharp: `applyPreset(sharp(input), 'x/header')` from `presets/sharp/presets.mjs`, or:

```js
await sharp('input.jpg').rotate().resize(1500, 500, { fit: 'cover' }).toColourspace('srgb').jpeg({"quality":90,"mozjpeg":true}).toFile('output.jpg')
```

- The profile photo overlaps the lower-left corner. Mobile clients crop the top and bottom.

## Summary card with large image (`summary-large-image`)

| Field | Value |
|---|---|
| Kind | share-preview |
| Size | 1200x628 (1.91:1) |
| Size range | 300x157 - 4096x4096 |
| Max file size | 5 MB |
| Accepted formats | jpg, png, webp, gif |
| Export | jpg, q85, srgb, strip metadata |
| Sources | [1] [2] |

ImageMagick (fill + crop). Script with fit mode: `presets/images/x-summary-large-image.sh`

```sh
magick input.jpg -auto-orient -resize '1200x628^' -background white -gravity center -extent 1200x628 -colorspace sRGB -strip -quality 85 -sampling-factor 4:2:0 -interlace JPEG output.jpg
```

Sharp: `applyPreset(sharp(input), 'x/summary-large-image')` from `presets/sharp/presets.mjs`, or:

```js
await sharp('input.jpg').rotate().resize(1200, 628, { fit: 'cover' }).toColourspace('srgb').jpeg({"quality":85,"mozjpeg":true}).toFile('output.jpg')
```

Meta tags:

```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:site" content="@{{site_handle}}">
<meta name="twitter:title" content="{{title}}">
<meta name="twitter:description" content="{{description}}">
<meta name="twitter:image" content="{{image_url}}">
<meta name="twitter:image:alt" content="{{image_alt}}">
```

- Sources disagree: historical X docs specified 2:1 (1200x600); current rendering is reported at 1.91:1; some guides use 16:9. Off-ratio images are center-cropped, so keep a margin at the top and bottom.
- Images below 300x157 downgrade the card to the small summary layout.
- X falls back to og:title, og:description and og:image when twitter:* tags are missing.

## Sources

1. [Summary Card with Large Image - X Developer docs](https://developer.x.com/en/docs/x-for-websites/cards/overview/summary-card-with-large-image) - official, accessed 2026-11-30
2. [Twitter/X Card Dimensions 2026: The Complete Image Size Guide - Screenhance](https://screenhance.com/blog/twitter-card-dimensions-2026) - community, accessed 2026-11-30
3. [X (Twitter) Sizes - Picsart](https://picsart.com/sizes/x-twitter/) - community, accessed 2026-11-30
4. [Media best practices - X API docs](https://docs.x.com/x-api/media/quickstart/best-practices) - official, accessed 2026-11-30
