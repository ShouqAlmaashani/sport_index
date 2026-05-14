import { getReadinessDataset } from "@/data/dashboard-data";
import { PredictionsView } from "@/components/predictions/predictions-view";
import { Badge } from "@/components/ui/badge";

export default function PredictionsPage() {
  const ds = getReadinessDataset();

  return (
    <div className="space-y-6 lg:space-y-8">
      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary">التوقعات</Badge>
        </div>
        <h2 className="text-3xl font-bold tracking-tight">توقعات استرشادية للمؤشرات</h2>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
          مسارات مرجّحة مع حزام عدم تأكد وسيناريوهات ٢٠٢٨.
        </p>
      </div>

      <PredictionsView forecasts={ds.forecasts} cities={ds.cities} />
    </div>
  );
}
