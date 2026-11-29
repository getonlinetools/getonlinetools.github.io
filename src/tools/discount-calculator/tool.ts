export type DiscountResult =
  | {
      ok: true;
      priceAfterFirst: number;
      priceAfterSecond: number;
      taxAmount: number;
      finalPrice: number;
      totalSaved: number;
    }
  | { ok: false; error: string };

function roundCents(v: number): number {
  return Math.round((v + Number.EPSILON) * 100) / 100;
}

export function calculateDiscount(
  originalPrice: number,
  discount1: number,
  discount2 = 0,
  taxRate = 0
): DiscountResult {
  if (!Number.isFinite(originalPrice) || originalPrice < 0) {
    return { ok: false, error: 'Original price must be zero or greater.' };
  }
  if (!Number.isFinite(discount1) || discount1 < 0 || discount1 > 100) {
    return { ok: false, error: 'First discount must be between 0% and 100%.' };
  }
  if (!Number.isFinite(discount2) || discount2 < 0 || discount2 > 100) {
    return { ok: false, error: 'Extra discount must be between 0% and 100%.' };
  }
  if (!Number.isFinite(taxRate) || taxRate < 0 || taxRate > 100) {
    return { ok: false, error: 'Tax rate must be between 0% and 100%.' };
  }

  const origCents = Math.round(originalPrice * 100);
  const after1Cents = Math.round(origCents * (1 - discount1 / 100));
  const after2Cents = Math.round(after1Cents * (1 - discount2 / 100));
  const taxCents = Math.round((after2Cents * taxRate) / 100);
  const finalCents = after2Cents + taxCents;

  return {
    ok: true,
    priceAfterFirst: roundCents(after1Cents / 100),
    priceAfterSecond: roundCents(after2Cents / 100),
    taxAmount: roundCents(taxCents / 100),
    finalPrice: roundCents(finalCents / 100),
    totalSaved: roundCents((origCents - after2Cents) / 100)
  };
}
