import { getReadinessDataset } from "@/data/dashboard-data";
import { ReadinessSpotlight } from "@/components/dashboard/readiness-spotlight";
import { DashboardHero } from "@/components/dashboard/dashboard-hero";
import { StrategicInsightsPanel } from "@/components/dashboard/strategic-insights-panel";
import { KpiAdvancedGrid, type AdvancedKpi } from "@/components/dashboard/kpi-advanced-grid";
import { DataSourcesSection } from "@/components/dashboard/data-sources-section";
import { DashboardMethodologyFooter } from "@/components/dashboard/methodology-footer";
import { generateStrategicInsights } from "@/lib/insights-engine";
import { nationalWeightedEngineIndex } from "@/lib/readiness-engine";
import { sparklineFromSeries, weightedLastDelta } from "@/lib/series-helpers";

export default async function DashboardHomePage() {
  const ds = getReadinessDataset();
  const { muscat, salalah } = ds.cities;

  const youthTotal = muscat.youthPopulation + salalah.youthPopulation;
  const wM = muscat.youthPopulation / youthTotal;
  const wS = salalah.youthPopulation / youthTotal;

  const participationAvg =
    (muscat.sportsParticipationRate * muscat.youthPopulation +
      salalah.sportsParticipationRate * salalah.youthPopulation) /
    youthTotal;

  const obesityAvg =
    (muscat.obesityRate * muscat.youthPopulation + salalah.obesityRate * salalah.youthPopulation) /
    youthTotal;

  const unemploymentAvg =
    (muscat.unemploymentRate * muscat.youthPopulation +
      salalah.unemploymentRate * salalah.youthPopulation) /
    youthTotal;

  const facilityCoverageAvg =
    (muscat.facilityCoveragePer10k * muscat.youthPopulation +
      salalah.facilityCoveragePer10k * salalah.youthPopulation) /
    youthTotal;

  const nationalEngine = nationalWeightedEngineIndex(muscat, salalah);

  const sparkW = (key: keyof typeof ds.series) =>
    sparklineFromSeries(ds.series[key], "weighted", wM, wS);

  /** خمسة مؤشرات تنفيذية — بدون تكرار العدد السكاني المعروض في الرأسية */
  const executiveKpis: AdvancedKpi[] = [
    {
      title: "المؤشر المركّب",
      value: nationalEngine,
      decimals: 1,
      delta: weightedLastDelta(ds.series.readinessIndex, wM, wS),
      sparkline: sparkW("readinessIndex"),
      accent: true,
    },
    {
      title: "المشاركة الرياضية",
      value: participationAvg,
      asPercent: true,
      decimals: 1,
      delta: weightedLastDelta(ds.series.participation, wM, wS),
      sparkline: sparkW("participation"),
    },
    {
      title: "معدل السمنة",
      value: obesityAvg,
      asPercent: true,
      decimals: 1,
      delta: weightedLastDelta(ds.series.obesity, wM, wS),
      inverseGood: true,
      sparkline: sparkW("obesity"),
    },
    {
      title: "معدل البطالة",
      value: unemploymentAvg,
      asPercent: true,
      decimals: 1,
      delta: weightedLastDelta(ds.series.unemployment, wM, wS),
      inverseGood: true,
      sparkline: sparkW("unemployment"),
    },
    {
      title: "تغطية المنشآت (١٠ آلاف)",
      value: facilityCoverageAvg,
      decimals: 1,
      delta: weightedLastDelta(ds.series.facilityAccess, wM, wS),
      sparkline: sparkW("facilityAccess"),
    },
  ];

  const insights = generateStrategicInsights({
    muscat,
    salalah,
    participationSeries: ds.series.participation,
    facilityAccessSeries: ds.series.facilityAccess,
  });

  const topInsights = insights.slice(0, 4);

  return (
    <div className="space-y-6 lg:space-y-8">
      <DashboardHero variant="executive" muscat={muscat} salalah={salalah} />

      <KpiAdvancedGrid density="executive" items={executiveKpis} />

      <ReadinessSpotlight executive muscat={muscat} salalah={salalah} />

      <StrategicInsightsPanel executive insights={topInsights} />

      <DataSourcesSection variant="full" />

      <DashboardMethodologyFooter
        lastUpdated={ds.meta.lastUpdated}
        sourceNoteAr={ds.meta.sourceNoteAr}
      />
    </div>
  );
}
