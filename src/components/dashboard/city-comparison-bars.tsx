"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { SsrSafeResponsiveContainer as ResponsiveContainer } from "@/components/charts/ssr-safe-responsive-container";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { CitySnapshot } from "@/types/analytics";

export function CityComparisonBars({
  muscat,
  salalah,
  executive = false,
}: {
  muscat: CitySnapshot;
  salalah: CitySnapshot;
  executive?: boolean;
}) {
  const data = [
    {
      metric: "مشاركة رياضية",
      muscat: muscat.sportsParticipationRate,
      salalah: salalah.sportsParticipationRate,
    },
    {
      metric: "تغطية منشآت",
      muscat: muscat.facilityCoveragePer10k * 10,
      salalah: salalah.facilityCoveragePer10k * 10,
    },
    {
      metric: "المؤشر المركّب",
      muscat: muscat.readinessIndex,
      salalah: salalah.readinessIndex,
    },
  ];

  return (
    <Card className={executive ? "border-border/60 bg-card shadow-none" : "glass-panel"}>
      <CardHeader className={executive ? "space-y-1 pb-4 pt-6" : "pb-2"}>
        <CardTitle className={executive ? "text-lg font-semibold" : "text-lg"}>
          مقارنة مسقط وصلالة
        </CardTitle>
        {!executive ? (
          <p className="text-sm text-muted-foreground">
            أعمدة موحّدة للمقارنة البصرية (تم ضبط تغطية المنشآت لنفس مقياس العرض).
          </p>
        ) : (
          <p className="text-xs text-muted-foreground">مشاركة، تغطية منشآت (مقياس العرض)، مؤشر مركّب.</p>
        )}
      </CardHeader>
      <CardContent className={executive ? "h-[400px] min-h-0 w-full min-w-0 px-6 pb-8 pt-0" : "h-[320px] min-h-0 w-full min-w-0"} dir="ltr">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-border/60" />
            <XAxis dataKey="metric" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip
              cursor={{ fill: "hsl(var(--muted) / 0.35)" }}
              contentStyle={{
                borderRadius: 12,
                border: "1px solid hsl(var(--border))",
                background: "hsl(var(--card))",
              }}
            />
            <Legend />
            <Bar
              dataKey="muscat"
              name="مسقط"
              fill="hsl(var(--chart-muscat))"
              radius={[8, 8, 0, 0]}
            />
            <Bar
              dataKey="salalah"
              name="صلالة"
              fill="hsl(var(--chart-salalah))"
              radius={[8, 8, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
