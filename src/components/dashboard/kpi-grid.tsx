"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export type KpiItem = {
  title: string;
  value: string;
  hint?: string;
  tone?: "default" | "primary" | "accent";
};

export function KpiGrid({ items }: { items: KpiItem[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {items.map((item, idx) => (
        <motion.div
          key={item.title}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.05, duration: 0.35 }}
        >
          <Card className="glass-panel overflow-hidden bg-gradient-to-br from-card-glow to-card">
            <CardContent className="p-5">
              <div className="text-sm text-muted-foreground">{item.title}</div>
              <div
                className={cn(
                  "mt-2 text-2xl font-bold tracking-tight sm:text-3xl",
                  item.tone === "primary" && "text-primary",
                  item.tone === "accent" && "text-accent"
                )}
                style={{ fontFeatureSettings: '"lnum" 1' }}
              >
                {item.value}
              </div>
              {item.hint ? (
                <div className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  {item.hint}
                </div>
              ) : null}
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}
