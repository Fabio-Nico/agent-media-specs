<!-- Generated from specs/social-images/onlyfans.json by scripts/build.ts. Do not edit. -->
# OnlyFans - images

Last verified: 2026-11-30. Source of truth: `specs/social-images/onlyfans.json`.

- OnlyFans publishes no public media specs; its help center requires an account and the upload screen shows no limits.
- Display sizes were measured on 2026-11-30 in the web app: desktop window and mobile emulation at 393 and 412 px wide (CSS pixels).
- Recommended export sizes are about 2x the measured display size for high-density screens.

## Profile banner (`profile-banner`)

| Field | Value |
|---|---|
| Kind | banner |
| Size | 1200x360 (10:3) |
| Export | jpg, q90, srgb, strip metadata |
| Display crops | Profile header (desktop): 10:3 (600x180); Profile header (mobile, 393-412 px wide): 2.2:1 (393x180); Profile cards (suggestions, friends): 16:7 (128x56) |
| Safe zone insets (ref 1200x360, empirical) | top 110 px (30.6%), bottom 0 px (0%), left 240 px (20%), right 240 px (20%) |
| Safe area rect | x=240 y=110 w=720 h=250 |
| Avoid regions | Avatar (desktop): x=32 y=296 w=192 h=64 (16% x 17.8%); Avatar (mobile): x=220 y=296 w=244 h=64 (20.3% x 17.8%) |
| Sources | [1] [3] |

ImageMagick (fill + crop). Script with fit mode: `presets/images/onlyfans-profile-banner.sh`

```sh
magick input.jpg -auto-orient -resize '1200x360^' -background white -gravity center -extent 1200x360 -colorspace sRGB -strip -quality 90 -sampling-factor 4:2:0 -interlace JPEG output.jpg
```

Sharp: `applyPreset(sharp(input), 'onlyfans/profile-banner')` from `presets/sharp/presets.mjs`, or:

```js
await sharp('input.jpg').rotate().resize(1200, 360, { fit: 'cover' }).toColourspace('srgb').jpeg({"quality":90,"mozjpeg":true}).toFile('output.jpg')
```

- Uploads of any aspect ratio are accepted and center-cropped; the measured header was served at the viewport width (393x294 on mobile, 760x570 on desktop).
- Older guides cite 1168x204 or 731x204 (measured in 2021); they do not match the current layouts.
- Profile cards crop to about 16:7, so keep the subject centered.
- The header is always 180 px tall. Desktop shows 600 px of width; phones show the full screen width, so the sides are cropped.
- Side insets keep content visible on 360 px wide phones (the visible band is the central 720x360 of a 1200x360 export).
- The top band holds the back button, display name, media counts and menu on both layouts.

## Avatar (`avatar`)

| Field | Value |
|---|---|
| Kind | profile-photo |
| Size | 400x400 (1:1) |
| Export | jpg, q90, srgb, strip metadata |
| Display crops | Profile page, desktop and mobile (circle): 1:1 (96x96); Posts and menus (circle): 1:1 (48x48) |
| Sources | [1] |

ImageMagick (fill + crop). Script with fit mode: `presets/images/onlyfans-avatar.sh`

```sh
magick input.jpg -auto-orient -resize '400x400^' -background white -gravity center -extent 400x400 -colorspace sRGB -strip -quality 90 -sampling-factor 4:2:0 -interlace JPEG output.jpg
```

Sharp: `applyPreset(sharp(input), 'onlyfans/avatar')` from `presets/sharp/presets.mjs`, or:

```js
await sharp('input.jpg').rotate().resize(400, 400, { fit: 'cover' }).toColourspace('srgb').jpeg({"quality":90,"mozjpeg":true}).toFile('output.jpg')
```

- Displayed as a circle; keep the face inside the inscribed circle.
- Served at up to 144x144, so 400x400 leaves headroom for future layouts.

## Post image (vertical) (`post-image`)

| Field | Value |
|---|---|
| Kind | feed-post |
| Size | 1080x1920 (9:16) |
| Size range | max 5999x5999 |
| Export | jpg, q90, srgb, strip metadata |
| Carousel | max 40 items |
| Sources | [2] [1] |

ImageMagick (fill + crop). Script with fit mode: `presets/images/onlyfans-post-image.sh`

```sh
magick input.jpg -auto-orient -resize '1080x1920^' -background white -gravity center -extent 1080x1920 -colorspace sRGB -strip -quality 90 -sampling-factor 4:2:0 -interlace JPEG output.jpg
```

Sharp: `applyPreset(sharp(input), 'onlyfans/post-image')` from `presets/sharp/presets.mjs`, or:

```js
await sharp('input.jpg').rotate().resize(1080, 1920, { fit: 'cover' }).toColourspace('srgb').jpeg({"quality":90,"mozjpeg":true}).toFile('output.jpg')
```

- Third-party source citing OnlyFans guidelines: images under 6000x6000 px; up to 40 photos or videos per post.
- Measured: post media served at up to 960 px wide on desktop. Vertical 9:16 is the most common format.
- Image size and format limits are not documented publicly.

## Sources

1. [Measured in the OnlyFans web app (desktop and mobile layouts, logged-in creator profile)](https://onlyfans.com/) - empirical, accessed 2026-11-30
2. [What can I include in a post? - Ultima Agency (citing OnlyFans Community Guidelines)](https://of.ultima-agency.com/en/what-can-i-include-in-a-post/) - community, accessed 2026-11-30
3. [How to Create an OnlyFans Banner Image with the Right Dimensions - Kapwing](https://www.kapwing.com/resources/how-to-create-an-onlyfans-banner-image-with-the-right-dimensions/) - community, accessed 2026-11-30
