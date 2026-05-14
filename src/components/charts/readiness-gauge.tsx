"use client";

import { Pie, PieChart, Cell, Label } from "recharts";
import { SsrSafeResponsiveContainer as ResponsiveContainer } from "@/components/charts/ssr-safe-responsive-container";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type Props = {
  value: number;
  label: string;
  sublabel?: string;
  className?: string;
};

export function ReadinessGauge({ value, label, sublabel, className }: Props) {
  const clamped = Math.min(100, Math.max(0, value));
  const rest = 100 - clamped;
  const data = [
    { name: "score", v: clamped },
    { name: "rest", v: rest },
  ];

  const getTone = () => {
    if (clamped >= 75) return { main: "hsl(168 76% 36%)", track: "hsl(210 32% 92%)" };
    if (clamped >= 60)
      return { main: "hsl(199 89% 42%)", track: "hsl(210 32% 92%)" };
    return { main: "hsl(38 92% 50%)", track: "hsl(210 32% 92%)" };
  };
  const tone = getTone();

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className={cn("w-full min-w-0", className)}
    >
      <div className="relative h-[220px] min-h-0 w-full min-w-0" dir="ltr">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="v"
              cx="50%"
              cy="70%"
              startAngle={180}
              endAngle={0}
              innerRadius="68%"
              outerRadius="100%"
              stroke="none"
              paddingAngle={0}
            >
              <Cell fill={tone.main} />
              <Cell fill={tone.track} className="dark:opacity-40" />
              <Label
                position="center"
                content={({ viewBox }) => {
                  if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                    return (
                      <text
                        x={viewBox.cx}
                        y={(viewBox.cy || 0) - 6}
                        textAnchor="middle"
                        dominantBaseline="middle"
                      >
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy || 0) - 18}
                          className="fill-foreground text-3xl font-bold"
                          style={{ fontFeatureSettings: '"lnum" 1' }}
                        >
                          {new Intl.NumberFormat("ar-OM", {
                            maximumFractionDigits: 1,
                          }).format(clamped)}
                        </tspan>
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy || 0) + 10}
                          className="fill-muted-foreground text-xs"
                        >
                          {label}
                        </tspan>
                        {sublabel ? (
                          <tspan
                            x={viewBox.cx}
                            y={(viewBox.cy || 0) + 28}
                            className="fill-muted-foreground text-[11px]"
                          >
                            {sublabel}
                          </tspan>
                        ) : null}
                      </text>
                    );
                  }
                  return null;
                }}
              />
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
