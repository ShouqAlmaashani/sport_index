import "server-only";

import mockBundle from "@/data/oman-open-data-mock.json";
import type {
  OmanDatasetLoadResult,
  OmanOpenDataBundle,
  OmanNormalizedCube,
} from "@/types/oman-open-data";
import { fetchOmanOpenDataBundle } from "@/lib/oman-open-data/fetch";
import { normalizeOmanOpenDataBundle } from "@/lib/oman-open-data/transform";
import { resolveRegionHint, summarizeRegionGapLatest } from "@/lib/oman-open-data/regions";

export type OmanOpenDataClientSummary = {
  ok: boolean;
  source: "live" | "mock" | "none";
  error?: string;
  datasetTitle?: string;
  updatedAt?: string;
  latestDate?: string;
  regionsCompared?: { a: string; b: string };
  /** أبرز فجوات في آخر سنة */
  topGaps?: { columnId: string; label: string; delta: number }[];
};

function normalizeOrThrow(bundle: OmanOpenDataBundle): OmanNormalizedCube {
  const n = normalizeOmanOpenDataBundle(bundle);
  if (!n.ok) throw new Error(n.error);
  return n.cube;
}

/**
 * يحاول الجلب الحي من `OMAN_OPEN_DATA_URL` ثم يرجع إلى JSON المحلي عند أي فشل.
 * **لا يرمي** — اللوحة تبقى تعمل حتى عند تعطل الواجهة.
 */
export async function loadOmanOpenDataset(): Promise<OmanDatasetLoadResult> {
  const url = process.env.OMAN_OPEN_DATA_URL?.trim();

  if (url) {
    try {
      const bundle = await fetchOmanOpenDataBundle(url);
      const cube = normalizeOrThrow(bundle);
      return { ok: true, source: "live", bundle, cube };
    } catch {
      // fallback to mock
    }
  }

  try {
    const bundle = mockBundle as unknown as OmanOpenDataBundle;
    const cube = normalizeOrThrow(bundle);
    return { ok: true, source: "mock", bundle, cube };
  } catch (e) {
    const msg = e instanceof Error ? e.message : "mock normalization failed";
    return { ok: false, source: "none", error: msg, bundle: null, cube: null };
  }
}

export function buildOmanDataPreview(result: OmanDatasetLoadResult): OmanOpenDataClientSummary {
  if (!result.ok || !result.cube) {
    return {
      ok: false,
      source: result.source,
      error: result.error,
    };
  }

  const cube = result.cube;
  const a =
    resolveRegionHint(cube, "muscat") ??
    resolveRegionHint(cube, "مسقط") ??
    cube.regionIds[0];
  const b =
    resolveRegionHint(cube, "salalah") ??
    resolveRegionHint(cube, "صلالة") ??
    resolveRegionHint(cube, "dhofar") ??
    cube.regionIds[1] ??
    cube.regionIds[0];

  const gaps = summarizeRegionGapLatest(cube, a, b)
    .filter((g) => g.delta != null && Number.isFinite(g.delta))
    .map((g) => ({ columnId: g.columnId, label: g.label, delta: g.delta as number }))
    .slice(0, 4);

  return {
    ok: true,
    source: result.source,
    datasetTitle: cube.meta?.title ?? result.bundle.meta?.title,
    updatedAt: cube.meta?.updatedAt,
    latestDate: cube.dates.at(-1),
    regionsCompared: { a, b },
    topGaps: gaps,
  };
}
