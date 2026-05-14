import {
  Activity,
  BarChart3,
  Globe2,
  LayoutDashboard,
  LineChart,
} from "lucide-react";

export const navItems = [
  {
    href: "/",
    label: "لوحة التحكم",
    icon: LayoutDashboard,
  },
  {
    href: "/analytics",
    label: "التحليلات",
    icon: BarChart3,
  },
  {
    href: "/predictions",
    label: "التوقعات",
    icon: LineChart,
  },
  {
    href: "/regional",
    label: "مقارنة عُمانية",
    icon: Globe2,
  },
] as const;

export const brand = {
  name: "GYSRI Oman",
  nameAr: "GYSRI عُمان",
  taglineAr: "لوحة مؤشرات وجاهزية رياضية للشباب",
  icon: Activity,
};
