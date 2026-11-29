import { describe, it, expect } from 'vitest';
import { calculateCalories } from './tool';

describe('calorie-calculator logic', () => {
  it('computes Mifflin-St Jeor BMR and TDEE for male', () => {
    const res = calculateCalories('male', 30, 75, 178, 'moderate');
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.bmr).toBe(1718);
      expect(res.maintenance).toBe(2663);
    }
  });

  it('computes Mifflin-St Jeor BMR for female', () => {
    const res = calculateCalories('female', 28, 60, 165, 'light');
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.bmr).toBe(1330);
    }
  });
});
