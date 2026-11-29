export interface CompoundYearRow {
  year: number;
  contributions: number;
  interestEarned: number;
  endingBalance: number;
}

export type CompoundResult =
  | {
      ok: true;
      endingBalance: number;
      totalContributions: number;
      totalInterest: number;
      rows: CompoundYearRow[];
    }
  | { ok: false; error: string };

function roundCents(v: number): number {
  return Math.round((v + Number.EPSILON) * 100) / 100;
}

export function calculateCompoundInterest(
  initialPrincipal: number,
  monthlyDeposit: number,
  annualRatePercent: number,
  years: number,
  compoundsPerYear: number
): CompoundResult {
  if (!Number.isFinite(initialPrincipal) || initialPrincipal < 0) {
    return { ok: false, error: 'Starting deposit must be zero or greater.' };
  }
  if (!Number.isFinite(monthlyDeposit) || monthlyDeposit < 0) {
    return { ok: false, error: 'Monthly deposit must be zero or greater.' };
  }
  if (!Number.isFinite(annualRatePercent) || annualRatePercent < 0 || annualRatePercent > 100) {
    return { ok: false, error: 'Annual interest rate must be between 0% and 100%.' };
  }
  if (!Number.isInteger(years) || years < 1 || years > 80) {
    return { ok: false, error: 'Investment duration must be between 1 and 80 years.' };
  }
  if (![1, 4, 12, 365].includes(compoundsPerYear)) {
    return { ok: false, error: 'Compounding frequency must be annual, quarterly, monthly or daily.' };
  }

  let balance = initialPrincipal;
  let totalContributions = initialPrincipal;
  const rows: CompoundYearRow[] = [];
  const effectiveMonthlyRate =
    annualRatePercent === 0 ? 0 : (1 + annualRatePercent / 100 / compoundsPerYear) ** (compoundsPerYear / 12) - 1;

  for (let y = 1; y <= years; y++) {
    for (let m = 0; m < 12; m++) {
      balance = balance * (1 + effectiveMonthlyRate) + monthlyDeposit;
      totalContributions += monthlyDeposit;
    }
    rows.push({
      year: y,
      contributions: roundCents(totalContributions),
      interestEarned: roundCents(balance - totalContributions),
      endingBalance: roundCents(balance)
    });
  }

  return {
    ok: true,
    endingBalance: roundCents(balance),
    totalContributions: roundCents(totalContributions),
    totalInterest: roundCents(balance - totalContributions),
    rows
  };
}
