// Cross-field rules that JSON Schema cannot express.

import type { Issue } from './validator.ts';
import type { Dimensions, LoadedSpec, SafeZone, Size, SocialImageFormat, VideoFormat, IconAsset } from './types.ts';
import { parseRatio, ratiosMatch, today } from './util.ts';

export function checkConsistency(specs: LoadedSpec[]): Issue[] {
  const issues: Issue[] = [];
  for (const spec of specs) {
    const add = (path: string, message: string): void => {
      issues.push({ path: `${spec.file}${path ? ` ${path}` : ''}`, message });
    };
    checkHeader(spec, add);
    const data = spec.data;
    if (data.domain === 'video') data.formats.forEach((f, i) => checkVideo(f, `/formats/${i}`, add));
    if (data.domain === 'social-images') data.formats.forEach((f, i) => checkImage(f, `/formats/${i}`, add));
    if (data.domain === 'web-icons') data.assets.forEach((a, i) => checkIcon(a, `/assets/${i}`, add));
    checkNotes(data, '', add);
  }
  return issues;
}

type Add = (path: string, message: string) => void;

/** Notes are rendered as Markdown; a bare <tag> would be swallowed as HTML on GitHub. */
function checkNotes(node: unknown, path: string, add: Add): void {
  if (Array.isArray(node)) {
    node.forEach((item, i) => checkNotes(item, `${path}/${i}`, add));
    return;
  }
  if (typeof node !== 'object' || node === null) return;
  for (const [key, value] of Object.entries(node)) {
    if (key === 'notes' && Array.isArray(value)) {
      value.forEach((note, i) => {
        if (typeof note === 'string' && /<[a-zA-Z][^>]*>/.test(note.replace(/`[^`]*`/g, ''))) {
          add(`${path}/notes/${i}`, 'wrap <placeholders> or HTML in backticks');
        }
      });
    } else {
      checkNotes(value, `${path}/${key}`, add);
    }
  }
}

function checkHeader(spec: LoadedSpec, add: Add): void {
  const { data } = spec;
  if (data.domain !== spec.folder) add('/domain', `"${data.domain}" does not match folder "${spec.folder}"`);
  if (data.platform !== spec.basename) add('/platform', `"${data.platform}" does not match file name "${spec.basename}"`);

  const now = today();
  if (data.last_verified > now) add('/last_verified', 'date is in the future');

  const sourceIds = new Set<string>();
  data.sources.forEach((source, i) => {
    if (sourceIds.has(source.id)) add(`/sources/${i}/id`, `duplicate source id "${source.id}"`);
    sourceIds.add(source.id);
    if (source.accessed > now) add(`/sources/${i}/accessed`, 'date is in the future');
  });

  const items: { id: string; source_ids: string[] }[] = data.domain === 'web-icons' ? data.assets : data.formats;
  const listName = data.domain === 'web-icons' ? 'assets' : 'formats';
  const itemIds = new Set<string>();
  const used = new Set<string>();
  items.forEach((item, i) => {
    if (itemIds.has(item.id)) add(`/${listName}/${i}/id`, `duplicate id "${item.id}"`);
    itemIds.add(item.id);
    for (const ref of item.source_ids) {
      used.add(ref);
      if (!sourceIds.has(ref)) add(`/${listName}/${i}/source_ids`, `unknown source id "${ref}"`);
    }
  });
  for (const id of sourceIds) {
    if (!used.has(id)) add('/sources', `source "${id}" is not referenced by any item`);
  }
}

function checkDimensions(d: Dimensions, path: string, add: Add): void {
  if (!ratiosMatch(d.width / d.height, parseRatio(d.aspect_ratio))) {
    add(path, `${d.width}x${d.height} does not match aspect ratio ${d.aspect_ratio}`);
  }
}

function checkAccepted(d: Dimensions, accepted: string[] | undefined, path: string, add: Add): void {
  if (!accepted || accepted.length === 0) return;
  const ratio = d.width / d.height;
  if (!accepted.some((r) => ratiosMatch(ratio, parseRatio(r)))) {
    add(path, `aspect ratio ${d.aspect_ratio} is not in accepted_aspect_ratios`);
  }
}

function checkSizeRange(d: Size, min: Size | undefined, max: Size | undefined, path: string, add: Add): void {
  if (min && (d.width < min.width || d.height < min.height)) add(path, 'is smaller than limits.min_size');
  if (max && (d.width > max.width || d.height > max.height)) add(path, 'is larger than limits.max_size');
}

function checkSafeZone(zone: SafeZone | undefined, frame: Size, path: string, add: Add): void {
  if (!zone) return;
  const { reference: ref, insets_px: i } = zone;
  if (!ratiosMatch(ref.width / ref.height, frame.width / frame.height)) {
    add(`${path}/reference`, 'aspect ratio differs from the format frame');
  }
  if (i.left + i.right >= ref.width) add(`${path}/insets_px`, 'left + right insets leave no safe width');
  if (i.top + i.bottom >= ref.height) add(`${path}/insets_px`, 'top + bottom insets leave no safe height');
  zone.avoid_regions?.forEach((r, n) => {
    if (r.x + r.width > ref.width || r.y + r.height > ref.height) {
      add(`${path}/avoid_regions/${n}`, `region "${r.label}" extends beyond the reference frame`);
    }
  });
}

function checkVideo(f: VideoFormat, path: string, add: Add): void {
  const { limits: l, export: e } = f;
  const v = e.video;
  const a = e.audio;
  const rc = v.rate_control;

  checkDimensions(f.canvas, `${path}/canvas`, add);
  checkAccepted(f.canvas, l.accepted_aspect_ratios, `${path}/canvas`, add);
  checkSizeRange(f.canvas, l.min_size, l.max_size, `${path}/canvas`, add);
  checkSafeZone(f.safe_zone, f.canvas, `${path}/safe_zone`, add);

  if (l.min_duration_s !== undefined && l.max_duration_s !== undefined && l.min_duration_s > l.max_duration_s) {
    add(`${path}/limits`, 'min_duration_s is greater than max_duration_s');
  }
  if (l.min_fps !== undefined && v.fps < l.min_fps) add(`${path}/export/video/fps`, 'is below limits.min_fps');
  if (l.max_fps !== undefined && v.fps > l.max_fps) add(`${path}/export/video/fps`, 'is above limits.max_fps');
  if (l.accepted_containers && !l.accepted_containers.includes(e.container)) {
    add(`${path}/export/container`, 'is not in limits.accepted_containers');
  }

  const live = f.delivery === 'live';
  if (live !== (e.container === 'flv')) add(`${path}/export/container`, 'flv is required for, and only allowed with, delivery "live"');
  if (live && rc.mode !== 'cbr') add(`${path}/export/video/rate_control/mode`, 'live delivery requires cbr');
  if (live && e.faststart) add(`${path}/export/faststart`, 'does not apply to live delivery');
  if (e.container === 'flv' && (v.codec !== 'h264' || a.codec !== 'aac')) {
    add(`${path}/export`, 'FLV/RTMP presets support h264 + aac only');
  }

  if (e.container === 'webm') {
    if (v.codec !== 'vp9' && v.codec !== 'av1') add(`${path}/export/video/codec`, 'WebM requires vp9 or av1');
    if (a.codec !== 'opus') add(`${path}/export/audio/codec`, 'WebM requires opus');
    if (e.faststart) add(`${path}/export/faststart`, 'only applies to MP4/MOV');
  }
  if (a.codec === 'opus' && a.sample_rate_hz !== 48000) add(`${path}/export/audio/sample_rate_hz`, 'Opus requires 48000');

  if (v.codec === 'h264') {
    if (v.pixel_format !== 'yuv420p') add(`${path}/export/video/pixel_format`, 'generated H.264 presets support yuv420p only');
    if (v.profile === 'main10') add(`${path}/export/video/profile`, 'main10 is not an H.264 profile');
  }
  if (v.codec === 'hevc' && v.profile && v.profile !== 'main' && v.profile !== 'main10') {
    add(`${path}/export/video/profile`, 'HEVC profile must be main or main10');
  }
  if ((v.codec === 'vp9' || v.codec === 'av1') && (v.profile || v.level)) {
    add(`${path}/export/video`, 'profile/level are only generated for h264 and hevc');
  }

  if (rc.mode === 'crf' && rc.crf === undefined) add(`${path}/export/video/rate_control`, 'mode "crf" requires crf');
  if (rc.mode !== 'crf' && rc.target_kbps === undefined) {
    add(`${path}/export/video/rate_control`, `mode "${rc.mode}" requires target_kbps`);
  }
  if (rc.mode === 'crf' && rc.target_kbps !== undefined) {
    add(`${path}/export/video/rate_control`, 'target_kbps is ignored in crf mode; use max_kbps to cap');
  }
  if ((rc.max_kbps === undefined) !== (rc.bufsize_kbps === undefined) && rc.mode !== 'cbr') {
    add(`${path}/export/video/rate_control`, 'max_kbps and bufsize_kbps must be set together');
  }
  if (rc.mode === 'cbr' && rc.bufsize_kbps === undefined) {
    add(`${path}/export/video/rate_control`, 'mode "cbr" requires bufsize_kbps');
  }
  if (rc.target_kbps !== undefined && rc.max_kbps !== undefined && rc.target_kbps > rc.max_kbps) {
    add(`${path}/export/video/rate_control`, 'target_kbps is greater than max_kbps');
  }
}

function checkImage(f: SocialImageFormat, path: string, add: Add): void {
  checkDimensions(f.dimensions, `${path}/dimensions`, add);
  checkAccepted(f.dimensions, f.limits?.accepted_aspect_ratios, `${path}/dimensions`, add);
  checkSizeRange(f.dimensions, f.limits?.min_size, f.limits?.max_size, `${path}/dimensions`, add);
  checkSafeZone(f.safe_zone, f.dimensions, `${path}/safe_zone`, add);
  f.variants?.forEach((v, i) => {
    if (!ratiosMatch(v.width / v.height, f.dimensions.width / f.dimensions.height)) {
      add(`${path}/variants/${i}`, 'aspect ratio differs from dimensions');
    }
    if (v.width === f.dimensions.width && v.height === f.dimensions.height) {
      add(`${path}/variants/${i}`, 'duplicates dimensions');
    }
  });

  const accepted = f.limits?.accepted_formats;
  if (accepted && !accepted.includes(f.export.format)) {
    add(`${path}/export/format`, 'is not in limits.accepted_formats');
  }
  const fallback = f.export.fallback_format;
  if (fallback && f.export.format !== 'webp' && f.export.format !== 'avif') {
    add(`${path}/export/fallback_format`, 'only makes sense when format is webp or avif');
  }
  if (f.export.format === 'png' && f.export.quality !== undefined) {
    add(`${path}/export/quality`, 'PNG is lossless; remove quality');
  }
  if (f.export.format !== 'png' && f.export.quality === undefined) {
    add(`${path}/export/quality`, 'lossy formats require quality');
  }
  if (f.meta_tags && f.kind !== 'share-preview') add(`${path}/meta_tags`, 'only allowed on kind "share-preview"');
  if (f.carousel) {
    const { min_items: min, max_items: max } = f.carousel;
    if (min !== undefined && max !== undefined && min > max) add(`${path}/carousel`, 'min_items is greater than max_items');
  }
}

const EXTENSIONS: Record<IconAsset['format'], string> = { ico: '.ico', svg: '.svg', png: '.png' };
const MIME: Record<IconAsset['format'], string> = { ico: 'image/x-icon', svg: 'image/svg+xml', png: 'image/png' };

function checkIcon(a: IconAsset, path: string, add: Add): void {
  if (!a.filename.endsWith(EXTENSIONS[a.format])) add(`${path}/filename`, `must end with ${EXTENSIONS[a.format]}`);
  a.sizes.forEach((s, i) => {
    if (s.width !== s.height) add(`${path}/sizes/${i}`, 'icons must be square');
  });
  if (a.format !== 'ico' && a.sizes.length > 1) add(`${path}/sizes`, 'only .ico files may contain several sizes');

  if (a.delivery === 'html-link' && !a.link) add(`${path}/link`, 'required when delivery is "html-link"');
  if (a.delivery !== 'html-link' && a.link) add(`${path}/link`, 'only allowed when delivery is "html-link"');
  if (a.delivery === 'manifest' && !a.manifest_purpose) add(`${path}/manifest_purpose`, 'required when delivery is "manifest"');
  if (a.delivery !== 'manifest' && a.manifest_purpose) add(`${path}/manifest_purpose`, 'only allowed when delivery is "manifest"');
  if (a.manifest_purpose === 'maskable' && a.safe_area_pct === undefined) {
    add(`${path}/safe_area_pct`, 'required for maskable icons');
  }
  if (a.manifest_purpose === 'maskable' && a.background !== 'opaque') {
    add(`${path}/background`, 'maskable icons must be opaque');
  }

  if (a.link) {
    if (a.link.href !== `/${a.filename}`) add(`${path}/link/href`, `must be "/${a.filename}"`);
    if (a.link.type && a.link.type !== MIME[a.format]) add(`${path}/link/type`, `must be "${MIME[a.format]}"`);
    if (a.link.sizes && a.link.sizes !== 'any') {
      const expected = a.sizes.map((s) => `${s.width}x${s.height}`).join(' ');
      if (a.link.sizes !== expected) add(`${path}/link/sizes`, `must be "${expected}"`);
    }
  }
}
