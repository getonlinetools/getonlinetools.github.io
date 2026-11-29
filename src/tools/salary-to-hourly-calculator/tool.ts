export type PayPeriod = 'hourly' | 'weekly' | 'biweekly' | 'monthly' | 'annual';

export type SalaryResult =
  | {
      ok: true;
      hourly: number;
      weekly: number;
      biweekly: number;
      monthly: number;
      annual: number;
    }
  | { ok: false; error: string };

function roundCents(v: number): number {
  return Math.round((v + Number.EPSILON) * 100) / 100;
}

export function convertPay(
  amount: number,
  period: PayPeriod,
  hoursPerWeek = 40,
  weeksPerYear = 52
): SalaryResult {
  if (!Number.isFinite(amount) || amount < 0) {
    return { ok: false, error: 'Pay amount must be zero or greater.' };
  }
  if (!Number.isFinite(hoursPerWeek) || hoursPerWeek <= 0 || hoursPerWeek > 168) {
    return { ok: false, error: 'Hours per week must be greater than 0 and at most 168.' };
  }
  if (!Number.isFinite(weeksPerYear) || weeksPerYear <= 0 || weeksPerYear > 52.2) {
    return { ok: false, error: 'Weeks per year must be between 1 and 52.' };
  }

  const totalHoursYear = hoursPerWeek * weeksPerYear;
  let annual = 0;

  switch (period) {
    case 'hourly':
      annual = amount * totalHoursYear;
      break;
    case 'weekly':
      annual = amount * weeksPerYear;
      break;
    case 'biweekly':
      annual = amount * (weeksPerYear / 2);
      break;
    case 'monthly':
      annual = amount * 12;
      break;
    case 'annual':
      annual = amount;
      break;
  }

  return {
    ok: true,
    hourly: roundCents(annual / totalHoursYear),
    weekly: roundCents(annual / weeksPerYear),
    biweekly: roundCents(annual / (weeksPerYear / 2)),
    monthly: roundCents(annual / 12),
    annual: roundCents(annual)
  };
}
