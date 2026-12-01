<!-- Generated from specs/social-images/youtube.json by scripts/build.ts. Do not edit. -->
# YouTube - images

Last verified: 2026-11-30. Source of truth: `specs/social-images/youtube.json`.

## Video thumbnail (`thumbnail`)

| Field | Value |
|---|---|
| Kind | thumbnail |
| Size | 1280x720 (16:9) |
| Size range | min 640x360 |
| Max file size | 2 MB |
| Accepted formats | jpg, png |
| Export | jpg, q90, srgb, strip metadata |
| Sources | [1] |

ImageMagick (fill + crop). Script with fit mode: `presets/images/youtube-thumbnail.sh`

```sh
magick input.jpg -auto-orient -resize '1280x720^' -background white -gravity center -extent 1280x720 -colorspace sRGB -strip -quality 90 -sampling-factor 4:2:0 -interlace JPEG output.jpg
```

Sharp: `applyPreset(sharp(input), 'youtube/thumbnail')` from `presets/sharp/presets.mjs`, or:

```js
await sharp('input.jpg').rotate().resize(1280, 720, { fit: 'cover' }).toColourspace('srgb').jpeg({"quality":90,"mozjpeg":true}).toFile('output.jpg')
```

- Desktop uploads accept up to 3840x2160 and 50 MB; 2 MB is the conservative limit that also works from mobile.
- The duration badge covers the bottom-right corner. Keep text and faces away from it.
- Vertical videos with a 16:9 thumbnail may get an auto-generated 4:5 thumbnail on Home, Explore and Subscriptions.
- Custom thumbnails require a verified account and are subject to a daily upload limit.

## Channel banner (`banner`)

| Field | Value |
|---|---|
| Kind | banner |
| Size | 2560x1440 (16:9) |
| Size range | min 2048x1152 |
| Max file size | 6 MB |
| Accepted formats | jpg, png, gif |
| Export | jpg, q90, srgb, strip metadata |
| Safe zone insets (ref 2560x1440, official) | top 508.5 px (35.3%), bottom 508.5 px (35.3%), left 507 px (19.8%), right 507 px (19.8%) |
| Safe area rect | x=507 y=508.5 w=1546 h=423 |
| Sources | [2] |

ImageMagick (fill + crop). Script with fit mode: `presets/images/youtube-banner.sh`

```sh
magick input.jpg -auto-orient -resize '2560x1440^' -background white -gravity center -extent 2560x1440 -colorspace sRGB -strip -quality 90 -sampling-factor 4:2:0 -interlace JPEG output.jpg
```

Sharp: `applyPreset(sharp(input), 'youtube/banner')` from `presets/sharp/presets.mjs`, or:

```js
await sharp('input.jpg').rotate().resize(2560, 1440, { fit: 'cover' }).toColourspace('srgb').jpeg({"quality":90,"mozjpeg":true}).toFile('output.jpg')
```

- The safe area is 1235x338 at the 2048x1152 minimum size, which scales to 1546x423 at 2560x1440.
- Only the safe area is visible on all devices; TV shows the full image.

## Sources

1. [Add custom thumbnails on YouTube - YouTube Help](https://support.google.com/youtube/answer/72431) - official, accessed 2026-11-30
2. [Manage your channel's branding - YouTube Help](https://support.google.com/youtube/answer/2972003) - official, accessed 2026-11-30
