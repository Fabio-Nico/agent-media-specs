<!-- Generated from specs/social-images/open-graph.json by scripts/build.ts. Do not edit. -->
# Open Graph (og:image) - images

Last verified: 2026-11-30. Source of truth: `specs/social-images/open-graph.json`.

- Facebook, LinkedIn, WhatsApp, Telegram, Slack, Discord and X (as fallback) read these tags.
- Always use absolute HTTPS URLs. Crawlers do not run JavaScript; tags must be in the server-rendered HTML.
- Caches are aggressive. Change the image URL (for example add ?v=2) to force a refresh, or use the Facebook Sharing Debugger.

## og:image link preview (`og-image`)

| Field | Value |
|---|---|
| Kind | share-preview |
| Size | 1200x630 (1.91:1) |
| Size range | min 200x200 |
| Max file size | 8 MB |
| Accepted formats | jpg, png, webp, gif |
| Export | jpg, q80, srgb, strip metadata |
| Safe zone insets (ref 1200x630, convention) | top 0 px (0%), bottom 0 px (0%), left 285 px (23.8%), right 285 px (23.8%) |
| Safe area rect | x=285 y=0 w=630 h=630 |
| Sources | [1] [2] [3] |

ImageMagick (fill + crop). Script with fit mode: `presets/images/open-graph-og-image.sh`

```sh
magick input.jpg -auto-orient -resize '1200x630^' -background white -gravity center -extent 1200x630 -colorspace sRGB -strip -quality 80 -sampling-factor 4:2:0 -interlace JPEG output.jpg
```

Sharp: `applyPreset(sharp(input), 'open-graph/og-image')` from `presets/sharp/presets.mjs`, or:

```js
await sharp('input.jpg').rotate().resize(1200, 630, { fit: 'cover' }).toColourspace('srgb').jpeg({"quality":80,"mozjpeg":true}).toFile('output.jpg')
```

Meta tags:

```html
<meta property="og:type" content="website">
<meta property="og:url" content="{{canonical_url}}">
<meta property="og:title" content="{{title}}">
<meta property="og:description" content="{{description}}">
<meta property="og:site_name" content="{{site_name}}">
<meta property="og:image" content="{{image_url}}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="{{image_alt}}">
```

- Images below 600x315 are shown as a small thumbnail instead of a large preview.
- og:image:width and og:image:height let crawlers render the preview before downloading the image.
- Keep the file under 300 KB to also satisfy WhatsApp (see messaging.md).
- Some surfaces crop og:image to a square. Keep the logo and title inside the central 630x630 area.

## Sources

1. [The Open Graph protocol](https://ogp.me/) - official, accessed 2026-11-30
2. [Images in Link Shares - Meta for Developers](https://developers.facebook.com/docs/sharing/webmasters/images) - official, accessed 2026-11-30
3. [Sharing Best Practices for Websites - Meta for Developers](https://developers.facebook.com/docs/sharing/best-practices) - official, accessed 2026-11-30
