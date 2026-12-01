// Builds CLI commands (FFmpeg, ImageMagick) and Sharp options from spec data.

import type { IconAsset, Size, SocialImageFormat, VideoFormat } from './types.ts';

// ---- FFmpeg ----

export type FitMode = 'fill' | 'fit';

const ENCODERS = { h264: 'libx264', hevc: 'libx265', vp9: 'libvpx-vp9', av1: 'libsvtav1' } as const;

export function ffmpegFilter(f: VideoFormat, mode: FitMode): string {
  const { width: w, height: h } = f.canvas;
  const v = f.export.video;
  const geometry =
    mode === 'fill'
      ? `scale=${w}:${h}:force_original_aspect_ratio=increase,crop=${w}:${h}`
      : `scale=${w}:${h}:force_original_aspect_ratio=decrease,pad=${w}:${h}:(ow-iw)/2:(oh-ih)/2:color=black`;
  return `${geometry},setsar=1,fps=${v.fps},format=${v.pixel_format}`;
}

export function ffmpegAudioFilter(f: VideoFormat): string {
  const l = f.export.audio.loudness;
  const parts = [`I=${l.integrated_lufs}`, `TP=${l.true_peak_dbtp}`];
  if (l.lra_lu !== undefined) parts.push(`LRA=${l.lra_lu}`);
  return `loudnorm=${parts.join(':')}`;
}

/** Encoder arguments after the input and filters, without the output path. */
export function ffmpegEncodeArgs(f: VideoFormat): string[] {
  const { video: v, audio: a, container } = f.export;
  const rc = v.rate_control;
  const live = f.delivery === 'live';
  const args = ['-c:v', ENCODERS[v.codec]];

  if (v.codec === 'h264' || v.codec === 'hevc') args.push('-preset', live ? 'veryfast' : 'slow');
  if (v.codec === 'av1') args.push('-preset', '6');
  if (v.codec === 'vp9') args.push('-row-mt', '1', '-deadline', 'good', '-cpu-used', '2');

  if (v.profile) args.push('-profile:v', v.profile);
  if (v.level && v.codec === 'h264') args.push('-level:v', v.level);

  if (rc.mode === 'crf') {
    args.push('-crf', String(rc.crf));
    if (rc.max_kbps !== undefined) args.push('-maxrate', `${rc.max_kbps}k`, '-bufsize', `${rc.bufsize_kbps}k`);
    else if (v.codec === 'vp9') args.push('-b:v', '0');
  } else if (rc.mode === 'vbr') {
    args.push('-b:v', `${rc.target_kbps}k`);
    if (rc.max_kbps !== undefined) args.push('-maxrate', `${rc.max_kbps}k`, '-bufsize', `${rc.bufsize_kbps}k`);
  } else {
    const t = `${rc.target_kbps}k`;
    args.push('-b:v', t, '-minrate', t, '-maxrate', t, '-bufsize', `${rc.bufsize_kbps}k`);
  }

  if (v.gop_seconds !== undefined) {
    const gop = String(Math.round(v.fps * v.gop_seconds));
    args.push('-g', gop);
    // Live ingest expects a fixed keyframe interval.
    if (live) args.push('-keyint_min', gop, '-sc_threshold', '0');
  }

  if (v.color === 'bt709') args.push('-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709');
  if (v.color === 'bt2020') args.push('-color_primaries', 'bt2020', '-colorspace', 'bt2020nc');

  if (v.codec === 'hevc' && container !== 'webm') args.push('-tag:v', 'hvc1');

  args.push('-c:a', a.codec === 'aac' ? 'aac' : 'libopus', '-b:a', `${a.bitrate_kbps}k`, '-ar', String(a.sample_rate_hz), '-ac', String(a.channels));

  if (f.export.faststart && container !== 'webm') args.push('-movflags', '+faststart');
  if (f.ffmpeg_extra_args) args.push(...f.ffmpeg_extra_args);
  if (live) args.push('-f', 'flv');
  return args;
}

/** Single-line command for docs. */
export function ffmpegOneLiner(f: VideoFormat): string {
  const live = f.delivery === 'live';
  return [
    live ? 'ffmpeg -re -i input.mp4' : 'ffmpeg -i input.mov',
    `-vf "${ffmpegFilter(f, 'fill')}"`,
    `-af "${ffmpegAudioFilter(f)}"`,
    ...ffmpegEncodeArgs(f).map(shellWord),
    live ? '"rtmp://<ingest-server>/app/<stream-key>"' : `output.${f.export.container}`,
  ].join(' ');
}

export function ffmpegScript(f: VideoFormat, specFile: string): string {
  const encode = chunk(ffmpegEncodeArgs(f).map(shellWord));
  const live = f.delivery === 'live';
  const target = live ? 'rtmp-url' : `output.${f.export.container}`;
  const usage = live
    ? `# Usage: <script> <input> <rtmp-url> [fill|fit]
# Streams a file in real time (-re) to an RTMP ingest, for example
# rtmp://<ingest-server>/app/<stream-key>. Keep the stream key secret.`
    : `# Usage: <script> <input> <output.${f.export.container}> [fill|fit]`;
  return `#!/bin/sh
# Generated from ${specFile} (format "${f.id}") by scripts/build.ts. Do not edit.
# ${f.name}: ${f.canvas.width}x${f.canvas.height}, ${f.export.video.fps} fps, ${f.export.container}
#
${usage}
#   fill (default): scale and center-crop to the canvas.
#   fit:            scale to fit and pad with black bars.
# Loudness uses single-pass loudnorm. For exact targets, run a two-pass loudnorm.
set -eu

if [ "$#" -lt 2 ]; then
  echo "Usage: $0 <input> <${target}> [fill|fit]" >&2
  exit 1
fi

IN="$1"
OUT="$2"
MODE="\${3:-fill}"

case "$MODE" in
  fill) VF="${ffmpegFilter(f, 'fill')}" ;;
  fit) VF="${ffmpegFilter(f, 'fit')}" ;;
  *) echo "Unknown mode: $MODE (use fill or fit)" >&2; exit 1 ;;
esac

ffmpeg -hide_banner ${live ? '-re' : '-y'} -i "$IN" \\
  -vf "$VF" \\
  -af "${ffmpegAudioFilter(f)}" \\
${encode.map((line) => `  ${line} \\`).join('\n')}
  "$OUT"
`;
}

// ---- Images ----

const MAGICK_FORMAT_ARGS: Record<SocialImageFormat['export']['format'], string[]> = {
  jpg: ['-sampling-factor', '4:2:0', '-interlace', 'JPEG'],
  png: ['-define', 'png:compression-level=9'],
  webp: ['-define', 'webp:method=6'],
  avif: [],
};

export function magickArgs(f: SocialImageFormat, mode: FitMode, target: Size = f.dimensions): string[] {
  const { width: w, height: h } = target;
  const e = f.export;
  const pad = e.format === 'png' ? 'none' : 'white';
  const args = ['-auto-orient'];
  // -extent fills with the current background, so set it explicitly to keep PNG alpha.
  const resize = mode === 'fill' ? `${w}x${h}^` : `${w}x${h}`;
  args.push('-resize', resize, '-background', pad, '-gravity', 'center', '-extent', `${w}x${h}`);
  if (e.color_space === 'srgb') args.push('-colorspace', 'sRGB');
  if (e.strip_metadata !== false) args.push('-strip');
  if (e.quality !== undefined) args.push('-quality', String(e.quality));
  args.push(...MAGICK_FORMAT_ARGS[e.format]);
  return args;
}

export function magickOneLiner(f: SocialImageFormat): string {
  return ['magick input.jpg', ...magickArgs(f, 'fill').map(shellWord), `output.${f.export.format}`].join(' ');
}

export function magickScript(f: SocialImageFormat, specFile: string): string {
  const ext = f.export.format;
  const pad = ext === 'png' ? 'transparent pixels' : 'white';
  const sizes = [f.dimensions, ...(f.variants ?? [])];
  const branch = (mode: FitMode): string =>
    sizes
      .map((size, i) => {
        const out = i === 0 ? '"$2"' : `"$STEM-${size.width}x${size.height}.${ext}"`;
        return `magick "$1" ${magickArgs(f, mode, size).map(shellWord).join(' ')} ${out}`;
      })
      .join('\n    ');
  const variantNote = f.variants?.length
    ? `\n# Also writes ${f.variants.map((v) => `<output>-${v.width}x${v.height}.${ext}`).join(', ')}.`
    : '';
  return `#!/bin/sh
# Generated from ${specFile} (format "${f.id}") by scripts/build.ts. Do not edit.
# ${f.name}: ${f.dimensions.width}x${f.dimensions.height} ${ext}
#
# Usage: <script> <input> <output.${ext}> [fill|fit]
#   fill (default): resize and center-crop to the exact size.
#   fit:            resize to fit and pad with ${pad}.${variantNote}
# Requires ImageMagick 7 (magick).
set -eu

if [ "$#" -lt 2 ]; then
  echo "Usage: $0 <input> <output.${ext}> [fill|fit]" >&2
  exit 1
fi
${f.variants?.length ? '\nSTEM="${2%.*}"\n' : ''}
case "\${3:-fill}" in
  fill)
    ${branch('fill')}
    ;;
  fit)
    ${branch('fit')}
    ;;
  *) echo "Unknown mode: $3 (use fill or fit)" >&2; exit 1 ;;
esac
`;
}

const SHARP_METHOD: Record<SocialImageFormat['export']['format'], string> = {
  jpg: 'jpeg',
  png: 'png',
  webp: 'webp',
  avif: 'avif',
};

export interface SharpPreset {
  width: number;
  height: number;
  format: string;
  options: Record<string, number | boolean>;
  colorSpace: 'srgb' | 'display-p3';
  keepMetadata: boolean;
}

export function sharpPreset(f: SocialImageFormat): SharpPreset {
  const e = f.export;
  const options: Record<string, number | boolean> = {};
  if (e.format === 'jpg') Object.assign(options, { quality: e.quality ?? 85, mozjpeg: true });
  if (e.format === 'png') Object.assign(options, { compressionLevel: 9 });
  if (e.format === 'webp' || e.format === 'avif') options.quality = e.quality ?? 80;
  return {
    width: f.dimensions.width,
    height: f.dimensions.height,
    format: SHARP_METHOD[e.format],
    options,
    colorSpace: e.color_space,
    keepMetadata: e.strip_metadata === false,
  };
}

export function sharpOneLiner(f: SocialImageFormat): string {
  const p = sharpPreset(f);
  const color = p.colorSpace === 'srgb' ? ".toColourspace('srgb')" : ".withIccProfile('p3')";
  const meta = p.keepMetadata ? '.keepMetadata()' : '';
  return `await sharp('input.jpg').rotate().resize(${p.width}, ${p.height}, { fit: 'cover' })${color}${meta}.${p.format}(${JSON.stringify(p.options)}).toFile('output.${f.export.format}')`;
}

// ---- Icons ----

/** ImageMagick command that renders one icon asset from a square SVG source. */
export function iconCommand(a: IconAsset): string {
  const out = `"$OUT/${a.filename}"`;
  if (a.format === 'svg') return `cp "$SRC" ${out}`;
  const raster = 'magick -background none -density 384 "$SRC"';
  if (a.format === 'ico') {
    const sizes = a.sizes.map((s) => s.width).join(',');
    return `${raster} -define icon:auto-resize=${sizes} ${out}`;
  }
  const { width: w, height: h } = a.sizes[0];
  if (a.safe_area_pct !== undefined) {
    const inner = Math.round((w * a.safe_area_pct) / 100);
    return `${raster} -resize ${inner}x${inner} -background "$BG" -gravity center -extent ${w}x${h} -flatten ${out}`;
  }
  if (a.background === 'opaque') return `${raster} -resize ${w}x${h} -background "$BG" -flatten ${out}`;
  return `${raster} -resize ${w}x${h} ${out}`;
}

// ---- shell helpers ----

/** Quotes a token for POSIX sh when needed. */
export function shellWord(token: string): string {
  return /^[A-Za-z0-9_./:=+,-]+$/.test(token) ? token : `'${token.replace(/'/g, `'\\''`)}'`;
}

/** Groups flag/value pairs on one line for readable multi-line scripts. */
function chunk(tokens: string[]): string[] {
  const lines: string[] = [];
  let current: string[] = [];
  for (const token of tokens) {
    if (token.startsWith('-') && current.length >= 2) {
      lines.push(current.join(' '));
      current = [];
    }
    current.push(token);
  }
  if (current.length) lines.push(current.join(' '));
  return lines;
}

