"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { CitySnapshot, OmanGovernorateRow, ReadinessPillars } from "@/types/analytics";

const GOVERNORATE_ORDER = [
  "muscat",
  "dhofar",
  "north_batinah",
  "ad_dakhiliyah",
  "north_sharqiyah",
  "south_al_batinah",
];

function sortGovernorates(rows: OmanGovernorateRow[]) {
  const index = new Map(GOVERNORATE_ORDER.map((id, i) => [id, i]));
  return [...rows].sort((a, b) => (index.get(a.id) ?? 99) - (index.get(b.id) ?? 99));
}

const pillarRows: Array<{ key: keyof ReadinessPillars; label: string }> = [
  { key: "physicalActivity", label: "النشاط الرياضي" },
  { key: "facilityAvailability", label: "توفر المنشآت" },
  { key: "publicHealth", label: "الصحة العامة" },
  { key: "femaleParticipation", label: "مشاركة الإناث" },
  { key: "sportsEmployment", label: "التوظيف الرياضي" },
  { key: "serviceAccess", label: "الوصول للخدمات" },
];

const nf = new Intl.NumberFormat("ar-OM", { maximumFractionDigits: 1 });

type Props = {
  muscat: CitySnapshot;
  salalah: CitySnapshot;
  governorates: OmanGovernorateRow[];
};

export function RegionalInsights({ muscat, salalah, governorates }: Props) {
  const ordered = sortGovernorates(governorates);

  const metricRows = [
    { label: "المؤشر المركّب", m: muscat.readinessIndex, s: salalah.readinessIndex, unit: "" },
    { label: "المشاركة الرياضية", m: muscat.sportsParticipationRate, s: salalah.sportsParticipationRate, unit: "٪" },
    { label: "معدل السمنة", m: muscat.obesityRate, s: salalah.obesityRate, unit: "٪" },
    { label: "معدل البطالة", m: muscat.unemploymentRate, s: salalah.unemploymentRate, unit: "٪" },
    { label: "تغطية المنشآت / ١٠ آلاف", m: muscat.facilityCoveragePer10k, s: salalah.facilityCoveragePer10k, unit: "" },
  ];

  return (
    <div className="space-y-6">
      <Card className="border-border/60 bg-card shadow-none">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg font-semibold">مسقط وصلالة — مدخلات وأركان</CardTitle>
          <p className="text-xs text-muted-foreground">
            للعرض التحليلي؛ لا يُعد نشراً رسمياً.
          </p>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="w-full min-w-[520px] border-separate border-spacing-0 text-sm">
            <thead>
              <tr className="text-right text-muted-foreground">
                <th className="border-b border-border/60 px-3 py-2 font-medium">البند</th>
                <th className="border-b border-border/60 px-3 py-2 font-medium">{muscat.nameAr}</th>
                <th className="border-b border-border/60 px-3 py-2 font-medium">{salalah.nameAr}</th>
                <th className="border-b border-border/60 px-3 py-2 font-medium">فارق</th>
              </tr>
            </thead>
            <tbody>
              {metricRows.map((row) => {
                const diff = row.m - row.s;
                return (
                  <tr key={row.label} className="hover:bg-muted/30">
                    <td className="border-b border-border/40 px-3 py-2 font-medium text-foreground">{row.label}</td>
                    <td className="border-b border-border/40 px-3 py-2 tabular-nums">
                      {nf.format(row.m)}
                      {row.unit}
                    </td>
                    <td className="border-b border-border/40 px-3 py-2 tabular-nums">
                      {nf.format(row.s)}
                      {row.unit}
                    </td>
                    <td className="border-b border-border/40 px-3 py-2 tabular-nums text-muted-foreground">
                      {diff > 0 ? "+" : ""}
                      {nf.format(diff)}
                      {row.unit}
                    </td>
                  </tr>
                );
              })}
              <tr>
                <td
                  colSpan={4}
                  className="bg-muted/30 px-3 py-2 text-xs font-semibold text-foreground"
                >
                  أركان المؤشر (٠–١٠٠)
                </td>
              </tr>
              {pillarRows.map((p) => {
                const m = muscat.pillars[p.key];
                const s = salalah.pillars[p.key];
                const d = m - s;
                return (
                  <tr key={p.key} className="hover:bg-muted/30">
                    <td className="border-b border-border/40 px-3 py-2 font-medium">{p.label}</td>
                    <td className="border-b border-border/40 px-3 py-2 tabular-nums">{nf.format(m)}</td>
                    <td className="border-b border-border/40 px-3 py-2 tabular-nums">{nf.format(s)}</td>
                    <td className="border-b border-border/40 px-3 py-2 tabular-nums text-muted-foreground">
                      {d > 0 ? "+" : ""}
                      {nf.format(d)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </CardContent>
      </Card>

      <Card className="border-border/60 bg-card shadow-none">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg font-semibold">محافظات إضافية (استرشادي)</CardTitle>
          <p className="text-xs text-muted-foreground">
            ترتيب إداري ثابت؛ للاعتماد يلزم ربط ببيانات رسمية ومعايير NCSI.
          </p>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="w-full min-w-[600px] border-separate border-spacing-0 text-sm">
            <thead>
              <tr className="text-right text-muted-foreground">
                <th className="border-b border-border/60 px-3 py-2 font-medium">المحافظة</th>
                <th className="border-b border-border/60 px-3 py-2 font-medium">المؤشر</th>
                <th className="border-b border-border/60 px-3 py-2 font-medium">مشاركة</th>
                <th className="border-b border-border/60 px-3 py-2 font-medium">سمنة</th>
                <th className="border-b border-border/60 px-3 py-2 font-medium">بطالة</th>
                <th className="border-b border-border/60 px-3 py-2 font-medium">منشآت</th>
              </tr>
            </thead>
            <tbody>
              {ordered.map((g) => (
                <tr
                  key={g.id}
                  className={
                    g.id === "muscat" || g.id === "dhofar"
                      ? "bg-primary/5 hover:bg-muted/30"
                      : "hover:bg-muted/30"
                  }
                >
                  <td className="border-b border-border/40 px-3 py-2 font-medium">{g.nameAr}</td>
                  <td className="border-b border-border/40 px-3 py-2 tabular-nums">{nf.format(g.readinessIndex)}</td>
                  <td className="border-b border-border/40 px-3 py-2 tabular-nums">{nf.format(g.participation)}٪</td>
                  <td className="border-b border-border/40 px-3 py-2 tabular-nums">{nf.format(g.obesity)}٪</td>
                  <td className="border-b border-border/40 px-3 py-2 tabular-nums">{nf.format(g.unemployment)}٪</td>
                  <td className="border-b border-border/40 px-3 py-2 tabular-nums">{nf.format(g.facilityCoveragePer10k)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      <p className="text-[11px] text-muted-foreground">
        يتصل هذا القسم ببيانات اللوحة المحلية وصفحة التحليلات للبيانات المفتوحة.
      </p>
    </div>
  );
}
