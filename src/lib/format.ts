export function formatCompactAr(n: number): string {
  return new Intl.NumberFormat("ar-OM", {
    notation: n >= 10000 ? "compact" : "standard",
    maximumFractionDigits: 1,
  }).format(n);
}

export function formatPercentAr(n: number, digits = 1): string {
  return new Intl.NumberFormat("ar-OM", {
    style: "percent",
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(n / 100);
}

export function formatNumberAr(n: number, digits = 1): string {
  return new Intl.NumberFormat("ar-OM", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(n);
}
