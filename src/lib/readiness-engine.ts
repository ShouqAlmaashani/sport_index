import type { CitySnapshot } from "@/types/analytics";

/** أوزان المعادلة الاستراتيجية المعتمدة للعرض */
export const READINESS_WEIGHTS = {
  sportsParticipation: 0.3,
  healthIndicators: 0.25,
  facilityAccessibility: 0.2,
  femaleParticipation: 0.15,
  employmentReadiness: 0.1,
} as const;

export type ReadinessLevelKey = "excellent" | "strong" | "moderate" | "critical";

export type ReadinessLevel = {
  key: ReadinessLevelKey;
  labelAr: string;
  labelEn: string;
  tone: "success" | "primary" | "warning" | "destructive";
};

const clamp = (n: number, min: number, max: number) =>
  Math.min(max, Math.max(min, n));

export function readinessLevel(score: number): ReadinessLevel {
  if (score >= 85)
    return {
      key: "excellent",
      labelAr: "ممتاز",
      labelEn: "Excellent",
      tone: "success",
    };
  if (score >= 70)
    return {
      key: "strong",
      labelAr: "قوي",
      labelEn: "Strong",
      tone: "primary",
    };
  if (score >= 55)
    return {
      key: "moderate",
      labelAr: "متوسط",
      labelEn: "Moderate",
      tone: "warning",
    };
  return {
    key: "critical",
    labelAr: "حرج",
    labelEn: "Critical",
    tone: "destructive",
  };
}

export type DimensionScores = {
  sportsParticipation: number;
  healthIndicators: number;
  facilityAccessibility: number;
  femaleParticipation: number;
  employmentReadiness: number;
};

export type WeightedContribution = {
  id: keyof typeof READINESS_WEIGHTS;
  labelAr: string;
  weightPercent: number;
  rawScore: number;
  weightedPoints: number;
};

const DIM_LABELS: Record<keyof typeof READINESS_WEIGHTS, string> = {
  sportsParticipation: "المشاركة الرياضية",
  healthIndicators: "مؤشرات الصحة",
  facilityAccessibility: "إتاحة المنشآت والوصول",
  femaleParticipation: "مشاركة الإناث",
  employmentReadiness: "جاهزية التوظيف",
};

export function computeDimensionScores(city: CitySnapshot): DimensionScores {
  const p = city.pillars;
  const participation = clamp(city.sportsParticipationRate, 0, 100);
  const healthFromObesity = clamp(100 - city.obesityRate * 2.35, 0, 100);
  const healthIndicators = clamp(
    0.55 * p.publicHealth + 0.45 * healthFromObesity,
    0,
    100
  );
  const coverageNorm = clamp((city.facilityCoveragePer10k / 5.8) * 100, 0, 100);
  const facilityAccessibility = clamp(
    0.42 * p.facilityAvailability + 0.33 * p.serviceAccess + 0.25 * coverageNorm,
    0,
    100
  );
  const femaleParticipation = clamp(p.femaleParticipation, 0, 100);
  const empFromUnemployment = clamp(100 - city.unemploymentRate * 5.8, 0, 100);
  const employmentReadiness = clamp(
    0.52 * p.sportsEmployment + 0.48 * empFromUnemployment,
    0,
    100
  );

  return {
    sportsParticipation: participation,
    healthIndicators: healthIndicators,
    facilityAccessibility,
    femaleParticipation,
    employmentReadiness,
  };
}

export function computeWeightedReadinessIndex(city: CitySnapshot): number {
  const d = computeDimensionScores(city);
  const w = READINESS_WEIGHTS;
  const score =
    w.sportsParticipation * d.sportsParticipation +
    w.healthIndicators * d.healthIndicators +
    w.facilityAccessibility * d.facilityAccessibility +
    w.femaleParticipation * d.femaleParticipation +
    w.employmentReadiness * d.employmentReadiness;
  return clamp(score, 0, 100);
}

export function contributionsFromCity(city: CitySnapshot): WeightedContribution[] {
  const d = computeDimensionScores(city);
  return (Object.keys(READINESS_WEIGHTS) as (keyof typeof READINESS_WEIGHTS)[]).map(
    (id) => {
      const w = READINESS_WEIGHTS[id];
      const raw = d[id];
      return {
        id,
        labelAr: DIM_LABELS[id],
        weightPercent: Math.round(w * 1000) / 10,
        rawScore: raw,
        weightedPoints: raw * w,
      };
    }
  );
}

export function nationalWeightedEngineIndex(
  muscat: CitySnapshot,
  salalah: CitySnapshot
): number {
  const total = muscat.youthPopulation + salalah.youthPopulation;
  return (
    computeWeightedReadinessIndex(muscat) * muscat.youthPopulation +
    computeWeightedReadinessIndex(salalah) * salalah.youthPopulation
  ) / total;
}

export function nationalDimensionScores(
  muscat: CitySnapshot,
  salalah: CitySnapshot
): DimensionScores {
  const t = muscat.youthPopulation + salalah.youthPopulation;
  const dm = computeDimensionScores(muscat);
  const ds = computeDimensionScores(salalah);
  const blend = (k: keyof DimensionScores) =>
    (dm[k] * muscat.youthPopulation + ds[k] * salalah.youthPopulation) / t;
  return {
    sportsParticipation: blend("sportsParticipation"),
    healthIndicators: blend("healthIndicators"),
    facilityAccessibility: blend("facilityAccessibility"),
    femaleParticipation: blend("femaleParticipation"),
    employmentReadiness: blend("employmentReadiness"),
  };
}

export function nationalContributions(
  muscat: CitySnapshot,
  salalah: CitySnapshot
): WeightedContribution[] {
  const d = nationalDimensionScores(muscat, salalah);
  return (Object.keys(READINESS_WEIGHTS) as (keyof typeof READINESS_WEIGHTS)[]).map(
    (id) => {
      const w = READINESS_WEIGHTS[id];
      const raw = d[id];
      return {
        id,
        labelAr: DIM_LABELS[id],
        weightPercent: Math.round(w * 1000) / 10,
        rawScore: raw,
        weightedPoints: raw * w,
      };
    }
  );
}
