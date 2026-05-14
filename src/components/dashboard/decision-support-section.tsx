"use client";

import { motion } from "framer-motion";
import { Target, TrendingUp, MapPinned } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import type { DecisionSupportBundle, Rag, Urgency } from "@/lib/decision-support";
import { cn } from "@/lib/utils";

function RagDot({ rag }: { rag: Rag }) {
  const cls =
    rag === "green"
      ? "bg-emerald-500 shadow-[0_0_0_6px] shadow-emerald-500/15"
      : rag === "yellow"
        ? "bg-amber-500 shadow-[0_0_0_6px] shadow-amber-500/15"
        : "bg-red-500 shadow-[0_0_0_6px] shadow-red-500/15";
  return (
    <span className="relative inline-flex h-3 w-3 items-center justify-center">
      <span className={cn("h-2.5 w-2.5 rounded-full", cls)} />
    </span>
  );
}

function UrgencyBadge({ urgency }: { urgency: Urgency }) {
  const label =
    urgency === "urgent" ? "عاجل" : urgency === "high" ? "مرتفع" : "متوسط";
  const cls =
    urgency === "urgent"
      ? "border-red-500/30 bg-red-500/10 text-red-800 dark:text-red-200"
      : urgency === "high"
        ? "border-amber-500/30 bg-amber-500/10 text-amber-900 dark:text-amber-100"
        : "border-border bg-muted/40 text-foreground";
  return (
    <Badge variant="outline" className={cn("text-[11px] font-semibold", cls)}>
      إلحاح: {label}
    </Badge>
  );
}

export function DecisionSupportSection({ bundle }: { bundle: DecisionSupportBundle }) {
  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <Badge className="bg-primary/10 text-primary">دعم القرار</Badge>
        <Badge variant="outline">Strategic Decision Support</Badge>
      </div>

      <Card className="glass-panel border-accent/20 bg-gradient-to-br from-accent/10 via-card to-card">
        <CardHeader className="pb-3">
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-background/55 p-2 text-accent">
              <Target className="h-5 w-5" />
            </div>
            <div>
              <CardTitle className="text-2xl">دعم القرار الاستراتيجي</CardTitle>
              <p className="mt-2 max-w-prose text-sm leading-[1.9] text-muted-foreground">
                {bundle.headlineAr}
              </p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="grid gap-4 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-3">
            <div className="text-sm font-semibold text-foreground">إجراءات مقترحة للمناقشة</div>
            <div className="grid gap-3">
              {bundle.actions.map((a, idx) => (
                <motion.div
                  key={a.id}
                  initial={{ opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="rounded-2xl border border-border/60 bg-background/45 p-4 backdrop-blur"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <RagDot rag={a.rag} />
                      <div>
                        <div className="font-bold leading-snug">{a.titleAr}</div>
                        <p className="mt-2 text-sm leading-[1.9] text-muted-foreground">{a.detailAr}</p>
                      </div>
                    </div>
                    <UrgencyBadge urgency={a.urgency} />
                  </div>
                  <Separator className="my-3" />
                  <div className="text-xs leading-relaxed text-muted-foreground">
                    <span className="font-semibold text-foreground">أثر متوقع: </span>
                    {a.impactAr}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <div className="text-sm font-semibold text-foreground">أولوية المناطق</div>
            <div className="space-y-3">
              {bundle.regions.map((r, idx) => (
                <motion.div
                  key={r.cityKey}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + idx * 0.05 }}
                  className="rounded-2xl border border-border/60 bg-background/45 p-4"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <MapPinned className="h-4 w-4 text-primary" />
                      <div className="font-bold">{r.nameAr}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <RagDot rag={r.rag} />
                      <span className="text-xs text-muted-foreground">حالة</span>
                    </div>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{r.rationaleAr}</p>
                  <div className="mt-3 text-xs text-muted-foreground">
                    قيمة المؤشر المركّب (محسوبة):{" "}
                    <span className="font-bold text-foreground" style={{ fontFeatureSettings: '"lnum" 1' }}>
                      {new Intl.NumberFormat("ar-OM", { maximumFractionDigits: 1 }).format(r.score)}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="rounded-2xl border border-border/60 bg-background/45 p-4">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <TrendingUp className="h-4 w-4 text-accent" />
                مؤشرات فرص استثمار برامجي
              </div>
              <div className="mt-3 space-y-3">
                {bundle.investment.map((x) => (
                  <div key={x.labelAr} className="rounded-xl border border-border/50 bg-muted/20 p-3">
                    <div className="flex items-center justify-between gap-3">
                      <div className="text-sm font-semibold">{x.labelAr}</div>
                      <RagDot rag={x.rag} />
                    </div>
                    <div className="mt-1 text-sm font-bold text-primary">{x.valueAr}</div>
                    <div className="mt-2 text-xs leading-relaxed text-muted-foreground">{x.noteAr}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
