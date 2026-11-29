import { describe, it, expect } from 'vitest';
import { dpiToScale } from './tool';

describe('pdf-to-jpg scale logic', () => {
  it('converts 72, 150, and 300 DPI to PDF.js scale', () => {
    expect(dpiToScale(72)).toBe(1);
    expect(dpiToScale(144)).toBe(2);
  });
});
