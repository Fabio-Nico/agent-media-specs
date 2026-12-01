<!-- Generated from specs/video/bluesky.json by scripts/build.ts. Do not edit. -->
# Bluesky - video

Last verified: 2026-11-30. Source of truth: `specs/video/bluesky.json`.

- Bluesky re-encodes uploads to HLS; export at a moderate bitrate to stay well below the size cap.

## Post video (landscape) (`post-landscape`)

| Field | Value |
|---|---|
| Canvas | 1920x1080 (16:9) |
| Max file size | 286.1 MB |
| FPS | export 30 |
| Container | mp4 (+faststart); accepted mp4 |
| Video | H.264, high 4.2, yuv420p, bt709, CRF 21, max 8000 kbps / buf 16000 kbps, GOP 2 s |
| Audio | AAC 48 kHz stereo 128 kbps; -14 LUFS, -1 dBTP, LRA 11 LU (convention) |
| Sources | [1] [2] [3] |

FFmpeg (fill + crop). Script with fit mode: `presets/ffmpeg/bluesky-post-landscape.sh`

```sh
ffmpeg -i input.mov -vf "scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,setsar=1,fps=30,format=yuv420p" -af "loudnorm=I=-14:TP=-1:LRA=11" -c:v libx264 -preset slow -profile:v high -level:v 4.2 -crf 21 -maxrate 8000k -bufsize 16000k -g 60 -color_primaries bt709 -color_trc bt709 -colorspace bt709 -c:a aac -b:a 128k -ar 48000 -ac 2 -movflags +faststart output.mp4
```

- The protocol caps the video blob at 300,000,000 bytes (about 286 MiB) and accepts MP4 only.
- Duration limit is unclear: 60 s at launch, 3 min from March 2025 (announcement), 10 min in 2026 guides such as Sprout Social. Verify in the app.
- Up to 20 caption tracks (WebVTT, 20 KB each) can be attached.

## Post video (vertical) (`post-vertical`)

| Field | Value |
|---|---|
| Canvas | 1080x1920 (9:16) |
| Max file size | 286.1 MB |
| FPS | export 30 |
| Container | mp4 (+faststart); accepted mp4 |
| Video | H.264, high 4.2, yuv420p, bt709, CRF 21, max 8000 kbps / buf 16000 kbps, GOP 2 s |
| Audio | AAC 48 kHz stereo 128 kbps; -14 LUFS, -1 dBTP, LRA 11 LU (convention) |
| Sources | [1] [2] [3] |

FFmpeg (fill + crop). Script with fit mode: `presets/ffmpeg/bluesky-post-vertical.sh`

```sh
ffmpeg -i input.mov -vf "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,setsar=1,fps=30,format=yuv420p" -af "loudnorm=I=-14:TP=-1:LRA=11" -c:v libx264 -preset slow -profile:v high -level:v 4.2 -crf 21 -maxrate 8000k -bufsize 16000k -g 60 -color_primaries bt709 -color_trc bt709 -colorspace bt709 -c:a aac -b:a 128k -ar 48000 -ac 2 -movflags +faststart output.mp4
```

## Sources

1. [app.bsky.embed.video lexicon - AT Protocol](https://github.com/bluesky-social/atproto/blob/main/packages/api/lexicons/app/bsky/embed/video.json) - official, accessed 2026-11-30
2. [Bluesky now lets users upload videos that are up to 3 minutes long - TechCrunch](https://techcrunch.com/2025/03/10/bluesky-now-lets-users-upload-videos-that-are-up-to-3-minutes-long/) - community, accessed 2026-11-30
3. [The Ultimate 2026 Social Media Video Specs Guide - Sprout Social](https://sproutsocial.com/insights/social-media-video-specs-guide/) - community, accessed 2026-11-30
