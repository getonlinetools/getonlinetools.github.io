import { describe, it, expect } from 'vitest';
import { generatePassword, generateMemorablePassphrase } from './tool';

describe('password-generator logic', () => {
  it('generates password of exact requested length with selected pools', () => {
    const res = generatePassword({ length: 16, upper: true, lower: true, digits: true, symbols: true });
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.password.length).toBe(16);
      expect(res.entropyBits).toBeGreaterThan(80);
    }
  });

  it('rejects empty character set selection', () => {
    const res = generatePassword({ length: 12, upper: false, lower: false, digits: false, symbols: false });
    expect(res.ok).toBe(false);
  });

  it('generates memorable passphrase with requested word count', () => {
    const phrase = generateMemorablePassphrase(5, '-');
    expect(phrase.split('-').length).toBe(5);
  });
});
