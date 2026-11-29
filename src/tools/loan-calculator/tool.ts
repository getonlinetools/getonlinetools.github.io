export interface AmortRow {
  month: number;
  payment: number;
  principal: number;
  interest: number;
  balance: number;
}

export type LoanResult =
  | {
      ok: true;
      monthlyPayment: number;
      totalPayment: number;
      totalInterest: number;
      schedule: AmortRow[];
    }
  | { ok: false; error: string };

function roundCents(val: number): number {
  return Math.round((val + Number.EPSILON) * 100) / 100;
}

export function calculateLoan(
  principalAmount: number,
  annualRatePercent: number,
  months: number
): LoanResult {
  if (!Number.isFinite(principalAmount) || principalAmount <= 0) {
    return { ok: false, error: 'Loan amount must be greater than zero.' };
  }
  if (!Number.isFinite(annualRatePercent) || annualRatePercent < 0 || annualRatePercent > 100) {
    return { ok: false, error: 'Annual interest rate must be between 0% and 100%.' };
  }
  if (!Number.isInteger(months) || months < 1 || months > 600) {
    return { ok: false, error: 'Loan term must be a whole number of months between 1 and 600.' };
  }

  const principalCents = Math.round(principalAmount * 100);
  const monthlyRate = annualRatePercent / 100 / 12;

  let monthlyCents: number;
  if (monthlyRate === 0) {
    monthlyCents = Math.round(principalCents / months);
  } else {
    const factor = (1 + monthlyRate) ** months;
    const rawMonthly = (principalCents * monthlyRate * factor) / (factor - 1);
    monthlyCents = Math.round(rawMonthly);
  }

  let balanceCents = principalCents;
  let totalInterestCents = 0;
  let totalPaymentCents = 0;
  const schedule: AmortRow[] = [];

  for (let m = 1; m <= months; m++) {
    const interestCents = monthlyRate === 0 ? 0 : Math.round(balanceCents * monthlyRate);
    let principalPaidCents = monthlyCents - interestCents;
    let paymentThisMonthCents = monthlyCents;

    if (m === months || principalPaidCents >= balanceCents) {
      principalPaidCents = balanceCents;
      paymentThisMonthCents = principalPaidCents + interestCents;
    }

    balanceCents -= principalPaidCents;
    totalInterestCents += interestCents;
    totalPaymentCents += paymentThisMonthCents;

    schedule.push({
      month: m,
      payment: roundCents(paymentThisMonthCents / 100),
      principal: roundCents(principalPaidCents / 100),
      interest: roundCents(interestCents / 100),
      balance: roundCents(balanceCents / 100)
    });
  }

  return {
    ok: true,
    monthlyPayment: roundCents(monthlyCents / 100),
    totalPayment: roundCents(totalPaymentCents / 100),
    totalInterest: roundCents(totalInterestCents / 100),
    schedule
  };
}
