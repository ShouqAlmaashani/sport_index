import raw from "./gulf-youth-readiness.json";
import type { CitySnapshot, OmanGovernorateRow, TimeSeriesPoint } from "@/types/analytics";

type RawData = {
  cities: { muscat: CitySnapshot; salalah: CitySnapshot };
  series: Record<string, TimeSeriesPoint[]>;
  regional: OmanGovernorateRow[];
  forecasts: Record<string, TimeSeriesPoint[]>;
  meta: { titleAr: string; sourceNoteAr: string; lastUpdated: string };
};

const data = raw as RawData;

export function getReadinessDataset() {
  return data;
}

export function getMuscatSalalah() {
  return [data.cities.muscat, data.cities.salalah] as const;
}
