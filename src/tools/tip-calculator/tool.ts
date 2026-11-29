export type TipResult =
  | { ok: true; tipAmount: number; totalBill: number; perPerson: number; tipPerPerson: number }
  | { ok: false; error: string };

function roundCents(v: number): number {
  return Math.round((v + Number.EPSILON) * 100) / 100;
}

export function calculateTip(
  billAmount: number,
  tipPercent: number,
  people: number,
  roundUpTotal: boolean
): TipResult {
  if (!Number.isFinite(billAmount) || billAmount < 0) {
    return { ok: false, error: 'Bill amount must be zero or greater.' };
  }
  if (!Number.isFinite(tipPercent) || tipPercent < 0 || tipPercent > 200) {
    return { ok: false, error: 'Tip percentage must be between 0% and 200%.' };
  }
  if (!Number.isInteger(people) || people < 1 || people > 100) {
    return { ok: false, error: 'Number of people must be a whole number between 1 and 100.' };
  }

  const billCents = Math.round(billAmount * 100);
  let tipCents = Math.round((billCents * tipPercent) / 100);
  let totalCents = billCents + tipCents;

  if (roundUpTotal) {
    const roundedTotalCents = Math.ceil(totalCents / 100) * 100;
    tipCents = roundedTotalCents - billCents;
    totalCents = roundedTotalCents;
  }

  return {
    ok: true,
    tipAmount: roundCents(tipCents / 100),
    totalBill: roundCents(totalCents / 100),
    perPerson: roundCents(totalCents / 100 / people),
    tipPerPerson: roundCents(tipCents / 100 / people)
  };
}
