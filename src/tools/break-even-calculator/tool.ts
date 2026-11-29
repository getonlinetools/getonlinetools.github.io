export type BreakEvenResult =
  | {
      ok: true;
      contributionMargin: number;
      marginRatioPercent: number;
      breakEvenUnits: number;
      breakEvenRevenue: number;
    }
  | { ok: false; error: string };

function roundCents(v: number): number {
  return Math.round((v + Number.EPSILON) * 100) / 100;
}

export function calculateBreakEven(
  fixedCosts: number,
  pricePerUnit: number,
  variableCostPerUnit: number
): BreakEvenResult {
  if (!Number.isFinite(fixedCosts) || fixedCosts < 0) {
    return { ok: false, error: 'Fixed costs must be zero or greater.' };
  }
  if (!Number.isFinite(pricePerUnit) || pricePerUnit <= 0) {
    return { ok: false, error: 'Selling price per unit must be greater than zero.' };
  }
  if (!Number.isFinite(variableCostPerUnit) || variableCostPerUnit < 0) {
    return { ok: false, error: 'Variable cost per unit cannot be negative.' };
  }
  if (pricePerUnit <= variableCostPerUnit) {
    return {
      ok: false,
      error: 'Selling price per unit must exceed variable cost per unit to cover fixed costs.'
    };
  }

  const margin = pricePerUnit - variableCostPerUnit;
  const units = Math.ceil(fixedCosts / margin);
  const revenue = roundCents(units * pricePerUnit);

  return {
    ok: true,
    contributionMargin: roundCents(margin),
    marginRatioPercent: roundCents((margin / pricePerUnit) * 100),
    breakEvenUnits: units,
    breakEvenRevenue: revenue
  };
}
