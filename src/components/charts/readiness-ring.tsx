"use client";

import { motion } from "framer-motion";

type Props = {
  value: number;
  size?: number;
  stroke?: number;
  className?: string;
  caption?: string;
};

export function ReadinessRing({
  value,
  size = 160,
  stroke = 12,
  className,
  caption,
}: Props) {
  const clamped = Math.min(100, Math.max(0, value));
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (clamped / 100) * c;

  return (
    <div className={className} dir="ltr">
      <motion.div
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 120, damping: 16 }}
        className="relative inline-flex"
        style={{ width: size, height: size }}
      >
        <svg width={size} height={size} className="-rotate-90">
          <defs>
            <linearGradient id="rp-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="hsl(var(--primary))" />
              <stop offset="100%" stopColor="hsl(var(--accent))" />
            </linearGradient>
          </defs>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            stroke="hsl(var(--muted))"
            strokeWidth={stroke}
            fill="none"
            className="opacity-80"
          />
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            stroke="url(#rp-grad)"
            strokeWidth={stroke}
            fill="none"
            strokeLinecap="round"
            strokeDasharray={c}
            initial={{ strokeDashoffset: c }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          />
        </svg>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
          <span
            className="text-2xl font-bold text-foreground"
            style={{ fontFeatureSettings: '"lnum" 1' }}
          >
            {new Intl.NumberFormat("ar-OM", { maximumFractionDigits: 1 }).format(
              clamped
            )}
          </span>
          {caption ? (
            <span className="mt-1 max-w-[7rem] text-[11px] leading-snug text-muted-foreground">
              {caption}
            </span>
          ) : null}
        </div>
      </motion.div>
    </div>
  );
}
