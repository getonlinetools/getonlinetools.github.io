import { describe, it, expect } from 'vitest';
import { cupsToGrams, gramsToCups } from './tool';

describe('cooking-converter logic', () => {
  it('converts cups to grams differently by ingredient density', () => {
    expect(cupsToGrams(1, 'all-purpose-flour')).toBe(120);
    expect(cupsToGrams(1, 'granulated-sugar')).toBe(200);
    expect(gramsToCups(240, 'all-purpose-flour')).toBe(2);
  });
});
