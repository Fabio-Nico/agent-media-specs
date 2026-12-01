<!-- Generated from specs/video/onlyfans.json by scripts/build.ts. Do not edit. -->
# OnlyFans - video

Last verified: 2026-11-30. Source of truth: `specs/video/onlyfans.json`.

- OnlyFans publishes no public video specs and the upload screen shows no limits. Every limit here is community-sourced.
- If an upload is rejected, re-export as MP4 with H.264, AAC, 1080p and no HDR, keeping the source frame rate (25 or 30 fps).
- No duration limit is documented.

## Post video (vertical) (`post-vertical`)

| Field | Value |
|---|---|
| Canvas | 1080x1920 (9:16) |
| Max file size | 3 GB |
| FPS | export 30 |
| Container | mp4 (+faststart); accepted mp4, mov |
| Video | H.264, high 4.2, yuv420p, bt709, CRF 20, max 10000 kbps / buf 20000 kbps, GOP 2 s |
| Audio | AAC 48 kHz stereo 128 kbps; -14 LUFS, -1 dBTP, LRA 11 LU (convention) |
| Sources | [2] [3] [1] |

FFmpeg (fill + crop). Script with fit mode: `presets/ffmpeg/onlyfans-post-vertical.sh`

```sh
ffmpeg -i input.mov -vf "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,setsar=1,fps=30,format=yuv420p" -af "loudnorm=I=-14:TP=-1:LRA=11" -c:v libx264 -preset slow -profile:v high -level:v 4.2 -crf 20 -maxrate 10000k -bufsize 20000k -g 60 -color_primaries bt709 -color_trc bt709 -colorspace bt709 -c:a aac -b:a 128k -ar 48000 -ac 2 -movflags +faststart output.mp4
```

- 3 GB per video; MP4, MOV and AVI are accepted (third-party source citing OnlyFans guidelines).
- Measured: video posters are served at up to 960x1708 on desktop, which suggests 9:16 vertical is the common format.

## Post video (landscape) (`post-landscape`)

| Field | Value |
|---|---|
| Canvas | 1920x1080 (16:9) |
| Max file size | 3 GB |
| FPS | export 30 |
| Container | mp4 (+faststart); accepted mp4, mov |
| Video | H.264, high 4.2, yuv420p, bt709, CRF 20, max 10000 kbps / buf 20000 kbps, GOP 2 s |
| Audio | AAC 48 kHz stereo 128 kbps; -14 LUFS, -1 dBTP, LRA 11 LU (convention) |
| Sources | [2] [3] [1] |

FFmpeg (fill + crop). Script with fit mode: `presets/ffmpeg/onlyfans-post-landscape.sh`

```sh
ffmpeg -i input.mov -vf "scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,setsar=1,fps=30,format=yuv420p" -af "loudnorm=I=-14:TP=-1:LRA=11" -c:v libx264 -preset slow -profile:v high -level:v 4.2 -crf 20 -maxrate 10000k -bufsize 20000k -g 60 -color_primaries bt709 -color_trc bt709 -colorspace bt709 -c:a aac -b:a 128k -ar 48000 -ac 2 -movflags +faststart output.mp4
```

- 3 GB per video; MP4, MOV and AVI are accepted (third-party source citing OnlyFans guidelines).

## Sources

1. [Measured in the OnlyFans web app (desktop layout, logged-in creator profile)](https://onlyfans.com/) - empirical, accessed 2026-11-30
2. [What can I include in a post? - Ultima Agency (citing OnlyFans Community Guidelines)](https://of.ultima-agency.com/en/what-can-i-include-in-a-post/) - community, accessed 2026-11-30
3. [OnlyFans video size and export settings - Unly](https://unly.ai/en/blog/onlyfans-video-size) - community, accessed 2026-11-30
