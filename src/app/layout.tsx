import type { Metadata } from "next";
import { Tajawal } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";

const tajawal = Tajawal({
  subsets: ["arabic", "latin"],
  variable: "--font-tajawal",
  display: "swap",
  weight: ["400", "500", "700", "800"],
});

export const metadata: Metadata = {
  title: "GYSRI عُمان — لوحة مؤشرات وجاهزية رياضية للشباب",
  description:
    "نموذج أولي تحليلي لمؤشرات المشاركة والصحة والمنشآت والتوظيف، مع مقارنات زمنية وداخل عُمان.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body className={`${tajawal.variable} font-sans`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
