<!-- Generated from specs/video/twitch.json by scripts/build.ts. Do not edit. -->
# Twitch - video

Last verified: 2026-11-30. Source of truth: `specs/video/twitch.json`.

- Live formats stream to `rtmp://<ingest-server>/app/<stream-key>`. The FFmpeg preset streams a file; for OBS, copy the encoder values.
- Official audio guidance: AAC-LC, 96 kbps for maximum compatibility, 160 kbps maximum. Maximum broadcast length is 48 h.
- Enhanced Broadcasting (multi-encode) uses different bitrate limits; see Twitch Help.
- Twitch has no loudness rule; -14 LUFS is a common target to match other platforms.

## Live 1080p60 (`live-1080p60`)

| Field | Value |
|---|---|
| Delivery | live (RTMP ingest) |
| Canvas | 1920x1080 (16:9) |
| Duration | max 48 h |
| FPS | export 60; accepted max 60 |
| Container | flv; accepted flv |
| Video | H.264, high 4.2, yuv420p, bt709, CBR 6000 kbps, GOP 2 s |
| Audio | AAC 48 kHz stereo 160 kbps; -14 LUFS, -1 dBTP, LRA 11 LU (convention) |
| Sources | [1] |

FFmpeg (stream a file to RTMP; for OBS, copy the same encoder values). Script: `presets/ffmpeg/twitch-live-1080p60.sh`

```sh
ffmpeg -re -i input.mp4 -vf "scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,setsar=1,fps=60,format=yuv420p" -af "loudnorm=I=-14:TP=-1:LRA=11" -c:v libx264 -preset veryfast -profile:v high -level:v 4.2 -b:v 6000k -minrate 6000k -maxrate 6000k -bufsize 12000k -g 120 -keyint_min 120 -sc_threshold 0 -color_primaries bt709 -color_trc bt709 -colorspace bt709 -c:a aac -b:a 160k -ar 48000 -ac 2 -f flv "rtmp://<ingest-server>/app/<stream-key>"
```

- Official x264 settings: 6000 kbps CBR, 2 s keyframes, preset veryfast to medium, profile main or high.
- 1080p30 uses 4500 kbps.

## Live 720p60 (`live-720p60`)

| Field | Value |
|---|---|
| Delivery | live (RTMP ingest) |
| Canvas | 1280x720 (16:9) |
| Duration | max 48 h |
| FPS | export 60; accepted max 60 |
| Container | flv; accepted flv |
| Video | H.264, high 4.2, yuv420p, bt709, CBR 4500 kbps, GOP 2 s |
| Audio | AAC 48 kHz stereo 160 kbps; -14 LUFS, -1 dBTP, LRA 11 LU (convention) |
| Sources | [1] |

FFmpeg (stream a file to RTMP; for OBS, copy the same encoder values). Script: `presets/ffmpeg/twitch-live-720p60.sh`

```sh
ffmpeg -re -i input.mp4 -vf "scale=1280:720:force_original_aspect_ratio=increase,crop=1280:720,setsar=1,fps=60,format=yuv420p" -af "loudnorm=I=-14:TP=-1:LRA=11" -c:v libx264 -preset veryfast -profile:v high -level:v 4.2 -b:v 4500k -minrate 4500k -maxrate 4500k -bufsize 9000k -g 120 -keyint_min 120 -sc_threshold 0 -color_primaries bt709 -color_trc bt709 -colorspace bt709 -c:a aac -b:a 160k -ar 48000 -ac 2 -f flv "rtmp://<ingest-server>/app/<stream-key>"
```

- Official: 4500 kbps CBR at 60 fps, 3000 kbps at 30 fps.
- Safer choice for channels without transcoding: viewers on slow connections can still watch the source.

## Video upload (VOD, trailer) (`upload`)

| Field | Value |
|---|---|
| Canvas | 1920x1080 (16:9) |
| Size range | max 1920x1080 |
| FPS | export 30; accepted max 60 |
| Container | mp4 (+faststart); accepted mp4, mov, flv |
| Video | H.264, high 4.2, yuv420p, bt709, VBR 8000 kbps, max 10000 kbps / buf 20000 kbps, GOP 2 s |
| Audio | AAC 48 kHz stereo 160 kbps; -14 LUFS, -1 dBTP, LRA 11 LU (convention) |
| Sources | [2] |

FFmpeg (fill + crop). Script with fit mode: `presets/ffmpeg/twitch-upload.sh`

```sh
ffmpeg -i input.mov -vf "scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,setsar=1,fps=30,format=yuv420p" -af "loudnorm=I=-14:TP=-1:LRA=11" -c:v libx264 -preset slow -profile:v high -level:v 4.2 -b:v 8000k -maxrate 10000k -bufsize 20000k -g 60 -color_primaries bt709 -color_trc bt709 -colorspace bt709 -c:a aac -b:a 160k -ar 48000 -ac 2 -movflags +faststart output.mp4
```

- Official requirements for videos in the VOD library used as channel trailers: MP4, MOV, AVI or FLV; H.264; AAC; up to 10 Mbps; up to 1080p60.
- Twitch publishes no per-file size or duration limit for uploads.

## Sources

1. [Broadcasting Guidelines - Twitch Help](https://help.twitch.tv/s/article/broadcasting-guidelines) - help-center, accessed 2026-11-30
2. [Channel Page Setup - Twitch Help](https://help.twitch.tv/s/article/channel-page-setup) - help-center, accessed 2026-11-30
