<!-- Generated from specs/video/snapchat.json by scripts/build.ts. Do not edit. -->
# Snapchat - video

Last verified: 2026-11-30. Source of truth: `specs/video/snapchat.json`.

- Limits come from the Snap Public Profile API, which publishes organic Stories and Spotlight. App limits may differ.
- No official organic safe zone is published. Contributions with measured values are welcome.

## Spotlight (`spotlight`)

| Field | Value |
|---|---|
| Canvas | 1080x1920 (9:16) |
| Size range | min 540x960 |
| Duration | 5 s - 1 min |
| Max file size | 1 GB |
| FPS | export 30 |
| Container | mp4 (+faststart); accepted mp4 |
| Video | H.264, high 4.2, yuv420p, bt709, CRF 20, max 10000 kbps / buf 20000 kbps, GOP 2 s |
| Audio | AAC 48 kHz stereo 128 kbps; -14 LUFS, -1 dBTP, LRA 11 LU (convention) |
| Sources | [1] |

FFmpeg (fill + crop). Script with fit mode: `presets/ffmpeg/snapchat-spotlight.sh`

```sh
ffmpeg -i input.mov -vf "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,setsar=1,fps=30,format=yuv420p" -af "loudnorm=I=-14:TP=-1:LRA=11" -c:v libx264 -preset slow -profile:v high -level:v 4.2 -crf 20 -maxrate 10000k -bufsize 20000k -g 60 -color_primaries bt709 -color_trc bt709 -colorspace bt709 -c:a aac -b:a 128k -ar 48000 -ac 2 -movflags +faststart output.mp4
```

- Upload files over 32 MB in chunks of up to 32 MB; the multipart API accepts files up to 1 GB.
- The web uploader for Stories uses the same 5-60 s and 540x960 minimum and crops to 9:16.

## Story (`story`)

| Field | Value |
|---|---|
| Canvas | 1080x1920 (9:16) |
| Size range | min 540x960 |
| Duration | 5 s - 1 min |
| Max file size | 1 GB |
| FPS | export 30 |
| Container | mp4 (+faststart); accepted mp4 |
| Video | H.264, high 4.2, yuv420p, bt709, CRF 20, max 10000 kbps / buf 20000 kbps, GOP 2 s |
| Audio | AAC 48 kHz stereo 128 kbps; -14 LUFS, -1 dBTP, LRA 11 LU (convention) |
| Sources | [1] |

FFmpeg (fill + crop). Script with fit mode: `presets/ffmpeg/snapchat-story.sh`

```sh
ffmpeg -i input.mov -vf "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,setsar=1,fps=30,format=yuv420p" -af "loudnorm=I=-14:TP=-1:LRA=11" -c:v libx264 -preset slow -profile:v high -level:v 4.2 -crf 20 -maxrate 10000k -bufsize 20000k -g 60 -color_primaries bt709 -color_trc bt709 -colorspace bt709 -c:a aac -b:a 128k -ar 48000 -ac 2 -movflags +faststart output.mp4
```

- Upload files over 32 MB in chunks of up to 32 MB; the multipart API accepts files up to 1 GB.
- The web uploader for Stories uses the same 5-60 s and 540x960 minimum and crops to 9:16.

## Sources

1. [Public Profile API - Snap Marketing API](https://marketingapi.snapchat.com/docs/profile.html) - official, accessed 2026-11-30
