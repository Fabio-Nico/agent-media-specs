<!-- Generated from specs/**/*.json by scripts/build.ts. Do not edit. -->
# agent-media-specs index

Media specs for AI agents and developers. Each linked doc is compact and safe to reference from `AGENTS.md`, `CLAUDE.md`, `GEMINI.md` or Cursor rules. Repository: https://github.com/Fabio-Nico/agent-media-specs

## Video

| Platform | Formats | Verified |
|---|---|---|
| [Bluesky](docs/video/bluesky.md) | post-landscape 1920x1080, post-vertical 1080x1920 | 2026-11-30 |
| [Instagram](docs/video/instagram.md) | reels 1080x1920, stories 1080x1920, feed-portrait 1080x1350 | 2026-11-30 |
| [LinkedIn](docs/video/linkedin.md) | feed-landscape 1920x1080, feed-vertical 1080x1920 | 2026-11-30 |
| [OnlyFans](docs/video/onlyfans.md) | post-vertical 1080x1920, post-landscape 1920x1080 | 2026-11-30 |
| [Pinterest](docs/video/pinterest.md) | video-pin 1080x1920, video-pin-2x3 1000x1500 | 2026-11-30 |
| [Snapchat](docs/video/snapchat.md) | spotlight 1080x1920, story 1080x1920 | 2026-11-30 |
| [Threads](docs/video/threads.md) | post 1080x1920 | 2026-11-30 |
| [TikTok](docs/video/tiktok.md) | feed 1080x1920 | 2026-11-30 |
| [Twitch](docs/video/twitch.md) | live-1080p60 1920x1080, live-720p60 1280x720, upload 1920x1080 | 2026-11-30 |
| [X (Twitter)](docs/video/x.md) | post-landscape 1280x720, post-vertical 720x1280 | 2026-11-30 |
| [YouTube](docs/video/youtube.md) | long-form-1080p 1920x1080, long-form-4k 3840x2160, shorts 1080x1920 | 2026-11-30 |

## Social images

| Platform | Formats | Verified |
|---|---|---|
| [Bluesky](docs/social-images/bluesky.md) | post-image 2000x2000, avatar 1000x1000, banner 1500x500 | 2026-11-30 |
| [Fansly](docs/social-images/fansly.md) | profile-header 3261x1126, avatar 400x400 | 2026-11-30 |
| [GitHub](docs/social-images/github.md) | repo-social-preview 1280x640, profile-picture 500x500 | 2026-12-01 |
| [Instagram](docs/social-images/instagram.md) | feed-portrait 1080x1350, feed-tall 1080x1440, feed-square 1080x1080, carousel-portrait 1080x1350, story 1080x1920 | 2026-11-30 |
| [LinkedIn](docs/social-images/linkedin.md) | post-landscape 1200x627, post-portrait 1080x1350, profile-background 1584x396, company-cover 1512x256, company-logo 400x400 | 2026-11-30 |
| [Messaging apps (WhatsApp, Telegram)](docs/social-images/messaging.md) | whatsapp-preview 1200x630 | 2026-11-30 |
| [OnlyFans](docs/social-images/onlyfans.md) | profile-banner 1200x360, avatar 400x400, post-image 1080x1920 | 2026-11-30 |
| [Open Graph (og:image)](docs/social-images/open-graph.md) | og-image 1200x630 | 2026-11-30 |
| [Pinterest](docs/social-images/pinterest.md) | standard-pin 1000x1500, full-bleed-pin 1080x1920, square-pin 1000x1000 | 2026-11-30 |
| [Snapchat](docs/social-images/snapchat.md) | story 1080x1920 | 2026-11-30 |
| [Threads](docs/social-images/threads.md) | post-portrait 1080x1350, post-square 1080x1080, carousel-item 1080x1350 | 2026-11-30 |
| [Twitch](docs/social-images/twitch.md) | emote 112x112, badge 72x72, profile-banner 1200x480, offline-image 1920x1080, panel 320x100 | 2026-11-30 |
| [X (Twitter)](docs/social-images/x.md) | post-image 1600x900, header 1500x500, summary-large-image 1200x628 | 2026-11-30 |
| [YouTube](docs/social-images/youtube.md) | thumbnail 1280x720, banner 2560x1440 | 2026-11-30 |

## Web icons

| Platform | Formats | Verified |
|---|---|---|
| [Apple touch icon](docs/web-icons/apple-touch-icon.md) | apple-touch-icon.png 180x180 | 2026-11-30 |
| [Favicon](docs/web-icons/favicon.md) | favicon.ico 32x32, icon.svg 512x512 | 2026-11-30 |
| [Web app manifest icons](docs/web-icons/pwa-manifest.md) | icon-192.png 192x192, icon-512.png 512x512, icon-mask.png 512x512 | 2026-11-30 |

## Presets

- `presets/ffmpeg/<platform>-<format>.sh` (23 scripts)
- `presets/images/<platform>-<format>.sh` (39 scripts)
- `presets/sharp/presets.mjs`
- `presets/html/share-meta.html`
- `presets/html/favicons.html`
- `presets/html/manifest.webmanifest`
- `presets/web-icons/generate-icons.sh`
