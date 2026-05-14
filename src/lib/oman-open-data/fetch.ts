import type { OmanOpenDataBundle } from "@/types/oman-open-data";

export type FetchOmanOpenDataOptions = RequestInit & {
  timeoutMs?: number;
};

export class OmanOpenDataHttpError extends Error {
  readonly status: number;
  constructor(message: string, status: number) {
    super(message);
    this.name = "OmanOpenDataHttpError";
    this.status = status;
  }
}

/**
 * جلب JSON من واجهة بيانات مفتوحة. يرمي عند فشل الشبكة أو JSON غير صالح.
 */
export async function fetchOmanOpenDataBundle(
  url: string,
  { timeoutMs = 20000, signal, ...init }: FetchOmanOpenDataOptions = {}
): Promise<OmanOpenDataBundle> {
  const controller = new AbortController();
  const t = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const isServer = typeof window === "undefined";
    const res = await fetch(url, {
      ...init,
      signal: signal ?? controller.signal,
      headers: {
        Accept: "application/json",
        ...(init.headers ?? {}),
      },
      ...(isServer ? { next: { revalidate: 300 } as const } : {}),
    });
    if (!res.ok) {
      throw new OmanOpenDataHttpError(`Request failed: ${res.status} ${res.statusText}`, res.status);
    }
    const json = (await res.json()) as OmanOpenDataBundle;
    return json;
  } finally {
    clearTimeout(t);
  }
}
