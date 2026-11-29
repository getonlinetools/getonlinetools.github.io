import { describe, it, expect } from 'vitest';
import { convertNumberToWords } from './tool';

describe('number-to-words logic', () => {
  it('converts integers and decimals', () => {
    expect(convertNumberToWords('1245', 'none')).toBe('one thousand two hundred forty-five');
    expect(convertNumberToWords('0', 'none')).toBe('zero');
    expect(convertNumberToWords('42.05', 'none')).toBe('forty-two point zero five');
  });

  it('converts cheque currency amounts', () => {
    expect(convertNumberToWords('2450.75', 'usd')).toBe(
      'two thousand four hundred fifty dollars and seventy-five cents'
    );
    expect(convertNumberToWords('500', 'inr')).toBe('five hundred rupees only');
  });
});
