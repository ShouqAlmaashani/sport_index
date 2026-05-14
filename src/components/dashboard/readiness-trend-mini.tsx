"use client";

import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { SsrSafeResponsiveContainer as ResponsiveContainer } from "@/components/charts/ssr-safe-responsive-container";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { TimeSeriesPoint } from "@/types/analytics";

export function ReadinessTrendMini({ data }: { data: TimeSeriesPoint[] }) {
  return (
    <Card className="glass-panel">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg">اتجاه المؤشر عبر الزمن</CardTitle>
        <p className="text-sm text-muted-foreground">
          سلسلة زمنية للمؤشر المركّب بين مسقط وصلالة وفق البيانات المعروضة في النموذج.
        </p>
      </CardHeader>
      <CardContent className="h-[300px] min-h-0 w-full min-w-0" dir="ltr">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-border/60" />
            <XAxis dataKey="year" tick={{ fontSize: 12 }} />
            <YAxis domain={[55, 82]} tick={{ fontSize: 12 }} />
            <Tooltip
              contentStyle={{
                borderRadius: 12,
                border: "1px solid hsl(var(--border))",
                background: "hsl(var(--card))",
              }}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="muscat"
              name="مسقط"
              stroke="hsl(var(--chart-muscat))"
              strokeWidth={3}
              dot={{ r: 3 }}
              activeDot={{ r: 5 }}
            />
            <Line
              type="monotone"
              dataKey="salalah"
              name="صلالة"
              stroke="hsl(var(--chart-salalah))"
              strokeWidth={3}
              dot={{ r: 3 }}
              activeDot={{ r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
