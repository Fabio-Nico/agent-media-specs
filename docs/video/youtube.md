<!-- Generated from specs/video/youtube.json by scripts/build.ts. Do not edit. -->
# YouTube - video

Last verified: 2026-11-30. Source of truth: `specs/video/youtube.json`.

- YouTube recommends variable bitrate with no hard cap; listed bitrates are reference values for SDR uploads.
- Playback is normalized to roughly -14 LUFS. Louder masters are turned down, quieter ones are not raised.
- Keep the source frame rate. Interlaced content must be deinterlaced before upload.
- Do not add padding or black bars: YouTube adapts the player to the video. Use the preset fill mode, not fit, for YouTube uploads.

## Long-form 1080p (`long-form-1080p`)

| Field | Value |
|---|---|
| Canvas | 1920x1080 (16:9) |
| Duration | max 12 h |
| Max file size | 256 GB |
| FPS | export 30 |
| Container | mp4 (+faststart) |
| Video | H.264, high 4.2, yuv420p, bt709, VBR 8000 kbps, GOP 0.5 s |
| Audio | AAC 48 kHz stereo 384 kbps; -14 LUFS, -1 dBTP, LRA 11 LU (observed-normalization) |
| Sources | [1] [2] [7] |

FFmpeg (fill + crop). Script with fit mode: `presets/ffmpeg/youtube-long-form-1080p.sh`

```sh
ffmpeg -i input.mov -vf "scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,setsar=1,fps=30,format=yuv420p" -af "loudnorm=I=-14:TP=-1:LRA=11" -c:v libx264 -preset slow -profile:v high -level:v 4.2 -b:v 8000k -g 15 -color_primaries bt709 -color_trc bt709 -colorspace bt709 -c:a aac -b:a 384k -ar 48000 -ac 2 -movflags +faststart output.mp4
```

- Use 12000 kbps for 48-60 fps sources.
- Unverified accounts are limited to 15 min; the 12 h / 256 GB limit applies to verified accounts.
- YouTube recommends a closed GOP of half the frame rate and CABAC (enabled by default in libx264 high profile).

## Long-form 4K (`long-form-4k`)

| Field | Value |
|---|---|
| Canvas | 3840x2160 (16:9) |
| Duration | max 12 h |
| Max file size | 256 GB |
| FPS | export 30 |
| Container | mp4 (+faststart) |
| Video | H.264, high 5.1, yuv420p, bt709, VBR 45000 kbps, GOP 0.5 s |
| Audio | AAC 48 kHz stereo 384 kbps; -14 LUFS, -1 dBTP, LRA 11 LU (observed-normalization) |
| Sources | [1] [2] [7] |

FFmpeg (fill + crop). Script with fit mode: `presets/ffmpeg/youtube-long-form-4k.sh`

```sh
ffmpeg -i input.mov -vf "scale=3840:2160:force_original_aspect_ratio=increase,crop=3840:2160,setsar=1,fps=30,format=yuv420p" -af "loudnorm=I=-14:TP=-1:LRA=11" -c:v libx264 -preset slow -profile:v high -level:v 5.1 -b:v 45000k -g 15 -color_primaries bt709 -color_trc bt709 -colorspace bt709 -c:a aac -b:a 384k -ar 48000 -ac 2 -movflags +faststart output.mp4
```

- Official SDR reference range is 35-45 Mbps at 24-30 fps and 53-68 Mbps at 48-60 fps.

## Shorts (`shorts`)

| Field | Value |
|---|---|
| Canvas | 1080x1920 (9:16) |
| Accepted ratios | 9:16, 1:1 |
| Duration | max 3 min |
| FPS | export 30 |
| Container | mp4 (+faststart) |
| Video | H.264, high 4.2, yuv420p, bt709, VBR 8000 kbps, GOP 0.5 s |
| Audio | AAC 48 kHz stereo 384 kbps; -14 LUFS, -1 dBTP, LRA 11 LU (observed-normalization) |
| Safe zone insets (ref 1080x1920, empirical) | top 380 px (19.8%), bottom 470 px (24.5%), left 48 px (4.4%), right 190 px (17.6%) |
| Safe area rect | x=48 y=380 w=842 h=1070 |
| Avoid regions | Action buttons: x=886 y=845 w=194 h=806 (18% x 42%) |
| Sources | [1] [3] [4] [5] [6] [7] |

FFmpeg (fill + crop). Script with fit mode: `presets/ffmpeg/youtube-shorts.sh`

```sh
ffmpeg -i input.mov -vf "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,setsar=1,fps=30,format=yuv420p" -af "loudnorm=I=-14:TP=-1:LRA=11" -c:v libx264 -preset slow -profile:v high -level:v 4.2 -b:v 8000k -g 15 -color_primaries bt709 -color_trc bt709 -colorspace bt709 -c:a aac -b:a 384k -ar 48000 -ac 2 -movflags +faststart output.mp4
```

- Any square or vertical video up to 3 min uploaded on or after 2024-10-15 is classified as a Short.
- No official Shorts safe zone exists. Measured values differ: PostUtils (Oct 2026) top 200, bottom 470, left 48, right 190; Exemplary top 380, bottom 380, right 120.
- This entry uses the larger inset on each edge.
- The action button column is wider than the right inset in some measurements; keep content out of the avoid region too.

## Sources

1. [YouTube recommended upload encoding settings](https://support.google.com/youtube/answer/1722171) - official, accessed 2026-11-30
2. [Upload videos longer than 15 minutes](https://support.google.com/youtube/answer/71673) - official, accessed 2026-11-30
3. [Understand three-minute YouTube Shorts](https://support.google.com/youtube/answer/15424877) - official, accessed 2026-11-30
4. [Reels, TikTok and Shorts safe zones - PostUtils](https://postutils.com/guides/reels-safe-zone) - community, accessed 2026-11-30
5. [YouTube Shorts Size, Dimensions and Safe Zone - Exemplary AI](https://exemplary.ai/youtube-shorts-size) - community, accessed 2026-11-30
6. [social-media-specs: safe-zones.json - hermoso-ai (MIT)](https://github.com/hermoso-ai/social-media-specs/blob/main/data/safe-zones.json) - community, accessed 2026-11-30
7. [Video resolution and aspect ratios - YouTube Help](https://support.google.com/youtube/answer/6375112) - official, accessed 2026-11-30
