"use client";

import { ClipboardList, Lightbulb, Radar } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { StrategicInsight } from "@/lib/insights-engine";
import { cn } from "@/lib/utils";

const priorityStyle: Record<StrategicInsight["priority"], string> = {
  high: "border-red-500/20 bg-red-500/5",
  medium: "border-amber-500/20 bg-amber-500/5",
  low: "border-emerald-500/15 bg-emerald-500/5",
};

export function StrategicInsightsPanel({
  insights,
  executive = false,
}: {
  insights: StrategicInsight[];
  executive?: boolean;
}) {
  return (
    <Card className={executive ? "border-border/60 bg-card shadow-none" : "glass-panel border-border/60"}>
      <CardHeader className={executive ? "pb-2" : "pb-3"}>
        {!executive ? (
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary" className="gap-1">
              <Radar className="h-3.5 w-3.5" />
              رؤى تحليلية
            </Badge>
            <Badge variant="outline">استنتاجات آلية (قواعد)</Badge>
          </div>
        ) : null}
        <CardTitle className={executive ? "text-lg font-semibold" : "text-xl"}>
          {executive ? "ملاحظات تحليلية" : "ملاحظات تحليلية مُستخرجة من المقارنات"}
        </CardTitle>
        {!executive ? (
          <p className="text-sm leading-relaxed text-muted-foreground">
            تُستخرج آلياً من قواعد مقارنة بسيطة بين المدن والسلاسل الزمنية؛ لتنظيم القراءة
            لا لاستبدال التحليل الإحصائي المعتمد.
          </p>
        ) : null}
      </CardHeader>
      <CardContent className={executive ? "grid gap-3 md:grid-cols-2" : "grid gap-4 md:grid-cols-2"}>
        {insights.map((ins) => (
          <div
            key={ins.id}
            className={cn(
              executive ? "rounded-xl border p-3" : "rounded-2xl border p-5 shadow-sm backdrop-blur-sm",
              priorityStyle[ins.priority]
            )}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2">
                <div className="rounded-lg bg-background/60 p-1.5 text-primary">
                  <Lightbulb className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-[11px] font-semibold text-primary">{ins.tagAr}</div>
                  <div className={cn("mt-0.5 font-semibold leading-snug", executive ? "text-sm" : "text-base font-bold")}>
                    {ins.titleAr}
                  </div>
                </div>
              </div>
              <Badge variant="outline" className="text-[10px] shrink-0">
                {ins.priority === "high" ? "أولوية" : ins.priority === "medium" ? "متابعة" : "مرجعي"}
              </Badge>
            </div>
            <p className={cn("mt-2 text-muted-foreground", executive ? "text-xs leading-relaxed" : "mt-3 text-sm leading-[1.9]")}>
              {ins.bodyAr}
            </p>
            {!executive ? (
              <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                <ClipboardList className="h-3.5 w-3.5 text-muted-foreground" />
                <span>مخرجات مساعدة للمناقشة — لا تُعد قراراً رسمياً</span>
              </div>
            ) : null}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
