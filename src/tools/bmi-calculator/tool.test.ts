import { describe, it, expect } from 'vitest';
import { calculateBmiMetric, calculateBmiImperial } from './tool';

describe('bmi-calculator logic', () => {
  it('calculates metric BMI and WHO band accurately', () => {
    const res = calculateBmiMetric(72, 175);
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.bmi).toBe(23.5);
      expect(res.band).toBe('Healthy weight');
    }
  });

  it('calculates imperial BMI accurately', () => {
    const res = calculateBmiImperial(180, 5, 10);
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.bmi).toBe(25.8);
      expect(res.band).toBe('Overweight');
    }
  });

  it('rejects out-of-range inputs', () => {
    expect(calculateBmiMetric(0, 175).ok).toBe(false);
    expect(calculateBmiImperial(150, 5, 13).ok).toBe(false);
  });
});
