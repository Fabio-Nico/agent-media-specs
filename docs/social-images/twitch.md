<!-- Generated from specs/social-images/twitch.json by scripts/build.ts. Do not edit. -->
# Twitch - images

Last verified: 2026-11-30. Source of truth: `specs/social-images/twitch.json`.

- Twitch does not publish most channel asset sizes in a single official page. Values marked community come from widely used guides.

## Emote (`emote`)

| Field | Value |
|---|---|
| Kind | emote |
| Size | 112x112 (1:1) |
| Also export | 56x56, 28x28 |
| Max file size | 1 MB |
| Accepted formats | png, gif |
| Export | png, srgb, strip metadata |
| Sources | [1] [2] |

ImageMagick (fill + crop). Script with fit mode: `presets/images/twitch-emote.sh`

```sh
magick input.jpg -auto-orient -resize '112x112^' -background none -gravity center -extent 112x112 -colorspace sRGB -strip -define png:compression-level=9 output.png
```

Sharp: `applyPreset(sharp(input), 'twitch/emote')` from `presets/sharp/presets.mjs`, or:

```js
await sharp('input.jpg').rotate().resize(112, 112, { fit: 'cover' }).toColourspace('srgb').png({"compressionLevel":9}).toFile('output.png')
```

- Transparent background. Upload one square PNG from 112x112 up to 4096x4096 and let Twitch resize, or upload all three sizes.
- Check legibility at 28x28: simple shapes and thick outlines survive downscaling.

## Subscriber badge (`badge`)

| Field | Value |
|---|---|
| Kind | badge |
| Size | 72x72 (1:1) |
| Also export | 36x36, 18x18 |
| Max file size | 0.03 MB |
| Accepted formats | png |
| Export | png, srgb, strip metadata |
| Sources | [3] |

ImageMagick (fill + crop). Script with fit mode: `presets/images/twitch-badge.sh`

```sh
magick input.jpg -auto-orient -resize '72x72^' -background none -gravity center -extent 72x72 -colorspace sRGB -strip -define png:compression-level=9 output.png
```

Sharp: `applyPreset(sharp(input), 'twitch/badge')` from `presets/sharp/presets.mjs`, or:

```js
await sharp('input.jpg').rotate().resize(72, 72, { fit: 'cover' }).toColourspace('srgb').png({"compressionLevel":9}).toFile('output.png')
```

- Transparent background, up to 25 KB per file.

## Profile banner (`profile-banner`)

| Field | Value |
|---|---|
| Kind | banner |
| Size | 1200x480 (5:2) |
| Accepted formats | jpg, png, gif |
| Export | jpg, q90, srgb, strip metadata |
| Sources | [5] |

ImageMagick (fill + crop). Script with fit mode: `presets/images/twitch-profile-banner.sh`

```sh
magick input.jpg -auto-orient -resize '1200x480^' -background white -gravity center -extent 1200x480 -colorspace sRGB -strip -quality 90 -sampling-factor 4:2:0 -interlace JPEG output.jpg
```

Sharp: `applyPreset(sharp(input), 'twitch/profile-banner')` from `presets/sharp/presets.mjs`, or:

```js
await sharp('input.jpg').rotate().resize(1200, 480, { fit: 'cover' }).toColourspace('srgb').jpeg({"quality":90,"mozjpeg":true}).toFile('output.jpg')
```

- Official recommendation: 1200x480. Images are scaled to 480 px high and stretched to the browser width; keep key content centered.

## Offline screen (`offline-image`)

| Field | Value |
|---|---|
| Kind | cover |
| Size | 1920x1080 (16:9) |
| Accepted formats | jpg, png, gif |
| Export | jpg, q90, srgb, strip metadata |
| Sources | [3] |

ImageMagick (fill + crop). Script with fit mode: `presets/images/twitch-offline-image.sh`

```sh
magick input.jpg -auto-orient -resize '1920x1080^' -background white -gravity center -extent 1920x1080 -colorspace sRGB -strip -quality 90 -sampling-factor 4:2:0 -interlace JPEG output.jpg
```

Sharp: `applyPreset(sharp(input), 'twitch/offline-image')` from `presets/sharp/presets.mjs`, or:

```js
await sharp('input.jpg').rotate().resize(1920, 1080, { fit: 'cover' }).toColourspace('srgb').jpeg({"quality":90,"mozjpeg":true}).toFile('output.jpg')
```

## About panel (`panel`)

| Field | Value |
|---|---|
| Kind | panel |
| Size | 320x100 (16:5) |
| Size range | max 320x300 |
| Max file size | 2.9 MB |
| Accepted formats | jpg, png, gif |
| Export | png, srgb, strip metadata |
| Sources | [5] [4] |

ImageMagick (fill + crop). Script with fit mode: `presets/images/twitch-panel.sh`

```sh
magick input.jpg -auto-orient -resize '320x100^' -background none -gravity center -extent 320x100 -colorspace sRGB -strip -define png:compression-level=9 output.png
```

Sharp: `applyPreset(sharp(input), 'twitch/panel')` from `presets/sharp/presets.mjs`, or:

```js
await sharp('input.jpg').rotate().resize(320, 100, { fit: 'cover' }).toColourspace('srgb').png({"compressionLevel":9}).toFile('output.png')
```

- Official: under 2.9 MB and no larger than 320x300; larger images are resized to these maximums.
- Height is flexible up to 300 px; 60-100 px is common for headers.

## Sources

1. [Personal branding - Twitch Creator Camp](https://www.twitch.tv/creatorcamp/en/paths/establish-your-brand/personal-branding) - official, accessed 2026-11-30
2. [Emote Guidelines - Twitch Help](https://help.twitch.tv/s/article/emote-guidelines) - help-center, accessed 2026-11-30
3. [Twitch size guide 2026 - Linearity](https://www.linearity.io/blog/twitch-size-guide/) - community, accessed 2026-11-30
4. [Twitch Panel Sizes and Graphics Guide - Nerd or Die](https://nerdordie.com/blog/tutorials/twitch-panel-size-graphics/) - community, accessed 2026-11-30
5. [Channel Page Setup - Twitch Help](https://help.twitch.tv/s/article/channel-page-setup) - help-center, accessed 2026-11-30
