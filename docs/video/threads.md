<!-- Generated from specs/video/threads.json by scripts/build.ts. Do not edit. -->
# Threads - video

Last verified: 2026-11-30. Source of truth: `specs/video/threads.json`.

- Limits come from the Threads API publishing docs and apply to API uploads; the app follows the same media pipeline.

## Post video (`post`)

| Field | Value |
|---|---|
| Canvas | 1080x1920 (9:16) |
| Duration | max 5 min |
| Max file size | 1 GB |
| FPS | export 30; accepted 23 - 60 |
| Container | mp4 (+faststart); accepted mp4, mov |
| Video | H.264, high 4.2, yuv420p, bt709, CRF 20, max 10000 kbps / buf 20000 kbps, GOP 2 s |
| Audio | AAC 48 kHz stereo 128 kbps; -14 LUFS, -1 dBTP, LRA 11 LU (convention) |
| Sources | [1] |

FFmpeg (fill + crop). Script with fit mode: `presets/ffmpeg/threads-post.sh`

```sh
ffmpeg -i input.mov -vf "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,setsar=1,fps=30,format=yuv420p" -af "loudnorm=I=-14:TP=-1:LRA=11" -c:v libx264 -preset slow -profile:v high -level:v 4.2 -crf 20 -maxrate 10000k -bufsize 20000k -g 60 -color_primaries bt709 -color_trc bt709 -colorspace bt709 -c:a aac -b:a 128k -ar 48000 -ac 2 -movflags +faststart output.mp4
```

- Official requirements: HEVC or H.264, progressive scan, closed GOP, 4:2:0, VBR up to 100 Mbps, moov atom at the front, no edit lists.
- Accepted aspect ratios range from 0.01:1 to 10:1; 9:16 is recommended to avoid cropping or blank space.
- Audio: AAC, up to 48 kHz, mono or stereo, 128 kbps.
- The 1920 px limit applies to width (horizontal pixels) only.

## Sources

1. [Threads API overview - Media specifications](https://developers.facebook.com/documentation/threads/overview) - official, accessed 2026-11-30
