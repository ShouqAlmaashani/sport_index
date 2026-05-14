import type { OmanNormalizedCube, OmanRegionComparisonPoint } from "@/types/oman-open-data";

export function regionValueAt(
  cube: OmanNormalizedCube,
  regionId: string,
  columnId: string,
  date: string
): number | null {
  return cube.byRegion[regionId]?.[columnId]?.[date] ?? null;
}

export function pickLatestValue(
  cube: OmanNormalizedCube,
  regionId: string,
  columnId: string
): { date: string; value: number | null } | null {
  for (let i = cube.dates.length - 1; i >= 0; i--) {
    const d = cube.dates[i];
    const v = regionValueAt(cube, regionId, columnId, d);
    if (v != null) return { date: d, value: v };
  }
  return null;
}

/**
 * مقارنة بين منطقتين لعمود واحد عبر كل التواريخ المتاحة في المكعب.
 */
export function compareRegionsForColumn(
  cube: OmanNormalizedCube,
  columnId: string,
  regionA: string,
  regionB: string
): OmanRegionComparisonPoint[] {
  return cube.dates.map((date) => {
    const valueA = regionValueAt(cube, regionA, columnId, date);
    const valueB = regionValueAt(cube, regionB, columnId, date);
    const delta =
      valueA != null && valueB != null ? valueA - valueB : null;
    return {
      date,
      columnId,
      aRegionId: regionA,
      bRegionId: regionB,
      valueA,
      valueB,
      delta,
    };
  });
}

/**
 * ملخص سريع: آخر سنة، فرق بين منطقتين لكل الأعمدة الرقمية.
 */
export function summarizeRegionGapLatest(
  cube: OmanNormalizedCube,
  regionA: string,
  regionB: string
): { columnId: string; label: string; delta: number | null }[] {
  if (!cube.dates.length) return [];
  const lastDate = cube.dates[cube.dates.length - 1];
  return cube.columns.map((c) => {
    const va = regionValueAt(cube, regionA, c.id, lastDate);
    const vb = regionValueAt(cube, regionB, c.id, lastDate);
    return {
      columnId: c.id,
      label: c.label,
      delta: va != null && vb != null ? va - vb : null,
    };
  });
}

/**
 * يطابق معرف منطقة بمرونة (مسقط / muscat / aliases).
 */
export function resolveRegionHint(cube: OmanNormalizedCube, hint: string): string | null {
  const h = hint.trim().toLowerCase();
  const byId = cube.regionIds.find((id) => id.toLowerCase() === h);
  if (byId) return byId;
  for (const m of cube.regionMembers) {
    if (m.label && m.label.toLowerCase() === h) return m.id;
    for (const a of m.aliases ?? []) {
      if (a.toLowerCase() === h) return m.id;
    }
  }
  return null;
}

/** @deprecated استخدم resolveRegionHint */
export function resolveRegionId(cube: OmanNormalizedCube, hint: string): string | null {
  return resolveRegionHint(cube, hint);
}
