"use client";

import { RefreshCw } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import type { OmanOpenDataClientSummary } from "@/lib/oman-open-data/adapter";
import { useOmanOpenDataset } from "@/hooks/use-oman-open-dataset";

export function OmanOpenDataPanel({
  initialPreview,
}: {
  initialPreview: OmanOpenDataClientSummary;
}) {
  const { preview, loading, error, reload } = useOmanOpenDataset(initialPreview);

  const p = preview ?? initialPreview;

  return (
    <Card className="glass-panel border-primary/20">
      <CardHeader className="flex flex-row flex-wrap items-start justify-between gap-3 space-y-0 pb-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary">Oman Open Data</Badge>
            <Badge variant="outline">
              {p.source === "live" ? "مباشر" : p.source === "mock" ? "محلي (Fallback)" : "غير متصل"}
            </Badge>
            {loading ? <Badge variant="outline">جاري التحديث…</Badge> : null}
          </div>
          <CardTitle className="mt-2 text-lg">تكامل البيانات المفتوحة</CardTitle>
          <p className="mt-1 text-sm text-muted-foreground">
            {p.ok ? (
              <>
                {p.datasetTitle ?? "مجموعة بيانات متصلة"}. عند انقطاع المصدر يستمر العرض من
                البيانات المحلية دون تعطيل اللوحة.
              </>
            ) : (
              "تعذر تحميل البيانات المفتوحة؛ تستمر بقية الصفحة من المجموعة المحلية."
            )}
          </p>
        </div>
        <Button type="button" variant="outline" size="sm" className="gap-2" onClick={() => void reload()} disabled={loading}>
          <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
          تحديث
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {loading && !preview ? (
          <div className="space-y-2">
            <Skeleton className="h-4 w-full max-w-md" />
            <Skeleton className="h-4 w-full max-w-sm" />
            <Skeleton className="h-16 w-full" />
          </div>
        ) : null}

        {error ? (
          <div className="rounded-lg border border-amber-500/30 bg-amber-500/5 px-3 py-2 text-sm text-amber-900 dark:text-amber-100">
            تعذر التحديث من المتصفح: {error} — ما زال عرض الخادم الأولي متاحاً.
          </div>
        ) : null}

        {p.ok ? (
          <>
            <div className="grid gap-2 text-sm sm:grid-cols-2">
              <div className="rounded-lg border border-border/60 bg-muted/20 px-3 py-2">
                <div className="text-xs text-muted-foreground">آخر سنة في المكعب</div>
                <div className="font-semibold" style={{ fontFeatureSettings: '"lnum" 1' }}>
                  {p.latestDate ?? "—"}
                </div>
              </div>
              <div className="rounded-lg border border-border/60 bg-muted/20 px-3 py-2">
                <div className="text-xs text-muted-foreground">مقارنة المناطق</div>
                <div className="font-semibold">
                  {p.regionsCompared ? `${p.regionsCompared.a} × ${p.regionsCompared.b}` : "—"}
                </div>
              </div>
            </div>
            {p.topGaps?.length ? (
              <>
                <Separator />
                <div className="text-sm font-semibold text-foreground">فجوات مختارة (آخر سنة)</div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {p.topGaps.map((g) => (
                    <li key={g.columnId} className="flex items-center justify-between gap-3 rounded-lg border border-border/50 bg-background/40 px-3 py-2">
                      <span>{g.label}</span>
                      <span className="font-mono text-xs text-foreground" style={{ fontFeatureSettings: '"lnum" 1' }}>
                        Δ {new Intl.NumberFormat("ar-OM", { maximumFractionDigits: 0 }).format(g.delta)}
                      </span>
                    </li>
                  ))}
                </ul>
              </>
            ) : null}
          </>
        ) : (
          <div className="rounded-lg border border-border/60 bg-muted/20 px-3 py-2 text-sm text-muted-foreground">
            {p.error ?? "لا تتوفر بيانات مفتوحة حالياً."}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
