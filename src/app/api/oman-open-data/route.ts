import { NextResponse } from "next/server";
import { buildOmanDataPreview, loadOmanOpenDataset } from "@/lib/oman-open-data/adapter";

export const dynamic = "force-dynamic";

/**
 * نقطة نهاية للواجهة الأمامية لإعادة تحميل تكامل البيانات المفتوحة دون كشف URL في العميل.
 */
export async function GET() {
  const result = await loadOmanOpenDataset();
  const preview = buildOmanDataPreview(result);
  return NextResponse.json({ result, preview });
}
