import type { CitySnapshot } from "@/types/analytics";
import type { TimeSeriesPoint } from "@/types/analytics";
import { computeDimensionScores, computeWeightedReadinessIndex } from "./readiness-engine";
import { pearsonCorrelation } from "./series-helpers";

export type StrategicInsight = {
  id: string;
  titleAr: string;
  bodyAr: string;
  tagAr: "بنية" | "مشاركة" | "توازن" | "ارتباط" | "استراتيجي";
  priority: "high" | "medium" | "low";
};

function growthRate(series: TimeSeriesPoint[], field: "muscat" | "salalah"): number {
  if (series.length < 2) return 0;
  const y0 = series[0][field];
  const y1 = series[series.length - 1][field];
  if (y0 === 0) return 0;
  return ((y1 - y0) / y0) * 100;
}

export function generateStrategicInsights(input: {
  muscat: CitySnapshot;
  salalah: CitySnapshot;
  participationSeries: TimeSeriesPoint[];
  facilityAccessSeries: TimeSeriesPoint[];
}): StrategicInsight[] {
  const { muscat, salalah, participationSeries, facilityAccessSeries } = input;
  const insights: StrategicInsight[] = [];
  const dm = computeDimensionScores(muscat);
  const ds = computeDimensionScores(salalah);
  const idxM = computeWeightedReadinessIndex(muscat);
  const idxS = computeWeightedReadinessIndex(salalah);

  if (dm.facilityAccessibility - ds.facilityAccessibility >= 4) {
    insights.push({
      id: "infra-muscat",
      titleAr: "تباين في بُعد إتاحة المنشآت والوصول",
      bodyAr:
        "وفق المدخلات المعروضة، تسجّل مسقط قراءة أعلى في بُعد إتاحة المنشآت والوصول مقارنة بصلالة، بما يتوافق مع فروق محتملة في الكثافة الخدمية ضمن نطاق التحليل الحالي.",
      tagAr: "بنية",
      priority: "high",
    });
  }

  const gM = growthRate(participationSeries, "muscat");
  const gS = growthRate(participationSeries, "salalah");
  if (gS > gM + 0.35) {
    insights.push({
      id: "growth-salalah",
      titleAr: "معدل تغيّر أعلى لمشاركة الشباب في صلالة (ضمن السلسلة المعروضة)",
      bodyAr:
        "يظهر التغيّر النسبي في السلسلة الزمنية لمعدلات المشاركة ارتفاعاً في صلالة يفوق مسقط خلال الفترة المعروضة؛ يُستدل منه على حاجة متابعة دورية لقياس استدامة الاتجاه.",
      tagAr: "مشاركة",
      priority: "high",
    });
  } else if (gM >= gS) {
    insights.push({
      id: "growth-balanced",
      titleAr: "تحسّن في المشاركة في المدينتين مع فارق مستوى",
      bodyAr:
        "تشير السلسلة الزمنية إلى تحسّن في المدينتين، مع بقاء مستوى الانطلاق في مسقط أعلى؛ يُنصح بربط القراءة بمؤشرات الوصول والفئات العمرية عند توفرها.",
      tagAr: "مشاركة",
      priority: "medium",
    });
  }

  const femaleAvg = (dm.femaleParticipation + ds.femaleParticipation) / 2;
  if (femaleAvg < 62) {
    insights.push({
      id: "female-lever",
      titleAr: "بُعد مشاركة الإناث ضمن نطاق يستدعي تكامل السياسات",
      bodyAr:
        "يحمل بُعد مشاركة الإناث وزناً نسبياً في المؤشر المركّب المعروض؛ انخفاض متوسط القراءة بين المدينتين يبرز أهمية ربط البرامج بمؤشرات الوصول والأمان والتنظيم المؤسسي.",
      tagAr: "توازن",
      priority: "high",
    });
  }

  const xs = facilityAccessSeries.map((p) => p.muscat);
  const ys = participationSeries.map((p) => p.muscat);
  const r = pearsonCorrelation(xs, ys);
  if (r >= 0.82) {
    insights.push({
      id: "corr-facility-participation",
      titleAr: "ارتباط زمني قوي بين الوصول للمنشآت والمشاركة (مسقط)",
      bodyAr:
        "عند حساب معامل ارتباط بسيط بين سلسلتي الوصول والمشاركة لمسقط، تظهر قيمة مرتفعة ضمن الفترة المعروضة؛ تُستخدم كقراءة مساعدة ولا تغني عن التحقق السببي.",
      tagAr: "ارتباط",
      priority: "medium",
    });
  }

  if (idxM - idxS >= 6) {
    insights.push({
      id: "gap-cities",
      titleAr: "فارق في المؤشر المركّب بين المدينتين",
      bodyAr:
        "يبرز فارق في المؤشر المركّب المحسوب بالوزنيات المعتمدة؛ يُقترح عند صياغة التدخلات مراعاة الفروق البنيوية والسكانية وعدم اقتصار المقارنة على ترتيب مكاني.",
      tagAr: "استراتيجي",
      priority: "high",
    });
  }

  if (insights.length === 0) {
    insights.push({
      id: "default",
      titleAr: "قراءة اعتدال نسبي في الفروق المعروضة",
      bodyAr:
        "لا تظهر المدخلات الحالية تطرفاً حاداً في الفجوات ضمن القواعد المطبقة؛ يُنصح باستمرار المتابعة الدورية للمؤشرات عند تحديث البيانات.",
      tagAr: "استراتيجي",
      priority: "low",
    });
  }

  return insights.slice(0, 6);
}
