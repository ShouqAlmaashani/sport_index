export type {
  OmanColumn,
  OmanDatasetLoadResult,
  OmanDatasetLoadSource,
  OmanDimension,
  OmanDimensionMember,
  OmanDimensionRole,
  OmanNormalizedCube,
  OmanOpenDataBundle,
  OmanOpenDataMeta,
  OmanRegionComparisonPoint,
} from "@/types/oman-open-data";

export { fetchOmanOpenDataBundle, OmanOpenDataHttpError } from "@/lib/oman-open-data/fetch";
export type { FetchOmanOpenDataOptions } from "@/lib/oman-open-data/fetch";
export {
  extractSeries,
  mergeCubesPreferOverlay,
  normalizeOmanOpenDataBundle,
} from "@/lib/oman-open-data/transform";
export type { NormalizeResult } from "@/lib/oman-open-data/transform";
export {
  compareRegionsForColumn,
  pickLatestValue,
  regionValueAt,
  resolveRegionHint,
  resolveRegionId,
  summarizeRegionGapLatest,
} from "@/lib/oman-open-data/regions";
export {
  buildOmanDataPreview,
  loadOmanOpenDataset,
} from "@/lib/oman-open-data/adapter";
export type { OmanOpenDataClientSummary } from "@/lib/oman-open-data/adapter";
