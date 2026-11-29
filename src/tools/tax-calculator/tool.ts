export interface TaxPreset {
  label: string;
  rate: number;
}

export const TAX_PRESETS: TaxPreset[] = [
  { label: 'Custom rate', rate: 10 },
  { label: 'India GST (18%)', rate: 18 },
  { label: 'UK VAT (20%)', rate: 20 },
  { label: 'Australia GST (10%)', rate: 10 },
  { label: 'New Zealand GST (15%)', rate: 15 },
  { label: 'Singapore GST (9%)', rate: 9 },
  { label: 'Canada GST (5%)', rate: 5 }
];

export type TaxResult =
  | { ok: true; net: number; tax: number; gross: number }
  | { ok: false; error: string };

function roundCents(v: number): number {
  return Math.round((v + Number.EPSILON) * 100) / 100;
}

export function calculateTax(
  amount: number,
  ratePercent: number,
  mode: 'add' | 'remove'
): TaxResult {
  if (!Number.isFinite(amount) || amount < 0) {
    return { ok: false, error: 'Amount must be zero or greater.' };
  }
  if (!Number.isFinite(ratePercent) || ratePercent < 0 || ratePercent > 100) {
    return { ok: false, error: 'Tax rate must be between 0% and 100%.' };
  }

  const amountCents = Math.round(amount * 100);
  if (mode === 'add') {
    const taxCents = Math.round((amountCents * ratePercent) / 100);
    const grossCents = amountCents + taxCents;
    return {
      ok: true,
      net: roundCents(amountCents / 100),
      tax: roundCents(taxCents / 100),
      gross: roundCents(grossCents / 100)
    };
  }

  const netCents = Math.round(amountCents / (1 + ratePercent / 100));
  const taxCents = amountCents - netCents;
  return {
    ok: true,
    net: roundCents(netCents / 100),
    tax: roundCents(taxCents / 100),
    gross: roundCents(amountCents / 100)
  };
}
