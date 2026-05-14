"use client";

import { useMemo } from "react";
import {
  Area,
  Bar,
  BarChart,
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { SsrSafeResponsiveContainer as ResponsiveContainer } from "@/components/charts/ssr-safe-responsive-container";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { TimeSeriesPoint } from "@/types/analytics";
import { applyScenario, type ScenarioKey } from "@/lib/scenarios";
import type { CitySnapshot } from "@/types/analytics";
import { nationalWeightedEngineIndex } from "@/lib/readiness-engine";

const SCENARIO_KEYS: ScenarioKey[] = [
  "facilities20",
  "youthParticipation",
  "femaleParticipation",
  "access",
];

type BandPoint = TimeSeriesPoint & {
  muscatMid: number;
  muscatHigh: number;
  muscatLow: number;
  salalahMid: number;
  salalahHigh: number;
  salalahLow: number;
};

function bandSeries(series: TimeSeriesPoint[], band: number): BandPoint[] {
  return series.map((p) => ({
    ...p,
    muscatMid: p.muscat,
    muscatHigh: Math.min(100, p.muscat + band),
    muscatLow: Math.max(0, p.muscat - band),
    salalahMid: p.salalah,
    salalahHigh: Math.min(100, p.salalah + band * 1.05),
    salalahLow: Math.max(0, p.salalah - band * 1.05),
  }));
}

function ConfidenceForecastCard({
  title,
  subtitle,
  data,
  yDomain,
}: {
  title: string;
  subtitle: string;
  data: BandPoint[];
  yDomain: [number, number];
}) {
  return (
    <Card className="glass-panel overflow-hidden">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg">{title}</CardTitle>
        <p className="text-xs text-muted-foreground">{subtitle}</p>
      </CardHeader>
      <CardContent className="h-[300px] min-h-0 w-full min-w-0" dir="ltr">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-border/60" />
            <XAxis dataKey="year" tick={{ fontSize: 11 }} />
            <YAxis domain={yDomain} tick={{ fontSize: 11 }} />
            <Tooltip
              contentStyle={{
                borderRadius: 12,
                border: "1px solid hsl(var(--border))",
                background: "hsl(var(--card))",
              }}
            />
            <Legend />
            <Area
              type="monotone"
              dataKey="muscatHigh"
              stroke="none"
              fill="hsl(var(--chart-muscat))"
              fillOpacity={0.12}
              name="مسقط — حد علوي"
            />
            <Area
              type="monotone"
              dataKey="muscatLow"
              stroke="none"
              fill="hsl(var(--background))"
              fillOpacity={1}
              name="مسقط — حد سفلي"
            />
            <Line
              type="monotone"
              dataKey="muscatMid"
              name="مسقط"
              stroke="hsl(var(--chart-muscat))"
              strokeWidth={3}
              dot={{ r: 3 }}
            />
            <Line
              type="monotone"
              dataKey="salalahMid"
              name="صلالة"
              stroke="hsl(var(--chart-salalah))"
              strokeWidth={3}
              dot={{ r: 3 }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

function Planning2030Strip() {
  const items = [
    { t: "تمكين الشباب", d: "ربط المشاركة المنتظمة بمؤشرات التعليم والتوظيف عند توفر سلاسل رسمية." },
    { t: "تمكين مجتمعي", d: "الوصول والمشاركة النسائية ضمن مؤشرات العدالة عند ربطها بالبيانات السكانية." },
    { t: "تنويع اقتصادي", d: "التوظيف الرياضي كبعد مرتبط بالخدمات والفعاليات الداعمة." },
  ];
  return (
    <Card className="border-border/60 bg-card shadow-none">
      <CardHeader className="pb-2">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary">تخطيط ٢٠٣٠</Badge>
          <Badge variant="outline">نموذج تحليلي استرشادي</Badge>
        </div>
        <CardTitle className="text-base font-semibold">قراءة موازية للأهداف طويلة المدى</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-3 border-t border-border/50 pt-4 sm:grid-cols-3">
        {items.map((x) => (
          <div key={x.t} className="rounded-lg border border-border/50 bg-muted/15 px-3 py-2">
            <div className="text-xs font-semibold text-foreground">{x.t}</div>
            <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">{x.d}</p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

export function PredictionsView({
  forecasts,
  cities,
}: {
  forecasts: Record<string, TimeSeriesPoint[]>;
  cities: { muscat: CitySnapshot; salalah: CitySnapshot };
}) {
  const engineNational = nationalWeightedEngineIndex(cities.muscat, cities.salalah);

  const readinessBand = useMemo(
    () =>
      forecasts.readinessIndex.map((p) => ({
        ...p,
        muscatMid: p.muscat,
        muscatHigh: Math.min(100, p.muscat + 1.35),
        muscatLow: Math.max(0, p.muscat - 1.35),
        salalahMid: p.salalah,
        salalahHigh: Math.min(100, p.salalah + 1.55),
        salalahLow: Math.max(0, p.salalah - 1.55),
      })),
    [forecasts.readinessIndex]
  );

  const scenarioBars = useMemo(() => {
    const y2028 = forecasts.readinessIndex.find((p) => p.year === "2028");
    const baseline2028 = y2028 ? y2028.muscat * 0.55 + y2028.salalah * 0.45 : 75;
    const w =
      (cities.muscat.youthPopulation * cities.muscat.readinessIndex +
        cities.salalah.youthPopulation * cities.salalah.readinessIndex) /
      (cities.muscat.youthPopulation + cities.salalah.youthPopulation);

    const rows = [
      { key: "baseline", nameAr: "المسار الأساسي (٢٠٢٨)", value: baseline2028 },
      ...SCENARIO_KEYS.map((key) => {
        const s = applyScenario(cities, key);
        return {
          key,
          nameAr: s.titleAr.length > 28 ? `${s.titleAr.slice(0, 28)}…` : s.titleAr,
          value: Math.min(100, baseline2028 + s.deltaReadiness * 0.78),
        };
      }),
    ];
    return { rows, w };
  }, [cities, forecasts.readinessIndex]);

  return (
    <div className="space-y-6">
      <p className="max-w-2xl text-sm text-muted-foreground">
        مسارات استرشادية مع حزام عدم تأكد؛ للمناقشة التخطيطية وليست تنبؤاً رسمياً دون معايرة.
      </p>

      <div className="grid gap-4 lg:grid-cols-2">
        <ConfidenceForecastCard
          title="المشاركة الرياضية"
          subtitle="مسار مرجّح ± نطاق"
          data={bandSeries(forecasts.participation, 1.1)}
          yDomain={[40, 62]}
        />
        <ConfidenceForecastCard
          title="المؤشر المركّب"
          subtitle="مسار مرجّح ± نطاق"
          data={readinessBand}
          yDomain={[66, 84]}
        />
      </div>

      <Card className="glass-panel">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg">سيناريوهات ٢٠٢٨ (استرشادي)</CardTitle>
          <p className="text-xs text-muted-foreground">
            مقارنة المسار المرجّح مع افتراضات تدخل؛ القيم ليست تنبؤاً رسمياً.
          </p>
        </CardHeader>
        <CardContent className="h-[340px] min-h-0 w-full min-w-0" dir="ltr">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={scenarioBars.rows}
              layout="vertical"
              margin={{ top: 10, right: 24, left: 24, bottom: 10 }}
            >
              <CartesianGrid strokeDasharray="3 3" className="stroke-border/60" />
              <XAxis type="number" domain={[60, 92]} tick={{ fontSize: 11 }} />
              <YAxis type="category" dataKey="nameAr" width={180} tick={{ fontSize: 10 }} />
              <Tooltip
                contentStyle={{
                  borderRadius: 12,
                  border: "1px solid hsl(var(--border))",
                  background: "hsl(var(--card))",
                }}
              />
              <Bar dataKey="value" name="قيمة" fill="hsl(var(--primary))" radius={[0, 10, 10, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
        <CardContent className="border-t border-border/60 px-6 py-3 text-[11px] text-muted-foreground">
          مرجّح حالي: {new Intl.NumberFormat("ar-OM", { maximumFractionDigits: 1 }).format(scenarioBars.w)} — مؤشر
          مركّب: {new Intl.NumberFormat("ar-OM", { maximumFractionDigits: 1 }).format(engineNational)}
        </CardContent>
      </Card>

      <Planning2030Strip />
    </div>
  );
}
