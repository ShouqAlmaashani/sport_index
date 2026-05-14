"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import {
  READINESS_WEIGHTS,
  computeWeightedReadinessIndex,
  nationalContributions,
  nationalWeightedEngineIndex,
  readinessLevel,
} from "@/lib/readiness-engine";
import type { CitySnapshot } from "@/types/analytics";
import { AnimatedCounter } from "@/components/analytics/animated-counter";
import { cn } from "@/lib/utils";

const badgeTone: Record<
  ReturnType<typeof readinessLevel>["tone"],
  string
> = {
  success: "border-emerald-500/30 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200",
  primary: "border-primary/30 bg-primary/10 text-primary",
  warning: "border-amber-500/30 bg-amber-500/10 text-amber-900 dark:text-amber-100",
  destructive: "border-red-500/30 bg-red-500/10 text-red-800 dark:text-red-200",
};

export function ReadinessFormulaEngine({
  muscat,
  salalah,
}: {
  muscat: CitySnapshot;
  salalah: CitySnapshot;
}) {
  const national = nationalWeightedEngineIndex(muscat, salalah);
  const level = readinessLevel(national);
  const contribs = nationalContributions(muscat, salalah);
  const m = computeWeightedReadinessIndex(muscat);
  const s = computeWeightedReadinessIndex(salalah);

  return (
    <div className="grid gap-4 lg:grid-cols-12">
      <Card className="lg:col-span-5 glass-panel border-primary/20 bg-gradient-to-br from-primary/10 via-card to-card">
        <CardHeader className="pb-3">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <CardTitle className="text-xl">نموذج المؤشر المركّب (معادلة مرئية)</CardTitle>
              <p className="mt-2 text-sm leading-[1.85] text-muted-foreground">
                يجمع النموذج المعروض خمسة أبعاد بوزنيات ثابتة في واجهة العرض، ثم يحسب
                نقاطاً مرجّحة لكل بُعد لتوليد قيمة مركّبة على مقياس ٠–١٠٠.
              </p>
            </div>
            <Badge className={cn("border text-xs font-semibold", badgeTone[level.tone])}>
              {level.labelAr}{" "}
              <span className="text-[10px] font-normal opacity-80">({level.labelEn})</span>
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-xl border border-border/60 bg-background/45 p-4 text-sm leading-[1.95] text-foreground backdrop-blur">
            <div className="font-semibold">صياغة المعادلة</div>
            <div className="mt-2 font-mono text-[13px] leading-loose text-muted-foreground" dir="ltr">
              Index = {READINESS_WEIGHTS.sportsParticipation}×Participation +{" "}
              {READINESS_WEIGHTS.healthIndicators}×Health +{" "}
              {READINESS_WEIGHTS.facilityAccessibility}×Facilities +{" "}
              {READINESS_WEIGHTS.femaleParticipation}×Female +{" "}
              {READINESS_WEIGHTS.employmentReadiness}×Employment
            </div>
            <Separator className="my-4" />
            <div className="grid gap-2 text-sm text-muted-foreground">
              <div className="flex items-center justify-between gap-3">
                <span>المشاركة الرياضية</span>
                <span className="font-semibold text-foreground">٣٠٪</span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span>مؤشرات الصحة</span>
                <span className="font-semibold text-foreground">٢٥٪</span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span>إتاحة المنشآت والوصول</span>
                <span className="font-semibold text-foreground">٢٠٪</span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span>مشاركة الإناث</span>
                <span className="font-semibold text-foreground">١٥٪</span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span>جاهزية التوظيف</span>
                <span className="font-semibold text-foreground">١٠٪</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-border/60 bg-background/40 p-4">
              <div className="text-xs text-muted-foreground">مسقط — قيمة محسوبة</div>
              <div className="mt-1 text-2xl font-bold text-primary">
                <AnimatedCounter value={m} decimals={1} />
              </div>
            </div>
            <div className="rounded-xl border border-border/60 bg-background/40 p-4">
              <div className="text-xs text-muted-foreground">صلالة — قيمة محسوبة</div>
              <div className="mt-1 text-2xl font-bold text-accent">
                <AnimatedCounter value={s} decimals={1} />
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-primary/20 bg-primary/5 p-4">
            <div className="flex items-end justify-between gap-3">
              <div>
                <div className="text-xs text-muted-foreground">المؤشر الوطني المرجّح (ناتج النموذج)</div>
                <div className="mt-1 text-4xl font-bold tracking-tight text-primary">
                  <AnimatedCounter value={national} decimals={1} />
                </div>
              </div>
              <div className="text-xs leading-relaxed text-muted-foreground">
                مستوى الجاهزية:{" "}
                <span className="font-semibold text-foreground">{level.labelAr}</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="lg:col-span-7 glass-panel">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg">مساهمات الأبعاد (نقاط مرجّحة)</CardTitle>
          <p className="text-sm leading-relaxed text-muted-foreground">
            كل شريط يعرض قيمة البُعد (٠–١٠٠) مع شريط تقدّم يعبّر عن حجم المساهمة
            الفعلية في المؤشر بعد ضربها بالوزن.
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          {contribs.map((c, i) => (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05, duration: 0.35 }}
              className="rounded-xl border border-border/50 bg-background/35 p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="font-semibold">{c.labelAr}</div>
                <div className="text-xs text-muted-foreground">
                  وزن:{" "}
                  <span className="font-semibold text-foreground">
                    {new Intl.NumberFormat("ar-OM", { maximumFractionDigits: 1 }).format(
                      c.weightPercent
                    )}
                    ٪
                  </span>
                </div>
              </div>
              <div className="mt-2 flex items-center justify-between gap-3 text-xs text-muted-foreground">
                <span>درجة البُعد</span>
                <span className="font-semibold text-foreground" style={{ fontFeatureSettings: '"lnum" 1' }}>
                  {new Intl.NumberFormat("ar-OM", { maximumFractionDigits: 1 }).format(c.rawScore)}
                </span>
              </div>
              <Progress value={c.rawScore} className="mt-2 h-2" />
              <div className="mt-3 flex items-center justify-between text-xs">
                <span className="text-muted-foreground">مساهمة في المؤشر</span>
                <span className="font-bold text-primary" style={{ fontFeatureSettings: '"lnum" 1' }}>
                  +{new Intl.NumberFormat("ar-OM", { maximumFractionDigits: 2 }).format(c.weightedPoints)}
                </span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-l from-primary to-accent"
                  initial={{ width: "0%" }}
                  animate={{
                    width: `${Math.min(100, (c.weightedPoints / Math.max(1e-6, national)) * 100)}%`,
                  }}
                  transition={{ delay: 0.15 + i * 0.05, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            </motion.div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
