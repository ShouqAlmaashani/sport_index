"use client";

import * as React from "react";
import { AppNavbar } from "./app-navbar";
import { AppSidebar } from "./app-sidebar";

export function AppShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false);

  return (
    <div className="min-h-dvh bg-background">
      <AppSidebar open={open} onClose={() => setOpen(false)} />
      <div className="lg:pr-72">
        <AppNavbar onOpenSidebar={() => setOpen(true)} />
        <main className="min-w-0 px-4 py-5 sm:px-6 sm:py-7 lg:px-10">{children}</main>
      </div>
    </div>
  );
}
