/**
 * نماذج مرنة لواجهات بيانات مفتوحة (مثل Oman Open Data / SDMX-like).
 * الحقول الاختيارية تدعم تباين أشكال الاستجابة الفعلية.
 */

export type OmanDimensionRole = "time" | "region" | "metric" | "attribute" | "other";

export type OmanDimensionMember = {
  id: string;
  label?: string;
  /** رموز بديلة للمطابقة (مثل مسقط / Muscat) */
  aliases?: string[];
};

export type OmanDimension = {
  id: string;
  label: string;
  role?: OmanDimensionRole;
  values: OmanDimensionMember[];
};

export type OmanColumn = {
  id: string;
  label: string;
  /** بعد يصف هذا العمود (مثلاً مؤشر) */
  dimensionId?: string;
  unit?: string;
};

export type OmanOpenDataMeta = {
  datasetId?: string;
  title?: string;
  description?: string;
  source?: string;
  updatedAt?: string;
};

/**
 * حزمة خام قريبة من شكل شائع:
 * - dates: محور الزمن
 * - values[dateIndex][columnIndex][regionMemberIndex] = قيمة رقمية
 * - regionDimensionId: يحدد أي بعد يمثل المنطقة لمؤشر values[..][..][ri]
 */
export type OmanOpenDataBundle = {
  dimensions: OmanDimension[];
  columns: OmanColumn[];
  dates: string[];
  /**
   * قيم مرتبة: لكل تاريخ، لكل عمود، لكل عضو في بعد المناطق (بنفس ترتيب dimension.values).
   */
  values: (number | null)[][][];
  regionDimensionId: string;
  /** بعد الزمن إن وُجد بشكل صريح (اختياري — غالباً يُستدل من dates) */
  timeDimensionId?: string;
  meta?: OmanOpenDataMeta;
};

/** مكعب طبيعي بعد التحويل — سهل للمقارنات والرسوم */
export type OmanNormalizedCube = {
  dates: string[];
  columns: { id: string; label: string; unit?: string }[];
  regionIds: string[];
  /** تعريفات عضو المنطقة للمطابقة المرنة */
  regionMembers: { id: string; label?: string; aliases?: string[] }[];
  /** regionId -> columnId -> date -> value */
  byRegion: Record<string, Record<string, Record<string, number | null>>>;
  meta?: OmanOpenDataMeta;
};

export type OmanDatasetLoadSource = "live" | "mock" | "none";

export type OmanDatasetLoadResult =
  | {
      ok: true;
      source: Exclude<OmanDatasetLoadSource, "none">;
      bundle: OmanOpenDataBundle;
      cube: OmanNormalizedCube;
    }
  | {
      ok: false;
      source: "none";
      error: string;
      bundle: null;
      cube: null;
    };

export type OmanRegionComparisonPoint = {
  date: string;
  columnId: string;
  aRegionId: string;
  bRegionId: string;
  valueA: number | null;
  valueB: number | null;
  delta: number | null;
};
