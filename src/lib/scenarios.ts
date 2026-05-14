import type { CitySnapshot } from "@/types/analytics";

export type ScenarioKey =
  | "facilities20"
  | "youthParticipation"
  | "femaleParticipation"
  | "access";

export type ScenarioResult = {
  titleAr: string;
  descriptionAr: string;
  deltaReadiness: number;
  deltaParticipation: number;
  deltaObesity: number;
};

const clamp = (n: number, min: number, max: number) =>
  Math.min(max, Math.max(min, n));

export function applyScenario(
  base: { muscat: CitySnapshot; salalah: CitySnapshot },
  key: ScenarioKey
): ScenarioResult {
  const m = base.muscat.readinessIndex;
  const s = base.salalah.readinessIndex;
  const avg = (m + s) / 2;

  switch (key) {
    case "facilities20":
      return {
        titleAr: "سيناريو: زيادة المنشآت الرياضية بنسبة ٢٠٪",
        descriptionAr:
          "افتراض زيادة تغطية المنشآت يرتبط عادة بتحسين مؤشرات الوصول؛ يُفترض أن ينعكس ذلك تدريجياً على معدلات المشاركة في السلاسل المعتمدة.",
        deltaReadiness: clamp(avg * 0.045, 2.2, 4.1),
        deltaParticipation: clamp(avg * 0.028, 1.4, 3.0),
        deltaObesity: -clamp(avg * 0.012, 0.6, 1.4),
      };
    case "youthParticipation":
      return {
        titleAr: "سيناريو: ارتفاع مشاركة الشباب",
        descriptionAr:
          "افتراض ارتفاع مشاركة الشباب يُمثَّل هنا كمسار سياسي يتصل ببرامج المدارس والأحياء وقياسات النشاط المنتظم وفق تعريفات المؤشر.",
        deltaReadiness: clamp(avg * 0.052, 2.6, 4.8),
        deltaParticipation: clamp(avg * 0.04, 2.0, 4.2),
        deltaObesity: -clamp(avg * 0.018, 0.9, 2.0),
      };
    case "femaleParticipation":
      return {
        titleAr: "سيناريو: ارتفاع مشاركة الإناث",
        descriptionAr:
          "افتراض تحسين مشاركة الإناث يُقرأ في ضوء مؤشرات الوصول والأمان التنظيمي؛ يُتوقع أن ينعكس على التوازن بين الفئات وعلى القيمة المركّبة المعروضة.",
        deltaReadiness: clamp(avg * 0.048, 2.4, 4.4),
        deltaParticipation: clamp(avg * 0.032, 1.6, 3.4),
        deltaObesity: -clamp(avg * 0.01, 0.5, 1.2),
      };
    case "access":
      return {
        titleAr: "سيناريو: تحسين الوصول للمرافق الرياضية",
        descriptionAr:
          "افتراض تحسين الوصول يشمل تدخلات تشغيلية (مواصلات، جداول، تسعير مجتمعي) تقلل حواجز المسافة والتكلفة؛ الأثر المعروض تقديري للمقارنة بين المسارات.",
        deltaReadiness: clamp(avg * 0.041, 2.0, 3.7),
        deltaParticipation: clamp(avg * 0.026, 1.3, 2.8),
        deltaObesity: -clamp(avg * 0.014, 0.7, 1.6),
      };
    default:
      return {
        titleAr: "",
        descriptionAr: "",
        deltaReadiness: 0,
        deltaParticipation: 0,
        deltaObesity: 0,
      };
  }
}
