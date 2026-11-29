import { describe, it, expect } from 'vitest';
import { kgToLbs, lbsToKg, lbsToStoneAndLbs } from './tool';

describe('kg-to-lbs logic', () => {
  it('converts kg to lbs and back', () => {
    expect(kgToLbs(70)).toBe(154.32);
    expect(lbsToKg(220.46)).toBe(100);
  });

  it('converts pounds to stone and remaining pounds', () => {
    expect(lbsToStoneAndLbs(154)).toEqual({ stone: 11, lbs: 0 });
  });
});
