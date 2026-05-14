import Link from "next/link";

type Props = {
  lastUpdated: string;
  sourceNoteAr: string;
};

export function DashboardMethodologyFooter({ lastUpdated, sourceNoteAr }: Props) {
  const formatted = new Intl.DateTimeFormat("ar-OM", { dateStyle: "medium" }).format(
    new Date(lastUpdated)
  );

  return (
    <footer className="border-t border-border/50 pt-5 text-xs leading-relaxed text-muted-foreground">
      <p className="max-w-3xl text-pretty">
        نطاق عرض أولي للمناقشة التخطيطية. آخر تحديث للمجموعة المعروضة:{" "}
        <span className="font-medium text-foreground">{formatted}</span>
        {sourceNoteAr ? <> — {sourceNoteAr}</> : null}.{" "}
        <Link
          href="/#methodology"
          className="font-medium text-primary underline-offset-4 hover:underline"
        >
          المصادر والمنهجية
        </Link>
        {" · "}
        <Link href="/analytics" className="font-medium text-primary underline-offset-4 hover:underline">
          التحليلات
        </Link>
        .
      </p>
    </footer>
  );
}
