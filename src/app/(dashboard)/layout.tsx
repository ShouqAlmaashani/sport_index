import { AppShell } from "@/components/layout/app-shell";
import { AppErrorBoundary } from "@/components/app-error-boundary";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AppErrorBoundary
      title="تعطل عرض لوحة التحكم"
      description="حدث خطأ أثناء عرض هذه الواجهة. يمكنك إعادة المحاولة أو العودة للصفحة الرئيسية."
    >
      <AppShell>{children}</AppShell>
    </AppErrorBoundary>
  );
}
