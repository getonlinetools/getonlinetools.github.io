export function dpiToScale(dpi: number): number {
  const safeDpi = Math.max(72, Math.min(300, dpi || 150));
  return Number((safeDpi / 72).toFixed(3));
}
