"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function MiniSparkline({
  data,
  className,
  strokeClassName,
}: {
  data: number[];
  className?: string;
  strokeClassName?: string;
}) {
  if (data.length === 0) return <div className={cn("h-10", className)} />;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const pad = 2;
  const w = 120;
  const h = 40;
  const norm = (v: number) => (max === min ? 0.5 : (v - min) / (max - min));
  const pts = data.map((v, i) => {
    const x = pad + (i / Math.max(1, data.length - 1)) * (w - pad * 2);
    const y = h - pad - norm(v) * (h - pad * 2);
    return `${x},${y}`;
  });
  const d = `M ${pts.join(" L ")}`;

  return (
    <div className={cn("h-10 w-[120px]", className)} dir="ltr">
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="overflow-visible">
        <defs>
          <linearGradient id="sp-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.95" />
            <stop offset="100%" stopColor="hsl(var(--accent))" stopOpacity="0.75" />
          </linearGradient>
        </defs>
        <motion.path
          d={d}
          fill="none"
          stroke="url(#sp-grad)"
          strokeWidth="2.25"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={strokeClassName}
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
    </div>
  );
}
