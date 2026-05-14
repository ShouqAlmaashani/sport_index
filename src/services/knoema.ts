import { apiFetch, buildKnoemaAuthValue } from "@/lib/api";

export type KnoemaClientConfig = {
  appId: string;
  appSecret: string;
  baseUrl?: string;
};

/**
 * عميل بسيط قابل لإعادة الاستخدام لطلبات Knoema-style مع HMAC SHA1.
 * لا يتصل فعلياً إلا عند تمرير URL كامل؛ مفيد للتوسع لاحقاً.
 */
export function createKnoemaClient(config: KnoemaClientConfig) {
  const baseUrl = config.baseUrl?.replace(/\/$/, "") ?? "";

  function authHeader(dateUtc: Date = new Date()) {
    return buildKnoemaAuthValue(config.appId, config.appSecret, dateUtc);
  }

  async function get(path: string, init?: RequestInit) {
    const url = path.startsWith("http") ? path : `${baseUrl}${path}`;
    return apiFetch(url, {
      ...init,
      method: init?.method ?? "GET",
      authorization: authHeader(),
    });
  }

  return { authHeader, get, config };
}
