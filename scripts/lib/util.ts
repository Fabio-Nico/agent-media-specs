import type { SafeZone, Size } from './types.ts';

/** Parses "9:16" or "1.91:1" into a numeric width/height ratio. */
export function parseRatio(ratio: string): number {
  const [w, h] = ratio.split(':').map(Number);
  return w / h;
}

/** True when two ratios differ by less than `tolerance` (relative). */
export function ratiosMatch(a: number, b: number, tolerance = 0.01): boolean {
  return Math.abs(a - b) / b < tolerance;
}

export function pct(part: number, whole: number): string {
  return `${round((part / whole) * 100, 1)}%`;
}

export function round(value: number, digits = 2): number {
  const factor = 10 ** digits;
  return Math.round(value * factor) / factor;
}

export function size(s: Size): string {
  return `${s.width}x${s.height}`;
}

/** Safe area rectangle derived from insets. */
export function safeRect(zone: SafeZone): { x: number; y: number; width: number; height: number } {
  const { reference, insets_px: i } = zone;
  return {
    x: i.left,
    y: i.top,
    width: reference.width - i.left - i.right,
    height: reference.height - i.top - i.bottom,
  };
}

export function formatDuration(seconds: number): string {
  if (seconds < 60) return `${round(seconds)} s`;
  if (seconds < 3600) {
    const m = Math.floor(seconds / 60);
    const s = round(seconds % 60);
    return s ? `${m} min ${s} s` : `${m} min`;
  }
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  return m ? `${h} h ${m} min` : `${h} h`;
}

export function formatMb(mb: number): string {
  return mb >= 1024 ? `${round(mb / 1024)} GB` : `${round(mb)} MB`;
}

export function today(): string {
  return new Date().toISOString().slice(0, 10);
}
