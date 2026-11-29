import { describe, it, expect } from 'vitest';
import { convertPay } from './tool';

describe('salary-to-hourly-calculator logic', () => {
  it('converts annual salary to hourly at 40h/52w', () => {
    const res = convertPay(62400, 'annual', 40, 52);
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.hourly).toBe(30);
      expect(res.monthly).toBe(5200);
    }
  });

  it('converts hourly wage to annual salary', () => {
    const res = convertPay(25, 'hourly', 40, 52);
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.annual).toBe(52000);
    }
  });
});
