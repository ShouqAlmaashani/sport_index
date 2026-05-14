import type { TimeSeriesPoint } from "@/types/analytics";

export function lastDelta(series: TimeSeriesPoint[], field: "muscat" | "salalah"): number {
  if (series.length < 2) return 0;
  const a = series[series.length - 1][field];
  const b = series[series.length - 2][field];
  return a - b;
}

export function weightedNationalSeries(
  series: TimeSeriesPoint[],
  wMuscat: number,
  wSalalah: number
): number[] {
  return series.map((p) => p.muscat * wMuscat + p.salalah * wSalalah);
}

export function sparklineFromSeries(
  series: TimeSeriesPoint[],
  field: "muscat" | "salalah" | "weighted",
  wMuscat?: number,
  wSalalah?: number
): number[] {
  if (field === "weighted" && wMuscat != null && wSalalah != null) {
    return weightedNationalSeries(series, wMuscat, wSalalah);
  }
  return series.map((p) => p[field as "muscat" | "salalah"]);
}

export function pearsonCorrelation(xs: number[], ys: number[]): number {
  const n = Math.min(xs.length, ys.length);
  if (n < 3) return 0;
  const a = xs.slice(0, n);
  const b = ys.slice(0, n);
  const mx = a.reduce((s, v) => s + v, 0) / n;
  const my = b.reduce((s, v) => s + v, 0) / n;
  let num = 0;
  let dx = 0;
  let dy = 0;
  for (let i = 0; i < n; i++) {
    const vx = a[i] - mx;
    const vy = b[i] - my;
    num += vx * vy;
    dx += vx * vx;
    dy += vy * vy;
  }
  const den = Math.sqrt(dx) * Math.sqrt(dy);
  return den === 0 ? 0 : num / den;
}

export function weightedLastDelta(
  series: TimeSeriesPoint[],
  wMuscat: number,
  wSalalah: number
): number {
  if (series.length < 2) return 0;
  const last = series[series.length - 1];
  const prev = series[series.length - 2];
  const l = last.muscat * wMuscat + last.salalah * wSalalah;
  const p = prev.muscat * wMuscat + prev.salalah * wSalalah;
  return l - p;
}
