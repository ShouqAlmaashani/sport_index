import type { CitySnapshot } from "@/types/analytics";
import {
  computeDimensionScores,
  computeWeightedReadinessIndex,
  nationalWeightedEngineIndex,
} from "./readiness-engine";

export type Urgency = "urgent" | "high" | "medium";
export type Rag = "green" | "yellow" | "red";

export type DecisionAction = {
  id: string;
  titleAr: string;
  detailAr: string;
  urgency: Urgency;
  rag: Rag;
  impactAr: string;
};

export type PriorityRegion = {
  cityKey: "muscat" | "salalah";
  nameAr: string;
  rag: Rag;
  rationaleAr: string;
  score: number;
};

export type InvestmentSignal = {
  labelAr: string;
  valueAr: string;
  rag: Rag;
  noteAr: string;
};

export type DecisionSupportBundle = {
  actions: DecisionAction[];
  regions: PriorityRegion[];
  investment: InvestmentSignal[];
  headlineAr: string;
};

function ragFromGap(gap: number): Rag {
  if (gap >= 10) return "red";
  if (gap >= 5) return "yellow";
  return "green";
}

export function buildDecisionSupport(input: {
  muscat: CitySnapshot;
  salalah: CitySnapshot;
}): DecisionSupportBundle {
  const { muscat, salalah } = input;
  const national = nationalWeightedEngineIndex(muscat, salalah);
  const dNation = {
    sportsParticipation:
      (computeDimensionScores(muscat).sportsParticipation * muscat.youthPopulation +
        computeDimensionScores(salalah).sportsParticipation * salalah.youthPopulation) /
      (muscat.youthPopulation + salalah.youthPopulation),
    healthIndicators:
      (computeDimensionScores(muscat).healthIndicators * muscat.youthPopulation +
        computeDimensionScores(salalah).healthIndicators * salalah.youthPopulation) /
      (muscat.youthPopulation + salalah.youthPopulation),
    facilityAccessibility:
      (computeDimensionScores(muscat).facilityAccessibility * muscat.youthPopulation +
        computeDimensionScores(salalah).facilityAccessibility * salalah.youthPopulation) /
      (muscat.youthPopulation + salalah.youthPopulation),
    femaleParticipation:
      (computeDimensionScores(muscat).femaleParticipation * muscat.youthPopulation +
        computeDimensionScores(salalah).femaleParticipation * salalah.youthPopulation) /
      (muscat.youthPopulation + salalah.youthPopulation),
    employmentReadiness:
      (computeDimensionScores(muscat).employmentReadiness * muscat.youthPopulation +
        computeDimensionScores(salalah).employmentReadiness * salalah.youthPopulation) /
      (muscat.youthPopulation + salalah.youthPopulation),
  };

  type DimKey = keyof typeof dNation;
  const dims: DimKey[] = [
    "sportsParticipation",
    "healthIndicators",
    "facilityAccessibility",
    "femaleParticipation",
    "employmentReadiness",
  ];
  const ranked = [...dims].sort((a, b) => dNation[a] - dNation[b]);
  const weakest = ranked[0];
  const second = ranked[1];

  const label: Record<DimKey, string> = {
    sportsParticipation: "رفع المشاركة المجتمعية المنتظمة",
    healthIndicators: "تكامل مؤشرات الصحة في البرامج",
    facilityAccessibility: "تحسين الوصول للمرافق والخدمات",
    femaleParticipation: "رفع مشاركة الإناث ضمن إطار مؤشرات واضحة",
    employmentReadiness: "ربط التدريب بفرص العمل في القطاع الرياضي",
  };

  const actions: DecisionAction[] = [
    {
      id: "a1",
      titleAr: `أولوية تدخل مقترحة: ${label[weakest]}`,
      detailAr:
        "اعتماد خطة تنفيذ قصيرة الأجل مع مؤشرات أداء ربعية ومتابعة بين الجهات ذات العلاقة، وفق تعريفات المؤشرات المعتمدة في اللجان المختصة.",
      urgency: national < 62 ? "urgent" : "high",
      rag: national < 65 ? "yellow" : "green",
      impactAr:
        "أثر متوقع على المؤشر المركّب (تقديري ضمن نطاق العرض): متوسط إلى مرتفع على مدى ١٢–٢٤ شهراً عند استدامة التدخل وقياسه.",
    },
    {
      id: "a2",
      titleAr: `تنسيق سياساتي: ${label[second]}`,
      detailAr:
        "دمج التدخلات ضمن حزمة تخطيط حضري وتعليمي وصحي لتقليل ازدواجية البرامج ورفع كفاءة الإنفاق الموجّه للشباب.",
      urgency: "medium",
      rag: "yellow",
      impactAr:
        "أثر تراكمي متوقع في استقرار المؤشرات عند ربطها بمخرجات قطاعية قابلة للقياس.",
    },
    {
      id: "a3",
      titleAr: "حوكمة البيانات وتوحيد التعريفات",
      detailAr:
        "توحيد تعريفات المؤشرات ودورية النشر والمسؤوليات، بما يضمن اتساق القراءات بين الجهات المعنية.",
      urgency: "medium",
      rag: "green",
      impactAr: "تحسين قابلية المقارنة عبر الزمن وتقليل زمن التحقق من الانحرافات.",
    },
  ];

  const mScore = computeWeightedReadinessIndex(muscat);
  const sScore = computeWeightedReadinessIndex(salalah);
  const regions: PriorityRegion[] = [
    {
      cityKey: sScore <= mScore ? "salalah" : "muscat",
      nameAr: sScore <= mScore ? "صلالة" : "مسقط",
      rag: ragFromGap(Math.max(0, mScore - sScore)),
      rationaleAr:
        sScore <= mScore
          ? "أقل قيمة للمؤشر المركّب ضمن النموذج المعروض؛ يُستخدم كمدخل لترتيب أولويات التدخل المكانية عند اعتماد الوزنيات نفسها."
          : "أعلى قيمة ضمن النموذج المعروض؛ يُستفاد منها كمرجع لمقارنة السياسات والبرامج بين المحافظات.",
      score: Math.min(mScore, sScore),
    },
    {
      cityKey: mScore >= sScore ? "muscat" : "salalah",
      nameAr: mScore >= sScore ? "مسقط" : "صلالة",
      rag: "green",
      rationaleAr:
        mScore >= sScore
          ? "قيمة أعلى في المؤشر المركّب ضمن النموذج؛ تصلح كمرجع لمقارنة البرامج والتكاليف والنتائج المتوقعة."
          : "قيمة أعلى نسبياً ضمن المقارنة الثنائية؛ تُقرأ مع مؤشرات السكان والبنية لتفسير الفوارق.",
      score: Math.max(mScore, sScore),
    },
  ];

  const invRag: Rag =
    dNation.facilityAccessibility < 72 || dNation.femaleParticipation < 60
      ? "yellow"
      : "green";

  const investment: InvestmentSignal[] = [
    {
      labelAr: "أولوية البرامج الموجّهة للبنية الناعمة",
      valueAr: invRag === "yellow" ? "مرتفعة نسبياً" : "ضمن نطاق مقبول",
      rag: invRag,
      noteAr:
        "عند انخفاض قراءات الوصول ومشاركة الإناث في النموذج المعروض، تزداد حساسية المؤشر المركّب لتدخلات موجهة وقابلة للقياس.",
    },
    {
      labelAr: "ضغط البطالة الشبابية (قراءة مركّبة)",
      valueAr:
        (muscat.unemploymentRate * muscat.youthPopulation +
          salalah.unemploymentRate * salalah.youthPopulation) /
          (muscat.youthPopulation + salalah.youthPopulation) >
        8.5
          ? "يستدعي متابعة دورية"
          : "ضمن حدود المتابعة الاعتيادية",
      rag:
        (muscat.unemploymentRate * muscat.youthPopulation +
          salalah.unemploymentRate * salalah.youthPopulation) /
          (muscat.youthPopulation + salalah.youthPopulation) >
        9
          ? "yellow"
          : "green",
      noteAr: "يرتبط ببُعد جاهزية التوظيف ضمن وزن النموذج المعروض.",
    },
    {
      labelAr: "اتجاه المؤشرات (تقدير عرضي)",
      valueAr: "إيجابي معتدل",
      rag: "green",
      noteAr: "استنتاج مبني على مسارات البيانات المعروضة وليس توقيعاً إحصائياً رسمياً.",
    },
  ];

  return {
    headlineAr:
      "عرض مقترحات أولوية التدخل وفق المؤشرات المرجّحة والفروق بين المدينتين؛ يُستخدم كمدخل للنقاش وليس قراراً تنفيذياً.",
    actions,
    regions,
    investment,
  };
}
