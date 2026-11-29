export type SavingsResult =
  | {
      ok: true;
      monthlyDepositNeeded: number;
      totalContributions: number;
      totalInterest: number;
      finalBalance: number;
    }
  | { ok: false; error: string };

function roundCents(v: number): number {
  return Math.round((v + Number.EPSILON) * 100) / 100;
}

export function calculateMonthlyDepositForGoal(
  goalAmount: number,
  startingBalance: number,
  annualRatePercent: number,
  years: number
): SavingsResult {
  if (!Number.isFinite(goalAmount) || goalAmount <= 0) {
    return { ok: false, error: 'Savings goal must be greater than zero.' };
  }
  if (!Number.isFinite(startingBalance) || startingBalance < 0) {
    return { ok: false, error: 'Starting balance cannot be negative.' };
  }
  if (!Number.isFinite(annualRatePercent) || annualRatePercent < 0 || annualRatePercent > 50) {
    return { ok: false, error: 'Annual interest rate must be between 0% and 50%.' };
  }
  if (!Number.isFinite(years) || years <= 0 || years > 80) {
    return { ok: false, error: 'Time horizon must be between 1 and 80 years.' };
  }

  const months = Math.round(years * 12);
  const r = annualRatePercent / 100 / 12;

  let monthly = 0;
  if (r === 0) {
    monthly = Math.max(0, (goalAmount - startingBalance) / months);
  } else {
    const fvStart = startingBalance * (1 + r) ** months;
    const neededFromDeposits = Math.max(0, goalAmount - fvStart);
    const annuityFactor = ((1 + r) ** months - 1) / r;
    monthly = neededFromDeposits / annuityFactor;
  }

  const totalContributions = roundCents(startingBalance + monthly * months);
  const finalBalance = roundCents(Math.max(goalAmount, startingBalance * (1 + r) ** months));

  return {
    ok: true,
    monthlyDepositNeeded: roundCents(monthly),
    totalContributions,
    totalInterest: roundCents(Math.max(0, finalBalance - totalContributions)),
    finalBalance
  };
}
