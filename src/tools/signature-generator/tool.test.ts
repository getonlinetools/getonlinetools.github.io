import { describe, it, expect } from 'vitest';
import { sanitizeSignatureText, SIGNATURE_FONTS } from './tool';

describe('signature-generator logic', () => {
  it('trims and caps typed signature length', () => {
    expect(sanitizeSignatureText('  Harsha Zoysa  ')).toBe('Harsha Zoysa');
    expect(sanitizeSignatureText('a'.repeat(80)).length).toBe(60);
    expect(SIGNATURE_FONTS.length).toBeGreaterThanOrEqual(3);
  });
});
