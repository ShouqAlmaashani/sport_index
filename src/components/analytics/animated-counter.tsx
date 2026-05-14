"use client";

import { animate } from "framer-motion";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

type Props = {
  value: number;
  decimals?: number;
  duration?: number;
  className?: string;
};

export function AnimatedCounter({
  value,
  decimals = 0,
  duration = 1.15,
  className,
}: Props) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const controls = animate(0, value, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(v),
    });
    return () => controls.stop();
  }, [duration, value]);

  const text = new Intl.NumberFormat("ar-OM", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(display);

  return (
    <motion.span
      key={text}
      className={className}
      style={{ fontFeatureSettings: '"lnum" 1' }}
      initial={{ opacity: 0.25 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.25 }}
    >
      {text}
    </motion.span>
  );
}
