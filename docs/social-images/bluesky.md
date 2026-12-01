<!-- Generated from specs/social-images/bluesky.json by scripts/build.ts. Do not edit. -->
# Bluesky - images

Last verified: 2026-11-30. Source of truth: `specs/social-images/bluesky.json`.

## Post image (`post-image`)

| Field | Value |
|---|---|
| Kind | feed-post |
| Size | 2000x2000 (1:1) |
| Max file size | 1.9 MB |
| Accepted formats | jpg, png, webp, gif |
| Export | jpg, q85, srgb, strip metadata |
| Carousel | 1 - 4 items |
| Sources | [1] [3] |

ImageMagick (fill + crop). Script with fit mode: `presets/images/bluesky-post-image.sh`

```sh
magick input.jpg -auto-orient -resize '2000x2000^' -background white -gravity center -extent 2000x2000 -colorspace sRGB -strip -quality 85 -sampling-factor 4:2:0 -interlace JPEG output.jpg
```

Sharp: `applyPreset(sharp(input), 'bluesky/post-image')` from `presets/sharp/presets.mjs`, or:

```js
await sharp('input.jpg').rotate().resize(2000, 2000, { fit: 'cover' }).toColourspace('srgb').jpeg({"quality":85,"mozjpeg":true}).toFile('output.jpg')
```

- The protocol caps each image blob at 2,000,000 bytes (about 1.9 MiB); up to 4 images per post.
- Any aspect ratio is accepted; set the aspectRatio field in the embed so clients reserve the right space.
- Clients resize large images before upload; 2000 px on the long side keeps quality under the size cap.

## Avatar (`avatar`)

| Field | Value |
|---|---|
| Kind | profile-photo |
| Size | 1000x1000 (1:1) |
| Max file size | 0.95 MB |
| Accepted formats | jpg, png |
| Export | jpg, q90, srgb, strip metadata |
| Sources | [2] [3] |

ImageMagick (fill + crop). Script with fit mode: `presets/images/bluesky-avatar.sh`

```sh
magick input.jpg -auto-orient -resize '1000x1000^' -background white -gravity center -extent 1000x1000 -colorspace sRGB -strip -quality 90 -sampling-factor 4:2:0 -interlace JPEG output.jpg
```

Sharp: `applyPreset(sharp(input), 'bluesky/avatar')` from `presets/sharp/presets.mjs`, or:

```js
await sharp('input.jpg').rotate().resize(1000, 1000, { fit: 'cover' }).toColourspace('srgb').jpeg({"quality":90,"mozjpeg":true}).toFile('output.jpg')
```

- Displayed as a circle. The protocol limit is 1,000,000 bytes, PNG or JPEG only.

## Profile banner (`banner`)

| Field | Value |
|---|---|
| Kind | banner |
| Size | 1500x500 (3:1) |
| Max file size | 0.95 MB |
| Accepted formats | jpg, png |
| Export | jpg, q85, srgb, strip metadata |
| Sources | [2] [3] |

ImageMagick (fill + crop). Script with fit mode: `presets/images/bluesky-banner.sh`

```sh
magick input.jpg -auto-orient -resize '1500x500^' -background white -gravity center -extent 1500x500 -colorspace sRGB -strip -quality 85 -sampling-factor 4:2:0 -interlace JPEG output.jpg
```

Sharp: `applyPreset(sharp(input), 'bluesky/banner')` from `presets/sharp/presets.mjs`, or:

```js
await sharp('input.jpg').rotate().resize(1500, 500, { fit: 'cover' }).toColourspace('srgb').jpeg({"quality":85,"mozjpeg":true}).toFile('output.jpg')
```

- The protocol limit is 1,000,000 bytes, PNG or JPEG only. The avatar overlaps the lower-left area.

## Sources

1. [app.bsky.embed.images lexicon - AT Protocol](https://github.com/bluesky-social/atproto/blob/main/packages/api/lexicons/app/bsky/embed/images.json) - official, accessed 2026-11-30
2. [app.bsky.actor.profile lexicon - AT Protocol](https://github.com/bluesky-social/atproto/blob/main/packages/api/lexicons/app/bsky/actor/profile.json) - official, accessed 2026-11-30
3. [Bluesky content guidelines: media sizes, limits and more - SocialBee](https://socialbee.com/blog/bluesky-content-guidelines-media-sizes-limits/) - community, accessed 2026-11-30
