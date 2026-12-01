<!-- Generated from specs/social-images/snapchat.json by scripts/build.ts. Do not edit. -->
# Snapchat - images

Last verified: 2026-11-30. Source of truth: `specs/social-images/snapchat.json`.

## Story image (`story`)

| Field | Value |
|---|---|
| Kind | story |
| Size | 1080x1920 (9:16) |
| Max file size | 5 MB |
| Accepted formats | jpg, png |
| Export | jpg, q85, srgb, strip metadata |
| Sources | [2] [1] |

ImageMagick (fill + crop). Script with fit mode: `presets/images/snapchat-story.sh`

```sh
magick input.jpg -auto-orient -resize '1080x1920^' -background white -gravity center -extent 1080x1920 -colorspace sRGB -strip -quality 85 -sampling-factor 4:2:0 -interlace JPEG output.jpg
```

Sharp: `applyPreset(sharp(input), 'snapchat/story')` from `presets/sharp/presets.mjs`, or:

```js
await sharp('input.jpg').rotate().resize(1080, 1920, { fit: 'cover' }).toColourspace('srgb').jpeg({"quality":85,"mozjpeg":true}).toFile('output.jpg')
```

- Snapchat publishes official image specs for ads only. Values come from third-party guides.

## Sources

1. [Snapchat publishing requirements - Sprout Social Support](https://support.sproutsocial.com/hc/en-us/articles/46863629623949) - community, accessed 2026-11-30
2. [Snapchat sizes - Moda](https://moda.app/resources/sizes/snapchat) - community, accessed 2026-11-30
