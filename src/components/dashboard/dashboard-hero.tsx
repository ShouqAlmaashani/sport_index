"use client";

import { motion } from "framer-motion";
import { Activity } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { nationalWeightedEngineIndex } from "@/lib/readiness-engine";
import type { CitySnapshot } from "@/types/analytics";
import { AnimatedCounter } from "@/components/analytics/animated-counter";
import { brand } from "@/components/layout/nav-config";

type Props = {
  muscat: CitySnapshot;
  salalah: CitySnapshot;
  /** وضع ملخص تنفيذي: أقل زخرفة وحركة */
  variant?: "default" | "executive";
};

export function DashboardHero({ muscat, salalah, variant = "default" }: Props) {
  const national = nationalWeightedEngineIndex(muscat, salalah);
  const totalYouth = muscat.youthPopulation + salalah.youthPopulation;
  const executive = variant === "executive";

  if (executive) {
    return (
      <section className="rounded-2xl border border-border/60 bg-card/80 p-6 sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="secondary">ملخص تنفيذي</Badge>
              <Badge variant="outline">مسقط وصلالة</Badge>
            </div>
            <h1 className="text-balance text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              لوحة المؤشرات — جاهزية الشباب الرياضية
            </h1>
            <p className="text-sm text-muted-foreground">
              مؤشرات مركّبة ومقارنة مسقط–صلالة.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-8 border-t border-border/50 pt-6 lg:border-t-0 lg:pt-0">
            <div>
              <div className="text-xs text-muted-foreground">المؤشر المركّب</div>
              <div className="mt-1 text-3xl font-bold tabular-nums text-primary">
                <AnimatedCounter value={national} decimals={1} />
              </div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground">الشباب (وزن سكاني)</div>
              <div className="mt-1 text-2xl font-bold tabular-nums text-foreground">
                <AnimatedCounter value={totalYouth} decimals={0} />
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative overflow-hidden rounded-3xl border border-border/60 bg-gradient-to-br from-primary/12 via-card to-accent/10 p-6 shadow-sm sm:p-10">
      <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-28 -right-16 h-80 w-80 rounded-full bg-accent/15 blur-3xl" />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.35] dark:opacity-[0.22]"
        style={{
          backgroundImage:
            "linear-gradient(to left, hsl(var(--primary)/0.12) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--primary)/0.10) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
        animate={{ backgroundPosition: ["0px 0px", "56px 56px"] }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
      />

      <div className="relative grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="bg-background/70 text-foreground backdrop-blur">
              منصة تحليلية وطنية
            </Badge>
            <Badge variant="outline" className="border-primary/30 bg-primary/5">
              {brand.name}
            </Badge>
            <Badge variant="secondary">مسقط وصلالة</Badge>
          </div>

          <motion.h1
            className="text-balance text-3xl font-bold leading-[1.25] tracking-tight sm:text-4xl"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            مؤشر الجاهزية الرياضية للشباب الخليجي: عرض تحليلي وطني
          </motion.h1>

          <motion.p
            className="max-w-prose text-pretty text-base leading-[1.85] text-muted-foreground sm:text-lg sm:leading-[1.9]"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.55 }}
          >
            تعرض اللوحة مؤشرات مشاركة الشباب والصحة والبنية التحتية والمشاركة النسائية
            وجوانب التوظيف المرتبطة بالقطاع الرياضي في محافظتي مسقط وظفار (صلالة)،
            بصياغة تدعم المقارنة الزمنية والمكانية وقراءة الفجوات لأغراض التخطيط ودعم
            القرار المبني على البيانات.
          </motion.p>

          <motion.div
            className="flex flex-wrap gap-3"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16, duration: 0.45 }}
          >
            <div className="inline-flex items-center gap-2 rounded-xl border border-border/60 bg-background/55 px-3 py-2 text-sm backdrop-blur">
              <Activity className="h-4 w-4 text-primary" />
              <span>مؤشر مركّب بوزنيات محددة</span>
            </div>
          </motion.div>
        </div>

        <div className="relative">
          <motion.div
            className="relative overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-br from-background/70 via-card to-card p-6 shadow-sm"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.06, duration: 0.55 }}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-sm font-semibold text-foreground">
                  لوحة تحليلية للمؤشرات والفجوات
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  مقارنة بين المدينتين واتجاهات زمنية وتفاصيل إضافية في صفحة التحليلات.
                </p>
              </div>
              <div className="rounded-xl bg-primary/10 p-2 text-primary">
                <Activity className="h-6 w-6" />
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-border/60 bg-background/50 p-3">
                <div className="text-[11px] text-muted-foreground">المؤشر المركّب</div>
                <div className="text-xl font-bold text-primary">
                  <AnimatedCounter value={national} decimals={1} />
                </div>
              </div>
              <div className="rounded-xl border border-border/60 bg-background/50 p-3">
                <div className="text-[11px] text-muted-foreground">الشباب (معروض)</div>
                <div className="text-xl font-bold">
                  <AnimatedCounter value={totalYouth} decimals={0} />
                </div>
              </div>
            </div>

            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-primary/10 to-transparent" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
