import { describe, it, expect } from 'vitest';
import { calculateLoan } from './tool';

describe('loan-calculator logic', () => {
  it('matches standard 30-year mortgage/loan EMI fixture to the cent', () => {
    const res = calculateLoan(250000, 6.5, 360);
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.monthlyPayment).toBe(1580.17);
      expect(res.schedule[res.schedule.length - 1].balance).toBe(0);
    }
  });

  it('matches 5-year auto loan fixture', () => {
    const res = calculateLoan(25000, 7.5, 60);
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.monthlyPayment).toBe(500.95);
      expect(res.schedule.length).toBe(60);
    }
  });

  it('handles 0% interest loans without NaN', () => {
    const res = calculateLoan(12000, 0, 12);
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.monthlyPayment).toBe(1000);
      expect(res.totalInterest).toBe(0);
    }
  });

  it('rejects invalid term or negative principal', () => {
    expect(calculateLoan(0, 5, 12).ok).toBe(false);
    expect(calculateLoan(10000, 5, 0).ok).toBe(false);
  });
});
