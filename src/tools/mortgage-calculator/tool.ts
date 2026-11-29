import { calculateLoan } from '../loan-calculator/tool';

export type MortgageResult =
  | {
      ok: true;
      loanAmount: number;
      principalAndInterest: number;
      monthlyTax: number;
      monthlyInsurance: number;
      totalMonthly: number;
      totalInterest: number;
    }
  | { ok: false; error: string };

function roundCents(v: number): number {
  return Math.round((v + Number.EPSILON) * 100) / 100;
}

export function calculateMortgage(
  homePrice: number,
  downPayment: number,
  annualRatePercent: number,
  years: number,
  annualTax = 0,
  annualInsurance = 0
): MortgageResult {
  if (!Number.isFinite(homePrice) || homePrice <= 0) {
    return { ok: false, error: 'Home price must be greater than zero.' };
  }
  if (!Number.isFinite(downPayment) || downPayment < 0 || downPayment >= homePrice) {
    return { ok: false, error: 'Down payment must be between 0 and less than the home price.' };
  }
  if (!Number.isInteger(years) || years < 1 || years > 50) {
    return { ok: false, error: 'Mortgage term must be between 1 and 50 years.' };
  }
  if (!Number.isFinite(annualTax) || annualTax < 0 || !Number.isFinite(annualInsurance) || annualInsurance < 0) {
    return { ok: false, error: 'Property tax and insurance cannot be negative.' };
  }

  const loanAmount = roundCents(homePrice - downPayment);
  const loanRes = calculateLoan(loanAmount, annualRatePercent, years * 12);
  if (!loanRes.ok) return loanRes;

  const monthlyTax = roundCents(annualTax / 12);
  const monthlyInsurance = roundCents(annualInsurance / 12);
  const totalMonthly = roundCents(loanRes.monthlyPayment + monthlyTax + monthlyInsurance);

  return {
    ok: true,
    loanAmount,
    principalAndInterest: loanRes.monthlyPayment,
    monthlyTax,
    monthlyInsurance,
    totalMonthly,
    totalInterest: loanRes.totalInterest
  };
}
