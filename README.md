# agent-media-specs

Structured, machine-readable media specifications for **social video**, **social/share images**, and **web icons**, built for AI coding agents (**Claude Code**, **Codex**, **Antigravity**, **Cursor**, **MCP**) and automated media workflows.

Repository: https://github.com/Fabio-Nico/agent-media-specs

Most media guides only list pixel dimensions and file size limits. `agent-media-specs` focuses on the production details that matter when rendering or publishing programmatically:

- **Video:** resolutions, aspect ratios, FPS, bitrates/CRF, codecs, GOP, audio loudness (`LUFS`), platform **safe zones** in pixels and percent, and `FFmpeg` presets.
- **Social & share images:** feed, carousel, banner and thumbnail sizes, grid crops, export formats and quality, **Open Graph (`og:image`)**, **X Cards**, and WhatsApp/Telegram preview rules.
- **Web icons:** modern favicons, `apple-touch-icon`, PWA `manifest.json` icons (including maskable), and the minimal HTML snippet.

Every value is linked to a source and labeled as `official`, `help-center`, `empirical` or `community`. Loudness targets and safe zones carry a `basis` (`official`, `observed-normalization`, `convention`) so agents can tell a platform rule from an industry habit.

Part of the **fabio-nico** open-source toolkit: tools that amplify human creators and engineers with AI.

## What is inside

| Path | Content | Edit? |
|---|---|---|
| `specs/<domain>/<platform>.json` | Single source of truth | Yes |
| `schemas/*.schema.json` | JSON Schemas (draft 2020-12) for each domain | Yes, when the structure changes |
| `docs/<domain>/<platform>.md` | Compact Markdown generated from the specs | No, generated |
| `INDEX.md` | Summary of every platform and format | No, generated |
| `presets/ffmpeg/` | One shell script per video format (`fill` or `fit` mode) | No, generated |
| `presets/images/` | One ImageMagick script per image format | No, generated |
| `presets/sharp/presets.mjs` | Sharp presets with an `applyPreset()` helper | No, generated |
| `presets/html/` | `share-meta.html`, `favicons.html`, `manifest.webmanifest` | No, generated |
| `presets/web-icons/generate-icons.sh` | Renders every icon from one SVG | No, generated |

Domains and platforms:

- `video`: Instagram (Reels, Stories, Feed), TikTok, YouTube (long-form 1080p/4K, Shorts), LinkedIn, X, Threads, Pinterest, Bluesky, Snapchat (Spotlight, Stories), Twitch (live 1080p60/720p60, uploads), OnlyFans
- `social-images`: Instagram, LinkedIn, X, YouTube, Threads, Pinterest, Bluesky, Snapchat, Twitch (emotes, badges, banner, offline screen, panels), OnlyFans (banner, avatar, post image), Fansly (header, avatar), GitHub (repository social preview, profile picture), Open Graph, messaging apps (WhatsApp, Telegram)
- `web-icons`: favicon, Apple touch icon, web app manifest icons

Source quality varies by platform. Instagram, Threads, Bluesky, Pinterest, YouTube, LinkedIn, Snapchat and Twitch have official or help-center sources for their key limits (Instagram, Snapchat and TikTok document API publishing limits, which can differ from the apps). OnlyFans relies on community sources and contributor measurements; Fansly documents only its header size; its crops and avatar come from contributor measurements. Each doc lists its sources and their kind.

See [INDEX.md](INDEX.md) for the full list.

## Using it with AI agents

The generated docs are short tables designed to be loaded into an agent's context. Reference only what the task needs. The examples below assume the repository is vendored as a Git submodule:

```bash
git submodule add https://github.com/Fabio-Nico/agent-media-specs vendor/agent-media-specs
```

### Claude Code

Claude Code reads `CLAUDE.md` and inlines files referenced with `@`:

```md
## Media specs

When rendering or exporting media, follow these specs exactly (sizes, codecs, loudness, safe zones):

- @vendor/agent-media-specs/docs/video/instagram.md
- @vendor/agent-media-specs/docs/video/youtube.md
- @vendor/agent-media-specs/docs/social-images/open-graph.md

Use the scripts in vendor/agent-media-specs/presets/ instead of writing FFmpeg or ImageMagick commands from scratch.
```

### Codex and Antigravity

Codex reads `AGENTS.md`. Antigravity reads `AGENTS.md`, `GEMINI.md` or Markdown files in `.agents/rules/`. Neither inlines `@` references, so list the paths as plain text and the agent opens them when the task needs them:

```md
## Media specs

Before rendering or exporting media, read the matching spec and follow it exactly (sizes, codecs, loudness, safe zones):

- Instagram video: vendor/agent-media-specs/docs/video/instagram.md
- YouTube video: vendor/agent-media-specs/docs/video/youtube.md
- Link previews: vendor/agent-media-specs/docs/social-images/open-graph.md
- Full list: vendor/agent-media-specs/INDEX.md

Use the scripts in vendor/agent-media-specs/presets/ instead of writing FFmpeg or ImageMagick commands from scratch.
```

### Cursor

Reference the same files from `.cursor/rules/*.mdc` or `.cursorrules`, or attach them with `@` in chat.

### Without cloning

Point the agent at the raw files, for example `https://raw.githubusercontent.com/Fabio-Nico/agent-media-specs/main/docs/video/tiktok.md`, or read the JSON specs directly when you need structured data.

### Contributing with an agent

Repository rules for coding agents live in [AGENTS.md](AGENTS.md), which Codex and Antigravity read directly; `CLAUDE.md` imports it for Claude Code.

## Using the presets

```bash
# Encode a video for Instagram Reels (scale + center-crop, -14 LUFS)
presets/ffmpeg/instagram-reels.sh input.mov reels.mp4

# Same, but letterbox instead of crop
presets/ffmpeg/instagram-reels.sh input.mov reels.mp4 fit

# Stream a file to Twitch (CBR, 2 s keyframes, FLV over RTMP)
presets/ffmpeg/twitch-live-1080p60.sh input.mp4 "rtmp://<ingest-server>/app/<stream-key>"

# Export a Twitch emote at 112, 56 and 28 px with transparency
presets/images/twitch-emote.sh emote-source.png emote.png

# Export an Open Graph image
presets/images/open-graph-og-image.sh hero.png og.jpg

# Render the full favicon set from one SVG
presets/web-icons/generate-icons.sh logo.svg public '#ffffff'
```

```js
import sharp from 'sharp';
import { applyPreset } from './presets/sharp/presets.mjs';

await applyPreset(sharp('photo.jpg'), 'instagram/feed-portrait').toFile('post.jpg');
```

Requirements: FFmpeg with `libx264`, ImageMagick 7 (`magick`), and `sharp` only if you use the Sharp presets.

## Building

The build has no dependencies. It needs Node.js 22.18 or newer, which runs the TypeScript build script directly.

```bash
npm run build   # validate specs and regenerate docs, presets and INDEX.md
npm run check   # validate and fail if generated files are out of date (used in CI)
```

The build checks every spec against its JSON Schema and runs extra consistency checks: aspect ratio against width and height, safe zones that fit the frame, source references, min/max ranges and codec/container compatibility.

## Contributing

Platforms change their rules often, so corrections with a source are the most valuable contribution. Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.

## License

[MIT](LICENSE)
