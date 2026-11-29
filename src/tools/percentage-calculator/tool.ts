export type PercentageResult =
  | { ok: true; value: number; formatted: string }
  | { ok: false; error: string };

export function roundHalfUp(value: number, decimals = 2): number {
  const factor = 10 ** decimals;
  return Math.round((value + Number.EPSILON) * factor) / factor;
}

export function percentOf(percent: number, base: number): PercentageResult {
  if (!Number.isFinite(percent) || !Number.isFinite(base)) {
    return { ok: false, error: 'Enter valid numbers for both the percentage and the base value.' };
  }
  const value = roundHalfUp((percent / 100) * base, 4);
  return { ok: true, value, formatted: String(value) };
}

export function whatPercentOf(part: number, whole: number): PercentageResult {
  if (!Number.isFinite(part) || !Number.isFinite(whole)) {
    return { ok: false, error: 'Enter valid numbers for both values.' };
  }
  if (whole === 0) {
    return { ok: false, error: 'The total (Y) cannot be zero because division by zero is undefined.' };
  }
  const value = roundHalfUp((part / whole) * 100, 4);
  return { ok: true, value, formatted: `${value}%` };
}

export function percentChange(fromVal: number, toVal: number): PercentageResult {
  if (!Number.isFinite(fromVal) || !Number.isFinite(toVal)) {
    return { ok: false, error: 'Enter valid numbers for both the starting and ending values.' };
  }
  if (fromVal === 0) {
    return { ok: false, error: 'The starting value cannot be zero when calculating percentage change.' };
  }
  const value = roundHalfUp(((toVal - fromVal) / Math.abs(fromVal)) * 100, 4);
  const sign = value > 0 ? '+' : '';
  return { ok: true, value, formatted: `${sign}${value}%` };
}
