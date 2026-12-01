<!-- Generated from specs/social-images/messaging.json by scripts/build.ts. Do not edit. -->
# Messaging apps (WhatsApp, Telegram) - images

Last verified: 2026-11-30. Source of truth: `specs/social-images/messaging.json`.

- Both apps read the page Open Graph tags (see open-graph.md); no extra tags are needed.
- Telegram publishes no image limits for link previews. Contributions with measured values are welcome.

## WhatsApp link preview (`whatsapp-preview`)

| Field | Value |
|---|---|
| Kind | share-preview |
| Size | 1200x630 (1.91:1) |
| Max file size | 0.6 MB |
| Accepted formats | jpg, png, webp |
| Export | jpg, q70, srgb, strip metadata |
| Sources | [1] [2] |

ImageMagick (fill + crop). Script with fit mode: `presets/images/messaging-whatsapp-preview.sh`

```sh
magick input.jpg -auto-orient -resize '1200x630^' -background white -gravity center -extent 1200x630 -colorspace sRGB -strip -quality 70 -sampling-factor 4:2:0 -interlace JPEG output.jpg
```

Sharp: `applyPreset(sharp(input), 'messaging/whatsapp-preview')` from `presets/sharp/presets.mjs`, or:

```js
await sharp('input.jpg').rotate().resize(1200, 630, { fit: 'cover' }).toColourspace('srgb').jpeg({"quality":70,"mozjpeg":true}).toFile('output.jpg')
```

- Official limits: under 600 KB, at least 300 px wide, aspect ratio of 4:1 or narrower.
- Many reports show previews dropped above 300 KB. Target under 300 KB.
- The Open Graph markup must be within the first 300 KB of the HTML document.
- WhatsApp shows previews on a best-effort basis and there is no way to clear its cache.

## Sources

1. [Link previews - WhatsApp Business Platform](https://developers.facebook.com/documentation/business-messaging/whatsapp/link-previews/) - official, accessed 2026-11-30
2. [Displaying images bigger than 300KB for a blog post on WhatsApp - Wix Help](https://support.wix.com/en/article/wix-blog-request-displaying-images-bigger-than-300kb-for-a-blog-post-on-whatsapp) - community, accessed 2026-11-30
