"use client";

import { useState, type ReactNode } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  Tooltip,
  XAxis,
  YAxis,
  Cell,
} from "recharts";
import { SsrSafeResponsiveContainer as ResponsiveContainer } from "@/components/charts/ssr-safe-responsive-container";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { TimeSeriesPoint } from "@/types/analytics";

const COLORS = ["hsl(var(--chart-muscat))", "hsl(var(--chart-salalah))"];

export function AnalyticsWorkspace({
  series,
}: {
  series: Record<string, TimeSeriesPoint[]>;
}) {
  const [activeTab, setActiveTab] = useState("lines"); // charts mount only for visible tab (Recharts + Radix tabs)
  const latest = series.readinessIndex[series.readinessIndex.length - 1];
  const pieData = [
    { name: "مسقط", value: latest.muscat },
    { name: "صلالة", value: latest.salalah },
  ];

  return (
    <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full min-w-0">
      <TabsList className="grid w-full grid-cols-2 gap-2 sm:grid-cols-4">
        <TabsTrigger value="lines">اتجاهات زمنية</TabsTrigger>
        <TabsTrigger value="bars">أعمدة مقارنة</TabsTrigger>
        <TabsTrigger value="pies">توزيع دائري</TabsTrigger>
        <TabsTrigger value="compare">مقارنة شاملة</TabsTrigger>
      </TabsList>

      <TabsContent value="lines">
        {activeTab === "lines" ? (
          <div className="grid gap-4 lg:grid-cols-2">
            <ChartCard title="النشاط الرياضي / المشاركة" subtitle="خطوط زمنية ٢٠١٩–٢٠٢٤">
              <LineChartView data={series.participation} />
            </ChartCard>
            <ChartCard title="السمنة" subtitle="مؤشر صحي — انخفاض أفضل">
              <LineChartView data={series.obesity} />
            </ChartCard>
            <ChartCard title="البطالة" subtitle="انخفاض أفضل">
              <LineChartView data={series.unemployment} />
            </ChartCard>
            <ChartCard title="الوصول للمنشآت" subtitle="مؤشر وصول تقريبي">
              <LineChartView data={series.facilityAccess} domain={[55, 85]} />
            </ChartCard>
          </div>
        ) : null}
      </TabsContent>

      <TabsContent value="bars">
        {activeTab === "bars" ? (
          <div className="grid gap-4 lg:grid-cols-2">
            <ChartCard title="المؤشر المركّب" subtitle="مقارنة سنوية">
              <BarChartView data={series.readinessIndex} />
            </ChartCard>
            <ChartCard title="المشاركة الرياضية" subtitle="مقارنة سنوية">
              <BarChartView data={series.participation} />
            </ChartCard>
          </div>
        ) : null}
      </TabsContent>

      <TabsContent value="pies">
        {activeTab === "pies" ? (
          <div className="grid gap-4 lg:grid-cols-2">
            <ChartCard title="توزيع المؤشر (آخر سنة)" subtitle="دائرة توضيحية">
              <div className="h-[320px] min-h-0 w-full min-w-0" dir="ltr">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      dataKey="value"
                      nameKey="name"
                      innerRadius="58%"
                      outerRadius="82%"
                      paddingAngle={4}
                    >
                      {pieData.map((_, i) => (
                        <Cell key={i} fill={COLORS[i % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        borderRadius: 12,
                        border: "1px solid hsl(var(--border))",
                        background: "hsl(var(--card))",
                      }}
                    />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </ChartCard>
            <ChartCard title="مساحة تغيّر المؤشر" subtitle="منطقة تمثيل اتجاه ٢٠٢٢–٢٠٢٤">
              <div className="h-[320px] min-h-0 w-full min-w-0" dir="ltr">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={series.readinessIndex.slice(-3)}>
                    <defs>
                      <linearGradient id="a1" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="hsl(var(--chart-muscat))" stopOpacity={0.35} />
                        <stop offset="100%" stopColor="hsl(var(--chart-muscat))" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="a2" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="hsl(var(--chart-salalah))" stopOpacity={0.35} />
                        <stop offset="100%" stopColor="hsl(var(--chart-salalah))" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-border/60" />
                    <XAxis dataKey="year" />
                    <YAxis domain={[60, 80]} />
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
                      dataKey="muscat"
                      name="مسقط"
                      stroke="hsl(var(--chart-muscat))"
                      fill="url(#a1)"
                      strokeWidth={2}
                    />
                    <Area
                      type="monotone"
                      dataKey="salalah"
                      name="صلالة"
                      stroke="hsl(var(--chart-salalah))"
                      fill="url(#a2)"
                      strokeWidth={2}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </ChartCard>
          </div>
        ) : null}
      </TabsContent>

      <TabsContent value="compare">
        {activeTab === "compare" ? (
          <ChartCard
            title="مقارنة شاملة — المؤشر المركّب"
            subtitle="خط مرجعي + أعمدة سنوية لنفس المؤشر"
          >
            <div className="h-[360px] min-h-0 w-full min-w-0" dir="ltr">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={series.readinessIndex} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border/60" />
                  <XAxis dataKey="year" />
                  <YAxis domain={[55, 82]} />
                  <Tooltip
                    contentStyle={{
                      borderRadius: 12,
                      border: "1px solid hsl(var(--border))",
                      background: "hsl(var(--card))",
                    }}
                  />
                  <Legend />
                  <Bar dataKey="muscat" name="مسقط" fill="hsl(var(--chart-muscat))" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="salalah" name="صلالة" fill="hsl(var(--chart-salalah))" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>
        ) : null}
      </TabsContent>
    </Tabs>
  );
}

function ChartCard({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
}) {
  return (
    <Card className="glass-panel">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg">{title}</CardTitle>
        {subtitle ? <p className="text-sm text-muted-foreground">{subtitle}</p> : null}
      </CardHeader>
      <CardContent className="h-[300px] min-h-0 w-full min-w-0 p-6 pt-0">{children}</CardContent>
    </Card>
  );
}

function LineChartView({
  data,
  domain,
}: {
  data: TimeSeriesPoint[];
  domain?: [number, number];
}) {
  return (
    <div className="h-[268px] min-h-[200px] w-full min-w-0" dir="ltr">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" className="stroke-border/60" />
          <XAxis dataKey="year" tick={{ fontSize: 12 }} />
          <YAxis domain={domain} tick={{ fontSize: 12 }} />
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
          />
          <Line
            type="monotone"
            dataKey="salalah"
            name="صلالة"
            stroke="hsl(var(--chart-salalah))"
            strokeWidth={3}
            dot={{ r: 3 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

function BarChartView({ data }: { data: TimeSeriesPoint[] }) {
  return (
    <div className="h-[268px] min-h-[200px] w-full min-w-0" dir="ltr">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" className="stroke-border/60" />
          <XAxis dataKey="year" tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} />
          <Tooltip
            contentStyle={{
              borderRadius: 12,
              border: "1px solid hsl(var(--border))",
              background: "hsl(var(--card))",
            }}
          />
          <Legend />
          <Bar dataKey="muscat" name="مسقط" fill="hsl(var(--chart-muscat))" radius={[8, 8, 0, 0]} />
          <Bar dataKey="salalah" name="صلالة" fill="hsl(var(--chart-salalah))" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
