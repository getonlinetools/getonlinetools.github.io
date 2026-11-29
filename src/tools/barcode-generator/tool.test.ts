import { describe, it, expect } from 'vitest';
import { encodeBarcode, computeEanUpcCheckDigit } from './tool';

describe('barcode-generator logic', () => {
  it('computes EAN-13 check digit and rejects invalid check digits', () => {
    expect(computeEanUpcCheckDigit('400638133393')).toBe(1);
    const valid = encodeBarcode('EAN13', '4006381333931');
    expect(valid.ok).toBe(true);

    const bad = encodeBarcode('EAN13', '4006381333939');
    expect(bad.ok).toBe(false);
    if (!bad.ok) expect(bad.error).toContain('expected 1');
  });

  it('encodes CODE128 ASCII text', () => {
    const res = encodeBarcode('CODE128', 'QT-2026');
    expect(res.ok).toBe(true);
    if (res.ok) expect(res.bars.length).toBeGreaterThan(50);
  });
});
