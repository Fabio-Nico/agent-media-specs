<!-- Generated from specs/video/linkedin.json by scripts/build.ts. Do not edit. -->
# LinkedIn - video

Last verified: 2026-11-30. Source of truth: `specs/video/linkedin.json`.

- Organic posts accept aspect ratios from 1:2.4 to 2.4:1, resolutions from 256x144 to 4096x2304 and files from 75 KB to 5 GB.
- Video ads (official): MP4 only, H.264 or VP8, AAC, under 30 fps, 75 KB to 500 MB, 3 s to 30 min (15-30 s recommended), desktop upload only, Apple ProRes not supported.
- Video ads recommend 4:5 (720x900 up to 1080x1350); 16:9, 1:1 and 9:16 are also accepted. Videos under 30 s loop.

## Feed video (landscape) (`feed-landscape`)

| Field | Value |
|---|---|
| Canvas | 1920x1080 (16:9) |
| Size range | 256x144 - 4096x2304 |
| Duration | 3 s - 15 min |
| Max file size | 5 GB |
| FPS | export 30; accepted max 60 |
| Container | mp4 (+faststart) |
| Video | H.264, high 4.2, yuv420p, bt709, CRF 20, max 8000 kbps / buf 16000 kbps, GOP 2 s |
| Audio | AAC 48 kHz stereo 128 kbps; -14 LUFS, -1 dBTP, LRA 11 LU (convention) |
| Sources | [1] [2] |

FFmpeg (fill + crop). Script with fit mode: `presets/ffmpeg/linkedin-feed-landscape.sh`

```sh
ffmpeg -i input.mov -vf "scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,setsar=1,fps=30,format=yuv420p" -af "loudnorm=I=-14:TP=-1:LRA=11" -c:v libx264 -preset slow -profile:v high -level:v 4.2 -crf 20 -maxrate 8000k -bufsize 16000k -g 60 -color_primaries bt709 -color_trc bt709 -colorspace bt709 -c:a aac -b:a 128k -ar 48000 -ac 2 -movflags +faststart output.mp4
```

- Minimum duration is 3 s on desktop and 2 s on mobile.

## Feed video (vertical) (`feed-vertical`)

| Field | Value |
|---|---|
| Canvas | 1080x1920 (9:16) |
| Size range | 144x256 - 2304x4096 |
| Duration | 3 s - 15 min |
| Max file size | 5 GB |
| FPS | export 30; accepted max 60 |
| Container | mp4 (+faststart) |
| Video | H.264, high 4.2, yuv420p, bt709, CRF 20, max 8000 kbps / buf 16000 kbps, GOP 2 s |
| Audio | AAC 48 kHz stereo 128 kbps; -14 LUFS, -1 dBTP, LRA 11 LU (convention) |
| Sources | [1] |

FFmpeg (fill + crop). Script with fit mode: `presets/ffmpeg/linkedin-feed-vertical.sh`

```sh
ffmpeg -i input.mov -vf "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,setsar=1,fps=30,format=yuv420p" -af "loudnorm=I=-14:TP=-1:LRA=11" -c:v libx264 -preset slow -profile:v high -level:v 4.2 -crf 20 -maxrate 8000k -bufsize 16000k -g 60 -color_primaries bt709 -color_trc bt709 -colorspace bt709 -c:a aac -b:a 128k -ar 48000 -ac 2 -movflags +faststart output.mp4
```

- Vertical video is cropped to about 4:5 in the desktop feed; keep key content centered.

## Sources

1. [Video sharing troubleshooting - LinkedIn Help](https://www.linkedin.com/help/linkedin/answer/a548372) - help-center, accessed 2026-11-30
2. [Video ads advertising specifications - LinkedIn Help](https://www.linkedin.com/help/linkedin/answer/85306) - help-center, accessed 2026-11-30
