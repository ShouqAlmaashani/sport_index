"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ReadinessGauge } from "@/components/charts/readiness-gauge";
import { ReadinessRing } from "@/components/charts/readiness-ring";
import { Progress } from "@/components/ui/progress";
import type { CitySnapshot } from "@/types/analytics";
import {
  computeWeightedReadinessIndex,
  nationalWeightedEngineIndex,
  readinessLevel,
} from "@/lib/readiness-engine";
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

const pillarLabels: Array<{ key: keyof CitySnapshot["pillars"]; label: string }> = [
  { key: "physicalActivity", label: "النشاط الرياضي" },
  { key: "facilityAvailability", label: "توفر المنشآت" },
  { key: "publicHealth", label: "الصحة العامة" },
  { key: "femaleParticipation", label: "مشاركة الإناث" },
  { key: "sportsEmployment", label: "التوظيف الرياضي" },
  { key: "serviceAccess", label: "الوصول للخدمات" },
];

export function ReadinessSpotlight({
  muscat,
  salalah,
  executive = false,
}: {
  muscat: CitySnapshot;
  salalah: CitySnapshot;
  executive?: boolean;
}) {
  const national = nationalWeightedEngineIndex(muscat, salalah);
  const level = readinessLevel(national);
  const mEngine = computeWeightedReadinessIndex(muscat);
  const sEngine = computeWeightedReadinessIndex(salalah);

  if (executive) {
    return (
      <Card className="border-border/60 bg-card shadow-none">
        <CardHeader className="pb-3">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <CardTitle className="text-lg font-semibold sm:text-xl">المؤشر المركّب</CardTitle>
              <p className="mt-1 text-xs text-muted-foreground">مرجّح سكانيًا — مسقط وصلالة.</p>
            </div>
            <Badge className={cn("border text-xs font-semibold", badgeTone[level.tone])}>
              {level.labelAr}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="grid gap-6 pb-4 pt-0 lg:grid-cols-2 lg:items-center">
          <ReadinessGauge
            value={national}
            label="المؤشر الوطني"
            sublabel="وفق وزنيات النموذج"
          />
          <div className="space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">مسقط</span>
              <span className="font-semibold tabular-nums">
                {new Intl.NumberFormat("ar-OM", { maximumFractionDigits: 1 }).format(mEngine)}
              </span>
            </div>
            <Progress value={mEngine} className="h-2" />
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">صلالة</span>
              <span className="font-semibold tabular-nums">
                {new Intl.NumberFormat("ar-OM", { maximumFractionDigits: 1 }).format(sEngine)}
              </span>
            </div>
            <Progress value={sEngine} className="h-2 bg-muted" />
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid gap-4 lg:grid-cols-12">
      <Card className="lg:col-span-7 glass-panel border-primary/15 bg-gradient-to-br from-primary/10 via-card to-card">
        <CardHeader className="pb-2">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <CardTitle className="text-xl sm:text-2xl">
                مؤشر جاهزية الشباب الرياضية (عرض إقليمي)
              </CardTitle>
              <p className="mt-2 max-w-prose text-sm leading-relaxed text-muted-foreground">
                عرض مركّب: المؤشر الوطني المرجّح، ومقياس نصف دائري، ومقارنة مسقط–صلالة.
              </p>
            </div>
            <Badge className={cn("border text-sm font-semibold", badgeTone[level.tone])}>
              {level.labelAr}{" "}
              <span className="text-[11px] font-normal opacity-80">({level.labelEn})</span>
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="grid gap-6 lg:grid-cols-2">
          <ReadinessGauge
            value={national}
            label="المؤشر الوطني المرجّح"
            sublabel="مقياس ٠–١٠٠ وفق وزنيات النموذج المعروض"
          />
          <div className="flex flex-col items-center justify-center gap-4">
            <ReadinessRing value={national} caption="حلقة تقدّم للمؤشر المركّب" />
            <div className="w-full space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">مسقط</span>
                <span className="font-semibold" style={{ fontFeatureSettings: '"lnum" 1' }}>
                  {new Intl.NumberFormat("ar-OM", { maximumFractionDigits: 1 }).format(mEngine)}
                </span>
              </div>
              <Progress value={mEngine} className="h-2" />
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">صلالة</span>
                <span className="font-semibold" style={{ fontFeatureSettings: '"lnum" 1' }}>
                  {new Intl.NumberFormat("ar-OM", { maximumFractionDigits: 1 }).format(sEngine)}
                </span>
              </div>
              <Progress value={sEngine} className="h-2 bg-muted" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="lg:col-span-5 glass-panel">
        <CardHeader>
          <CardTitle className="text-lg">مؤشرات مساندة (عرض مقارن)</CardTitle>
          <p className="text-sm leading-relaxed text-muted-foreground">
            أبعاد مساندة للمقارنة السريعة؛ تُقرأ إلى جانب المؤشر المركّب.
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          {pillarLabels.map((p, i) => {
            const mv = muscat.pillars[p.key];
            const sv = salalah.pillars[p.key];
            const avg = (mv + sv) / 2;
            return (
              <div key={p.key}>
                <div className="flex items-center justify-between gap-3 text-sm">
                  <div className="font-medium">{p.label}</div>
                  <div
                    className="text-muted-foreground"
                    style={{ fontFeatureSettings: '"lnum" 1' }}
                  >
                    {new Intl.NumberFormat("ar-OM", { maximumFractionDigits: 0 }).format(avg)}
                    /100
                  </div>
                </div>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  <div>
                    <div className="text-[11px] text-muted-foreground">مسقط</div>
                    <Progress value={mv} className="mt-1 h-2" />
                  </div>
                  <div>
                    <div className="text-[11px] text-muted-foreground">صلالة</div>
                    <Progress value={sv} className="mt-1 h-2 bg-muted" />
                  </div>
                </div>
                {i < pillarLabels.length - 1 ? <Separator className="mt-4" /> : null}
              </div>
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
}
