import { getReadinessDataset } from "@/data/dashboard-data";
import { RegionalInsights } from "@/components/regional/regional-insights";
import { Badge } from "@/components/ui/badge";

export default function RegionalPage() {
  const ds = getReadinessDataset();

  return (
    <div className="space-y-6 lg:space-y-8">
      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary">عُمان</Badge>
          <Badge variant="outline">محافظات</Badge>
        </div>
        <h2 className="text-3xl font-bold tracking-tight">مقارنة داخل السلطنة</h2>
        <p className="max-w-2xl text-sm text-muted-foreground">
          مسقط وصلالة ثم محافظات إضافية بنفس منطق المؤشر المعروض.
        </p>
      </div>

      <RegionalInsights
        muscat={ds.cities.muscat}
        salalah={ds.cities.salalah}
        governorates={ds.regional}
      />
    </div>
  );
}
