<!-- Generated from specs/video/x.json by scripts/build.ts. Do not edit. -->
# X (Twitter) - video

Last verified: 2026-11-30. Source of truth: `specs/video/x.json`.

- Limits come from the X API media docs, which state that Post video caps match the X app. The Help Center still lists 140 s and 512 MB for non-subscribers.
- Non-subscribers upload and play back at up to 720p; Premium / verified accounts get 1080p, up to 125 min and 16 GB.
- Official requirements: H.264 High, AAC-LC mono or stereo, 4:2:0, progressive, closed GOP, square pixels, up to 60 fps, aspect ratio between 1:3 and 3:1.

## Post video (landscape) (`post-landscape`)

| Field | Value |
|---|---|
| Canvas | 1280x720 (16:9) |
| Duration | 0.5 s - 20 min |
| Max file size | 8 GB |
| FPS | export 30; accepted max 60 |
| Container | mp4 (+faststart); accepted mp4, mov |
| Video | H.264, high 4.0, yuv420p, bt709, VBR 5000 kbps, max 8000 kbps / buf 16000 kbps, GOP 2 s |
| Audio | AAC 48 kHz stereo 128 kbps; -14 LUFS, -1 dBTP, LRA 11 LU (convention) |
| Sources | [2] [1] |

FFmpeg (fill + crop). Script with fit mode: `presets/ffmpeg/x-post-landscape.sh`

```sh
ffmpeg -i input.mov -vf "scale=1280:720:force_original_aspect_ratio=increase,crop=1280:720,setsar=1,fps=30,format=yuv420p" -af "loudnorm=I=-14:TP=-1:LRA=11" -c:v libx264 -preset slow -profile:v high -level:v 4.0 -b:v 5000k -maxrate 8000k -bufsize 16000k -g 60 -color_primaries bt709 -color_trc bt709 -colorspace bt709 -c:a aac -b:a 128k -ar 48000 -ac 2 -movflags +faststart output.mp4
```

- X recommends a minimum video bitrate of 5000 kbps and 128 kbps audio.
- Premium / verified accounts can upload 1920x1080 for 1080p playback.

## Post video (vertical) (`post-vertical`)

| Field | Value |
|---|---|
| Canvas | 720x1280 (9:16) |
| Duration | 0.5 s - 20 min |
| Max file size | 8 GB |
| FPS | export 30; accepted max 60 |
| Container | mp4 (+faststart); accepted mp4, mov |
| Video | H.264, high 4.0, yuv420p, bt709, VBR 5000 kbps, max 8000 kbps / buf 16000 kbps, GOP 2 s |
| Audio | AAC 48 kHz stereo 128 kbps; -14 LUFS, -1 dBTP, LRA 11 LU (convention) |
| Sources | [2] [1] |

FFmpeg (fill + crop). Script with fit mode: `presets/ffmpeg/x-post-vertical.sh`

```sh
ffmpeg -i input.mov -vf "scale=720:1280:force_original_aspect_ratio=increase,crop=720:1280,setsar=1,fps=30,format=yuv420p" -af "loudnorm=I=-14:TP=-1:LRA=11" -c:v libx264 -preset slow -profile:v high -level:v 4.0 -b:v 5000k -maxrate 8000k -bufsize 16000k -g 60 -color_primaries bt709 -color_trc bt709 -colorspace bt709 -c:a aac -b:a 128k -ar 48000 -ac 2 -movflags +faststart output.mp4
```

- Vertical video is shown cropped in the timeline and full screen when opened.
- Premium / verified accounts can upload 1080x1920 for 1080p playback.

## Sources

1. [How to share and watch videos on X - X Help Center](https://help.x.com/en/using-x/x-videos) - help-center, accessed 2026-11-30
2. [Media best practices - X API docs](https://docs.x.com/x-api/media/quickstart/best-practices) - official, accessed 2026-11-30
