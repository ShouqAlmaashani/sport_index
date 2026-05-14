import "server-only";
import crypto from "crypto";

/**
 * يطابق منطق C#:
 * var hashAlgorithm = new HMACSHA1(Encoding.UTF8.GetBytes(DateTime.UtcNow.ToString("dd-MM-yy-HH")));
 * var value = string.Format("Knoema {0}:{1}:1.2", appId, Convert.ToBase64String(
 *   hashAlgorithm.ComputeHash(Encoding.UTF8.GetBytes(appSecret))));
 */
export function formatKnoemaUtcKey(date: Date = new Date()): string {
  const dd = String(date.getUTCDate()).padStart(2, "0");
  const MM = String(date.getUTCMonth() + 1).padStart(2, "0");
  const yy = String(date.getUTCFullYear()).slice(-2);
  const HH = String(date.getUTCHours()).padStart(2, "0");
  return `${dd}-${MM}-${yy}-${HH}`;
}

export function buildKnoemaAuthValue(
  appId: string,
  appSecret: string,
  dateUtc: Date = new Date()
): string {
  const key = formatKnoemaUtcKey(dateUtc);
  const hmac = crypto.createHmac("sha1", Buffer.from(key, "utf8"));
  hmac.update(appSecret, "utf8");
  const signature = hmac.digest("base64");
  return `Knoema ${appId}:${signature}:1.2`;
}

export type ApiRequestOptions = RequestInit & {
  /** قيمة رأس Authorization الجاهزة (مثلاً من buildKnoemaAuthValue) */
  authorization?: string;
};

export async function apiFetch(
  url: string,
  { authorization, headers, ...init }: ApiRequestOptions = {}
): Promise<Response> {
  const mergedHeaders = new Headers(headers);
  if (authorization) {
    mergedHeaders.set("Authorization", authorization);
  }
  return fetch(url, { ...init, headers: mergedHeaders });
}
