type Props = {
  /** Anchor for in-app links (e.g. `/#methodology`). */
  id?: string;
  /** `full` on the dashboard; shorter paragraph on analytics. */
  variant?: "full" | "inline";
};

export function DataSourcesSection({ id = "methodology", variant = "full" }: Props) {
  if (variant === "inline") {
    return (
    <section
      id={id}
      className="scroll-mt-28 rounded-xl border border-border/60 bg-muted/10 px-4 py-3 text-sm leading-relaxed text-muted-foreground"
      >
        <p>
          المخططات مبنية على مجموعة تحليلية محلية لضمان استقرار العرض. يدعم الإطار الربط
          بواجهات البيانات المفتوحة الرسمية عند التفعيل، مع استمرار التشغيل عبر مجموعة
          احتياطية متوافقة شكلياً عند انقطاع الاتصال.
        </p>
      </section>
    );
  }

  return (
    <section
      id={id}
      className="scroll-mt-28 rounded-2xl border border-border/60 bg-muted/10 px-4 py-5 sm:px-6"
      aria-labelledby="methodology-heading"
    >
      <h3 id="methodology-heading" className="text-sm font-semibold text-foreground">
        مصادر البيانات والمنهجية
      </h3>
      <ul className="mt-3 list-disc space-y-2 ps-5 text-sm leading-relaxed text-muted-foreground marker:text-primary/80">
        <li>
          التصميم متوافق مع نمط واجهات البيانات المفتوحة في سلطنة عُمان: يمكن توصيل
          عناوين مجموعات منشورة رسمياً بعد الحصول على التصاريح، دون تغيير تجربة المستخدم.
        </li>
        <li>
          البنية قابلة للتوسعة عبر طبقة تطبيع موحّدة تفصل العرض عن مصدر التغذية، ما
          يسهّل استبدال مجموعات النموذج الأولي بسلاسل نشر رسمية لاحقاً.
        </li>
        <li>
          للعرض والمسابقات، تُستخدم مجموعات تحليلية محلية ثابتة تضمن تشغيلاً مستقراً
          حتى دون اتصال خارجي، مع نطاقات رقمية معتدلة لا تُظهر دقة مبالغاً فيها.
        </li>
        <li>
          المؤشرات المركّبة والتوقعات استرشادية؛ تُعرض لدعم المناقشة التخطيطية ولا
          تغني عن الإصدارات الإحصائية المعتمدة عند الاعتماد المؤسسي.
        </li>
      </ul>
    </section>
  );
}
