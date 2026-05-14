import { getReadinessDataset } from "@/data/dashboard-data";
import { AnalyticsWorkspace } from "@/components/analytics/analytics-workspace";
import { Badge } from "@/components/ui/badge";
import { AppErrorBoundary } from "@/components/app-error-boundary";
import { DataSourcesSection } from "@/components/dashboard/data-sources-section";
import { OmanOpenDataPanel } from "@/components/oman-open-data/oman-open-data-panel";
import { buildOmanDataPreview, loadOmanOpenDataset } from "@/lib/oman-open-data/adapter";

export default async function AnalyticsPage() {
  const ds = getReadinessDataset();
  const ood = await loadOmanOpenDataset();
  const oodPreview = buildOmanDataPreview(ood);

  return (
    <div className="space-y-6 lg:space-y-8">
      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary">التحليلات</Badge>
          <Badge variant="outline">مسقط × صلالة</Badge>
        </div>
        <h2 className="text-3xl font-bold tracking-tight">تحليلات متعددة المؤشرات</h2>
        <p className="max-w-2xl text-sm text-muted-foreground">
          سلاسل زمنية ومقارنات مسقط–صلالة.
        </p>
      </div>

      <AnalyticsWorkspace series={ds.series} />

      <DataSourcesSection variant="inline" id="analytics-methodology" />

      <section className="space-y-3">
        <h3 className="text-sm font-semibold text-muted-foreground">حالة تكامل البيانات المفتوحة</h3>
        <AppErrorBoundary
          title="تعطل قسم البيانات المفتوحة"
          description="يمكنك إعادة المحاولة. بقية التحليلات تعمل من البيانات المحلية."
        >
          <OmanOpenDataPanel initialPreview={oodPreview} />
        </AppErrorBoundary>
      </section>
    </div>
  );
}
