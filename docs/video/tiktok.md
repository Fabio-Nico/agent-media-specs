<!-- Generated from specs/video/tiktok.json by scripts/build.ts. Do not edit. -->
# TikTok - video

Last verified: 2026-11-30. Source of truth: `specs/video/tiktok.json`.

- TikTok limits depend on the upload route (iOS, Android, web, Content Posting API). Check the route you use.
- TikTok UI overlays change with caption length and ad format; use the official template in TikTok Ads Manager for ads.

## Feed video (`feed`)

| Field | Value |
|---|---|
| Canvas | 1080x1920 (9:16) |
| Size range | min 720x1280 |
| Duration | max 1 h |
| FPS | export 30; accepted max 60 |
| Container | mp4 (+faststart); accepted mp4, mov |
| Video | H.264, high 4.2, yuv420p, bt709, CRF 20, max 10000 kbps / buf 20000 kbps, GOP 2 s |
| Audio | AAC 48 kHz stereo 128 kbps; -14 LUFS, -1 dBTP, LRA 11 LU (convention) |
| Safe zone insets (ref 1080x1920, empirical) | top 240 px (12.5%), bottom 660 px (34.4%), left 120 px (11.1%), right 140 px (13%) |
| Safe area rect | x=120 y=240 w=820 h=1020 |
| Avoid regions | Action buttons: x=842 y=768 w=238 h=960 (22% x 50%) |
| Sources | [1] [2] [3] [4] [5] [6] |

FFmpeg (fill + crop). Script with fit mode: `presets/ffmpeg/tiktok-feed.sh`

```sh
ffmpeg -i input.mov -vf "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,setsar=1,fps=30,format=yuv420p" -af "loudnorm=I=-14:TP=-1:LRA=11" -c:v libx264 -preset slow -profile:v high -level:v 4.2 -crf 20 -maxrate 10000k -bufsize 20000k -g 60 -color_primaries bt709 -color_trc bt709 -colorspace bt709 -c:a aac -b:a 128k -ar 48000 -ac 2 -movflags +faststart output.mp4
```

- Content Posting API (official): up to 4 GB and 10 min per transfer; chunks of 5-64 MB. Accounts may have shorter publish limits.
- App: up to 60 min for uploaded videos and 10 min for videos recorded in the app (help center, quoted by third parties).
- Frequently cited per-OS file caps (72 MB Android, 287 MB iOS) are unverified.
- Organic measurement (PostUtils, Oct 2026): top 200, bottom 480, left 60, right 140. Ad-oriented guides: top 240, bottom 660, sides 120.
- This entry uses the larger inset on each edge.
- The action button column is wider than the right inset in some measurements; keep content out of the avoid region too.

## Sources

1. [TikTok media specs and best practices 2026 - HeyOrca](https://www.heyorca.com/blog/tiktok-media-specs-best-practices-2026) - community, accessed 2026-11-30
2. [The Ultimate TikTok Video Size Guide for 2026 - Sked Social](https://skedsocial.com/blog/tiktok-video-size-guide) - community, accessed 2026-11-30
3. [TikTok safe zones - Socialync](https://www.socialync.io/tools/safe-zones/tiktok) - community, accessed 2026-11-30
4. [Content Posting API - Media Transfer Guide - TikTok for Developers](https://developers.tiktok.com/doc/content-posting-api-media-transfer-guide) - official, accessed 2026-11-30
5. [Reels, TikTok and Shorts safe zones - PostUtils](https://postutils.com/guides/reels-safe-zone) - community, accessed 2026-11-30
6. [social-media-specs: safe-zones.json - hermoso-ai (MIT)](https://github.com/hermoso-ai/social-media-specs/blob/main/data/safe-zones.json) - community, accessed 2026-11-30
