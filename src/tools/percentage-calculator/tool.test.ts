import { describe, it, expect } from 'vitest';
import { percentOf, whatPercentOf, percentChange } from './tool';

describe('percentage-calculator logic', () => {
  it('calculates X% of Y', () => {
    const res = percentOf(18, 2450);
    expect(res.ok).toBe(true);
    if (res.ok) expect(res.value).toBe(441);
  });

  it('rejects zero denominator in whatPercentOf', () => {
    const res = whatPercentOf(50, 0);
    expect(res.ok).toBe(false);
  });

  it('calculates positive and negative percentage change', () => {
    const up = percentChange(420, 483);
    expect(up.ok).toBe(true);
    if (up.ok) expect(up.formatted).toBe('+15%');

    const down = percentChange(200, 150);
    expect(down.ok).toBe(true);
    if (down.ok) expect(down.formatted).toBe('-25%');
  });
});
