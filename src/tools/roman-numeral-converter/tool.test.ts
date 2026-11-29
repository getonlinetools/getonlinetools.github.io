import { describe, it, expect } from 'vitest';
import { toRoman, fromRoman } from './tool';

describe('roman-numeral-converter logic', () => {
  it('converts numbers 1-3999 to Roman and back', () => {
    expect(toRoman(2026)).toBe('MMXXVI');
    expect(fromRoman('MMXXVI')).toBe(2026);
    expect(toRoman(1999)).toBe('MCMXCIX');
    expect(fromRoman('MCMXCIX')).toBe(1999);
  });

  it('rejects out-of-range numbers and invalid Roman strings', () => {
    expect(toRoman(0)).toBeNull();
    expect(toRoman(4000)).toBeNull();
    expect(fromRoman('IIII')).toBeNull();
  });
});
