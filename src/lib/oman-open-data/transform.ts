import type {
  OmanDimension,
  OmanNormalizedCube,
  OmanOpenDataBundle,
  OmanOpenDataMeta,
} from "@/types/oman-open-data";

export type NormalizeResult =
  | { ok: true; cube: OmanNormalizedCube }
  | { ok: false; error: string };

function findRegionDimension(
  bundle: OmanOpenDataBundle
): { ok: true; dim: OmanDimension } | { ok: false; error: string } {
  const dim = bundle.dimensions.find((d) => d.id === bundle.regionDimensionId);
  if (!dim) return { ok: false, error: `region dimension not found: ${bundle.regionDimensionId}` };
  if (!dim.values?.length) return { ok: false, error: "region dimension has no members" };
  return { ok: true, dim };
}

/**
 * يحوّل الحزمة الخام إلى مكعب طبيعي: منطقة × عمود × تاريخ.
 */
export function normalizeOmanOpenDataBundle(bundle: OmanOpenDataBundle): NormalizeResult {
  const rd = findRegionDimension(bundle);
  if (!rd.ok) return { ok: false, error: rd.error };
  const regionMembers = rd.dim.values;
  const regionIds = regionMembers.map((m) => m.id);

  if (!bundle.dates?.length) return { ok: false, error: "dates missing" };
  if (!bundle.columns?.length) return { ok: false, error: "columns missing" };
  if (!bundle.values?.length) return { ok: false, error: "values missing" };

  if (bundle.dates.length !== bundle.values.length) {
    return {
      ok: false,
      error: `dates/values length mismatch: ${bundle.dates.length} vs ${bundle.values.length}`,
    };
  }

  const byRegion: OmanNormalizedCube["byRegion"] = {};
  for (const rid of regionIds) byRegion[rid] = {};

  for (let di = 0; di < bundle.dates.length; di++) {
    const date = bundle.dates[di];
    const row = bundle.values[di];
    if (!Array.isArray(row)) {
      return { ok: false, error: `values[${di}] is not an array` };
    }
    if (row.length !== bundle.columns.length) {
      return {
        ok: false,
        error: `values[${di}] column count mismatch: ${row.length} vs ${bundle.columns.length}`,
      };
    }
    for (let ci = 0; ci < bundle.columns.length; ci++) {
      const col = bundle.columns[ci];
      const cell = row[ci];
      if (!Array.isArray(cell)) {
        return { ok: false, error: `values[${di}][${ci}] is not an array` };
      }
      if (cell.length !== regionIds.length) {
        return {
          ok: false,
          error: `values[${di}][${ci}] region length mismatch: ${cell.length} vs ${regionIds.length}`,
        };
      }
      for (let ri = 0; ri < regionIds.length; ri++) {
        const rid = regionIds[ri];
        const v = cell[ri];
        if (!byRegion[rid][col.id]) byRegion[rid][col.id] = {};
        byRegion[rid][col.id][date] = typeof v === "number" && Number.isFinite(v) ? v : null;
      }
    }
  }

  const meta: OmanOpenDataMeta | undefined = bundle.meta;

  const cube: OmanNormalizedCube = {
    dates: [...bundle.dates],
    columns: bundle.columns.map((c) => ({ id: c.id, label: c.label, unit: c.unit })),
    regionIds,
    regionMembers: regionMembers.map((m) => ({
      id: m.id,
      label: m.label,
      aliases: m.aliases,
    })),
    byRegion,
    meta,
  };

  return { ok: true, cube };
}

/**
 * يستخرج سلسلة زمنية لمقياس واحد ومنطقة واحدة.
 */
export function extractSeries(
  cube: OmanNormalizedCube,
  regionId: string,
  columnId: string
): { date: string; value: number | null }[] {
  const col = cube.byRegion[regionId]?.[columnId];
  if (!col) return cube.dates.map((d) => ({ date: d, value: null }));
  return cube.dates.map((d) => ({ date: d, value: col[d] ?? null }));
}

/**
 * يدمج مكعبين (مثلاً عرض + تكميلي) مع أولوية للمكعب الثانوي عند وجود قيمة.
 */
export function mergeCubesPreferOverlay(
  base: OmanNormalizedCube,
  overlay: OmanNormalizedCube
): OmanNormalizedCube {
  const regionIds = Array.from(new Set([...base.regionIds, ...overlay.regionIds]));
  const dates = Array.from(new Set([...base.dates, ...overlay.dates])).sort();
  const colMap = new Map<string, { id: string; label: string; unit?: string }>();
  for (const c of base.columns) colMap.set(c.id, c);
  for (const c of overlay.columns) colMap.set(c.id, c);
  const columns = Array.from(colMap.values());

  const byRegion: OmanNormalizedCube["byRegion"] = {};
  for (const rid of regionIds) {
    byRegion[rid] = {};
    for (const col of columns) {
      byRegion[rid][col.id] = {};
      for (const d of dates) {
        const o = overlay.byRegion[rid]?.[col.id]?.[d];
        const b = base.byRegion[rid]?.[col.id]?.[d];
        byRegion[rid][col.id][d] = o ?? b ?? null;
      }
    }
  }

  const memberMap = new Map<string, OmanNormalizedCube["regionMembers"][number]>();
  for (const m of [...base.regionMembers, ...overlay.regionMembers]) {
    memberMap.set(m.id, { ...memberMap.get(m.id), ...m });
  }
  const regionMembers = regionIds.map((id) => memberMap.get(id) ?? { id });

  return {
    dates,
    columns,
    regionIds,
    regionMembers,
    byRegion,
    meta: { ...base.meta, ...overlay.meta, title: overlay.meta?.title ?? base.meta?.title },
  };
}
