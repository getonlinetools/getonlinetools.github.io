import { describe, it, expect } from 'vitest';
import { generateRandomNumbers } from './tool';

describe('random-number-generator logic', () => {
  it('generates unique numbers within inclusive bounds', () => {
    const res = generateRandomNumbers(1, 10, 5, true);
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.numbers.length).toBe(5);
      expect(new Set(res.numbers).size).toBe(5);
      for (const n of res.numbers) {
        expect(n).toBeGreaterThanOrEqual(1);
        expect(n).toBeLessThanOrEqual(10);
      }
    }
  });

  it('rejects impossible unique count', () => {
    const res = generateRandomNumbers(1, 3, 5, true);
    expect(res.ok).toBe(false);
  });
});
