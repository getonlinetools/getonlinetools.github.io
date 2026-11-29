import { describe, it, expect } from 'vitest';
import { rgbToHex, rgbToHsl } from './tool';

describe('color-picker-from-image logic', () => {
  it('converts RGB to HEX and HSL accurately', () => {
    expect(rgbToHex(255, 201, 60)).toBe('#FFC93C');
    expect(rgbToHsl(255, 0, 0)).toEqual({ h: 0, s: 100, l: 50 });
    expect(rgbToHsl(0, 0, 0)).toEqual({ h: 0, s: 0, l: 0 });
  });
});
