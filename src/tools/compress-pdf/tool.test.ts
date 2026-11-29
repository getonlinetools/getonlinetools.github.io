import { describe, it, expect } from 'vitest';
import { validatePdfHeader, formatSavingsPercent, MAX_PDF_BYTES } from './tool';

describe('compress-pdf validation', () => {
  it('accepts %PDF- header under 25 MB and rejects non-PDF bytes', () => {
    const valid = new TextEncoder().encode('%PDF-1.7');
    expect(validatePdfHeader(valid, 1024)).toEqual({ ok: true });
    expect(validatePdfHeader(new TextEncoder().encode('PNG123'), 1024).ok).toBe(false);
    expect(validatePdfHeader(valid, MAX_PDF_BYTES + 1).ok).toBe(false);
  });

  it('computes savings percentage', () => {
    expect(formatSavingsPercent(1000, 750)).toBe(25);
  });
});
