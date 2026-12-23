export function formatNumber(value: number, digits = 0): string {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: digits,
    minimumFractionDigits: digits,
  }).format(value);
}

export function formatMoney(value: number, digits = 0): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: digits,
    minimumFractionDigits: digits,
  }).format(value);
}

export function formatCadr(value: number): string {
  return `${formatNumber(value, value % 1 === 0 ? 0 : 1)} CFM`;
}

export function formatAch(value: number): string {
  return `${formatNumber(value, 1)} ACH`;
}
