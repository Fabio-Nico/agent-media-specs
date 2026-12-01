<!-- Generated from specs/video/pinterest.json by scripts/build.ts. Do not edit. -->
# Pinterest - video

Last verified: 2026-11-30. Source of truth: `specs/video/pinterest.json`.

## Video Pin (full-bleed) (`video-pin`)

| Field | Value |
|---|---|
| Canvas | 1080x1920 (9:16) |
| Accepted ratios | 9:16, 1:2, 2:3, 3:4, 4:5, 1:1 |
| Duration | 4 s - 5 min |
| FPS | export 30 |
| Container | mp4 (+faststart); accepted mp4, mov |
| Video | H.264, high 4.2, yuv420p, bt709, CRF 20, max 10000 kbps / buf 20000 kbps, GOP 2 s |
| Audio | AAC 48 kHz stereo 128 kbps; -14 LUFS, -1 dBTP, LRA 11 LU (convention) |
| Safe zone insets (ref 1080x1920, official) | top 270 px (14.1%), bottom 790 px (41.1%), left 65 px (6%), right 195 px (18.1%) |
| Safe area rect | x=65 y=270 w=820 h=860 |
| Sources | [1] [2] |

FFmpeg (fill + crop). Script with fit mode: `presets/ffmpeg/pinterest-video-pin.sh`

```sh
ffmpeg -i input.mov -vf "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,setsar=1,fps=30,format=yuv420p" -af "loudnorm=I=-14:TP=-1:LRA=11" -c:v libx264 -preset slow -profile:v high -level:v 4.2 -crf 20 -maxrate 10000k -bufsize 20000k -g 60 -color_primaries bt709 -color_trc bt709 -colorspace bt709 -c:a aac -b:a 128k -ar 48000 -ac 2 -movflags +faststart output.mp4
```

- Organic video Pins: 4 s to 5 min. Pinterest product (ads) specs allow up to 15 min and 2 GB.
- Web uploads accept .mp4 and .m4v; mobile apps also accept .mov. H.264 or H.265.
- Pinterest publishes these insets for full-bleed 9:16 Pins; the right inset is larger because of the action buttons.

## Video Pin (2:3) (`video-pin-2x3`)

| Field | Value |
|---|---|
| Canvas | 1000x1500 (2:3) |
| Accepted ratios | 9:16, 1:2, 2:3, 3:4, 4:5, 1:1 |
| Duration | 4 s - 5 min |
| FPS | export 30 |
| Container | mp4 (+faststart); accepted mp4, mov |
| Video | H.264, high 4.2, yuv420p, bt709, CRF 20, max 8000 kbps / buf 16000 kbps, GOP 2 s |
| Audio | AAC 48 kHz stereo 128 kbps; -14 LUFS, -1 dBTP, LRA 11 LU (convention) |
| Sources | [1] |

FFmpeg (fill + crop). Script with fit mode: `presets/ffmpeg/pinterest-video-pin-2x3.sh`

```sh
ffmpeg -i input.mov -vf "scale=1000:1500:force_original_aspect_ratio=increase,crop=1000:1500,setsar=1,fps=30,format=yuv420p" -af "loudnorm=I=-14:TP=-1:LRA=11" -c:v libx264 -preset slow -profile:v high -level:v 4.2 -crf 20 -maxrate 8000k -bufsize 16000k -g 60 -color_primaries bt709 -color_trc bt709 -colorspace bt709 -c:a aac -b:a 128k -ar 48000 -ac 2 -movflags +faststart output.mp4
```

- 2:3 matches the standard image Pin and takes less vertical space in the grid than 9:16.

## Sources

1. [Review Pin specs - Pinterest Help](https://help.pinterest.com/en/article/review-pin-specs) - help-center, accessed 2026-11-30
2. [Pinterest product specs - Pinterest Business](https://business.pinterest.com/Pinterest-product-specs) - official, accessed 2026-11-30
