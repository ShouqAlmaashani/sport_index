"use client";

import { useCallback, useEffect, useState } from "react";
import type { OmanOpenDataClientSummary } from "@/lib/oman-open-data/adapter";

type HookState = {
  preview: OmanOpenDataClientSummary | null;
  loading: boolean;
  error: string | null;
};

export function useOmanOpenDataset(initialPreview?: OmanOpenDataClientSummary) {
  const [state, setState] = useState<HookState>({
    preview: initialPreview ?? null,
    loading: false,
    error: null,
  });

  const reload = useCallback(async () => {
    setState((s) => ({ ...s, loading: true, error: null }));
    try {
      const res = await fetch("/api/oman-open-data", { cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = (await res.json()) as { preview: OmanOpenDataClientSummary };
      setState({ preview: json.preview, loading: false, error: null });
    } catch (e) {
      setState((s) => ({
        preview: s.preview,
        loading: false,
        error: e instanceof Error ? e.message : "fetch failed",
      }));
    }
  }, []);

  useEffect(() => {
    if (!initialPreview) void reload();
  }, [initialPreview, reload]);

  return {
    preview: state.preview,
    loading: state.loading,
    error: state.error,
    reload,
  };
}
