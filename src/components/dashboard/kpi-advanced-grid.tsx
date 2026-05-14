"use client";

import { ArrowDownLeft, ArrowUpRight, Minus } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { AnimatedCounter } from "@/components/analytics/animated-counter";
import { MiniSparkline } from "@/components/analytics/mini-sparkline";

export type AdvancedKpi = {
  title: string;
  value: number;
  decimals?: number;
  /** عرض كنسبة مئوية */
  asPercent?: boolean;
  /** عرض كعدد مضغوط */
  compact?: boolean;
  delta?: number | null;
  /** إذا كان الانخفاض «جيداً» (مثل السمنة) */
  inverseGood?: boolean;
  sparkline: number[];
  hint?: string;
  accent?: boolean;
};

function formatValue(item: AdvancedKpi) {
  if (item.compact) {
    return new Intl.NumberFormat("ar-OM", {
      notation: "compact",
      maximumFractionDigits: 1,
    }).format(item.value);
  }
  if (item.asPercent) {
    return new Intl.NumberFormat("ar-OM", {
      style: "percent",
      minimumFractionDigits: item.decimals ?? 1,
      maximumFractionDigits: item.decimals ?? 1,
    }).format(item.value / 100);
  }
  return null;
}

export function KpiAdvancedGrid({
  items,
  density = "default",
}: {
  items: AdvancedKpi[];
  density?: "default" | "executive";
}) {
  const executive = density === "executive";

  return (
    <div
      className={
        executive ? "grid gap-4 sm:grid-cols-2 lg:grid-cols-5"
          : "grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
      }
    >
      {items.map((item) => {
        const formatted =
          formatValue(item) ??
          new Intl.NumberFormat("ar-OM", {
            minimumFractionDigits: item.decimals ?? 0,
            maximumFractionDigits: item.decimals ?? 0,
          }).format(item.value);

        const delta = item.delta;
        const goodUp = !item.inverseGood;
        const deltaPositive = delta != null && delta > 0;
        const deltaNegative = delta != null && delta < 0;
        const deltaGood = goodUp ? deltaPositive : deltaNegative;
        const DeltaIcon = deltaPositive ? ArrowUpRight : deltaNegative ? ArrowDownLeft : Minus;

        return (
          <div key={item.title} className="group">
            <Card
              className={cn(
                "h-full overflow-hidden border-border/60 bg-card",
                executive ? "shadow-none" : "glass-panel border-border/60 bg-gradient-to-br from-card-glow to-card transition-shadow group-hover:shadow-lg"
              )}
            >
              <CardContent className={executive ? "p-4" : "p-5"}>
                <div className="flex items-start justify-between gap-3">
                  <div
                    className={cn(
                      "font-medium leading-snug text-muted-foreground",
                      executive ? "text-xs" : "text-sm"
                    )}
                  >
                    {item.title}
                  </div>
                  {!executive ? <MiniSparkline data={item.sparkline} /> : null}
                </div>

                <div className="mt-3 flex items-end justify-between gap-3">
                  <div
                    className={cn(
                      "font-bold tracking-tight tabular-nums",
                      executive ? "text-2xl" : "text-3xl sm:text-4xl",
                      item.accent ? "text-accent" : "text-foreground"
                    )}
                  >
                    {item.compact || item.asPercent ? (
                      formatted
                    ) : (
                      <AnimatedCounter
                        value={item.value}
                        decimals={item.decimals ?? 0}
                      />
                    )}
                  </div>

                  {delta != null ? (
                    <div
                      className={cn(
                        "inline-flex items-center gap-1 rounded-full border px-2 py-1 text-xs font-semibold",
                        deltaGood
                          ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200"
                          : "border-amber-500/25 bg-amber-500/10 text-amber-900 dark:text-amber-100"
                      )}
                    >
                      <DeltaIcon className="h-3.5 w-3.5" />
                      <span style={{ fontFeatureSettings: '"lnum" 1' }}>
                        {delta > 0 ? "+" : ""}
                        {new Intl.NumberFormat("ar-OM", { maximumFractionDigits: 1 }).format(delta)}
                        {item.asPercent ? "٪" : item.inverseGood && delta !== 0 ? "٪" : ""}
                      </span>
                      <span className="text-[10px] font-normal opacity-80">سنوياً</span>
                    </div>
                  ) : (
                    <div className="text-xs text-muted-foreground">—</div>
                  )}
                </div>

                {item.hint && !executive ? (
                  <div className="mt-3 text-xs leading-relaxed text-muted-foreground">{item.hint}</div>
                ) : null}
              </CardContent>
            </Card>
          </div>
        );
      })}
    </div>
  );
}
