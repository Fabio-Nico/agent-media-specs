// Renders every generated file (docs, presets, INDEX.md) into an in-memory map.

import type {
  IconAsset,
  LoadedSpec,
  SafeZone,
  SocialImageFormat,
  SocialImageSpec,
  Source,
  VideoFormat,
  VideoSpec,
  WebIconSpec,
} from './types.ts';
import { DOMAIN_TITLES, DOMAINS } from './types.ts';
import {
  ffmpegOneLiner,
  ffmpegScript,
  iconCommand,
  magickOneLiner,
  magickScript,
  sharpOneLiner,
  sharpPreset,
} from './commands.ts';
import { formatDuration, formatMb, pct, safeRect, size } from './util.ts';

export type Outputs = Map<string, string>;

const REPO_URL = 'https://github.com/Fabio-Nico/agent-media-specs';

export function renderAll(specs: LoadedSpec[]): Outputs {
  const out: Outputs = new Map();
  for (const spec of specs) {
    const doc = `docs/${spec.folder}/${spec.basename}.md`;
    const d = spec.data;
    if (d.domain === 'video') out.set(doc, tidy(videoDoc(spec, d)));
    if (d.domain === 'social-images') out.set(doc, tidy(imageDoc(spec, d)));
    if (d.domain === 'web-icons') out.set(doc, tidy(iconDoc(spec, d)));

    if (d.domain === 'video') {
      for (const f of d.formats) out.set(`presets/ffmpeg/${d.platform}-${f.id}.sh`, ffmpegScript(f, spec.file));
    }
    if (d.domain === 'social-images') {
      for (const f of d.formats) out.set(`presets/images/${d.platform}-${f.id}.sh`, magickScript(f, spec.file));
    }
  }
  out.set('presets/sharp/presets.mjs', sharpModule(specs));
  out.set('presets/html/share-meta.html', shareMetaHtml(specs));
  out.set('presets/html/favicons.html', faviconsHtml(specs));
  out.set('presets/html/manifest.webmanifest', manifestJson(specs));
  out.set('presets/web-icons/generate-icons.sh', iconScript(specs));
  out.set('INDEX.md', indexDoc(specs, [...out.keys()]));
  return out;
}

// ---- shared markdown helpers ----

/** Collapses runs of blank lines and guarantees a single trailing newline. */
function tidy(markdown: string): string {
  return `${markdown.replace(/\n{3,}/g, '\n\n').trimEnd()}\n`;
}

function banner(source: string): string {
  return `<!-- Generated from ${source} by scripts/build.ts. Do not edit. -->`;
}

function table(rows: [string, string | undefined][]): string {
  const body = rows
    .filter((row): row is [string, string] => row[1] !== undefined && row[1] !== '')
    .map(([k, v]) => `| ${k} | ${v.replace(/\|/g, '\\|')} |`);
  return ['| Field | Value |', '|---|---|', ...body].join('\n');
}

function sourceList(sources: Source[]): string {
  return sources.map((s, i) => `${i + 1}. [${s.title}](${s.url}) - ${s.kind}, accessed ${s.accessed}`).join('\n');
}

function sourceRefs(ids: string[], sources: Source[]): string {
  return ids.map((id) => `[${sources.findIndex((s) => s.id === id) + 1}]`).join(' ');
}

function bullets(notes: string[] | undefined): string {
  return notes && notes.length ? notes.map((n) => `- ${n}`).join('\n') : '';
}

function range(min: number | undefined, max: number | undefined, fmt: (n: number) => string): string | undefined {
  if (min === undefined && max === undefined) return undefined;
  if (min === undefined) return `max ${fmt(max as number)}`;
  if (max === undefined) return `min ${fmt(min)}`;
  return `${fmt(min)} - ${fmt(max)}`;
}

function safeZoneRows(zone: SafeZone | undefined): [string, string | undefined][] {
  if (!zone) return [];
  const { reference: ref, insets_px: i } = zone;
  const r = safeRect(zone);
  const insets = [
    `top ${i.top} px (${pct(i.top, ref.height)})`,
    `bottom ${i.bottom} px (${pct(i.bottom, ref.height)})`,
    `left ${i.left} px (${pct(i.left, ref.width)})`,
    `right ${i.right} px (${pct(i.right, ref.width)})`,
  ].join(', ');
  const rows: [string, string | undefined][] = [
    [`Safe zone insets (ref ${size(ref)}${zone.basis ? `, ${zone.basis}` : ''})`, insets],
    ['Safe area rect', `x=${r.x} y=${r.y} w=${r.width} h=${r.height}`],
  ];
  if (zone.avoid_regions?.length) {
    rows.push([
      'Avoid regions',
      zone.avoid_regions
        .map((a) => `${a.label}: x=${a.x} y=${a.y} w=${a.width} h=${a.height} (${pct(a.width, ref.width)} x ${pct(a.height, ref.height)})`)
        .join('; '),
    ]);
  }
  return rows;
}

function header(spec: LoadedSpec, title: string): string {
  const d = spec.data;
  const lines = [banner(spec.file), `# ${title}`, '', `Last verified: ${d.last_verified}. Source of truth: \`${spec.file}\`.`];
  if (d.notes?.length) lines.push('', bullets(d.notes));
  return lines.join('\n');
}

function footer(sources: Source[]): string {
  return `## Sources\n\n${sourceList(sources)}\n`;
}

// ---- video ----

const CODEC_NAMES = { h264: 'H.264', hevc: 'HEVC', vp9: 'VP9', av1: 'AV1' } as const;

function videoLine(f: VideoFormat): string {
  const v = f.export.video;
  const rc = v.rate_control;
  const parts = [CODEC_NAMES[v.codec]];
  if (v.profile) parts.push(`${v.profile}${v.level ? ` ${v.level}` : ''}`);
  parts.push(v.pixel_format);
  if (v.color) parts.push(v.color);
  if (rc.mode === 'crf') parts.push(`CRF ${rc.crf}`);
  else parts.push(`${rc.mode.toUpperCase()} ${rc.target_kbps} kbps`);
  if (rc.max_kbps !== undefined) parts.push(`max ${rc.max_kbps} kbps / buf ${rc.bufsize_kbps} kbps`);
  if (v.gop_seconds !== undefined) parts.push(`GOP ${v.gop_seconds} s`);
  return parts.join(', ');
}

function audioLine(f: VideoFormat): string {
  const a = f.export.audio;
  const l = a.loudness;
  const ch = a.channels === 2 ? 'stereo' : 'mono';
  const lra = l.lra_lu !== undefined ? `, LRA ${l.lra_lu} LU` : '';
  return `${a.codec.toUpperCase()} ${a.sample_rate_hz / 1000} kHz ${ch} ${a.bitrate_kbps} kbps; ${l.integrated_lufs} LUFS, ${l.true_peak_dbtp} dBTP${lra} (${l.basis})`;
}

function videoDoc(spec: LoadedSpec, d: VideoSpec): string {
  const sections = d.formats.map((f) => {
    const l = f.limits;
    const e = f.export;
    const live = f.delivery === 'live';
    const rows: [string, string | undefined][] = [
      ['Delivery', live ? 'live (RTMP ingest)' : undefined],
      ['Canvas', `${size(f.canvas)} (${f.canvas.aspect_ratio})`],
      ['Accepted ratios', l.accepted_aspect_ratios?.join(', ')],
      ['Size range', sizeRange(l.min_size, l.max_size)],
      ['Duration', range(l.min_duration_s, l.max_duration_s, formatDuration)],
      ['Max file size', l.max_file_size_mb !== undefined ? formatMb(l.max_file_size_mb) : undefined],
      ['FPS', `export ${e.video.fps}${fpsRange(l.min_fps, l.max_fps)}`],
      ['Container', `${e.container}${e.faststart ? ' (+faststart)' : ''}${l.accepted_containers ? `; accepted ${l.accepted_containers.join(', ')}` : ''}`],
      ['Video', videoLine(f)],
      ['Audio', audioLine(f)],
      ...safeZoneRows(f.safe_zone),
      ['Sources', sourceRefs(f.source_ids, d.sources)],
    ];
    return [
      `## ${f.name} (\`${f.id}\`)`,
      '',
      table(rows),
      '',
      live
        ? `FFmpeg (stream a file to RTMP; for OBS, copy the same encoder values). Script: \`presets/ffmpeg/${d.platform}-${f.id}.sh\``
        : `FFmpeg (fill + crop). Script with fit mode: \`presets/ffmpeg/${d.platform}-${f.id}.sh\``,
      '',
      '```sh',
      ffmpegOneLiner(f),
      '```',
      f.safe_zone?.notes?.length || f.notes?.length ? `\n${bullets([...(f.notes ?? []), ...(f.safe_zone?.notes ?? [])])}` : '',
    ]
      .join('\n')
      .trimEnd();
  });
  return `${header(spec, `${d.title} - video`)}\n\n${sections.join('\n\n')}\n\n${footer(d.sources)}`;
}

function sizeRange(min?: { width: number; height: number }, max?: { width: number; height: number }): string | undefined {
  if (!min && !max) return undefined;
  if (min && max) return `${size(min)} - ${size(max)}`;
  return min ? `min ${size(min)}` : `max ${size(max!)}`;
}

function fpsRange(min?: number, max?: number): string {
  const r = range(min, max, (n) => String(n));
  return r ? `; accepted ${r}` : '';
}

// ---- social images ----

function imageDoc(spec: LoadedSpec, d: SocialImageSpec): string {
  const sections = d.formats.map((f: SocialImageFormat) => {
    const l = f.limits ?? {};
    const e = f.export;
    const exportLine = [
      e.format,
      e.quality !== undefined ? `q${e.quality}` : undefined,
      e.fallback_format ? `fallback ${e.fallback_format}` : undefined,
      e.color_space,
      e.strip_metadata === false ? 'keep metadata' : 'strip metadata',
    ]
      .filter(Boolean)
      .join(', ');
    const rows: [string, string | undefined][] = [
      ['Kind', f.kind],
      ['Size', `${size(f.dimensions)} (${f.dimensions.aspect_ratio})`],
      ['Also export', f.variants?.map(size).join(', ')],
      ['Accepted ratios', l.accepted_aspect_ratios?.join(', ')],
      ['Size range', sizeRange(l.min_size, l.max_size)],
      ['Max file size', l.max_file_size_mb !== undefined ? formatMb(l.max_file_size_mb) : undefined],
      ['Accepted formats', l.accepted_formats?.join(', ')],
      ['Export', exportLine],
      [
        'Display crops',
        f.display_crops?.map((c) => `${c.context}: ${c.aspect_ratio}${c.size ? ` (${size(c.size)})` : ''}`).join('; '),
      ],
      [
        'Carousel',
        f.carousel
          ? [
              range(f.carousel.min_items, f.carousel.max_items, String),
              f.carousel.uniform_aspect_ratio ? 'all items use the first item ratio' : undefined,
            ]
              .filter(Boolean)
              .join(', ') + ' items'
          : undefined,
      ],
      ...safeZoneRows(f.safe_zone),
      ['Sources', sourceRefs(f.source_ids, d.sources)],
    ];
    const meta = f.meta_tags?.length
      ? ['', 'Meta tags:', '', '```html', ...f.meta_tags.map(metaTag), '```'].join('\n')
      : '';
    return [
      `## ${f.name} (\`${f.id}\`)`,
      '',
      table(rows),
      '',
      `ImageMagick (fill + crop). Script with fit mode: \`presets/images/${d.platform}-${f.id}.sh\``,
      '',
      '```sh',
      magickOneLiner(f),
      '```',
      '',
      `Sharp: \`applyPreset(sharp(input), '${d.platform}/${f.id}')\` from \`presets/sharp/presets.mjs\`, or:`,
      '',
      '```js',
      sharpOneLiner(f),
      '```',
      meta,
      f.safe_zone?.notes?.length || f.notes?.length ? `\n${bullets([...(f.notes ?? []), ...(f.safe_zone?.notes ?? [])])}` : '',
    ]
      .join('\n')
      .trimEnd();
  });
  return `${header(spec, `${d.title} - images`)}\n\n${sections.join('\n\n')}\n\n${footer(d.sources)}`;
}

function metaTag(t: { attribute: string; key: string; value: string }): string {
  return `<meta ${t.attribute}="${t.key}" content="${t.value}">`;
}

// ---- web icons ----

function iconDoc(spec: LoadedSpec, d: WebIconSpec): string {
  const rows = d.assets.map((a) => {
    const usage = a.link
      ? `\`${linkTag(a)}\``
      : a.delivery === 'manifest'
        ? `manifest icon, purpose \`${a.manifest_purpose}\``
        : 'served from site root';
    const extra = [a.background, a.safe_area_pct !== undefined ? `safe area ${a.safe_area_pct}% circle` : undefined]
      .filter(Boolean)
      .join(', ');
    return `| \`${a.filename}\` | ${a.sizes.map(size).join(', ')} | ${a.requirement} | ${extra} | ${usage} | ${sourceRefs(a.source_ids, d.sources)} |`;
  });
  const notes = d.assets
    .filter((a) => a.notes?.length)
    .map((a) => `- \`${a.filename}\`: ${a.notes!.join(' ')}`)
    .join('\n');
  const commands = d.assets.map(iconCommand).join('\n');
  return [
    header(spec, `${d.title} - web icons`),
    '',
    '| File | Sizes | Requirement | Background | Usage | Sources |',
    '|---|---|---|---|---|---|',
    ...rows,
    notes ? `\n${notes}` : '',
    '',
    'Render from a square SVG source (`SRC`, `OUT`, `BG` are shell variables). Full script: `presets/web-icons/generate-icons.sh`',
    '',
    '```sh',
    commands,
    '```',
    '',
    footer(d.sources),
  ]
    .join('\n');
}

function linkTag(a: IconAsset): string {
  const l = a.link!;
  const attrs = [`rel="${l.rel}"`, `href="${l.href}"`];
  if (l.sizes) attrs.push(`sizes="${l.sizes}"`);
  if (l.type) attrs.push(`type="${l.type}"`);
  return `<link ${attrs.join(' ')}>`;
}

function iconSpecs(specs: LoadedSpec[]): { spec: LoadedSpec; data: WebIconSpec }[] {
  return specs.filter((s) => s.data.domain === 'web-icons').map((s) => ({ spec: s, data: s.data as WebIconSpec }));
}

function faviconsHtml(specs: LoadedSpec[]): string {
  const all = iconSpecs(specs).flatMap((s) => s.data.assets);
  const order = { icon: 0, 'apple-touch-icon': 1 } as const;
  const links = all
    .filter((a) => a.link && a.requirement !== 'optional')
    .sort((a, b) => order[a.link!.rel] - order[b.link!.rel])
    .map(linkTag);
  if (all.some((a) => a.delivery === 'manifest')) links.push('<link rel="manifest" href="/manifest.webmanifest">');
  const files = iconSpecs(specs).map((s) => s.spec.file).join(', ');
  return `${banner(files)}\n<!-- Minimal icon set. Place inside <head>. -->\n${links.join('\n')}\n`;
}

function manifestJson(specs: LoadedSpec[]): string {
  const icons = iconSpecs(specs)
    .flatMap((s) => s.data.assets)
    .filter((a) => a.delivery === 'manifest')
    .map((a) => ({
      src: `/${a.filename}`,
      sizes: a.sizes.map(size).join(' '),
      type: a.format === 'svg' ? 'image/svg+xml' : 'image/png',
      ...(a.manifest_purpose && a.manifest_purpose !== 'any' ? { purpose: a.manifest_purpose } : {}),
    }));
  const manifest = {
    name: 'App name',
    short_name: 'App',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#ffffff',
    icons,
  };
  return `${JSON.stringify(manifest, null, 2)}\n`;
}

function iconScript(specs: LoadedSpec[]): string {
  const groups = iconSpecs(specs)
    .map((s) => `# ${s.data.title} (${s.spec.file})\n${s.data.assets.map(iconCommand).join('\n')}`)
    .join('\n\n');
  return `#!/bin/sh
# Generated from specs/web-icons/*.json by scripts/build.ts. Do not edit.
#
# Usage: <script> <source.svg> <output-dir> [background-color]
# Renders every icon asset from one square SVG. Requires ImageMagick 7 (magick).
# Background color is used for opaque and maskable icons. Default: #ffffff.
set -eu

if [ "$#" -lt 2 ]; then
  echo "Usage: $0 <source.svg> <output-dir> [background-color]" >&2
  exit 1
fi

SRC="$1"
OUT="$2"
BG="\${3:-#ffffff}"
mkdir -p "$OUT"

${groups}

echo "Icons written to $OUT"
`;
}

// ---- share meta ----

function shareMetaHtml(specs: LoadedSpec[]): string {
  const blocks: string[] = [];
  const seen = new Set<string>();
  const files: string[] = [];
  for (const spec of specs) {
    if (spec.data.domain !== 'social-images') continue;
    for (const f of spec.data.formats) {
      if (!f.meta_tags?.length) continue;
      const tags = f.meta_tags.filter((t) => !seen.has(`${t.attribute}:${t.key}`));
      tags.forEach((t) => seen.add(`${t.attribute}:${t.key}`));
      if (!tags.length) continue;
      if (!files.includes(spec.file)) files.push(spec.file);
      blocks.push(`<!-- ${spec.data.title}: ${f.name} -->\n${tags.map(metaTag).join('\n')}`);
    }
  }
  return `${banner(files.join(', '))}\n<!-- Replace {{placeholders}}. Use absolute HTTPS URLs. Place inside <head>. -->\n${blocks.join('\n\n')}\n`;
}

// ---- sharp module ----

function sharpModule(specs: LoadedSpec[]): string {
  const entries: string[] = [];
  for (const spec of specs) {
    if (spec.data.domain !== 'social-images') continue;
    for (const f of spec.data.formats) {
      entries.push(`  ${JSON.stringify(`${spec.data.platform}/${f.id}`)}: ${JSON.stringify(sharpPreset(f))},`);
    }
  }
  return `// Generated from specs/social-images/*.json by scripts/build.ts. Do not edit.
// Sharp presets without a runtime dependency: pass your own sharp instance.
//
//   import sharp from 'sharp';
//   import { applyPreset } from './presets.mjs';
//   await applyPreset(sharp('in.jpg'), 'instagram/feed-portrait').toFile('out.jpg');

export const presets = {
${entries.join('\n')}
};

/**
 * Resizes, converts color space and encodes according to a preset.
 * @param {import('sharp').Sharp} image
 * @param {keyof typeof presets} key
 * @param {{ fit?: 'cover' | 'contain', background?: string }} [options]
 */
export function applyPreset(image, key, options = {}) {
  const preset = presets[key];
  if (!preset) throw new Error(\`Unknown preset: \${key}\`);
  let pipeline = image.rotate().resize(preset.width, preset.height, {
    fit: options.fit ?? 'cover',
    position: 'centre',
    background: options.background ?? '#ffffff',
  });
  pipeline = preset.colorSpace === 'srgb' ? pipeline.toColourspace('srgb') : pipeline.withIccProfile('p3');
  if (preset.keepMetadata) pipeline = pipeline.keepMetadata();
  return pipeline[preset.format](preset.options);
}
`;
}

// ---- index ----

function indexDoc(specs: LoadedSpec[], files: string[]): string {
  const sections = DOMAINS.map((domain) => {
    const rows = specs
      .filter((s) => s.data.domain === domain)
      .map((s) => {
        const d = s.data;
        const items =
          d.domain === 'web-icons'
            ? d.assets.map((a) => `${a.filename} ${a.sizes.map(size).join('/')}`)
            : d.formats.map((f) => {
                const dims = 'canvas' in f ? f.canvas : f.dimensions;
                return `${f.id} ${size(dims)}`;
              });
        return `| [${d.title}](docs/${s.folder}/${s.basename}.md) | ${items.join(', ')} | ${d.last_verified} |`;
      });
    return [`## ${DOMAIN_TITLES[domain]}`, '', '| Platform | Formats | Verified |', '|---|---|---|', ...rows].join('\n');
  });
  const presetFiles = files.filter((f) => f.startsWith('presets/') && !/presets\/(ffmpeg|images)\//.test(f));
  const counts = {
    ffmpeg: files.filter((f) => f.startsWith('presets/ffmpeg/')).length,
    images: files.filter((f) => f.startsWith('presets/images/')).length,
  };
  return `${banner('specs/**/*.json')}
# agent-media-specs index

Media specs for AI agents and developers. Each linked doc is compact and safe to reference from \`AGENTS.md\`, \`CLAUDE.md\`, \`GEMINI.md\` or Cursor rules. Repository: ${REPO_URL}

${sections.join('\n\n')}

## Presets

- \`presets/ffmpeg/<platform>-<format>.sh\` (${counts.ffmpeg} scripts)
- \`presets/images/<platform>-<format>.sh\` (${counts.images} scripts)
${presetFiles.map((f) => `- \`${f}\``).join('\n')}
`;
}

