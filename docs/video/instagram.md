<!-- Generated from specs/video/instagram.json by scripts/build.ts. Do not edit. -->
# Instagram - video

Last verified: 2026-11-30. Source of truth: `specs/video/instagram.json`.

- Hard limits below are the Instagram Graph API publishing limits (official). The app can allow different values; differences are noted per format.
- Instagram re-encodes every upload. Export at a high quality so the platform transcode starts from a clean source.
- Safe zones combine Meta ads guidance with organic measurements and use the larger inset on each edge.

## Reels (`reels`)

| Field | Value |
|---|---|
| Canvas | 1080x1920 (9:16) |
| Duration | 3 s - 15 min |
| Max file size | 300 MB |
| FPS | export 30; accepted 23 - 60 |
| Container | mp4 (+faststart); accepted mp4, mov |
| Video | H.264, high 4.2, yuv420p, bt709, CRF 20, max 10000 kbps / buf 20000 kbps, GOP 2 s |
| Audio | AAC 48 kHz stereo 128 kbps; -14 LUFS, -1 dBTP, LRA 11 LU (convention) |
| Safe zone insets (ref 1080x1920, empirical) | top 270 px (14.1%), bottom 672 px (35%), left 65 px (6%), right 180 px (16.7%) |
| Safe area rect | x=65 y=270 w=835 h=978 |
| Avoid regions | Action buttons: x=864 y=806 w=216 h=922 (20% x 48%) |
| Sources | [3] [4] [1] [7] [5] [6] |

FFmpeg (fill + crop). Script with fit mode: `presets/ffmpeg/instagram-reels.sh`

```sh
ffmpeg -i input.mov -vf "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,setsar=1,fps=30,format=yuv420p" -af "loudnorm=I=-14:TP=-1:LRA=11" -c:v libx264 -preset slow -profile:v high -level:v 4.2 -crf 20 -maxrate 10000k -bufsize 20000k -g 60 -color_primaries bt709 -color_trc bt709 -colorspace bt709 -c:a aac -b:a 128k -ar 48000 -ac 2 -movflags +faststart output.mp4
```

- API: H.264 or HEVC, closed GOP, 4:2:0, VBR up to 25 Mbps, width up to 1920 px, AAC up to 48 kHz at 128 kbps.
- The app allows recording and editing Reels up to 20 min; Reels over 3 min are not recommended to new audiences.
- The 300 MB limit is documented for API publishing; no official limit is published for app uploads.
- Reels ads (Meta Ads Guide): 1440x2560 recommended, MP4 or MOV, 0 s to 15 min, up to 4 GB, no licensed music.
- Meta Ads Guide (official): keep at least 14% top (270 px), 35% bottom (672 px) and 6% each side (65 px) free. Organic measurement (PostUtils, Oct 2026): top 220, bottom 400, left 60, right 180.
- The right inset covers the like, comment and share buttons.
- The action button column is wider than the right inset in some measurements; keep content out of the avoid region too.

## Stories (`stories`)

| Field | Value |
|---|---|
| Canvas | 1080x1920 (9:16) |
| Duration | 3 s - 1 min |
| Max file size | 100 MB |
| FPS | export 30; accepted 23 - 60 |
| Container | mp4 (+faststart); accepted mp4, mov |
| Video | H.264, high 4.2, yuv420p, bt709, CRF 20, max 10000 kbps / buf 20000 kbps, GOP 2 s |
| Audio | AAC 48 kHz stereo 128 kbps; -14 LUFS, -1 dBTP, LRA 11 LU (convention) |
| Safe zone insets (ref 1080x1920, convention) | top 250 px (13%), bottom 340 px (17.7%), left 65 px (6%), right 65 px (6%) |
| Safe area rect | x=65 y=250 w=950 h=1330 |
| Sources | [3] [2] [5] |

FFmpeg (fill + crop). Script with fit mode: `presets/ffmpeg/instagram-stories.sh`

```sh
ffmpeg -i input.mov -vf "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,setsar=1,fps=30,format=yuv420p" -af "loudnorm=I=-14:TP=-1:LRA=11" -c:v libx264 -preset slow -profile:v high -level:v 4.2 -crf 20 -maxrate 10000k -bufsize 20000k -g 60 -color_primaries bt709 -color_trc bt709 -colorspace bt709 -c:a aac -b:a 128k -ar 48000 -ac 2 -movflags +faststart output.mp4
```

- API limits: 3-60 s, 100 MB, VBR up to 25 Mbps. Longer app uploads are split into 60 s segments.
- Top band holds the progress bar and account name; bottom band holds the reply field and stickers.
- Organic measurement (PostUtils, Oct 2026): 250 px top and bottom, 60 px sides.

## Feed video (portrait) (`feed-portrait`)

| Field | Value |
|---|---|
| Canvas | 1080x1350 (4:5) |
| FPS | export 30; accepted 23 - 60 |
| Container | mp4 (+faststart); accepted mp4, mov |
| Video | H.264, high 4.2, yuv420p, bt709, CRF 20, max 8000 kbps / buf 16000 kbps, GOP 2 s |
| Audio | AAC 48 kHz stereo 128 kbps; -14 LUFS, -1 dBTP, LRA 11 LU (convention) |
| Sources | [1] |

FFmpeg (fill + crop). Script with fit mode: `presets/ffmpeg/instagram-feed-portrait.sh`

```sh
ffmpeg -i input.mov -vf "scale=1080:1350:force_original_aspect_ratio=increase,crop=1080:1350,setsar=1,fps=30,format=yuv420p" -af "loudnorm=I=-14:TP=-1:LRA=11" -c:v libx264 -preset slow -profile:v high -level:v 4.2 -crf 20 -maxrate 8000k -bufsize 16000k -g 60 -color_primaries bt709 -color_trc bt709 -colorspace bt709 -c:a aac -b:a 128k -ar 48000 -ac 2 -movflags +faststart output.mp4
```

- Videos posted to the feed are published as Reels; the Reels duration limit applies.
- The profile grid shows a centered 3:4 crop (about 1012x1350 of the 1080x1350 frame).

## Sources

1. [Instagram Video Sizes & Formats (Reels, Stories & Posts) - Influencer Marketing Hub](https://influencermarketinghub.com/instagram-video-size/) - community, accessed 2026-11-30
2. [Facebook Stories specs: Sizes, formats, and other tips to know - Vimeo](https://vimeo.com/blog/post/the-complete-guide-to-facebook-video-specs/) - community, accessed 2026-11-30
3. [IG User Media - Instagram Platform (Meta for Developers)](https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-user/media) - official, accessed 2026-11-30
4. [How long can Instagram Reels be? - Zeely](https://zeely.ai/blog/how-long-can-instagram-reels-be/) - community, accessed 2026-11-30
5. [Reels, TikTok and Shorts safe zones - PostUtils](https://postutils.com/guides/reels-safe-zone) - community, accessed 2026-11-30
6. [social-media-specs: safe-zones.json - hermoso-ai (MIT)](https://github.com/hermoso-ai/social-media-specs/blob/main/data/safe-zones.json) - community, accessed 2026-11-30
7. [Instagram Reels video ad specs - Meta Ads Guide](https://www.facebook.com/business/ads-guide/update/video/instagram-reels) - official, accessed 2026-11-30
