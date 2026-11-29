import { describe, it, expect } from 'vitest';
import { computeImagePlacement } from './tool';

describe('jpg-to-pdf placement logic', () => {
  it('fits landscape image inside portrait A4 with margins', () => {
    const p = computeImagePlacement(1600, 800, 'A4', 'portrait', 20);
    expect(p.pageW).toBeCloseTo(595.28, 1);
    expect(p.drawW).toBeCloseTo(555.28, 1);
    expect(p.drawH).toBeCloseTo(277.64, 1);
  });

  it('uses image dimensions in FIT mode', () => {
    const p = computeImagePlacement(400, 300, 'FIT', 'portrait', 10);
    expect(p.pageW).toBe(420);
    expect(p.pageH).toBe(320);
  });
});
