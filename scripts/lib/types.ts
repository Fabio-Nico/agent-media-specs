// Type mirrors of the JSON Schemas in /schemas. Keep both in sync.

export interface Size {
  width: number;
  height: number;
}

export interface Dimensions extends Size {
  aspect_ratio: string;
}

export interface Source {
  id: string;
  title: string;
  url: string;
  kind: 'official' | 'help-center' | 'empirical' | 'community';
  accessed: string;
}

export interface Insets {
  top: number;
  right: number;
  bottom: number;
  left: number;
}

export interface Region {
  label: string;
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface SafeZone {
  reference: Size;
  insets_px: Insets;
  avoid_regions?: Region[];
  basis?: 'official' | 'empirical' | 'convention';
  notes?: string[];
}

interface SpecHeader {
  $schema?: string;
  spec_version: 1;
  platform: string;
  title: string;
  last_verified: string;
  sources: Source[];
  notes?: string[];
}

// ---- video ----

export type VideoContainer = 'mp4' | 'mov' | 'webm' | 'flv';

export interface RateControl {
  mode: 'crf' | 'vbr' | 'cbr';
  crf?: number;
  target_kbps?: number;
  max_kbps?: number;
  bufsize_kbps?: number;
}

export interface VideoStream {
  codec: 'h264' | 'hevc' | 'vp9' | 'av1';
  profile?: 'baseline' | 'main' | 'high' | 'main10';
  level?: string;
  pixel_format: 'yuv420p' | 'yuv420p10le';
  color?: 'bt709' | 'bt2020';
  fps: number;
  gop_seconds?: number;
  rate_control: RateControl;
}

export interface Loudness {
  integrated_lufs: number;
  true_peak_dbtp: number;
  lra_lu?: number;
  basis: 'official' | 'observed-normalization' | 'convention';
}

export interface AudioStream {
  codec: 'aac' | 'opus';
  sample_rate_hz: 44100 | 48000;
  channels: 1 | 2;
  bitrate_kbps: number;
  loudness: Loudness;
}

export interface VideoLimits {
  accepted_aspect_ratios?: string[];
  min_size?: Size;
  max_size?: Size;
  min_duration_s?: number;
  max_duration_s?: number;
  max_file_size_mb?: number;
  min_fps?: number;
  max_fps?: number;
  accepted_containers?: VideoContainer[];
}

export interface VideoFormat {
  id: string;
  name: string;
  delivery?: 'upload' | 'live';
  canvas: Dimensions;
  limits: VideoLimits;
  export: {
    container: VideoContainer;
    faststart?: boolean;
    video: VideoStream;
    audio: AudioStream;
  };
  safe_zone?: SafeZone;
  ffmpeg_extra_args?: string[];
  source_ids: string[];
  notes?: string[];
}

export interface VideoSpec extends SpecHeader {
  domain: 'video';
  formats: VideoFormat[];
}

// ---- social-images ----

export type ImageFormat = 'jpg' | 'png' | 'webp' | 'avif' | 'gif' | 'heic' | 'svg';
export type ExportImageFormat = 'jpg' | 'png' | 'webp' | 'avif';

export interface MetaTag {
  attribute: 'property' | 'name';
  key: string;
  value: string;
}

export interface SocialImageFormat {
  id: string;
  name: string;
  kind:
    | 'feed-post'
    | 'carousel-item'
    | 'story'
    | 'profile-photo'
    | 'cover'
    | 'banner'
    | 'thumbnail'
    | 'share-preview'
    | 'emote'
    | 'badge'
    | 'panel';
  dimensions: Dimensions;
  variants?: Size[];
  limits?: {
    accepted_aspect_ratios?: string[];
    min_size?: Size;
    max_size?: Size;
    max_file_size_mb?: number;
    accepted_formats?: ImageFormat[];
  };
  export: {
    format: ExportImageFormat;
    fallback_format?: 'jpg' | 'png';
    quality?: number;
    color_space: 'srgb' | 'display-p3';
    strip_metadata?: boolean;
  };
  display_crops?: { context: string; aspect_ratio: string; size?: Size }[];
  carousel?: { min_items?: number; max_items?: number; uniform_aspect_ratio?: boolean };
  meta_tags?: MetaTag[];
  safe_zone?: SafeZone;
  source_ids: string[];
  notes?: string[];
}

export interface SocialImageSpec extends SpecHeader {
  domain: 'social-images';
  formats: SocialImageFormat[];
}

// ---- web-icons ----

export interface IconAsset {
  id: string;
  filename: string;
  format: 'ico' | 'svg' | 'png';
  sizes: Size[];
  requirement: 'required' | 'recommended' | 'optional';
  delivery: 'html-link' | 'manifest' | 'root-implicit';
  link?: { rel: 'icon' | 'apple-touch-icon'; href: string; type?: string; sizes?: string };
  manifest_purpose?: 'any' | 'maskable' | 'monochrome';
  background: 'transparent' | 'opaque';
  safe_area_pct?: number;
  source_ids: string[];
  notes?: string[];
}

export interface WebIconSpec extends SpecHeader {
  domain: 'web-icons';
  assets: IconAsset[];
}

// ---- loaded files ----

export type Spec = VideoSpec | SocialImageSpec | WebIconSpec;
export type Domain = Spec['domain'];

export const DOMAINS: readonly Domain[] = ['video', 'social-images', 'web-icons'];

export const DOMAIN_TITLES: Record<Domain, string> = {
  video: 'Video',
  'social-images': 'Social images',
  'web-icons': 'Web icons',
};

export interface LoadedSpec {
  /** Repository-relative path, POSIX separators. */
  file: string;
  folder: string;
  basename: string;
  data: Spec;
}
