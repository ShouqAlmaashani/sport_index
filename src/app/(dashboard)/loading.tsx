import { Skeleton } from "@/components/ui/skeleton";

export default function DashboardLoading() {
  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-border/60 bg-muted/20 p-8">
        <div className="flex flex-wrap gap-2">
          <Skeleton className="h-6 w-28" />
          <Skeleton className="h-6 w-36" />
        </div>
        <Skeleton className="mt-5 h-10 w-3/4 max-w-2xl" />
        <Skeleton className="mt-3 h-24 w-full max-w-3xl" />
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-28 w-full rounded-2xl" />
          ))}
        </div>
      </div>
      <div className="grid gap-4 lg:grid-cols-12">
        <Skeleton className="h-[420px] w-full rounded-2xl lg:col-span-7" />
        <Skeleton className="h-[420px] w-full rounded-2xl lg:col-span-5" />
      </div>
    </div>
  );
}
