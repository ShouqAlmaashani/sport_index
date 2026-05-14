"use client";

import type { ComponentProps } from "react";
import { ResponsiveContainer } from "recharts";

const DEFAULT_SSR_DIMENSION = { width: 640, height: 360 } as const;

/**
 * Recharts `ResponsiveContainer` seeds size as -1×-1 until layout; that logs warnings during
 * Next.js static generation. A positive `initialDimension` keeps SSR/hydration quiet; ResizeObserver
 * still updates to the real container size on the client.
 */
export function SsrSafeResponsiveContainer(
  props: ComponentProps<typeof ResponsiveContainer>
) {
  const { initialDimension, ...rest } = props;
  return (
    <ResponsiveContainer
      initialDimension={initialDimension ?? DEFAULT_SSR_DIMENSION}
      {...rest}
    />
  );
}
