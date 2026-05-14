export type CityKey = "muscat" | "salalah";

export type ReadinessPillars = {
  physicalActivity: number; // 0-100
  facilityAvailability: number;
  publicHealth: number;
  femaleParticipation: number;
  sportsEmployment: number;
  serviceAccess: number;
};

export type CitySnapshot = {
  id: CityKey;
  nameAr: string;
  youthPopulation: number;
  sportsParticipationRate: number; // %
  obesityRate: number; // %
  unemploymentRate: number; // %
  facilityCoveragePer10k: number;
  facilitiesCount: number;
  readinessIndex: number; // 0-100 composite
  pillars: ReadinessPillars;
};

export type TimeSeriesPoint = {
  year: string;
  muscat: number;
  salalah: number;
};

/** صف محافظة عُمانية في العرض الإقليمي (معروض بنفس نموذج المؤشر؛ ليس نشراً رسمياً). */
export type OmanGovernorateRow = {
  id: string;
  nameAr: string;
  /** سياق إداري، مثال: محافظة */
  scopeAr: string;
  readinessIndex: number;
  participation: number;
  obesity: number;
  unemployment: number;
  facilityCoveragePer10k: number;
  lat?: number;
  lng?: number;
};
