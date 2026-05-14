"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { brand, navItems } from "./nav-config";

type Props = {
  open: boolean;
  onClose: () => void;
};

export function AppSidebar({ open, onClose }: Props) {
  const pathname = usePathname();

  const Nav = (
    <div className="flex h-full flex-col">
      <div className="border-b border-border/60 px-5 py-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-xs font-medium text-muted-foreground">
              منصة تحليلية لدعم القرار
            </div>
            <div className="mt-1 text-lg font-bold tracking-tight text-foreground">
              {brand.nameAr}
            </div>
            <div className="mt-2 max-w-[16rem] text-sm leading-relaxed text-muted-foreground">
              {brand.taglineAr}
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={onClose}
            aria-label="إغلاق القائمة"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>
      </div>
      <ScrollArea className="flex-1 px-3 py-4">
        <nav className="space-y-1">
          {navItems.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            const Icon = item.icon;
            return (
              <Link key={item.href} href={item.href} onClick={onClose}>
                <span
                  className={cn(
                    "group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all",
                    active
                      ? "bg-primary/12 text-primary shadow-sm ring-1 ring-primary/15"
                      : "text-muted-foreground hover:bg-muted/70 hover:text-foreground"
                  )}
                >
                  <Icon className="h-4 w-4 opacity-90" />
                  <span>{item.label}</span>
                </span>
              </Link>
            );
          })}
        </nav>
      </ScrollArea>
      <div className="border-t border-border/60 px-5 py-4 text-xs text-muted-foreground">
        نموذج أولي تحليلي — للمقارنة لاحقاً بمصادر رسمية
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:fixed lg:inset-y-0 lg:right-0 lg:z-40 lg:flex lg:w-72 lg:flex-col border-l border-border/60 bg-card/40 backdrop-blur-xl">
        {Nav}
      </aside>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 z-40 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button
              type="button"
              className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"
              aria-label="إغلاق الطبقة"
              onClick={onClose}
            />
            <motion.aside
              initial={{ x: 40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 40, opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 26 }}
              className="absolute inset-y-0 right-0 w-[min(20rem,92vw)] border-l border-border/60 bg-card shadow-2xl"
            >
              {Nav}
            </motion.aside>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
